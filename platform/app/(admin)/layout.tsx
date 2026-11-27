import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Админка — Ботанёнок",
};

export default function AdminCabinetLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-violet-50/40 dark:bg-zinc-950">
      {children}
    </div>
  );
}