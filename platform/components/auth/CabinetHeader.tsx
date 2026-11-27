import Link from "next/link";
import { signOut } from "@/lib/auth";

type CabinetHeaderProps = {
  title: string;
  userLabel: string;
  nav?: { href: string; label: string };
};

export async function CabinetHeader({ title, userLabel, nav }: CabinetHeaderProps) {
  return (
    <header className="border-b border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Ботанёнок</p>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-zinc-600 sm:inline dark:text-zinc-400">{userLabel}</span>
          {nav ? (
            <Link href={nav.href} className="text-emerald-700 hover:underline dark:text-emerald-400">
              {nav.label}
            </Link>
          ) : null}
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="rounded-lg border border-zinc-300 px-3 py-1.5 text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Выйти
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}