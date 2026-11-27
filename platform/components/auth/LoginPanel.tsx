import { Suspense } from "react";

import type { Cabinet } from "@/lib/cabinet";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

type LoginPanelProps = {
  cabinet: Cabinet;
  title: string;
  showRegisterLink?: boolean;
  showWrongCabinet?: boolean;
  backHref?: string;
  backLabel?: string;
};

export function LoginPanel({
  cabinet,
  title,
  showRegisterLink,
  showWrongCabinet,
  backHref,
  backLabel,
}: LoginPanelProps) {
  return (
    <AuthShell
      title={title}
      subtitle="Вход по email и паролю"
      backHref={backHref}
      backLabel={backLabel}
    >
      <Suspense fallback={<p className="text-sm text-zinc-500">Загрузка…</p>}>
        <LoginForm
          cabinet={cabinet}
          showRegisterLink={showRegisterLink}
          initialWrongCabinet={showWrongCabinet}
        />
      </Suspense>
    </AuthShell>
  );
}