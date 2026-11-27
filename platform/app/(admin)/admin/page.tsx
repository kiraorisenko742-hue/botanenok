import { Suspense } from "react";
import { redirect } from "next/navigation";

import { CabinetStub } from "@/components/CabinetStub";
import { auth } from "@/lib/auth";
import { CabinetHeader } from "@/components/auth/CabinetHeader";

async function AdminHomeContent() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/login?error=wrong_cabinet");
  }

  return (
    <>
      <CabinetHeader
        title="Администрирование"
        userLabel={`${session.user.firstName} ${session.user.lastName}`}
      />
      <CabinetStub
        title="Кабинет администратора"
        description="Заглушка этапа 1. Здесь будут поиск учеников, заказы и журнал действий."
        accentClass="border-l-4 border-l-violet-500"
      />
    </>
  );
}

export default function AdminHomePage() {
  return (
    <Suspense
      fallback={
        <p className="px-6 py-12 text-center text-sm text-zinc-500">Загрузка…</p>
      }
    >
      <AdminHomeContent />
    </Suspense>
  );
}