"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, FlaskConical, XCircle } from "lucide-react";
import {
  inequalityHolds,
  relationSymbol,
  type IneqRelation,
} from "@/lib/math/ineq-engine";
import { rat } from "@/lib/math/rational";
import { MiniNumberLine } from "./MiniNumberLine";

const RELATIONS: { value: IneqRelation; label: string; hint: string }[] = [
  { value: "<", label: "<", hint: "lebih kecil (batas tidak termasuk)" },
  { value: "<=", label: "≤", hint: "lebih kecil atau sama (batas termasuk)" },
  { value: ">", label: ">", hint: "lebih besar (batas tidak termasuk)" },
  { value: ">=", label: "≥", hint: "lebih besar atau sama (batas termasuk)" },
];

function intervalText(relation: IneqRelation, boundary: number): string {
  switch (relation) {
    case ">":
      return `(${boundary}, ∞)`;
    case ">=":
      return `[${boundary}, ∞)`;
    case "<":
      return `(−∞, ${boundary})`;
    case "<=":
      return `(−∞, ${boundary}]`;
  }
}

export function NumberLineDirect() {
  const [relation, setRelation] = useState<IneqRelation>(">");
  const [boundary, setBoundary] = useState<number>(3);
  const [testInput, setTestInput] = useState<string>("5");
  const [testResult, setTestResult] = useState<{
    candidate: number;
    holds: boolean;
  } | null>(null);

  const sym = relationSymbol(relation);
  const strict = relation === "<" || relation === ">";

  function runTest(e: React.FormEvent) {
    e.preventDefault();
    const candidate = Number(testInput);
    if (!Number.isFinite(candidate)) {
      setTestResult(null);
      return;
    }
    setTestResult({
      candidate,
      holds: inequalityHolds(rat(candidate), rat(boundary), relation),
    });
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      {/* Panel kontrol */}
      <div className="border-b border-[var(--border)] bg-[var(--surface-muted)]/50 p-5">
        <div className="flex flex-wrap items-center gap-5">
          {/* Pilih relasi */}
          <fieldset>
            <legend className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
              1 · Pilih tanda relasi
            </legend>
            <div className="mt-1.5 inline-flex rounded-xl border border-[var(--border)] bg-white p-1 shadow-sm">
              {RELATIONS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRelation(r.value)}
                  title={r.hint}
                  aria-pressed={relation === r.value}
                  className={`h-11 w-12 rounded-lg text-xl font-bold transition ${
                    relation === r.value
                      ? "bg-[var(--cobalt)] text-white shadow"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Geser batas */}
          <fieldset className="min-w-[220px] flex-1">
            <legend className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
              2 · Geser titik batas
            </legend>
            <div className="mt-1.5 flex items-center gap-3">
              <input
                type="range"
                min={-10}
                max={10}
                step={1}
                value={boundary}
                onChange={(e) => setBoundary(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[var(--cobalt)]"
                aria-label="Nilai batas x"
              />
              <output className="w-12 text-center font-mono text-2xl font-bold text-[var(--cobalt)]">
                {boundary}
              </output>
            </div>
          </fieldset>

          {/* Keterangan titik */}
          <div className="flex items-center gap-3 rounded-xl border border-[var(--cobalt)]/25 bg-[var(--cobalt-soft)] px-4 py-2.5">
            <span
              aria-hidden="true"
              className={`inline-block h-4 w-4 rounded-full ${
                strict
                  ? "border-[3px] border-[var(--cobalt)] bg-white"
                  : "bg-[var(--cobalt)]"
              }`}
            />
            <span className="text-[11px] leading-tight text-[var(--ink)]">
              Titik batas{" "}
              <strong>{strict ? "terbuka (tidak termasuk)" : "tertutup (termasuk)"}</strong>
              <br />
              untuk tanda {sym}
            </span>
          </div>
        </div>
      </div>

      {/* Garis bilangan besar */}
      <div className="px-4 pt-2 sm:px-8">
        <MiniNumberLine relation={relation} boundary={boundary} height={170} />
      </div>

      {/* Tiga notasi setara */}
      <div className="grid gap-3 border-t border-[var(--border)] p-5 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-center">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
            Pertidaksamaan
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[var(--ink)]">
            x {sym} {boundary}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-center">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
            Notasi Interval
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[var(--ink)]">
            {intervalText(relation, boundary)}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-center">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
            Pembentuk Himpunan
          </p>
          <p className="mt-1 font-mono text-lg font-bold leading-7 text-[var(--ink)]">
            {"{ x | x ∈ ℝ, x "}
            {sym} {boundary}
            {" }"}
          </p>
        </div>
      </div>

      {/* Uji nilai */}
      <form
        onSubmit={runTest}
        className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] bg-[var(--surface-muted)]/40 p-4 sm:px-6"
      >
        <label
          htmlFor="uji-nilai"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]"
        >
          <FlaskConical className="h-4 w-4 text-[var(--cobalt)]" />
          Uji suatu nilai x:
        </label>
        <input
          id="uji-nilai"
          type="number"
          step="any"
          value={testInput}
          onChange={(e) => setTestInput(e.target.value)}
          className="w-24 rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ink)] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
        >
          <Eye className="h-3.5 w-3.5" />
          Uji
        </button>
        {testResult && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
              testResult.holds
                ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
            }`}
            role="status"
          >
            {testResult.holds ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> x = {testResult.candidate} memenuhi
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" /> x = {testResult.candidate} tidak memenuhi
              </>
            )}
          </span>
        )}
      </form>
    </div>
  );
}
