"use client";

import { useState, type FormEvent } from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Kicker } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { createClient } from "@/lib/supabase/client";
import type { Direction, Experience } from "@/lib/supabase/types";

const directionOptions: { value: Direction; label: string }[] = [
  { value: "video", label: "Съёмка и монтаж видео" },
  { value: "interview", label: "Интервью и репортаж" },
  { value: "design", label: "Дизайн и графика" },
  { value: "smm", label: "SMM и контент" },
  { value: "unsure", label: "Ещё не определился(-лась)" },
];

const experienceOptions: { value: Experience; label: string }[] = [
  { value: "yes", label: "Да, есть опыт" },
  { value: "a_little", label: "Немного пробовал(а)" },
  { value: "no", label: "Нет, пока не пробовал(а)" },
];

const inputClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#8b7bff] focus:bg-white/[0.09]";

const labelClass = "mb-2 block text-sm font-medium text-white/75";

type Status = "idle" | "submitting" | "success" | "error";

export function RegistrationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [direction, setDirection] = useState<Direction | "">("");
  const [experience, setExperience] = useState<Experience | "">("");
  const [consent, setConsent] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const full_name = String(data.get("full_name") || "").trim();
    const grade = String(data.get("grade") || "").trim();
    const school = String(data.get("school") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const parent_phone = String(data.get("parent_phone") || "").trim();
    const telegram = String(data.get("telegram") || "").trim();
    const motivation = String(data.get("motivation") || "").trim();

    if (!direction) return setErrorMsg("Выберите направление, которое интересует.");
    if (!experience) return setErrorMsg("Отметьте, есть ли у вас опыт.");
    if (motivation.length < 10)
      return setErrorMsg("Расскажите чуть подробнее, почему хотите на фестиваль (от 10 символов).");
    if (!consent) return setErrorMsg("Нужно согласие на обработку персональных данных.");

    setStatus("submitting");

    const supabase = createClient();
    const { error } = await supabase.from("registrations").insert({
      full_name,
      grade,
      school,
      phone,
      parent_phone,
      telegram: telegram || null,
      direction,
      experience,
      motivation,
      consent,
    });

    if (error) {
      setStatus("error");
      setErrorMsg("Не получилось отправить заявку. Попробуйте ещё раз чуть позже.");
      return;
    }

    setStatus("success");
    form.reset();
    setDirection("");
    setExperience("");
    setConsent(false);
  }

  return (
    <section id="register" className="relative py-24 sm:py-32">
      <Container className="max-w-3xl">
        <Reveal className="text-center">
          <div className="flex justify-center">
            <Kicker>Регистрация</Kicker>
          </div>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Подать заявку на Медиа Фест
          </h2>
          <p className="mt-4 text-white/65">
            Заполните форму — регистрация и вход не нужны, достаточно
            отправить заявку один раз.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card-glass mt-12 rounded-3xl p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#5b6bff] to-[#8b3ff0]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8">
                      <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">Заявка отправлена!</h3>
                  <p className="mt-2 max-w-sm text-white/65">
                    Спасибо! Организаторы свяжутся по телефону или Telegram,
                    указанному в заявке.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-semibold text-[#b7a9ff] hover:text-white"
                  >
                    Отправить ещё одну заявку
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-7"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="full_name">
                        ФИО участника *
                      </label>
                      <input
                        id="full_name"
                        name="full_name"
                        required
                        minLength={3}
                        placeholder="Иванова Мария Сергеевна"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="grade">
                        Класс *
                      </label>
                      <input
                        id="grade"
                        name="grade"
                        required
                        placeholder="например, 9А"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="school">
                      Школа *
                    </label>
                    <input
                      id="school"
                      name="school"
                      required
                      placeholder="например, Школа №71"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="phone">
                        Телефон участника *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+7 900 000-00-00"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="parent_phone">
                        Телефон родителя *
                      </label>
                      <input
                        id="parent_phone"
                        name="parent_phone"
                        type="tel"
                        required
                        placeholder="+7 900 000-00-00"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="telegram">
                      Telegram (необязательно)
                    </label>
                    <input
                      id="telegram"
                      name="telegram"
                      placeholder="@username"
                      className={inputClass}
                    />
                  </div>

                  <fieldset>
                    <legend className={labelClass}>Какое направление интересует? *</legend>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {directionOptions.map((opt) => (
                        <label
                          key={opt.value}
                          className={clsx(
                            "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors",
                            direction === opt.value
                              ? "border-[#8b7bff] bg-[#8b7bff]/15"
                              : "border-white/15 bg-white/[0.04] hover:bg-white/[0.07]"
                          )}
                        >
                          <input
                            type="radio"
                            name="direction"
                            value={opt.value}
                            checked={direction === opt.value}
                            onChange={() => setDirection(opt.value)}
                            className="sr-only"
                          />
                          <span
                            className={clsx(
                              "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                              direction === opt.value ? "border-[#8b7bff]" : "border-white/30"
                            )}
                          >
                            {direction === opt.value && (
                              <span className="h-2 w-2 rounded-full bg-[#8b7bff]" />
                            )}
                          </span>
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className={labelClass}>Есть опыт в этом направлении? *</legend>
                    <div className="flex flex-wrap gap-2.5">
                      {experienceOptions.map((opt) => (
                        <label
                          key={opt.value}
                          className={clsx(
                            "flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm transition-colors",
                            experience === opt.value
                              ? "border-[#8b7bff] bg-[#8b7bff]/15"
                              : "border-white/15 bg-white/[0.04] hover:bg-white/[0.07]"
                          )}
                        >
                          <input
                            type="radio"
                            name="experience"
                            value={opt.value}
                            checked={experience === opt.value}
                            onChange={() => setExperience(opt.value)}
                            className="sr-only"
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label className={labelClass} htmlFor="motivation">
                      Почему хочешь попасть на Медиа Фест? *
                    </label>
                    <textarea
                      id="motivation"
                      name="motivation"
                      required
                      minLength={10}
                      rows={4}
                      placeholder="Расскажи коротко о себе и что хочешь попробовать на фестивале"
                      className={clsx(inputClass, "resize-none")}
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 text-sm text-white/65">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#8b7bff]"
                    />
                    Даю согласие на обработку персональных данных (своих и
                    указанного законного представителя) в целях организации
                    Медиа Феста *
                  </label>

                  {errorMsg && (
                    <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-glow w-full rounded-full bg-white px-7 py-4 text-[15px] font-semibold text-[#1a1550] transition-colors hover:bg-white/90 disabled:opacity-60"
                  >
                    {status === "submitting" ? "Отправляем…" : "Отправить заявку"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
