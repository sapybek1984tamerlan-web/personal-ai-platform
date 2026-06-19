import { randomUUID } from "node:crypto";
import pg from "pg";

const { Pool } = pg;

export type UserRole = "owner" | "worker" | "administrator" | "manager";

export type StoredUser = {
  id: string;
  googleId: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
};

export type ProfileInput = {
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: string;
  domain: string;
  description: string;
  role?: Exclude<UserRole, "owner">;
};

export type ServiceRequestInput = {
  title: string;
  description: string;
  serviceType: string;
};

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
    })
  : null;

const memory = {
  users: new Map<string, StoredUser>(),
  profiles: new Map<string, ProfileInput>(),
  requests: [
    {
      id: "demo-1",
      userId: "demo",
      title: "AI-бот для консультаций",
      description: "FAQ-агент для сайта услуг",
      serviceType: "AI bot",
      status: "Новая",
      createdAt: new Date().toISOString(),
    },
  ],
  aiEvents: [] as Array<{ userId?: string; type: string; createdAt: string }>,
};

export function hasDatabase() {
  return Boolean(pool);
}

export async function upsertGoogleUser(input: {
  googleId: string;
  email: string;
  name: string;
  avatarUrl?: string;
}): Promise<StoredUser> {
  if (!pool) {
    const existing = [...memory.users.values()].find((user) => user.googleId === input.googleId || user.email === input.email);
    if (existing) return existing;

    const user: StoredUser = {
      id: randomUUID(),
      googleId: input.googleId,
      email: input.email,
      name: input.name,
      avatarUrl: input.avatarUrl,
      role: input.email === process.env.OWNER_EMAIL ? "owner" : "worker",
    };
    memory.users.set(user.id, user);
    return user;
  }

  const result = await pool.query(
    `insert into users (google_id, email, full_name, avatar_url, role)
     values ($1, $2, $3, $4, case when $2 = $5 then 'owner' else 'worker' end)
     on conflict (email)
     do update set google_id = excluded.google_id,
                   full_name = excluded.full_name,
                   avatar_url = excluded.avatar_url,
                   updated_at = now()
     returning id, google_id, email, full_name, avatar_url, role`,
    [input.googleId, input.email, input.name, input.avatarUrl || null, process.env.OWNER_EMAIL || ""],
  );

  const row = result.rows[0];
  return {
    id: row.id,
    googleId: row.google_id,
    email: row.email,
    name: row.full_name,
    avatarUrl: row.avatar_url,
    role: row.role,
  };
}

export async function saveProfile(userId: string, profile: ProfileInput) {
  const safeRole: Exclude<UserRole, "owner"> = profile.role || "worker";

  if (!pool) {
    memory.profiles.set(userId, { ...profile, role: safeRole });
    const user = memory.users.get(userId);
    if (user && user.role !== "owner") user.role = safeRole;
    return { ...profile, role: safeRole };
  }

  await pool.query(
    `insert into profiles (user_id, first_name, last_name, birth_date, gender, domain, description)
     values ($1, $2, $3, $4, $5, $6, $7)
     on conflict (user_id)
     do update set first_name = excluded.first_name,
                   last_name = excluded.last_name,
                   birth_date = excluded.birth_date,
                   gender = excluded.gender,
                   domain = excluded.domain,
                   description = excluded.description,
                   updated_at = now()`,
    [userId, profile.firstName, profile.lastName, profile.birthDate, profile.gender, profile.domain, profile.description],
  );

  await pool.query("update users set role = $1, updated_at = now() where id = $2 and role <> 'owner'", [safeRole, userId]);
  return { ...profile, role: safeRole };
}

export async function createServiceRequest(userId: string, input: ServiceRequestInput) {
  if (!pool) {
    const request = {
      id: randomUUID(),
      userId,
      title: input.title,
      description: input.description,
      serviceType: input.serviceType,
      status: "Новая",
      createdAt: new Date().toISOString(),
    };
    memory.requests.unshift(request);
    return request;
  }

  const result = await pool.query(
    `insert into service_requests (user_id, title, description, service_type, status)
     values ($1, $2, $3, $4, 'Новая')
     returning id, user_id, title, description, service_type, status, created_at`,
    [userId, input.title, input.description, input.serviceType],
  );
  return result.rows[0];
}

export async function listRequests(userId: string, role: UserRole) {
  if (!pool) return memory.requests.filter((request) => role === "owner" || role === "administrator" || request.userId === userId);

  if (role === "owner" || role === "administrator") {
    const result = await pool.query("select * from service_requests order by created_at desc limit 100");
    return result.rows;
  }

  const result = await pool.query("select * from service_requests where user_id = $1 order by created_at desc limit 100", [userId]);
  return result.rows;
}

export async function logAiEvent(type: string, userId?: string) {
  if (!pool) {
    memory.aiEvents.push({ type, userId, createdAt: new Date().toISOString() });
    return;
  }

  await pool.query("insert into ai_events (user_id, event_type) values ($1, $2)", [userId || null, type]);
}

export async function getAdminStats() {
  if (!pool) {
    return {
      users: memory.users.size,
      requests: memory.requests.length,
      aiEvents: memory.aiEvents.length,
      database: "memory",
    };
  }

  const [users, requests, aiEvents] = await Promise.all([
    pool.query("select count(*)::int as count from users"),
    pool.query("select count(*)::int as count from service_requests"),
    pool.query("select count(*)::int as count from ai_events"),
  ]);

  return {
    users: users.rows[0].count,
    requests: requests.rows[0].count,
    aiEvents: aiEvents.rows[0].count,
    database: "postgresql",
  };
}
