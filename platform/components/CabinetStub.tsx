type CabinetStubProps = {
  title: string;
  description: string;
  accentClass: string;
};

export function CabinetStub({ title, description, accentClass }: CabinetStubProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div
        className={`w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${accentClass}`}
      >
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          Ботанёнок
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>
    </main>
  );
}