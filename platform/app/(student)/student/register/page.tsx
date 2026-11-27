import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { auth } from "@/lib/auth";
import { safeRelativeNextPath } from "@/lib/safe-next";

type PageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function StudentRegisterPage({ searchParams }: PageProps) {
  await connection();
  const params = await searchParams;
  const session = await auth();
  if (session?.user?.role === "STUDENT") {
    redirect(safeRelativeNextPath(params.next));
  }

  return (
    <AuthShell title="Регистрация" subtitle="Аккаунт ученика для оплаты и доступа к курсу">
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}