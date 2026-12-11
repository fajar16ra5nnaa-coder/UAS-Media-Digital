"use client";

import React, { useEffect, useState } from "react";
import { ClipboardCheck, Sparkles, Stethoscope } from "lucide-react";
import { CreativeEvaluationTab } from "@/components/evaluasi/CreativeEvaluationTab";
import { TwoTierDiagnosticTab } from "@/components/evaluasi/TwoTierDiagnosticTab";
import { useAuth } from "@/components/AuthProvider";

type EvalTab = "creative" | "diagnostic";

const EVAL_TAB_STORAGE_KEY = "ruassetara.evaluasi.activeTab";
const evalTabStorageKey = (uid?: string | null) =>
  uid ? `${EVAL_TAB_STORAGE_KEY}.${uid}` : EVAL_TAB_STORAGE_KEY;

function parseEvalTab(raw: string | null | undefined): EvalTab | null {
  if (raw === "creative" || raw === "diagnostic") return raw;
  return null;
}

export default function EvaluasiPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<EvalTab>("creative");

  // Pulihkan tab terakhir yang dibuka (setelah mount — hindari beda dengan SSR).
  // Prioritas: parameter URL ?tab= (bisa dibagikan) → localStorage.
  useEffect(() => {
    let fromUrl: EvalTab | null = null;
    try {
      fromUrl = parseEvalTab(
        new URLSearchParams(window.location.search).get("tab"),
      );
    } catch {
      fromUrl = null;
    }
    if (fromUrl) {
      setActiveTab(fromUrl);
      return;
    }
    try {
      const uid = user?.id;
      const stored = parseEvalTab(
        window.localStorage.getItem(evalTabStorageKey(uid)) ??
          window.localStorage.getItem(EVAL_TAB_STORAGE_KEY),
      );
      if (stored) setActiveTab(stored);
    } catch {
      /* localStorage tidak tersedia */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToTab = (tab: EvalTab) => {
    setActiveTab(tab);
    try {
      window.localStorage.setItem(evalTabStorageKey(user?.id), tab);
    } catch {
      /* abaikan */
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab);
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* abaikan */
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-6 border-b border-[var(--border)] pb-5">
        <h1 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          Evaluasi Persamaan &amp; Pertidaksamaan Linear Satu Variabel (PLSV
          &amp; PtLSV)
        </h1>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Pilih mode evaluasi"
          className="mt-4 grid gap-2 sm:grid-cols-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "creative"}
            onClick={() => goToTab("creative")}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
              activeTab === "creative"
                ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)]/70 ring-1 ring-[var(--cobalt)]"
                : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                activeTab === "creative"
                  ? "bg-[var(--cobalt)] text-white"
                  : "bg-[var(--surface-muted)] text-[var(--ink-muted)]"
              }`}
            >
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[var(--ink)]">
                Evaluasi · 4 Soal Uraian
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "diagnostic"}
            onClick={() => goToTab("diagnostic")}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
              activeTab === "diagnostic"
                ? "border-[var(--emerald)] bg-[var(--emerald-soft)]/70 ring-1 ring-[var(--emerald)]"
                : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                activeTab === "diagnostic"
                  ? "bg-[var(--emerald)] text-white"
                  : "bg-[var(--surface-muted)] text-[var(--ink-muted)]"
              }`}
            >
              <Stethoscope className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--ink)]">
                Evaluasi · 10 Soal Pilihan Ganda
                <ClipboardCheck className="h-3.5 w-3.5 text-[var(--emerald)]" />
              </div>
            </div>
          </button>
        </div>
      </div>

      {activeTab === "creative" ? (
        <CreativeEvaluationTab />
      ) : (
        <TwoTierDiagnosticTab />
      )}
    </div>
  );
}
