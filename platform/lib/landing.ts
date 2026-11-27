/** Публичный URL лендинга (главный домен). */
export function landingUrl(path = ""): string {
  const base = (process.env.LANDING_URL ?? "http://localhost:8443").replace(/\/$/, "");
  if (!path) return base;
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${base}${suffix}`;
}