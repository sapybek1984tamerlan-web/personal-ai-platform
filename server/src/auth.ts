import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const sessionCookieName = "pap_session";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: "owner" | "worker" | "administrator" | "manager";
};

export type AuthedRequest = Request & {
  authUser?: SessionUser;
};

function jwtSecret() {
  return process.env.JWT_SECRET || "dev-only-change-this-secret";
}

export function signSession(user: SessionUser) {
  return jwt.sign(user, jwtSecret(), {
    expiresIn: "7d",
    issuer: "personal-ai-platform",
  });
}

export function readSession(token?: string): SessionUser | null {
  if (!token) return null;
  try {
    return jwt.verify(token, jwtSecret(), {
      issuer: "personal-ai-platform",
    }) as SessionUser;
  } catch {
    return null;
  }
}

export function requireAuth(request: AuthedRequest, response: Response, next: NextFunction) {
  const user = readSession(request.cookies?.[sessionCookieName]);
  if (!user) {
    response.status(401).json({ error: "Требуется вход через Google" });
    return;
  }

  request.authUser = user;
  next();
}
