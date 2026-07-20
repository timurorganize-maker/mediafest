import { Container, Kicker } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const directions = [
  {
    title: "Съёмка и монтаж видео",
    text: "Работа с камерой, светом и звуком, основы монтажа роликов.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <rect x="4" y="12" width="22" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M26 18l10-6v18l-10-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Интервью и репортаж",
    text: "Как задавать вопросы, выстраивать кадр и снять живое интервью.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <rect x="16" y="4" width="8" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M9 18a11 11 0 0022 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 29v7M14 36h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Дизайн и графика",
    text: "Айдентика, макеты и визуальный стиль вместе с дизайнерами Казани.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="2" />
        <circle cx="15" cy="17" r="2" fill="currentColor" />
        <circle cx="24" cy="14" r="2" fill="currentColor" />
        <circle cx="26" cy="24" r="2" fill="currentColor" />
        <path d="M20 20a5 5 0 005 5h1a3 3 0 000-6" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "SMM и контент",
    text: "Как собирать контент для соцсетей и рассказывать истории коротко.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <path d="M6 24l26-16-8 26-6-10-10 6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Directions() {
  return (
    <section id="directions" className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <Kicker>Что можно попробовать</Kicker>
          <h2 className="mt-5 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Четыре направления — выбери своё
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {directions.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.08}>
              <div className="card-glass group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5b6bff] to-[#8b3ff0] text-white">
                  {d.icon}
                </div>
                <h3 className="mt-6 text-lg font-bold">{d.title}</h3>
                <p className="mt-2.5 text-sm text-white/65">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
