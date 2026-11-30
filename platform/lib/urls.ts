import type { Cabinet } from "@/lib/cabinet";
import { studentPublicOrigin } from "@/lib/student-public-url";

function devPort(): string {
  return process.env.PORT ?? "3000";
}

/** Публичный URL кабинета (для ссылок «перейти в свой кабинет»). */
export function cabinetBaseUrl(cabinet: Cabinet): string {
  const protocol = process.env.APP_PROTOCOL ?? "http";
  const root = process.env.ROOT_DOMAIN ?? "botanenok.ru";

  if (process.env.NODE_ENV === "development" || root === "localhost") {
    return `${protocol}://${cabinet}.localhost:${devPort()}`;
  }

  if (cabinet === "student") {
    const temporaryOrigin = studentPublicOrigin();
    if (temporaryOrigin) return temporaryOrigin;
  }

  return `${protocol}://${cabinet}.${root}`;
}

export function cabinetLoginUrl(cabinet: Cabinet): string {
  return `${cabinetBaseUrl(cabinet)}/login`;
}