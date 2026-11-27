import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { CredentialsSignin } from "next-auth";
import { z } from "zod";

import { CABINET_ROLE, resolveCabinetFromHost } from "@/lib/cabinet";
import { verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { consumeRateLimit, rateLimitKey } from "@/lib/rate-limit";

import { AUTH_ERROR } from "./types";

class InvalidCredentials extends CredentialsSignin {
  code = AUTH_ERROR.INVALID;
}

class WrongCabinetAuth extends CredentialsSignin {
  code = AUTH_ERROR.WRONG_CABINET;
}

class BlockedUserAuth extends CredentialsSignin {
  code = AUTH_ERROR.BLOCKED;
}

class RateLimitedAuth extends CredentialsSignin {
  code = AUTH_ERROR.RATE_LIMIT;
}

const credentialsSchema = z.object({
  email: z.string().email().transform((v) => v.trim().toLowerCase()),
  password: z.string().min(1),
});

const SESSION_MAX_AGE = 30 * 24 * 60 * 60;

function clientIp(request: Request | undefined): string {
  if (!request) return "unknown";
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

export const authConfig = {
  trustHost: true,
  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE,
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Email и пароль",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          throw new InvalidCredentials();
        }

        const host = request?.headers?.get("host") ?? null;
        const cabinet = resolveCabinetFromHost(host);
        if (!cabinet) {
          throw new InvalidCredentials();
        }
        const expectedRole = CABINET_ROLE[cabinet];

        const ip = clientIp(request);
        const rl = consumeRateLimit(
          rateLimitKey("login", ip, parsed.data.email),
        );
        if (!rl.allowed) {
          throw new RateLimitedAuth();
        }

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
        });

        if (!user) {
          consumeRateLimit(rateLimitKey("login", ip, parsed.data.email));
          throw new InvalidCredentials();
        }

        const ok = await verifyPassword(parsed.data.password, user.passwordHash);
        if (!ok) {
          consumeRateLimit(rateLimitKey("login", ip, parsed.data.email));
          throw new InvalidCredentials();
        }

        if (user.status === "BLOCKED") {
          throw new BlockedUserAuth();
        }

        if (user.role !== expectedRole) {
          throw new WrongCabinetAuth();
        }

        return {
          id: user.id,
          publicId: user.publicId,
          role: user.role,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.publicId = user.publicId;
        token.role = user.role;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
      }
      return token;
    },
    async session({ session, token }) {
      const id = typeof token.id === "string" ? token.id : null;
      const publicId = typeof token.publicId === "number" ? token.publicId : null;
      const role =
        token.role === "STUDENT" || token.role === "TEACHER" || token.role === "ADMIN"
          ? token.role
          : null;
      const firstName = typeof token.firstName === "string" ? token.firstName : null;
      const lastName = typeof token.lastName === "string" ? token.lastName : null;

      if (session.user && id && publicId && role && firstName && lastName) {
        session.user.id = id;
        session.user.publicId = publicId;
        session.user.role = role;
        session.user.firstName = firstName;
        session.user.lastName = lastName;
      }
      return session;
    },
  },
  useSecureCookies: process.env.APP_PROTOCOL === "https",
  cookies: {
    sessionToken: {
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.APP_PROTOCOL === "https",
        // Без domain — host-only cookie для каждого поддомена
      },
    },
  },
} satisfies NextAuthConfig;