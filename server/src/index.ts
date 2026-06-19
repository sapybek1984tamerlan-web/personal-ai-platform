import { GoogleGenerativeAI } from "@google/generative-ai";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import OpenAI from "openai";
import { z } from "zod";
import type { AuthedRequest } from "./auth";
import { requireAuth, sessionCookieName, signSession } from "./auth";
import {
  createServiceRequest,
  getAdminStats,
  hasDatabase,
  listRequests,
  logAiEvent,
  saveProfile,
  upsertGoogleUser,
} from "./db";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const allowedOrigins = new Set([appUrl, "http://localhost:3000", "http://127.0.0.1:3000"]);
const googleRedirectUri = process.env.GOOGLE_REDIRECT_URI || `http://localhost:${port}/auth/google/callback`;

app.disable("x-powered-by");
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}
app.use(cookieParser());
app.use(express.json({ limit: "128kb" }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("CORS origin is not allowed"));
    },
    credentials: true,
  }),
);

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function sessionCookieOptions(): express.CookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    domain: process.env.COOKIE_DOMAIN || undefined,
  };
}

app.use((request, response, next) => {
  const key = request.ip || "local";
  const now = Date.now();
  const bucket = rateBuckets.get(key) || { count: 0, resetAt: now + 60_000 };

  if (bucket.resetAt < now) {
    bucket.count = 0;
    bucket.resetAt = now + 60_000;
  }

  bucket.count += 1;
  rateBuckets.set(key, bucket);

  if (bucket.count > 90) {
    response.status(429).json({ error: "Слишком много запросов. Повторите позже." });
    return;
  }

  next();
});

const profileSchema = z.object({
  firstName: z.string().trim().min(2).max(80),
  lastName: z.string().trim().min(2).max(80),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  gender: z.enum(["Мужской", "Женский", "Не указывать"]),
  domain: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(1000),
  role: z.enum(["worker", "administrator", "manager"]).optional(),
});

const agentSchema = z.object({
  message: z.string().trim().min(2).max(1200),
  history: z
    .array(z.object({ role: z.enum(["user", "agent"]), text: z.string().max(1500) }))
    .max(12)
    .optional(),
});

const requestSchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(10).max(1200),
  serviceType: z.string().trim().min(2).max(80),
});

app.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    database: hasDatabase() ? "postgresql" : "memory",
    googleOAuth: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
    ai: {
      openai: Boolean(process.env.OPENAI_API_KEY),
      gemini: Boolean(process.env.GEMINI_API_KEY),
    },
  });
});

app.get("/auth/google/start", (_request, response) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    response.status(503).json({
      error: "Google OAuth не настроен",
      action: "Заполните GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET и GOOGLE_REDIRECT_URI в .env",
    });
    return;
  }

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", googleRedirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("access_type", "offline");
  authUrl.searchParams.set("prompt", "select_account");

  response.redirect(authUrl.toString());
});

app.get("/auth/google/callback", async (request, response, next) => {
  try {
    const code = String(request.query.code || "");
    if (!code) {
      response.status(400).json({ error: "Google code отсутствует" });
      return;
    }

    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
        redirect_uri: googleRedirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      response.status(502).json({ error: "Google token exchange failed", details: errorText });
      return;
    }

    const tokens = (await tokenResponse.json()) as { access_token: string };
    const userInfoResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });

    if (!userInfoResponse.ok) {
      response.status(502).json({ error: "Google userinfo недоступен" });
      return;
    }

    const googleUser = (await userInfoResponse.json()) as {
      sub: string;
      email: string;
      name?: string;
      picture?: string;
    };

    const user = await upsertGoogleUser({
      googleId: googleUser.sub,
      email: googleUser.email,
      name: googleUser.name || googleUser.email,
      avatarUrl: googleUser.picture,
    });

    const token = signSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    response.cookie(sessionCookieName, token, {
      ...sessionCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    response.redirect(`${appUrl}/#profile`);
  } catch (error) {
    next(error);
  }
});

app.post("/auth/logout", (_request, response) => {
  response.clearCookie(sessionCookieName, sessionCookieOptions());
  response.json({ ok: true });
});

