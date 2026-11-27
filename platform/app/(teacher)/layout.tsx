import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Кабинет преподавателя — Ботанёнок",
};

export default function TeacherCabinetLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-sky-50/40 dark:bg-zinc-950">
      {children}
    </div>
  );
}