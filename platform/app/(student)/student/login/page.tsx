import { LoginPanel } from "@/components/auth/LoginPanel";
import { handleLoginPageAccess } from "@/lib/auth/login-page";

type PageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function StudentLoginPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const access = await handleLoginPageAccess("STUDENT", params.next);

  return (
    <LoginPanel
      cabinet="student"
      title="Вход"
      showRegisterLink
      showWrongCabinet={params.error === "wrong_cabinet" || access.sessionConflict}
    />
  );
}