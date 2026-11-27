import { Suspense } from "react";

import { LoginPanel } from "@/components/auth/LoginPanel";
import { handleLoginPageAccess } from "@/lib/auth/login-page";

type PageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const access = await handleLoginPageAccess("ADMIN", params.next ?? "/");

  return (
    <LoginPanel
      cabinet="admin"
      title="Вход администратора"
      showWrongCabinet={params.error === "wrong_cabinet" || access.sessionConflict}
    />
  );
}