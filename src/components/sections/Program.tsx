import { Container, Kicker } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const blocks = [
  {
    time: "Блок 1",
    title: "Открытие и лекторий",
    text: "Знакомство с фестивалем и первая лекция от приглашённого дизайнера Казани.",
  },
  {
    time: "Блок 2",
    title: "Мастер-классы",
    text: "Параллельные мастер-классы по видео, дизайну и SMM — выбираешь то, что интереснее.",
  },
  {
    time: "Блок 3",
    title: "Практика: съёмка интервью",
    text: "Пробуешь себя в роли интервьюера, оператора или монтажёра в мини-команде.",
  },
  {
    time: "Блок 4",
    title: "Показ работ и закрытие",
    text: "Финальный показ того, что успели снять и собрать за день, награждение участников.",
  },
];

export function Program() {
  return (
    <section id="program" className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <Kicker>Программа</Kicker>
          <h2 className="mt-5 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Как проходит день фестиваля
          </h2>
          <p className="mt-5 max-w-xl text-white/65">
            Список спикеров и точное расписание появятся ближе к дате — сама
            структура дня уже такая.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="h-full bg-[#0a0b26] p-8 sm:p-10">
                <span className="text-sm font-semibold uppercase tracking-wide text-[#b7a9ff]">
                  {b.time}
                </span>
                <h3 className="mt-3 text-2xl font-bold">{b.title}</h3>
                <p className="mt-3 text-white/65">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
