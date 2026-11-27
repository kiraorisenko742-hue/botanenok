import { LoginPageContent } from "@/components/auth/LoginPageContent";

type PageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default function StudentLoginPage({ searchParams }: PageProps) {
  return (
    <LoginPageContent
      cabinet="student"
      title="Вход"
      expectedRole="STUDENT"
      searchParams={searchParams}
      showRegisterLink
    />
  );
}