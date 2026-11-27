import { redirect } from "next/navigation";

import { CabinetStub } from "@/components/CabinetStub";
import { CabinetHeader } from "@/components/auth/CabinetHeader";
import { auth } from "@/lib/auth";

export default async function TeacherHomePage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "TEACHER") {
    redirect("/login?error=wrong_cabinet");
  }

  return (
    <>
      <CabinetHeader
        title="Преподаватель"
        userLabel={`${session.user.firstName} ${session.user.lastName}`}
      />
    <CabinetStub
      title="Кабинет преподавателя"
      description="Заглушка этапа 1. Кабинет преподавателя появится позже."
      accentClass="border-l-4 border-l-sky-500"
    />
    </>
  );
}