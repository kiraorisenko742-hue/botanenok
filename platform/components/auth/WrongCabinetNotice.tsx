import { cabinetLabel, type Cabinet } from "@/lib/cabinet";
import { cabinetLoginUrl } from "@/lib/urls";

type WrongCabinetNoticeProps = {
  currentCabinet: Cabinet;
};

/** Сообщение при попытке войти на чужой поддомен (роль не совпала). */
export function WrongCabinetNotice({ currentCabinet }: WrongCabinetNoticeProps) {
  const studentLogin = cabinetLoginUrl("student");

  return (
    <div
      className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100"
      role="status"
    >
      <p className="font-medium">Это {cabinetLabel(currentCabinet)}</p>
      <p className="mt-1">
        Похоже, ваш аккаунт относится к другому кабинету. Перейдите ко входу ученика или
        используйте адрес своей роли.
      </p>
      {currentCabinet !== "student" ? (
        <a
          href={studentLogin}
          className="mt-2 inline-block font-medium text-emerald-800 underline dark:text-emerald-300"
        >
          Вход для учеников
        </a>
      ) : null}
    </div>
  );
}