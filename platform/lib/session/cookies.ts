import { cookies, headers } from "next/headers";

import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SEC } from "./constants";

async function cookieSecure(): Promise<boolean> {
  if (process.env.APP_PROTOCOL === "https") return true;
  try {
    const proto = (await headers()).get("x-forwarded-proto");
    return proto?.split(",")[0]?.trim() === "https";
  } catch {
    return false;
  }
}

function sessionCookieOptions(secure: boolean, maxAge: number) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function getSessionTokenFromCookies(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get(SESSION_COOKIE_NAME)?.value;
  return value?.length ? value : null;
}

export async function setSessionCookie(token: string): Promise<void> {
  const jar = await cookies();
  jar.set(
    SESSION_COOKIE_NAME,
    token,
    sessionCookieOptions(await cookieSecure(), SESSION_MAX_AGE_SEC),
  );
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE_NAME, "", sessionCookieOptions(await cookieSecure(), 0));
}