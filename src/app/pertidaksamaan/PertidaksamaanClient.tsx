"use client";

import React, { useEffect, useState } from "react";
import {
  EqualNot,
  Spline,
  ClipboardCheck,
  Sparkle,
  PencilRuler,
} from "lucide-react";
import { PtlsvLab } from "@/components/ptlsv/PtlsvLab";
import { PTLSV_MISSIONS } from "@/lib/content/ptlsv-missions";
import { NumberLineDirect } from "@/components/ptlsv/NumberLineDirect";
import { NumberLineQuiz } from "@/components/ptlsv/NumberLineQuiz";

const STORAGE_KEY = "ruassetara_ptlsv_completed_v1";

export function PertidaksamaanClient() {
  const [mode, setMode] = useState<"missions" | "custom">("missions");
  const [completedIds, setCompletedIds] = useState<string[]>([]);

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
            Modul 02 · Ketidaksetimbangan
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
            Lab Pertidaksamaan Linear
            <span className="text-[var(--cobalt)]"> Satu Variabel</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
            Kalau PLSV bicara tentang dua ruas yang{" "}
            <strong>setimbang</strong>, PtLSV bicara tentang dua ruas yang{" "}
            <strong>salah satunya lebih berat</strong>. Di sini kamu bisa
            menimbang pertidaksamaan, membalik tanda dengan benar, dan membaca
            solusinya di garis bilangan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
            <button
              type="button"
              onClick={() => setMode("missions")}
              aria-pressed={mode === "missions"}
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
              aria-pressed={mode === "custom"}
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
        </div>
      </div>

      {/* ============ LAB TIMBANGAN PtLSV ============ */}
      <section aria-labelledby="lab-ptlsv" className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p
            id="lab-ptlsv"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]"
          >
            <EqualNot className="h-4 w-4" /> Bagian 1 Timbangan PtLSV
          </p>
          <div
            className="flex items-center gap-2"
            aria-label={`${completedIds.length} dari ${PTLSV_MISSIONS.length} misi selesai`}
          >
            <div className="h-2 w-40 overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full bg-[var(--emerald)] transition-all duration-500"
                style={{ width: `${Math.round((completedIds.length / PTLSV_MISSIONS.length) * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--ink-subtle)]">
              {Math.round((completedIds.length / PTLSV_MISSIONS.length) * 100)}%
            </span>
          </div>
        </div>
        <PtlsvLab mode={mode} completedIds={completedIds} onMarkCompleted={markCompleted} />
      </section>

      {/* ============ GARIS BILANGAN INTERAKTIF ============ */}
      <section aria-labelledby="garis-bilangan" className="mt-10">
        <div className="mb-3">
          <p
            id="garis-bilangan"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]"
          >
            <Spline className="h-4 w-4" /> Bagian 2 Garis Bilangan Interaktif
          </p>
        </div>
        <NumberLineDirect />
      </section>

      {/* ============ LATIHAN KUIS ============ */}
      <section aria-labelledby="latihan-ptlsv" className="mt-10 mb-4">
        <div className="mb-3">
          <p
            id="latihan-ptlsv"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]"
          >
            <ClipboardCheck className="h-4 w-4" /> Bagian 3 Latihan Memilih Garis Bilangan
          </p>
        </div>
        <NumberLineQuiz />
      </section>
    </div>
  );
}
