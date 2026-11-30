"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, PencilRuler, Sparkle } from "lucide-react";
import { PTLSV_MISSIONS } from "@/lib/content/ptlsv-missions";
import { InequalityBalanceLab } from "./InequalityBalanceLab";
import type { IneqRelation } from "@/lib/math/ineq-engine";

const STORAGE_KEY = "ruassetara_ptlsv_completed_v1";

const DIFFICULTY_STYLE: Record<string, string> = {
  Dasar: "bg-[var(--emerald-soft)] text-[var(--emerald)]",
  Menengah: "bg-[var(--ochre-bg)] text-[var(--ochre-ink)]",
  Lanjut: "bg-[var(--vermilion-soft)] text-[var(--vermilion)]",
};

export function PtlsvLab() {
  const [mode, setMode] = useState<"missions" | "custom">("missions");
  const [selectedId, setSelectedId] = useState<string>(PTLSV_MISSIONS[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const [customRel, setCustomRel] = useState<IneqRelation>(">");
  const [customEq, setCustomEq] = useState({
    leftX: 2,
    leftC: -1,
    rightX: 0,
    rightC: 5,
  });
  const [customDraft, setCustomDraft] = useState({
    leftX: "2",
    leftC: "-1",
    rightX: "0",
    rightC: "5",
  });
  const [customErr, setCustomErr] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // abaikan error storage
    }
  }, []);

  const currentMission =
    PTLSV_MISSIONS.find((m) => m.id === selectedId) ?? PTLSV_MISSIONS[0];

  function markCompleted(missionId: string) {
    setCompletedIds((prev) => {
      if (prev.includes(missionId)) return prev;
      const next = [...prev, missionId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // abaikan error storage
      }
      return next;
    });
  }

  function applyCustomInequality(e: React.FormEvent) {
    e.preventDefault();
    const lx = Number(customDraft.leftX);
    const lc = Number(customDraft.leftC);
    const rx = Number(customDraft.rightX);
    const rc = Number(customDraft.rightC);

    if (
      ![lx, lc, rx, rc].every((v) => Number.isInteger(v) && Math.abs(v) <= 25)
    ) {
      setCustomErr("Gunakan bilangan bulat antara −25 sampai 25.");
      return;
    }
    if (lx === rx) {
      setCustomErr(
        "Koefisien x di ruas kiri dan kanan tidak boleh sama (0·x ⋚ c bukan pertidaksamaan linear satu variabel)."
      );
      return;
    }
    setCustomErr(null);
    setCustomEq({ leftX: lx, leftC: lc, rightX: rx, rightC: rc });
  }

  const progress = Math.round(
    (completedIds.length / PTLSV_MISSIONS.length) * 100
  );

  return (
    <div>
      {/* Mode toggle + progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setMode("missions")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              mode === "missions"
                ? "bg-[var(--cobalt)] text-white"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Sparkle className="h-3.5 w-3.5" />
            8 Misi Terpandu ({completedIds.length}/8)
          </button>
          <button
            type="button"
            onClick={() => setMode("custom")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              mode === "custom"
                ? "bg-[var(--cobalt)] text-white"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <PencilRuler className="h-3.5 w-3.5" />
            Mode Bebas
          </button>
        </div>
        <div
          className="flex items-center gap-2"
          aria-label={`${completedIds.length} dari ${PTLSV_MISSIONS.length} misi selesai`}
        >
          <div className="h-2 w-40 overflow-hidden rounded-full bg-[var(--border)]">
            <div
              className="h-full rounded-full bg-[var(--emerald)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--ink-subtle)]">
            {progress}%
          </span>
        </div>
      </div>

      {mode === "missions" ? (
        <>
          {/* Pilih misi */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PTLSV_MISSIONS.map((m) => {
              const done = completedIds.includes(m.id);
              const active = selectedId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  aria-pressed={active}
                  className={`group relative rounded-xl border p-2.5 text-left transition ${
                    active
                      ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] ring-2 ring-[var(--cobalt)]/25"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--cobalt)]/50"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[var(--ink-subtle)]">
                      MISI {m.number}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--emerald)]" />
                    ) : (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide ${DIFFICULTY_STYLE[m.difficulty]}`}
                      >
                        {m.difficulty}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-[11px] font-semibold leading-tight text-[var(--ink)]">
                    {m.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <InequalityBalanceLab
              key={currentMission.id}
              leftX={currentMission.leftX}
              leftC={currentMission.leftC}
              rightX={currentMission.rightX}
              rightC={currentMission.rightC}
              relation={currentMission.relation}
              missionLabel={`Misi ${currentMission.number} · ${currentMission.title}`}
              missionDescription={currentMission.description}
              onSolved={() => markCompleted(currentMission.id)}
            />
          </div>
        </>
      ) : (
        <>
          {/* Mode bebas */}
          <form
            onSubmit={applyCustomInequality}
            className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
              Rancang Pertidaksamaan Sendiri
            </p>
            <div className="mt-2 flex flex-wrap items-end gap-2">
              {/* Ruas kiri */}
              <div className="w-20">
                <label htmlFor="c-lx" className="mb-1 block text-[10px] font-semibold text-[var(--ink-muted)]">
                  Ruas kiri · x
                </label>
                <input id="c-lx" type="number" step="1" value={customDraft.leftX} onChange={(e) => setCustomDraft((d) => ({ ...d, leftX: e.target.value }))} className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-sm" />
              </div>
              <div className="w-20">
                <label htmlFor="c-lc" className="mb-1 block text-[10px] font-semibold text-[var(--ink-muted)]">
                  Ruas kiri · konstanta
                </label>
                <input id="c-lc" type="number" step="1" value={customDraft.leftC} onChange={(e) => setCustomDraft((d) => ({ ...d, leftC: e.target.value }))} className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-sm" />
              </div>
              {/* Relasi */}
              <div className="w-24">
                <label htmlFor="c-rel" className="mb-1 block text-[10px] font-semibold text-[var(--ink-muted)]">
                  Relasi
                </label>
                <select id="c-rel" value={customRel} onChange={(e) => setCustomRel(e.target.value as IneqRelation)} className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-sm font-bold">
                  <option value="<">&lt;</option>
                  <option value="<=">≤</option>
                  <option value=">">&gt;</option>
                  <option value=">=">≥</option>
                </select>
              </div>
              {/* Ruas kanan */}
              <div className="w-20">
                <label htmlFor="c-rx" className="mb-1 block text-[10px] font-semibold text-[var(--ink-muted)]">
                  Ruas kanan · x
                </label>
                <input id="c-rx" type="number" step="1" value={customDraft.rightX} onChange={(e) => setCustomDraft((d) => ({ ...d, rightX: e.target.value }))} className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-sm" />
              </div>
              <div className="w-20">
                <label htmlFor="c-rc" className="mb-1 block text-[10px] font-semibold text-[var(--ink-muted)]">
                  Ruas kanan · konstanta
                </label>
                <input id="c-rc" type="number" step="1" value={customDraft.rightC} onChange={(e) => setCustomDraft((d) => ({ ...d, rightC: e.target.value }))} className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-sm" />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[var(--cobalt)] px-5 py-2 text-xs font-bold text-white transition hover:bg-[var(--cobalt-dark,#1E40AF)]"
              >
                Terapkan
              </button>
            </div>
            {customErr && (
              <p className="mt-2 rounded-lg bg-[var(--vermilion-soft)] px-3 py-2 text-[11px] font-medium text-[var(--vermilion)]">
                {customErr}
              </p>
            )}
          </form>

          <div className="mt-4">
            <InequalityBalanceLab
              key={`${customEq.leftX}-${customEq.leftC}-${customEq.rightX}-${customEq.rightC}-${customRel}`}
              leftX={customEq.leftX}
              leftC={customEq.leftC}
              rightX={customEq.rightX}
              rightC={customEq.rightC}
              relation={customRel}
              missionLabel="Mode Bebas"
              missionDescription="Pertidaksamaan rancanganmu sendiri — semua operasi boleh, aturan tanda tetap berlaku."
            />
          </div>
        </>
      )}
    </div>
  );
}
