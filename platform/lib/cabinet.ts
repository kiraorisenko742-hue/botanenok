import type { UserRole } from "@prisma/client";

import { studentPublicHostname } from "@/lib/student-public-url";

/** Кабинет по поддомену Host (student / teacher / admin). */
export type Cabinet = "student" | "teacher" | "admin";

const CABINET_PREFIX: Record<Cabinet, string> = {
  student: "student",
  teacher: "teacher",
  admin: "admin",
};

export const CABINET_ROLE: Record<Cabinet, UserRole> = {
  student: "STUDENT",
  teacher: "TEACHER",
  admin: "ADMIN",
};

export const ROLE_CABINET: Record<UserRole, Cabinet> = {
  STUDENT: "student",
  TEACHER: "teacher",
  ADMIN: "admin",
};

function hostnameFromHeader(host: string | null): string {
  if (!host) return "";
  const first = host.split(",")[0]?.trim() ?? "";
  return first.split(":")[0]?.toLowerCase().replace(/\.$/, "") ?? "";
}

/**
 * Определяет кабинет по заголовку Host.
 * Локально: student.localhost:3000, teacher.localhost:3000, admin.localhost:3000.
 * Прод: student.<ROOT_DOMAIN>, teacher.<ROOT_DOMAIN>, admin.<ROOT_DOMAIN>.
 * Пока своего домена нет, кабинет ученика также открывается на STUDENT_PUBLIC_URL.
 */
export function resolveCabinetFromHost(host: string | null): Cabinet | null {
  const hostname = hostnameFromHeader(host);
  if (!hostname) return null;

  const cabinets: Cabinet[] = ["student", "teacher", "admin"];
  for (const cabinet of cabinets) {
    if (
      hostname === `${cabinet}.localhost` ||
      hostname.startsWith(`${cabinet}.`)
    ) {
      return cabinet;
    }
  }

  const temporaryStudentHost = studentPublicHostname();
  if (temporaryStudentHost && hostname === temporaryStudentHost) {
    return "student";
  }

  return null;
}

/**
 * Host в приоритете. x-forwarded-host учитывается только как точное совпадение
 * с временным адресом ученика, чтобы подделать кабинет преподавателя или админа было нельзя.
 */
export function resolveCabinetFromHeaders(headerStore: {
  get(name: string): string | null;
}): Cabinet | null {
  const fromHost = resolveCabinetFromHost(headerStore.get("host"));
  if (fromHost) return fromHost;

  const forwarded = hostnameFromHeader(headerStore.get("x-forwarded-host"));
  const temporaryStudentHost = studentPublicHostname();
  if (temporaryStudentHost && forwarded === temporaryStudentHost) {
    return "student";
  }

  return null;
}

/** Внутренний префикс маршрута App Router для route-группы кабинета. */
export function cabinetRoutePrefix(cabinet: Cabinet): string {
  return `/${CABINET_PREFIX[cabinet]}`;
}

export function cabinetLabel(cabinet: Cabinet): string {
  switch (cabinet) {
    case "student":
      return "кабинет ученика";
    case "teacher":
      return "кабинет преподавателя";
    case "admin":
      return "кабинет администратора";
  }
}