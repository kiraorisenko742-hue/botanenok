import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { auth } from "@/lib/auth";
import { landingUrl } from "@/lib/landing";
import { safeRelativeNextPath } from "@/lib/safe-next";

type PageProps = {
  searchParams: Promise<{ next?: string }>;
};

async function RegisterPageContent({ searchParams }: PageProps) {
  await connection();
  const params = await searchParams;
  const session = await auth();
  if (session?.user?.role === "STUDENT") {
    redirect(safeRelativeNextPath(params.next));
  }

  return (
    <AuthShell
      title="Регистрация"
      subtitle="Аккаунт ученика для оплаты и доступа к курсу"
      backHref={landingUrl()}
      backLabel="На лендинг"
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}

export default function StudentRegisterPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <p className="px-6 py-12 text-center text-sm text-zinc-500">Загрузка…</p>
      }
    >
      <RegisterPageContent searchParams={searchParams} />
    </Suspense>
  );
}