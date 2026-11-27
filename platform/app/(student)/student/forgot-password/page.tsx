import { AuthShell } from "@/components/auth/AuthShell";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Восстановление пароля"
      subtitle="В MVP восстановление через поддержку"
    >
      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        Напишите в поддержку с email, указанным при регистрации. Мы поможем восстановить
        доступ.
      </p>
      <p className="mt-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
        support@botanenok.ru
      </p>
      <a href="/login" className="mt-6 inline-block text-sm font-medium text-emerald-700 hover:underline">
        ← Вернуться ко входу
      </a>
    </AuthShell>
  );
}