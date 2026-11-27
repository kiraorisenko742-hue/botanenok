import { Suspense } from "react";

import { CabinetHeader } from "@/components/auth/CabinetHeader";
import { requireCabinetFromHost } from "@/lib/auth/cabinet-guards";
import { landingUrl } from "@/lib/landing";

async function StudentCoursesContent() {
  const session = await requireCabinetFromHost();
  const user = session.user;

  return (
    <>
      <CabinetHeader
        title="Мои курсы"
        userLabel={`${user.firstName} ${user.lastName} · №${user.publicId}`}
        nav={{ href: "/courses", label: "Мои курсы" }}
      />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <p className="text-lg font-medium text-zinc-900 dark:text-zinc-50">
          Здравствуйте, {user.firstName}!
        </p>
        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-zinc-600 dark:text-zinc-400">У вас пока нет курсов</p>
          <a
            href={landingUrl("/#pricing")}
            className="mt-6 inline-block rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700"
          >
            Выбрать тариф
          </a>
        </section>
      </main>
    </>
  );
}

export default function StudentCoursesPage() {
  return (
    <Suspense
      fallback={
        <p className="px-6 py-12 text-center text-sm text-zinc-500">Загрузка…</p>
      }
    >
      <StudentCoursesContent />
    </Suspense>
  );
}