import type { UserRole } from "@prisma/client";

export type SessionUser = {
  id: string;
  publicId: number;
  role: UserRole;
  email: string;
  firstName: string;
  lastName: string;
};

export const AUTH_ERROR = {
  INVALID: "invalid_credentials",
  WRONG_CABINET: "wrong_cabinet",
  BLOCKED: "blocked",
  RATE_LIMIT: "rate_limit",
} as const;