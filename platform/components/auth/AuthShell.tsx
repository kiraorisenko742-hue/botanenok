import type { ReactNode } from "react";

type AuthShellProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
};

export function AuthShell({
  title,
  subtitle,
  backHref,
  backLabel = "На главную",
  children,
}: AuthShellProps) {
  return (
    <main className="flex flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        {backHref ? (
          <a
            href={backHref}
            className="mb-4 inline-block text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
          >
            ← {backLabel}
          </a>
        ) : null}
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        ) : null}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          {children}
        </div>
      </div>
    </main>
  );
}