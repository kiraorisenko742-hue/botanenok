import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Кабинет ученика — Ботанёнок",
};

export default function StudentCabinetLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-emerald-50/40 dark:bg-zinc-950">
      {children}
    </div>
  );
}