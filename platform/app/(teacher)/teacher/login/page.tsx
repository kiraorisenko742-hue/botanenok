import { LoginPageContent } from "@/components/auth/LoginPageContent";

type PageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default function TeacherLoginPage({ searchParams }: PageProps) {
  return (
    <LoginPageContent
      cabinet="teacher"
      title="Вход для преподавателя"
      expectedRole="TEACHER"
      searchParams={searchParams}
      defaultNext="/"
    />
  );
}