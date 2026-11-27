import { connection } from "next/server";
import { redirect } from "next/navigation";
import type { UserRole } from "@prisma/client";

import { auth } from "@/lib/auth";
import { ROLE_CABINET } from "@/lib/cabinet";
import { safeRelativeNextPath } from "@/lib/safe-next";

/** Если уже вошли с нужной ролью — уводим на next или /courses. */
export async function handleLoginPageAccess(
  expectedRole: UserRole,
  nextParam: string | null | undefined,
) {
  await connection();
  const session = await auth();
  if (!session?.user) {
    return { sessionConflict: false as const };
  }

  if (session.user.role === expectedRole) {
    redirect(safeRelativeNextPath(nextParam));
  }

  return {
    sessionConflict: true as const,
    userRole: session.user.role,
    userCabinet: ROLE_CABINET[session.user.role],
  };
}