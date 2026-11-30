/** Временный публичный адрес кабинета ученика, пока нет student.<ROOT_DOMAIN>. */

export function studentPublicOrigin(): string | null {
  const raw = process.env.STUDENT_PUBLIC_URL?.trim();
  if (!raw) return null;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  return url.origin;
}

export function studentPublicHostname(): string | null {
  const origin = studentPublicOrigin();
  if (!origin) return null;
  return new URL(origin).hostname.toLowerCase();
}
