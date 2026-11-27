import { redirect } from "next/navigation";

import { CabinetStub } from "@/components/CabinetStub";
import { auth } from "@/lib/auth";
import { CabinetHeader } from "@/components/auth/CabinetHeader";

export default async function AdminHomePage() {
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