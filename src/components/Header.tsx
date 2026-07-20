"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "#about", label: "О фесте" },
  { href: "#directions", label: "Направления" },
  { href: "#program", label: "Программа" },
  { href: "#location", label: "Место" },
  { href: "#faq", label: "Вопросы" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0a0b26]/80 backdrop-blur-lg border-b border-white/10 py-3"
          : "py-5"
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-xl font-extrabold tracking-tight">
          медиа<span className="text-[#b7a9ff]">фест</span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="#register" className="!px-5 !py-2.5 !text-sm">
            Подать заявку
          </Button>
        </div>

        <button
          aria-label="Меню"
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={clsx(
                "absolute left-0 h-[1.5px] w-full bg-white transition-all",
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              )}
            />
            <span
              className={clsx(
                "absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-white transition-opacity",
                open && "opacity-0"
              )}
            />
            <span
              className={clsx(
                "absolute left-0 h-[1.5px] w-full bg-white transition-all",
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              )}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="md:hidden mx-5 mt-3 rounded-2xl border border-white/10 bg-[#0e0f3a] p-5">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-white/85"
              >
                {l.label}
              </a>
            ))}
            <Button href="#register" onClick={() => setOpen(false)} className="mt-2 w-full">
              Подать заявку
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
