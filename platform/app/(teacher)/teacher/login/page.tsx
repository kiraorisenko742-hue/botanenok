import { Suspense } from "react";

import { LoginPanel } from "@/components/auth/LoginPanel";
import { handleLoginPageAccess } from "@/lib/auth/login-page";

type PageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function TeacherLoginPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const access = await handleLoginPageAccess("TEACHER", params.next ?? "/");

  return (
    <LoginPanel
      cabinet="teacher"
      title="Вход для преподавателя"
      showWrongCabinet={params.error === "wrong_cabinet" || access.sessionConflict}
    />
  );
}