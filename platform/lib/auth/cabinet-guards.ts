import { redirect } from "next/navigation";
import type { UserRole } from "@prisma/client";
import { headers } from "next/headers";

import {
  CABINET_ROLE,
  cabinetLabel,
  resolveCabinetFromHost,
  ROLE_CABINET,
  type Cabinet,
} from "@/lib/cabinet";
import { auth } from "@/lib/auth";
import { cabinetLoginUrl } from "@/lib/urls";

export async function getCabinetFromHeaders(): Promise<Cabinet | null> {
  const host = (await headers()).get("host");
  return resolveCabinetFromHost(host);
}

export async function requireCabinetRole(role: UserRole, loginNext = "/courses") {
  const session = await auth();
  if (!session?.user) {
    redirect(`/login?next=${encodeURIComponent(loginNext)}`);
  }

  if (session.user.role !== role) {
    redirect("/login?error=wrong_cabinet");
  }

  return session;
}

export async function requireCabinetFromHost() {
  const cabinet = await getCabinetFromHeaders();
  if (!cabinet) {
    throw new Error("Cabinet host not detected");
  }
  return requireCabinetRole(CABINET_ROLE[cabinet], "/courses");
}

export function wrongCabinetMessage(
  currentCabinet: Cabinet,
  userCabinet: Cabinet,
): { title: string; description: string; userCabinetUrl: string } {
  return {
    title: `Это ${cabinetLabel(currentCabinet)}`,
    description: `Ваш аккаунт относится к ${cabinetLabel(userCabinet)}. Войдите там.`,
    userCabinetUrl: cabinetLoginUrl(userCabinet),
  };
}

export function roleToCabinet(role: UserRole): Cabinet {
  return ROLE_CABINET[role];
}