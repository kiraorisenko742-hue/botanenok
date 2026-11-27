import { CabinetHeader } from "@/components/auth/CabinetHeader";
import { requireCabinetFromHost } from "@/lib/auth/session";

export default async function StudentCoursesPage() {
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
        <p className="text-zinc-600 dark:text-zinc-400">
          Заглушка до этапа 5. Здесь появятся купленные курсы после оплаты.
        </p>
      </main>
    </>
  );
}