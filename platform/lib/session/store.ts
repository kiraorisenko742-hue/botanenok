import { headers } from "next/headers";

import { prisma } from "@/lib/prisma";
import type { SessionUser } from "@/lib/auth/types";

import { clearSessionCookie, getSessionTokenFromCookies, setSessionCookie } from "./cookies";
import { SESSION_MAX_AGE_SEC } from "./constants";
import { createSessionToken, hashSessionToken } from "./token";

function toSessionUser(user: {
  id: string;
  publicId: number;
  role: SessionUser["role"];
  email: string;
  firstName: string;
  lastName: string;
}): SessionUser {
  return {
    id: user.id,
    publicId: user.publicId,
    role: user.role,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
  };
}

export async function createSessionForUser(userId: string): Promise<void> {
  const token = createSessionToken();
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SEC * 1000);
  const headerStore = await headers();
  const userAgent = headerStore.get("user-agent");

  await prisma.session.create({
    data: {
      userId,
      tokenHash,
      expiresAt,
      userAgent: userAgent ?? undefined,
    },
  });

  await setSessionCookie(token);
}

export async function resolveSessionFromRequest(): Promise<SessionUser | null> {
  const token = await getSessionTokenFromCookies();
  if (!token) return null;

  const tokenHash = hashSessionToken(token);
  const row = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!row || row.expiresAt <= new Date()) {
    if (row) {
      await prisma.session.delete({ where: { id: row.id } }).catch(() => undefined);
    }
    await clearSessionCookie();
    return null;
  }

  if (row.user.status !== "ACTIVE") {
    return null;
  }

  return toSessionUser(row.user);
}

export async function revokeCurrentSession(): Promise<void> {
  const token = await getSessionTokenFromCookies();
  if (token) {
    const tokenHash = hashSessionToken(token);
    await prisma.session.deleteMany({ where: { tokenHash } });
  }
  await clearSessionCookie();
}