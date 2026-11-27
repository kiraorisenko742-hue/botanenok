/** Безопасный относительный путь для редиректа после входа (без open redirect). */
export function safeRelativeNextPath(
  next: string | null | undefined,
  fallback = "/courses",
): string {
  if (!next) return fallback;
  const trimmed = next.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return fallback;
  return trimmed;
}