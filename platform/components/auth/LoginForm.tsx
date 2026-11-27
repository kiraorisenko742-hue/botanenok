"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";

import { WrongCabinetNotice } from "@/components/auth/WrongCabinetNotice";
import { loginStudent, type LoginStudentState } from "@/lib/actions/login-student";
import { AUTH_ERROR } from "@/lib/auth/types";
import type { Cabinet } from "@/lib/cabinet";
import { safeRelativeNextPath } from "@/lib/safe-next";

type LoginFormProps = {
  cabinet: Cabinet;
  showRegisterLink?: boolean;
  initialWrongCabinet?: boolean;
};

const initialState: LoginStudentState = { ok: false };

function loginErrorMessage(code: string | null | undefined): string | null {
  switch (code) {
    case AUTH_ERROR.INVALID:
      return "Неверный email или пароль";
    case AUTH_ERROR.WRONG_CABINET:
      return "Неверный email или пароль";
    case AUTH_ERROR.RATE_LIMIT:
      return "Слишком много попыток. Подождите и попробуйте снова.";
    case "wrong_session":
      return "Вы вошли под другой ролью. Выйдите и войдите снова.";
    case "cabinet_not_ready":
      return "Вход в этот кабинет на этом этапе недоступен";
    default:
      return code ? "Не удалось войти. Попробуйте снова." : null;
  }
}

export function LoginForm({
  cabinet,
  showRegisterLink = false,
  initialWrongCabinet = false,
}: LoginFormProps) {
  const searchParams = useSearchParams();
  const next = safeRelativeNextPath(searchParams.get("next"));
  const [state, formAction, pending] = useActionState(loginStudent, initialState);

  const wrongCabinet =
    initialWrongCabinet ||
    searchParams.get("error") === AUTH_ERROR.WRONG_CABINET ||
    state.error === AUTH_ERROR.WRONG_CABINET;

  const error =
    wrongCabinet && state.error === AUTH_ERROR.WRONG_CABINET
      ? null
      : loginErrorMessage(
          state.error ??
            (searchParams.get("error") === AUTH_ERROR.WRONG_CABINET
              ? null
              : searchParams.get("error")),
        );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      {wrongCabinet ? <WrongCabinetNotice currentCabinet={cabinet} /> : null}
      {error ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none ring-emerald-500 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">Пароль</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none ring-emerald-500 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-lg bg-emerald-600 px-4 py-3 text-base font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
      >
        {pending ? "Входим…" : "Войти"}
      </button>

      <div className="flex flex-col gap-2 text-center text-sm text-zinc-600 dark:text-zinc-400">
        {showRegisterLink ? (
          <a href="/register" className="font-medium text-emerald-700 hover:underline dark:text-emerald-400">
            Регистрация
          </a>
        ) : null}
        <a href="/forgot-password" className="hover:underline">
          Забыли пароль?
        </a>
      </div>
    </form>
  );
}