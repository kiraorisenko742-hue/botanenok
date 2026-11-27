import type { SessionUser } from "./types";
import { resolveSessionFromRequest, revokeCurrentSession } from "@/lib/session/store";

export type AppSession = {
  user: SessionUser;
};

export async function auth(): Promise<AppSession | null> {
  const user = await resolveSessionFromRequest();
  if (!user) return null;
  return { user };
}

export async function signOut(): Promise<void> {
  await revokeCurrentSession();
}