"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";

import { CABINET_ROLE, resolveCabinetFromHost } from "@/lib/cabinet";
import { verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { consumeRateLimit, rateLimitKey } from "@/lib/rate-limit";
import { createSessionForUser } from "@/lib/session/store";
import { safeRelativeNextPath } from "@/lib/safe-next";
import { AUTH_ERROR } from "@/lib/auth/types";

const loginSchema = z.object({
  email: z.string().email().transform((v) => v.trim().toLowerCase()),
  password: z.string().min(1),
  next: z.string().optional(),
});

export type LoginStudentState = {
  ok: boolean;
  error?: string;
};

function clientIpFromHeaders(headerStore: Headers): string {
  const forwarded = headerStore.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headerStore.get("x-real-ip") ?? "unknown";
}

export async function loginStudent(
  _prev: LoginStudentState,
  formData: FormData,
): Promise<LoginStudentState> {
  const headerStore = await headers();
  const cabinet = resolveCabinetFromHost(headerStore.get("host"));
  if (cabinet !== "student") {
  // TODO: вход teacher/admin — следующий этап
    return { ok: false, error: "cabinet_not_ready" };
  }
  const expectedRole = CABINET_ROLE[cabinet];

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next") ?? undefined,
  });

  if (!parsed.success) {
    return { ok: false, error: AUTH_ERROR.INVALID };
  }

  const ip = clientIpFromHeaders(headerStore);
  const rl = consumeRateLimit(rateLimitKey("login", ip, parsed.data.email));
  if (!rl.allowed) {
    return { ok: false, error: AUTH_ERROR.RATE_LIMIT };
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });

  if (!user) {
    consumeRateLimit(rateLimitKey("login", ip, parsed.data.email));
    return { ok: false, error: AUTH_ERROR.INVALID };
  }

  const passwordOk = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!passwordOk) {
    consumeRateLimit(rateLimitKey("login", ip, parsed.data.email));
    return { ok: false, error: AUTH_ERROR.INVALID };
  }

  if (user.status === "BLOCKED") {
    return { ok: false, error: AUTH_ERROR.INVALID };
  }

  if (user.role !== expectedRole) {
    return { ok: false, error: AUTH_ERROR.WRONG_CABINET };
  }

  await createSessionForUser(user.id);
  redirect(safeRelativeNextPath(parsed.data.next));
}