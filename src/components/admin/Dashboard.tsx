"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { clsx } from "clsx";
import { createClient } from "@/lib/supabase/client";
import type {
  Direction,
  Registration,
  RegistrationStatus,
} from "@/lib/supabase/types";

const directionLabels: Record<Direction, string> = {
  video: "Видео",
  interview: "Интервью",
  design: "Дизайн",
  smm: "SMM",
  unsure: "Не определился",
};

const experienceLabels: Record<Registration["experience"], string> = {
  yes: "Есть опыт",
  a_little: "Немного",
  no: "Нет опыта",
};

const statusLabels: Record<RegistrationStatus, string> = {
  new: "Новая",
  approved: "Принята",
  waitlist: "Резерв",
  rejected: "Отклонена",
};

const statusColors: Record<RegistrationStatus, string> = {
  new: "bg-white/15 text-white",
  approved: "bg-emerald-400/20 text-emerald-300",
  waitlist: "bg-amber-400/20 text-amber-300",
  rejected: "bg-red-400/20 text-red-300",
};

function toCsv(rows: Registration[]) {
  const headers = [
    "ФИО",
    "Класс",
    "Школа",
    "Телефон",
    "Телефон родителя",
    "Telegram",
    "Направление",
    "Опыт",
    "Мотивация",
    "Статус",
    "Дата заявки",
  ];
  const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [
      r.full_name,
      r.grade,
      r.school,
      r.phone,
      r.parent_phone,
      r.telegram ?? "",
      directionLabels[r.direction],
      experienceLabels[r.experience],
      r.motivation,
      statusLabels[r.status],
      new Date(r.created_at).toLocaleString("ru-RU"),
    ]
      .map((v) => escape(String(v)))
      .join(",")
  );
  return [headers.map(escape).join(","), ...lines].join("\n");
}

export function Dashboard({
  initialRegistrations,
  loadError,
  userEmail,
}: {
  initialRegistrations: Registration[];
  loadError: string | null;
  userEmail: string;
}) {
  const router = useRouter();
  const [rows, setRows] = useState(initialRegistrations);
  const [search, setSearch] = useState("");
  const [directionFilter, setDirectionFilter] = useState<Direction | "all">("all");
  const [statusFilter, setStatusFilter] = useState<RegistrationStatus | "all">("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (directionFilter !== "all" && r.direction !== directionFilter) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.full_name.toLowerCase().includes(q) ||
        r.school.toLowerCase().includes(q) ||
        r.phone.includes(q) ||
        r.parent_phone.includes(q)
      );
    });
  }, [rows, search, directionFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = rows.length;
    const byStatus = rows.reduce<Record<string, number>>((acc, r) => {
      acc[r.status] = (acc[r.status] ?? 0) + 1;
      return acc;
    }, {});
    return { total, byStatus };
  }, [rows]);

  async function updateStatus(id: string, status: RegistrationStatus) {
    setBusyId(id);
    const supabase = createClient();
    const { error } = await supabase.from("registrations").update({ status }).eq("id", id);
    if (!error) {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    }
    setBusyId(null);
  }

  async function deleteRow(id: string) {
    if (!confirm("Удалить заявку без возможности восстановления?")) return;
    setBusyId(id);
    const supabase = createClient();
    const { error } = await supabase.from("registrations").delete().eq("id", id);
    if (!error) {
      setRows((prev) => prev.filter((r) => r.id !== id));
    }
    setBusyId(null);
  }

  function exportCsv() {
    const csv = toCsv(filtered);
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mediafest-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-svh bg-[#0a0b26] pb-20">
      <header className="border-b border-white/10 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-lg font-extrabold tracking-tight">
              медиа<span className="text-[#b7a9ff]">фест</span> · база заявок
            </div>
            <div className="text-sm text-white/50">{userEmail}</div>
          </div>
          <button
            onClick={handleSignOut}
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/10"
          >
            Выйти
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {loadError && (
          <p className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
            Не удалось загрузить заявки: {loadError}
          </p>
        )}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          <div className="card-glass rounded-2xl p-5">
            <div className="text-2xl font-extrabold">{stats.total}</div>
            <div className="text-sm text-white/55">Всего заявок</div>
          </div>
          {(["new", "approved", "waitlist", "rejected"] as RegistrationStatus[]).map((s) => (
            <div key={s} className="card-glass rounded-2xl p-5">
              <div className="text-2xl font-extrabold">{stats.byStatus[s] ?? 0}</div>
              <div className="text-sm text-white/55">{statusLabels[s]}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск: ФИО, школа, телефон…"
            className="min-w-[220px] flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm outline-none focus:border-[#8b7bff]"
          />

          <select
            value={directionFilter}
            onChange={(e) => setDirectionFilter(e.target.value as Direction | "all")}
            className="rounded-xl border border-white/15 bg-[#12123f] px-4 py-2.5 text-sm outline-none"
          >
            <option value="all">Все направления</option>
            {Object.entries(directionLabels).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as RegistrationStatus | "all")}
            className="rounded-xl border border-white/15 bg-[#12123f] px-4 py-2.5 text-sm outline-none"
          >
            <option value="all">Все статусы</option>
            {Object.entries(statusLabels).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>

          <button
            onClick={exportCsv}
            className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium hover:bg-white/10"
          >
            Экспорт CSV ({filtered.length})
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-white/5 text-white/55">
              <tr>
                <th className="px-4 py-3 font-medium">ФИО / класс</th>
                <th className="px-4 py-3 font-medium">Школа</th>
                <th className="px-4 py-3 font-medium">Контакты</th>
                <th className="px-4 py-3 font-medium">Направление</th>
                <th className="px-4 py-3 font-medium">Опыт</th>
                <th className="px-4 py-3 font-medium">Мотивация</th>
                <th className="px-4 py-3 font-medium">Статус</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((r) => (
                <tr key={r.id} className={clsx(busyId === r.id && "opacity-50")}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{r.full_name}</div>
                    <div className="text-white/50">{r.grade}</div>
                  </td>
                  <td className="px-4 py-3 text-white/75">{r.school}</td>
                  <td className="px-4 py-3">
                    <div>{r.phone}</div>
                    <div className="text-white/50">Род.: {r.parent_phone}</div>
                    {r.telegram && <div className="text-white/50">{r.telegram}</div>}
                  </td>
                  <td className="px-4 py-3 text-white/75">{directionLabels[r.direction]}</td>
                  <td className="px-4 py-3 text-white/75">{experienceLabels[r.experience]}</td>
                  <td className="px-4 py-3 max-w-xs text-white/65">
                    <span className="line-clamp-3">{r.motivation}</span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={r.status}
                      disabled={busyId === r.id}
                      onChange={(e) => updateStatus(r.id, e.target.value as RegistrationStatus)}
                      className={clsx(
                        "rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none",
                        statusColors[r.status]
                      )}
                    >
                      {Object.entries(statusLabels).map(([v, l]) => (
                        <option key={v} value={v} className="bg-[#12123f] text-white">
                          {l}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => deleteRow(r.id)}
                      disabled={busyId === r.id}
                      className="text-white/40 hover:text-red-300"
                      aria-label="Удалить заявку"
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-white/45">
                    Заявок не найдено
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
