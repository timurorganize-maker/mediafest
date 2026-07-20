import { Container, Kicker } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  {
    title: "Лектории от практиков",
    text: "Дизайнеры и медиаспециалисты Казани делятся реальным опытом — от айдентики до съёмочной площадки.",
  },
  {
    title: "Мастер-классы руками",
    text: "Не только слушать: снимать, монтировать, брать интервью и собирать контент прямо на фесте.",
  },
  {
    title: "Комьюнити школьников",
    text: "Знакомства с ребятами из разных школ Казани, которым интересны медиа, дизайн и видео.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <Kicker>О фестивале</Kicker>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Один день, чтобы попробовать себя в медиа по-настоящему
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-white/70">
            Медиа Фест — фестиваль для школьников Казани, которые хотят
            разобраться, как устроены съёмка, монтаж, дизайн и медиапроекты
            изнутри. Мы приглашаем дизайнеров и специалистов Казани провести
            лектории и мастер-классы, а участники сразу пробуют себя в деле:
            снимают интервью, работают с камерой и светом, собирают контент.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="card-glass h-full rounded-3xl p-7">
                <div className="mb-4 text-sm font-semibold text-[#b7a9ff]">
                  0{i + 1}
                </div>
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-white/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
