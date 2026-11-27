import Link from "next/link";
import { redirect } from "next/navigation";

import { CabinetStub } from "@/components/CabinetStub";
import { auth } from "@/lib/auth";

export default async function StudentHomePage() {
  const session = await auth();
  if (session?.user?.role === "STUDENT") {
    redirect("/courses");
  }

  return (
    <div className="flex flex-1 flex-col">
      <CabinetStub
        title="Кабинет ученика"
        description="Войдите или зарегистрируйтесь, чтобы оформить курс и открыть «Мои курсы»."
        accentClass="border-l-4 border-l-emerald-500"
      />
      <div className="mx-auto -mt-6 flex w-full max-w-lg flex-col gap-3 px-6 pb-12 sm:flex-row sm:justify-center">
        <Link
          href="/login"
          className="rounded-lg border border-emerald-600 px-5 py-3 text-center font-medium text-emerald-800 hover:bg-emerald-50"
        >
          Вход
        </Link>
        <Link
          href="/register"
          className="rounded-lg bg-emerald-600 px-5 py-3 text-center font-medium text-white hover:bg-emerald-700"
        >
          Регистрация
        </Link>
      </div>
    </div>
  );
}