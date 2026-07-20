"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-28">
      <div className="mesh-bg" />
      <div className="noise-overlay" />

      {/* декоративная лента, как на постере */}
      <svg
        className="pointer-events-none absolute -left-24 top-24 w-[560px] opacity-70 float-slow"
        viewBox="0 0 500 400"
        fill="none"
      >
        <path
          d="M-20 40C80 -20 140 120 240 80C340 40 380 180 480 140"
          stroke="white"
          strokeOpacity="0.5"
          strokeWidth="26"
          strokeLinecap="round"
        />
      </svg>

      <div
        className="pointer-events-none absolute right-[-140px] top-40 h-[420px] w-[420px] rounded-full float-slower"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      <Container className="relative flex min-h-[calc(100svh-7rem)] flex-col justify-center pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] backdrop-blur"
        >
          Школа №71 · Казань · {siteConfig.eventDateShort}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-[15vw] leading-[0.85] font-extrabold tracking-tight sm:text-[9vw] lg:text-[7.2rem]"
        >
          медиа
          <br />
          <span className="gradient-text">фест</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-7 max-w-xl text-lg text-white/80 sm:text-xl"
        >
          Фестиваль медиа для школьников Казани: лектории и мастер-классы от
          казанских дизайнеров, съёмка интервью, видеопродакшн и монтаж —
          попробуй себя в настоящем медиапроизводстве за один день.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Button href="#register">Подать заявку</Button>
          <Button href="#program" variant="ghost">
            Смотреть программу
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/70"
        >
          <div>
            <div className="text-2xl font-extrabold text-white">5+</div>
            направлений и мастер-классов
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">1</div>
            день полного погружения в медиа
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">Казань</div>
            школа №71, ул. Волгоградская
          </div>
        </motion.div>
      </Container>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-9 w-6 rounded-full border border-white/40 p-1">
          <div className="h-2 w-1 rounded-full bg-white/80" />
        </div>
      </motion.div>
    </section>
  );
}