app.get("/api/me", requireAuth, (request: AuthedRequest, response) => {
  response.json({ user: request.authUser });
});

app.post("/api/profile", requireAuth, async (request: AuthedRequest, response, next) => {
  try {
    const profile = profileSchema.parse(request.body);
    const saved = await saveProfile(request.authUser!.id, profile);
    response.json({ ok: true, profile: saved });
  } catch (error) {
    next(error);
  }
});

app.get("/api/requests", requireAuth, async (request: AuthedRequest, response, next) => {
  try {
    const requests = await listRequests(request.authUser!.id, request.authUser!.role);
    response.json({ requests });
  } catch (error) {
    next(error);
  }
});

app.post("/api/requests", requireAuth, async (request: AuthedRequest, response, next) => {
  try {
    const input = requestSchema.parse(request.body);
    const created = await createServiceRequest(request.authUser!.id, input);
    response.status(201).json({ request: created });
  } catch (error) {
    next(error);
  }
});

app.post("/api/agent", async (request, response, next) => {
  try {
    const input = agentSchema.parse(request.body);
    const answer = await generateAiText(
      [
        "Ты AI-агент Personal AI Platform Тамерлана Сапыбека.",
        "Отвечай по-русски, кратко, полезно и по делу.",
        "Помогай клиенту выбрать услугу, оформить заявку, понять MVP или получить консультацию.",
        "Не обещай невозможное и не раскрывай API-ключи.",
      ].join(" "),
      input.message,
      input.history,
    );

    await logAiEvent("agent_message");
    response.json({ answer });
  } catch (error) {
    next(error);
  }
});

app.post("/api/ideas", async (request, response, next) => {
  try {
    const input = z.object({ prompt: z.string().trim().min(5).max(800) }).parse(request.body);
    const idea = await generateAiText(
      "Ты генератор стартапов, MVP, бизнес-идей и IT-проектов. Дай одну сильную идею: название, аудитория, 3 функции, способ монетизации и первый шаг.",
      input.prompt,
    );

    await logAiEvent("idea_generation");
    response.json({ idea });
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/stats", requireAuth, async (request: AuthedRequest, response, next) => {
  try {
    if (!["owner", "administrator"].includes(request.authUser!.role)) {
      response.status(403).json({ error: "Недостаточно прав" });
      return;
    }

    response.json(await getAdminStats());
  } catch (error) {
    next(error);
  }
});

async function generateAiText(systemPrompt: string, userPrompt: string, history: Array<{ role: "user" | "agent"; text: string }> = []) {
  if (process.env.OPENAI_API_KEY) {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        ...history.map((message) => ({
          role: message.role === "user" ? ("user" as const) : ("assistant" as const),
          content: message.text,
        })),
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 700,
    });

    return completion.choices[0]?.message.content?.trim() || localAiFallback(userPrompt);
  }

  if (process.env.GEMINI_API_KEY) {
    const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = gemini.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-1.5-flash" });
    const result = await model.generateContent(`${systemPrompt}\n\nЗапрос: ${userPrompt}`);
    return result.response.text().trim() || localAiFallback(userPrompt);
  }

  return localAiFallback(userPrompt);
}

function localAiFallback(prompt: string) {
  return [
    "Идея: AI-сервис быстрых консультаций для малого бизнеса.",
    `Основа запроса: ${prompt.slice(0, 180)}`,
    "MVP: форма заявки, AI-диалог, генерация плана, сохранение истории и админ-панель.",
    "Первый шаг: выбрать одну нишу, собрать 5 типовых вопросов клиентов и сделать демо за 3-5 дней.",
  ].join("\n");
}

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  void _next;

  if (error instanceof z.ZodError) {
    response.status(400).json({ error: "Некорректные данные", issues: error.flatten() });
    return;
  }

  const message = error instanceof Error ? error.message : "Unknown server error";
  response.status(500).json({ error: message });
});

app.listen(port, () => {
  console.log(`Personal AI Platform API: http://localhost:${port}`);
});
