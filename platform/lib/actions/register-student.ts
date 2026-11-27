"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";

import { resolveCabinetFromHost } from "@/lib/cabinet";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { consumeRateLimit, rateLimitKey } from "@/lib/rate-limit";
import { createSessionForUser } from "@/lib/session/store";
import { safeRelativeNextPath } from "@/lib/safe-next";

const registerSchema = z.object({
  firstName: z.string().trim().min(1, "Укажите имя"),
  lastName: z.string().trim().min(1, "Укажите фамилию"),
  email: z.string().email("Некорректный email").transform((v) => v.trim().toLowerCase()),
  password: z.string().min(8, "Пароль не менее 8 символов"),
  phone: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  consent: z.boolean().refine((value) => value === true, {
    message: "Нужно согласие на обработку данных",
  }),
  next: z.string().optional(),
});

export type RegisterStudentState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
  emailTaken?: boolean;
};

function clientIpFromHeaders(headerStore: Headers): string {
  const forwarded = headerStore.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headerStore.get("x-real-ip") ?? "unknown";
}

export async function registerStudent(
  _prev: RegisterStudentState,
  formData: FormData,
): Promise<RegisterStudentState> {
  const headerStore = await headers();
  const cabinet = resolveCabinetFromHost(headerStore.get("host"));
  if (cabinet !== "student") {
    return { ok: false, message: "Регистрация доступна только в кабинете ученика" };
  }

  const raw = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password"),
    phone: formData.get("phone") ?? undefined,
    consent: formData.get("consent") === "on",
    next: formData.get("next") ?? undefined,
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const ip = clientIpFromHeaders(headerStore);
  const rl = consumeRateLimit(rateLimitKey("register", ip, parsed.data.email));
  if (!rl.allowed) {
    return {
      ok: false,
      message: "Слишком много попыток. Подождите и попробуйте снова.",
    };
  }

  const existing = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });
  if (existing) {
    return {
      ok: false,
      emailTaken: true,
      message: "Этот email уже зарегистрирован",
    };
  }

  const passwordHash = await hashPassword(parsed.data.password);

  const user = await prisma.user.create({
    data: {
      role: "STUDENT",
      email: parsed.data.email,
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      phone: parsed.data.phone,
      passwordHash,
      consentAt: new Date(),
      status: "ACTIVE",
    },
  });

  await createSessionForUser(user.id);
  redirect(safeRelativeNextPath(parsed.data.next));
}