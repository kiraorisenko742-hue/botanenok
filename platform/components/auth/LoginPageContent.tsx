import { Suspense } from "react";
import type { UserRole } from "@prisma/client";

import { LoginPanel } from "@/components/auth/LoginPanel";
import { handleLoginPageAccess } from "@/lib/auth/login-page";
import type { Cabinet } from "@/lib/cabinet";
import { landingUrl } from "@/lib/landing";

type LoginSearchParams = Promise<{ next?: string; error?: string }>;

type LoginPageContentProps = {
  cabinet: Cabinet;
  title: string;
  expectedRole: UserRole;
  searchParams: LoginSearchParams;
  showRegisterLink?: boolean;
  defaultNext?: string;
};

async function LoginPageResolved({
  cabinet,
  title,
  expectedRole,
  searchParams,
  showRegisterLink,
  defaultNext = "/courses",
}: LoginPageContentProps) {
  const params = await searchParams;
  const access = await handleLoginPageAccess(
    expectedRole,
    params.next ?? defaultNext,
  );

  return (
    <LoginPanel
      cabinet={cabinet}
      title={title}
      showRegisterLink={showRegisterLink}
      showWrongCabinet={
        params.error === "wrong_cabinet" || access.sessionConflict
      }
      backHref={cabinet === "student" ? landingUrl() : undefined}
      backLabel="На лендинг"
    />
  );
}

export function LoginPageContent(props: LoginPageContentProps) {
  return (
    <Suspense
      fallback={
        <p className="px-6 py-12 text-center text-sm text-zinc-500">Загрузка…</p>
      }
    >
      <LoginPageResolved {...props} />
    </Suspense>
  );
}