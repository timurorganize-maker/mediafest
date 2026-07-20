"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Container, Kicker } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const faq = [
  {
    q: "Кто может участвовать?",
    a: "Школьники Казани, которым интересны медиа, дизайн и видео — опыт не обязателен, направления рассчитаны на новичков и тех, кто уже пробовал.",
  },
  {
    q: "Нужен ли опыт в съёмке или дизайне?",
    a: "Нет. В заявке можно честно указать, что опыта пока нет — на фесте как раз можно попробовать всё впервые.",
  },
  {
    q: "Зачем в заявке номер телефона родителей?",
    a: "Так организаторы могут согласовать участие с родителями и оперативно связаться в день фестиваля.",
  },
  {
    q: "Что взять с собой?",
    a: "Список того, что пригодится (блокнот, наушники, при желании — свой телефон/камеру), пришлём участникам после обработки заявки.",
  },
  {
    q: "Как узнать, что заявку приняли?",
    a: "Организаторы свяжутся по телефону или Telegram, указанному в заявке.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <Kicker>Вопросы</Kicker>
          <h2 className="mt-5 max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Частые вопросы
          </h2>
        </Reveal>

        <div className="mt-12 mx-auto max-w-3xl divide-y divide-white/10 rounded-3xl border border-white/10">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="px-6 sm:px-8">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-base sm:text-lg font-semibold">{item.q}</span>
                  <span
                    className={clsx(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 text-lg transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                  >
                    +
                  </span>
                </button>
                <div
                  className={clsx(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  )}
                  style={{ display: "grid" }}
                >
                  <div className="overflow-hidden text-white/65">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
