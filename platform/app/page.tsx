const LANDING_URL = process.env.LANDING_URL ?? "http://localhost:8443";

const DEV_URLS = [
  { label: "Лендинг (главный домен, вход с шапки)", href: LANDING_URL },
  { label: "Кабинет ученика", href: "http://student.localhost:3000" },
  { label: "Кабинет преподавателя", href: "http://teacher.localhost:3000" },
  { label: "Кабинет администратора", href: "http://admin.localhost:3000" },
] as const;

export default function DevEntryPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-8 px-6 py-16">
      <div>
        <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          Ботанёнок — приложение
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          Откройте кабинет по поддомену{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-900">
            *.localhost
          </code>
          . На этом адресе (без поддомена) — только подсказка для разработки.
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {DEV_URLS.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="block rounded-xl border border-zinc-200 bg-white px-5 py-4 font-medium text-emerald-700 shadow-sm transition hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-emerald-400"
            >
              {item.label}
              <span className="mt-1 block text-sm font-normal text-zinc-500">
                {item.href}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-zinc-500">
        Подробнее: <code className="text-zinc-700 dark:text-zinc-300">docs/SPEC.md</code> и{" "}
        <code className="text-zinc-700 dark:text-zinc-300">README.md</code>.
      </p>
    </main>
  );
}