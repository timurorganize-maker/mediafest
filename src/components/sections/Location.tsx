import { Container, Kicker } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

export function Location() {
  return (
    <section id="location" className="relative py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Kicker>Где проходит</Kicker>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {siteConfig.school.name}
            </h2>
            <p className="mt-5 text-lg text-white/70">
              {siteConfig.school.address}
              <br />
              {siteConfig.school.metro}
            </p>
            <p className="mt-4 text-white/55">
              Точное время начала и кабинеты сообщим участникам после
              обработки заявок.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="card-glass overflow-hidden rounded-3xl">
              <iframe
                src={siteConfig.school.mapEmbedUrl}
                width="100%"
                height="360"
                style={{ border: 0, filter: "grayscale(0.2) invert(0.92) hue-rotate(180deg)" }}
                loading="lazy"
                title="Карта: школа №71, Казань"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
