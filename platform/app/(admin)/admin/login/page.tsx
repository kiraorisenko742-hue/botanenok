import { LoginPageContent } from "@/components/auth/LoginPageContent";

type PageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default function AdminLoginPage({ searchParams }: PageProps) {
  return (
    <LoginPageContent
      cabinet="admin"
      title="Вход администратора"
      expectedRole="ADMIN"
      searchParams={searchParams}
      defaultNext="/"
    />
  );
}