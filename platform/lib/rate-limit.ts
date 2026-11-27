type Bucket = {
  count: number;
  resetAt: number;
};

const store = new Map<string, Bucket>();

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

/** In-memory rate limit для MVP (логин/регистрация). */
export function consumeRateLimit(key: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const bucket = store.get(key);

  if (!bucket || bucket.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (bucket.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;
  return { allowed: true };
}

export function rateLimitKey(action: string, ip: string, email?: string): string {
  const normalized = email?.trim().toLowerCase() ?? "";
  return `${action}:${ip}:${normalized}`;
}