"use client";

import { useActionState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

import {
  registerStudent,
  type RegisterStudentState,
} from "@/lib/actions/register-student";
import { safeRelativeNextPath } from "@/lib/safe-next";

const initialState: RegisterStudentState = { ok: false };

export function RegisterForm() {
  const searchParams = useSearchParams();
  const next = safeRelativeNextPath(searchParams.get("next"), "/courses");
  const [state, formAction, pending] = useActionState(registerStudent, initialState);

  useEffect(() => {
    if (!state.ok) return;

    const emailInput = document.querySelector<HTMLInputElement>('input[name="email"]');
    const passwordInput = document.querySelector<HTMLInputElement>('input[name="password"]');
    const email = emailInput?.value ?? "";
    const password = passwordInput?.value ?? "";

    void signIn("credentials", { email, password, redirect: false }).then((result) => {
      if (!result?.error) {
        window.location.href = next;
      }
    });
  }, [state.ok, next]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {state.message ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Имя</span>
          <input name="firstName" required className="auth-input" />
          <FieldError messages={state.fieldErrors?.firstName} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Фамилия</span>
          <input name="lastName" required className="auth-input" />
          <FieldError messages={state.fieldErrors?.lastName} />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Email</span>
        <input name="email" type="email" autoComplete="email" required className="auth-input" />
        <FieldError messages={state.fieldErrors?.email} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Телефон (необязательно)</span>
        <input name="phone" type="tel" autoComplete="tel" className="auth-input" />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Пароль</span>
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="auth-input"
        />
        <FieldError messages={state.fieldErrors?.password} />
      </label>

      <label className="flex items-start gap-2 text-sm leading-snug text-zinc-700 dark:text-zinc-300">
        <input name="consent" type="checkbox" required className="mt-1" />
        <span>
          Согласен на{" "}
          <a href="#" className="text-emerald-700 underline">
            обработку персональных данных
          </a>{" "}
          и принимаю{" "}
          <a href="#" className="text-emerald-700 underline">
            оферту
          </a>
        </span>
      </label>
      <FieldError messages={state.fieldErrors?.consent} />

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-lg bg-emerald-600 px-4 py-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        {pending ? "Создаём аккаунт…" : "Зарегистрироваться"}
      </button>

      <p className="text-center text-sm text-zinc-600">
        Уже есть аккаунт?{" "}
        <a href="/login" className="font-medium text-emerald-700 hover:underline">
          Войти
        </a>
      </p>
    </form>
  );
}

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <span className="text-xs text-red-600">{messages[0]}</span>;
}