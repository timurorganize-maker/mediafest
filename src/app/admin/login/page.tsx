"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError("Неверный логин или пароль.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden px-5">
      <div className="mesh-bg" />
      <div className="noise-overlay" />

      <div className="card-glass relative w-full max-w-sm rounded-3xl p-8">
        <div className="text-xl font-extrabold tracking-tight">
          медиа<span className="text-[#b7a9ff]">фест</span>
        </div>
        <h1 className="mt-4 text-2xl font-bold">Вход для организаторов</h1>
        <p className="mt-2 text-sm text-white/60">
          Доступ к базе заявок только для авторизованных организаторов.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/75" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-[15px] outline-none focus:border-[#8b7bff]"
              autoComplete="username"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-white/75" htmlFor="password">
              Пароль
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-[15px] outline-none focus:border-[#8b7bff]"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-glow w-full rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#1a1550] transition-colors hover:bg-white/90 disabled:opacity-60"
          >
            {loading ? "Входим…" : "Войти"}
          </button>
        </form>

        <Link href="/" className="mt-6 block text-center text-sm text-white/50 hover:text-white/80">
          ← На главную сайта
        </Link>
      </div>
    </div>
  );
}
