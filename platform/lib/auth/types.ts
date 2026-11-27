import type { UserRole } from "@prisma/client";
import type { DefaultSession } from "next-auth";

export type SessionUser = {
  id: string;
  publicId: number;
  role: UserRole;
  email: string;
  firstName: string;
  lastName: string;
};

declare module "next-auth" {
  interface Session {
    user: SessionUser & DefaultSession["user"];
  }

  interface User extends SessionUser {}
}

export const AUTH_ERROR = {
  INVALID: "invalid_credentials",
  WRONG_CABINET: "wrong_cabinet",
  BLOCKED: "blocked",
  RATE_LIMIT: "rate_limit",
} as const;