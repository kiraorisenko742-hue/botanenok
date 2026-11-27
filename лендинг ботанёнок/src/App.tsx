import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Compass,
  Gamepad2,
  Info,
  Lightbulb,
  Menu,
  MessageCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
} from "lucide-react";
import {
  CONTACTS,
  FAQS,
  FEATURES,
  HERO,
  LESSON,
  LEVELS,
  LINKS,
  MEDIA,
  NAV,
  PROBLEM,
  SOLVE,
  TARIFFS,
  TUTORS,
} from "./content";
import { FormEvent, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from "react";

const icons = [Target, Compass, MessageCircle, CircleHelp, Trophy, Award];

function scrollToId(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const map: Record<string, string> = {
      problem: "about",
      solve: "about",
      structure: "about",
      tutor: "about",
      lesson: "lesson",
      features: "lesson",
      pricing: "pricing",
      faq: "faq",
      footer: "footer",
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(map[visible.target.id] ?? active);
      },
      { rootMargin: "-20% 0px -65%", threshold: [0, 0.2] },
    );
    Object.keys(map).forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between rounded-[24px] bg-[#F1FFF7]/95 px-4 shadow-[0_8px_24px_rgba(27,43,34,.16)] backdrop-blur md:px-6">
        <a href="#hero" aria-label="Ботанёнок — на главную" className="shrink-0">
          <img src={MEDIA.logo} alt="Ботанёнок" className="h-10 w-auto object-contain" />
        </a>
        <nav aria-label="Основная навигация" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className={`rounded-full px-4 py-3 text-sm font-semibold transition-colors ${
                active === item.key ? "bg-[#D5FFE6] text-[#2D8F53]" : "hover:bg-[#D5FFE6]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={LINKS.login}
            className="hidden h-11 items-center rounded-full border-2 border-[#2D8F53] px-4 text-sm font-semibold text-[#2D8F53] transition-colors hover:bg-[#D5FFE6] sm:inline-flex md:px-5"
          >
            Вход
          </a>
          <a href="#buy" className="button-primary h-11 px-4 text-sm md:px-6">
            Записаться
          </a>
          <a
            href={LINKS.login}
            className="inline-flex h-11 items-center rounded-full border-2 border-[#2D8F53] px-3 text-xs font-semibold text-[#2D8F53] sm:hidden"
          >
            Вход
          </a>
          <button
            className="icon-button lg:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          aria-label="Мобильная навигация"
          className="mx-auto mt-2 grid max-w-[1200px] rounded-[24px] bg-[#F1FFF7] p-3 shadow-xl lg:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-semibold hover:bg-[#D5FFE6]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={LINKS.login}
            onClick={() => setOpen(false)}
            className="rounded-2xl px-4 py-3 font-semibold text-[#2D8F53] hover:bg-[#D5FFE6]"
          >
            Вход
          </a>
        </nav>
      )}
    </header>
  );
}

function LazyVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="media-fallback">
        <Play />
        <span>Видео временно недоступно</span>
      </div>
    );
  }
  return (
    <div className="relative aspect-video h-full w-full overflow-hidden rounded-[24px] bg-[#D5FFE6]">
      {playing ? (
        <iframe
          src={`${src}?autoplay=1`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="h-full w-full"
          onError={() => setFailed(true)}
        />
      ) : (
        <button
          type="button"
          aria-label={label}
          onClick={() => setPlaying(true)}
          className="group relative h-full w-full"
        >
          <img
            src={poster}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setFailed(true)}
          />
          <span className="absolute inset-0 bg-[#1B2B22]/20" />
          <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#FF754B] shadow-xl transition-transform group-hover:scale-105">
            <Play className="ml-1 size-9 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="section-shell pt-28">
      <div className="section-card relative grid min-h-[650px] items-center gap-10 overflow-visible lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative z-10">
          <p className="mb-7 text-lg font-light md:text-2xl">{HERO.eyebrow}</p>
          <h1 className="max-w-[620px]">
            <span className="block text-[#1B2B22]">{HERO.titleDark}</span>
            <span className="text-[#2D8F53]">{HERO.titleAccent}</span>
          </h1>
          <p className="mt-7 max-w-[470px] text-lg leading-relaxed md:text-xl">{HERO.text}</p>
          <a href="#buy" className="button-primary mt-9 px-8">
            {HERO.primary}
          </a>
        </div>
        <div className="relative min-h-[280px] lg:min-h-[430px]">
          <LazyVideo src={MEDIA.heroVideo} poster={MEDIA.heroPoster} label={HERO.lesson} />
          <a
            href="#lesson"
            className="absolute -right-2 -top-10 flex size-36 rotate-6 flex-col items-center justify-center rounded-full bg-[#FF754B] p-4 text-center text-xs font-bold leading-tight shadow-xl transition-transform hover:rotate-0 md:-right-7 md:-top-16 md:size-44 md:text-sm"
          >
            <Play className="mb-2 size-9 fill-current" />
            {HERO.lesson}
          </a>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="section-shell">
      <div className="section-card">
        <h2 className="max-w-[850px]">{PROBLEM.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-16">
          {PROBLEM.columns.map((text) => (
            <p key={text} className="max-w-[52ch] text-lg leading-relaxed">
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solve() {
  const [active, setActive] = useState(0);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    setActive((active + direction + SOLVE.tabs.length) % SOLVE.tabs.length);
  };
  return (
    <section id="solve" className="section-shell">
      <div className="rounded-[24px] bg-[#FF754B] p-5 md:rounded-[32px] md:p-12">
        <h2 className="max-w-[900px]">{SOLVE.title}</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-[330px_1fr]">
          <div
            role="tablist"
            aria-label="Как мы помогаем"
            onKeyDown={onKeyDown}
            className="flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:overflow-visible"
          >
            {SOLVE.tabs.map(([label], index) => (
              <button
                key={label}
                role="tab"
                aria-selected={active === index}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                className={`flex min-w-[255px] snap-start items-center gap-3 rounded-[20px] border-2 p-3 text-left font-bold transition-colors lg:min-w-0 ${
                  active === index ? "border-[#D76441] bg-white" : "border-transparent bg-[#FFF3F1]"
                }`}
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full ${active === index ? "bg-[#8AF0B2]" : "bg-[#FFAF96]"}`}
                >
                  {index + 1}
                </span>
                {label}
              </button>
            ))}
          </div>
          <div className="relative min-h-[390px] overflow-hidden rounded-[28px] bg-[#D5FFE6] md:min-h-[560px]">
            <img
              key={active}
              src={MEDIA.gameField}
              alt="Игровое поле курса Ботанёнок"
              className="h-full min-h-[390px] w-full animate-[fade_.2s_ease] object-cover md:min-h-[560px]"
              loading="lazy"
            />
            <p className="absolute inset-x-4 bottom-4 max-w-[650px] rounded-[20px] bg-[#8AF0B2] p-4 text-base font-bold shadow-xl md:inset-x-auto md:bottom-6 md:left-6 md:p-6 md:text-xl">
              {SOLVE.tabs[active][1]}
            </p>
          </div>
        </div>
        <div className="mt-8 text-center">
          <a href="#buy" className="button-dark w-full max-w-[420px]">
            {SOLVE.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

function Structure() {
  const levelIcons = [Target, BookOpen, Lightbulb, Gamepad2, Trophy];
  return (
    <section id="structure" className="section-shell">
      <div className="section-card">
        <h2>Ещё раз. Что это за курс?</h2>
        <div className="relative mt-10 space-y-4 before:absolute before:bottom-10 before:left-7 before:top-10 before:border-l-2 before:border-dashed before:border-[#FFAF96] md:before:left-20">
          {LEVELS.map(([level, title, text], index) => {
            const Icon = levelIcons[index];
            return (
              <article
                key={level}
                className={`relative grid gap-4 rounded-[24px] p-5 shadow-[0_8px_24px_rgba(45,143,83,.15)] md:grid-cols-[120px_1fr] md:p-7 ${index % 2 ? "bg-[#FFF3F1]" : "bg-[#F1FFF7]"}`}
              >
                <div className="relative z-10 flex items-center gap-3 md:flex-col md:justify-center">
                  <span className="grid size-14 place-items-center rounded-full bg-[#8AF0B2]">
                    <Icon />
                  </span>
                  <span className="rounded-full bg-[#8AF0B2] px-3 py-1 text-sm font-bold">
                    {level}
                  </span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p className="mt-2 max-w-[75ch] leading-relaxed">{text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Tutor() {
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const change = (direction: number) =>
    setActive((active + direction + TUTORS.length) % TUTORS.length);
  const onPointerUp = (event: PointerEvent) => {
    const delta = event.clientX - startX.current;
    if (Math.abs(delta) > 45) change(delta < 0 ? 1 : -1);
  };
  const tutor = TUTORS[active];
  return (
    <section id="tutor" className="section-shell">
      <div className="section-card">
        <div className="flex items-end justify-between gap-4">
          <h2>Твои преподаватели</h2>
          <div className="flex gap-2">
            <button
              className="icon-button"
              aria-label="Предыдущий преподаватель"
              onClick={() => change(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="icon-button"
              aria-label="Следующий преподаватель"
              onClick={() => change(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <article
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") change(-1);
            if (event.key === "ArrowRight") change(1);
          }}
          onPointerDown={(event) => (startX.current = event.clientX)}
          onPointerUp={onPointerUp}
          className="mt-9 grid overflow-hidden rounded-[28px] border-[6px] border-[#FFAF96] bg-[#FFF3F1] p-4 md:p-7 lg:grid-cols-[.78fr_1.22fr] lg:gap-9"
        >
          <div className="overflow-hidden rounded-[24px] bg-[#D5FFE6]">
            <img
              src={MEDIA.tutorPhotos[active]}
              alt={`${tutor.name}, ${tutor.role}`}
              className="h-full max-h-[660px] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div className="py-5">
            <span className="inline-block rounded-full bg-[#8AF0B2] px-4 py-2 text-sm font-bold">
              {tutor.role}
            </span>
            <h3 className="mt-4 text-3xl">{tutor.name}</h3>
            <p className="mt-3 leading-relaxed">{tutor.credentials}</p>
            <div className="mt-5 rounded-[20px] bg-[#F1FFF7] p-4">
              <p className="text-sm font-bold uppercase tracking-wide text-[#2D8F53]">
                Суперспособность
              </p>
              <p className="mt-2 leading-relaxed">{tutor.superpower}</p>
            </div>
            <h3 className="mt-7 flex items-center gap-2">
              <ShieldCheck /> Навыки
            </h3>
            <div className="mt-4 space-y-5">
              {tutor.skills.map(([name, value, description], skillIndex) => (
                <div key={name}>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold">
                    <span>{name}</span>
                    <span>Уровень {value}/100</span>
                  </div>
                  <div
                    className="h-3 overflow-hidden rounded-full bg-[#D5FFE6]"
                    style={
                      active === 0 && skillIndex === 1
                        ? { width: "506px", maxWidth: "100%", height: "12px" }
                        : undefined
                    }
                  >
                    <div
                      className="h-full animate-[grow_.7s_ease] rounded-full bg-[#8AF0B2]"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                  <p className="mt-1 text-sm">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
        <div className="mt-5 flex justify-center gap-2">
          {TUTORS.map((_, index) => (
            <button
              key={index}
              aria-label={`Показать преподавателя ${index + 1}`}
              onClick={() => setActive(index)}
              className={`size-3 rounded-full ${active === index ? "bg-[#FF754B]" : "bg-[#FFAF96]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function normalizeAnswer(value: string) {
  return value.toLowerCase().replace(/[₽\s]/g, "").replace(",", ".");
}

function DemoLesson() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("");
  const [hint, setHint] = useState(false);
  const [solution, setSolution] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<number | null>(null);

  const go = (next: number) => {
    setStep(next);
    setAnswer("");
    setStatus("");
    setSolution(false);
    setDiagnosing(false);
    setDiagnosis(null);
  };
  const reset = () => {
    setAttempts(0);
    setHint(false);
    go(0);
  };
  const check = (event: FormEvent) => {
    event.preventDefault();
    const expected = step === 1 ? LESSON.taskAnswer : LESSON.homeworkAnswer;
    if (normalizeAnswer(answer) === expected) {
      setStatus("Верно!");
      window.setTimeout(() => go(step + 1), 700);
      return;
    }
    if (step === 1) {
      setStatus("Не совсем. Попробуй ещё раз или посмотри разбор");
    } else {
      setAttempts((value) => value + 1);
      setStatus("Давай разберёмся, где возникла сложность");
    }
  };

  return (
    <section id="lesson" className="section-shell">
      <div className="section-card">
        <h2 className="text-center">{LESSON.title}</h2>
        <div className="mx-auto mt-9 max-w-[880px] rounded-[28px] bg-[#D5FFE6] p-5 shadow-[0_8px_24px_rgba(45,143,83,.15)] md:p-8">
          <ol className="mb-8 grid grid-cols-4 gap-2">
            {LESSON.steps.map((label, index) => (
              <li key={label} className="text-center">
                <span
                  className={`mx-auto grid size-9 place-items-center rounded-full font-bold ${index < step ? "bg-[#8AF0B2]" : index === step ? "bg-[#FF754B]" : "bg-[#F1FFF7]"}`}
                >
                  {index < step ? <Check className="size-5" /> : index + 1}
                </span>
                <span className="mt-2 hidden text-xs font-bold sm:block">{label}</span>
              </li>
            ))}
          </ol>

          {step === 0 && (
            <div>
              <div className="relative">
                <LazyVideo
                  src={MEDIA.lessonVideo}
                  poster={MEDIA.lessonPoster}
                  label="Смотреть урок о процентах"
                />
                <button
                  onClick={() => setHint(true)}
                  className="absolute bottom-3 left-3 flex min-h-11 items-center gap-2 rounded-full bg-[#8AF0B2] px-4 font-bold shadow-lg"
                >
                  <Lightbulb className="size-5" /> Подсказка
                </button>
              </div>
              <h3 className="mt-6">{LESSON.topic}</h3>
              <p className="mt-2">{LESSON.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button className="button-primary" onClick={() => go(1)}>
                  Дальше
                </button>
                <button className="text-link" onClick={() => go(1)}>
                  Я уже знаю тему, к задаче
                </button>
              </div>
            </div>
          )}

          {(step === 1 || step === 2) && (
            <form onSubmit={check}>
              <p className="text-sm font-bold uppercase tracking-wide text-[#2D8F53]">
                {step === 1 ? "Самостоятельная задача" : "Закрепим знания"}
              </p>
              <h3 className="mt-3">{step === 1 ? LESSON.task : LESSON.homework}</h3>
              <label className="mt-6 block font-bold" htmlFor="lesson-answer">
                Твой ответ
              </label>
              <input
                id="lesson-answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                inputMode="decimal"
                placeholder="Введи число"
                className="mt-2 h-14 w-full rounded-2xl border-2 border-[#2D8F53] bg-[#F1FFF7] px-4 outline-none focus:ring-4 focus:ring-[#8AF0B2]"
              />
              {status && (
                <p role="status" className="mt-3 font-bold">
                  {status}
                </p>
              )}
              {solution && (
                <p className="mt-4 rounded-2xl bg-[#FFF3F1] p-4">{LESSON.taskSolution}</p>
              )}
              {diagnosing && (
                <div className="mt-5 rounded-2xl bg-[#F1FFF7] p-4">
                  <p className="font-bold">Что вызвало затруднение?</p>
                  <div className="mt-3 grid gap-2">
                    {LESSON.diagnosis.map(([label], index) => (
                      <button
                        type="button"
                        key={label}
                        onClick={() => setDiagnosis(index)}
                        className="min-h-11 rounded-xl border-2 border-[#FFAF96] p-3 text-left font-medium hover:bg-[#FFF3F1]"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {diagnosis !== null && (
                    <div className="mt-4 rounded-xl bg-[#8AF0B2] p-4">
                      <p>{LESSON.diagnosis[diagnosis][1]}</p>
                      <button
                        type="button"
                        className="button-dark mt-4"
                        onClick={() => {
                          setAnswer("");
                          setStatus("");
                          setDiagnosing(false);
                          setDiagnosis(null);
                        }}
                      >
                        Попробовать снова
                      </button>
                    </div>
                  )}
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="button-primary" type="submit">
                  Проверить
                </button>
                {step === 1 && !solution && (
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setSolution(true)}
                  >
                    Посмотреть разбор
                  </button>
                )}
                {step === 1 && solution && (
                  <button type="button" className="button-secondary" onClick={() => go(2)}>
                    Дальше
                  </button>
                )}
                {step === 2 && status && !diagnosing && (
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setDiagnosing(true)}
                  >
                    Найти причину
                  </button>
                )}
                {step === 2 && attempts >= 2 && (
                  <button type="button" className="button-secondary" onClick={() => go(3)}>
                    Показать решение
                  </button>
                )}
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="relative overflow-hidden rounded-[24px] bg-[#F1FFF7] p-6 text-center md:p-10">
              <Sparkles className="mx-auto size-12 text-[#FF754B]" />
              <h3 className="mt-3 text-3xl">Урок пройден!</h3>
              <p className="mt-4 text-5xl font-extrabold text-[#2D8F53]">+30</p>
              <p className="mt-2 font-bold">Баланс: {LESSON.balanceAfter} баллов</p>
              <div className="mx-auto mt-6 max-w-lg">
                <div className="h-4 overflow-hidden rounded-full bg-[#D5FFE6]">
                  <div
                    className="h-full animate-[reward_.8s_ease] rounded-full bg-[#8AF0B2]"
                    style={{ width: `${(LESSON.balanceAfter / LESSON.rewardAt) * 100}%` }}
                  />
                </div>
                <p className="mt-2">
                  До следующей награды осталось: {LESSON.rewardAt - LESSON.balanceAfter} баллов
                </p>
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <a href="#features" className="button-primary">
                  Продолжить приключение
                </a>
                <button className="text-link flex items-center gap-2" onClick={reset}>
                  <RotateCcw className="size-4" /> Пройти ещё раз
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {hint && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-[#1B2B22]/50 p-4"
          onMouseDown={() => setHint(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Подсказка"
            onMouseDown={(e) => e.stopPropagation()}
            className="relative max-w-md rounded-[24px] bg-[#F1FFF7] p-7 shadow-2xl"
          >
            <button
              onClick={() => setHint(false)}
              aria-label="Закрыть подсказку"
              className="icon-button absolute right-3 top-3"
            >
              <X />
            </button>
            <Lightbulb className="size-10 text-[#2D8F53]" />
            <p className="mt-4 pr-6 text-lg font-bold">{LESSON.hint}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function Features() {
  const [start, setStart] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);
  const [modal, setModal] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  const touch = useRef(0);

  useEffect(() => {
    if (modal === null) return;
    dialog.current?.focus();
    const close = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [modal]);
  useEffect(() => {
    if (modal === null) lastTrigger.current?.focus();
  }, [modal]);
  useEffect(() => {
    const update = () => {
      const count = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      setVisibleCards(count);
      setStart((value) => Math.min(value, FEATURES.length - count));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const move = (direction: number) =>
    setStart((value) => Math.max(0, Math.min(FEATURES.length - visibleCards, value + direction)));
  return (
    <section id="features" className="section-shell">
      <div className="section-card overflow-hidden">
        <div className="flex items-end justify-between gap-4">
          <h2>Фишки курса</h2>
          <div className="flex gap-2">
            <button className="icon-button" aria-label="Предыдущие фишки" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button className="icon-button" aria-label="Следующие фишки" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          className="feature-window mt-9"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
          onPointerDown={(e) => (touch.current = e.clientX)}
          onPointerUp={(e) => {
            if (Math.abs(e.clientX - touch.current) > 45) move(e.clientX < touch.current ? 1 : -1);
          }}
        >
          <div
            className="feature-track"
            style={{ transform: `translateX(calc(-${start} * (100% + 16px) / var(--cards)))` }}
          >
            {FEATURES.map(([title, short], index) => {
              const Icon = icons[index];
              return (
                <article key={title} className="feature-card">
                  <span className="grid size-14 place-items-center rounded-full bg-[#8AF0B2]">
                    <Icon />
                  </span>
                  <button
                    ref={(node) => {
                      if (modal === index) lastTrigger.current = node;
                    }}
                    onClick={(event) => {
                      lastTrigger.current = event.currentTarget;
                      setModal(index);
                    }}
                    className="icon-button absolute right-4 top-4"
                    aria-label={`Подробнее: ${title}`}
                  >
                    <Info />
                  </button>
                  <h3 className="mt-6">{title}</h3>
                  <p className="mt-2">{short}</p>
                </article>
              );
            })}
          </div>
        </div>
        <p className="mt-8 rounded-[24px] bg-[#FF754B] p-6 text-center text-lg font-bold md:text-2xl">
          Высокие баллы — не загадка. Это система, которая работает на твой результат
        </p>
      </div>
      {modal !== null && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-[#1B2B22]/60 p-4"
          onMouseDown={() => setModal(null)}
        >
          <div
            ref={dialog}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="feature-title"
            onMouseDown={(e) => e.stopPropagation()}
            className="relative max-w-lg rounded-[24px] bg-[#F1FFF7] p-7 shadow-2xl outline-none"
          >
            <button
              className="icon-button absolute right-3 top-3"
              aria-label="Закрыть"
              onClick={() => setModal(null)}
            >
              <X />
            </button>
            <h3 id="feature-title" className="pr-12 text-2xl">
              {FEATURES[modal][0]}
            </h3>
            <p className="mt-4 leading-relaxed">{FEATURES[modal][2]}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function Pricing({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <section id="pricing" className="section-shell">
      <div className="section-card">
        <h2 className="text-center">Выбери свой тариф</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {TARIFFS.map((tariff) => (
            <article
              key={tariff.id}
              className={`relative flex flex-col rounded-[26px] border-4 bg-[#F1FFF7] p-6 ${selected === tariff.id ? "border-[#FF754B]" : "border-transparent"}`}
            >
              {tariff.recommended && (
                <span className="absolute right-4 top-4 rounded-full bg-[#8AF0B2] px-3 py-1 text-xs font-bold">
                  Популярный
                </span>
              )}
              <h3 className="text-2xl">{tariff.name}</h3>
              <p className="mt-5 text-4xl font-extrabold">{tariff.price} ₽</p>
              <p className="text-sm">/ месяц</p>
              <ul className="my-7 space-y-3">
                {tariff.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2">
                    <Check className="shrink-0 text-[#2D8F53]" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <button
                className="button-primary mt-auto w-full"
                onClick={() => {
                  onSelect(tariff.id);
                  window.setTimeout(() => scrollToId("#buy"), 0);
                }}
              >
                Выбрать
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section-shell">
      <div className="section-card">
        <h2>Частые вопросы</h2>
        <div className="mt-9 space-y-3">
          {FAQS.map(([question, answer], index) => {
            const expanded = open === index;
            return (
              <article key={question} className="overflow-hidden rounded-[20px] bg-[#F1FFF7]">
                <button
                  className="flex min-h-16 w-full items-center justify-between gap-4 p-5 text-left font-bold md:text-lg"
                  aria-expanded={expanded}
                  aria-controls={`faq-${index}`}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  {question}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#8AF0B2] text-2xl">
                    {expanded ? "−" : "+"}
                  </span>
                </button>
                <div
                  id={`faq-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[90ch] px-5 pb-6 leading-relaxed">{answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Buy({ selected }: { selected: string }) {
  const tariff = TARIFFS.find((item) => item.id === selected) ?? TARIFFS[1];
  return (
    <section id="buy" className="section-shell">
      <div className="mx-auto max-w-[560px] rounded-[28px] bg-[#F1FFF7] p-6 shadow-2xl md:p-9">
        <div className="text-center">
          <Star className="mx-auto size-10 fill-[#FF754B] text-[#FF754B]" />
          <h2 className="mt-3">Почти у цели!</h2>
          <p className="mt-2">Остался один шаг до начала обучения</p>
        </div>
        <div className="mt-8 rounded-[20px] bg-[#FFF3F1] p-5">
          <div className="flex justify-between gap-4 border-b border-[#FFAF96] py-3">
            <span>Твой тариф</span>
            <strong>{tariff.name}</strong>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#FFAF96] py-3">
            <span>Курс</span>
            <strong>ОГЭ по математике</strong>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#FFAF96] py-3">
            <span>Период доступа</span>
            <strong>1 месяц</strong>
          </div>
          <div className="flex items-end justify-between gap-4 py-4 text-xl">
            <strong>Итого к оплате</strong>
            <strong className="text-3xl">{tariff.price} ₽</strong>
          </div>
        </div>
        <a href={`${LINKS.checkout}?tariff=${tariff.id}`} className="button-primary mt-6 w-full">
          Перейти к оплате
        </a>
        <p className="mt-3 text-center text-sm">Безопасная оплата через ЮKassa</p>
        <a href="#pricing" className="text-link mx-auto mt-5 block w-fit">
          Выбрать другой тариф
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="px-4 pb-8 pt-16 text-[#F1FFF7]">
      <div className="mx-auto grid max-w-[1200px] gap-10 border-t border-[#8AF0B2]/40 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={MEDIA.logo} alt="Ботанёнок" className="h-12 w-auto brightness-0 invert" />
          <p className="mt-4 font-bold">ОГЭ по математике без скуки</p>
          <div className="mt-5 flex gap-3">
            <a
              href={LINKS.social.telegram}
              target="_blank"
              rel="noreferrer"
              className="footer-social"
              aria-label="Telegram"
            >
              TG
            </a>
            <a
              href={LINKS.social.tiktok}
              target="_blank"
              rel="noreferrer"
              className="footer-social"
              aria-label="TikTok"
            >
              TT
            </a>
          </div>
        </div>
        <div>
          <h3>Школа</h3>
          <div className="mt-4 grid gap-2">
            {[
              ["О нас", "#problem"],
              ["Преподаватели", "#tutor"],
              ["Как устроено обучение", "#structure"],
              ["Тарифы", "#pricing"],
              ["FAQ", "#faq"],
              ["Вход в кабинет", LINKS.login],
            ].map(([label, href]) => (
              <a key={label} href={href} className="footer-link">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3>Документы</h3>
          <div className="mt-4 grid gap-2">
            {LINKS.documents.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="footer-link">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div id="contacts">
          <h3>Контакты и реквизиты</h3>
          <div className="mt-4 grid gap-2 text-sm">
            <p>{CONTACTS.legalName}</p>
            <p>ИНН: {CONTACTS.inn}</p>
            <p>{CONTACTS.registration}</p>
            <p>{CONTACTS.address}</p>
            <a className="footer-link" href={`mailto:${CONTACTS.email}`}>
              {CONTACTS.email}
            </a>
            <a className="footer-link" href={`tel:${CONTACTS.phone.replace(/\D/g, "")}`}>
              {CONTACTS.phone}
            </a>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-[1200px] border-t border-[#8AF0B2]/40 pt-6 text-sm">
        © Ботанёнок, 2026 год
      </p>
    </footer>
  );
}

export default function App() {
  const recommended = TARIFFS.find((tariff) => tariff.recommended) ?? TARIFFS[0];
  const [selectedTariff, setSelectedTariff] = useState(recommended.id);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solve />
        <Structure />
        <Tutor />
        <DemoLesson />
        <Features />
        <Pricing selected={selectedTariff} onSelect={setSelectedTariff} />
        <Faq />
        <Buy selected={selectedTariff} />
      </main>
      <Footer />
    </>
  );
}
