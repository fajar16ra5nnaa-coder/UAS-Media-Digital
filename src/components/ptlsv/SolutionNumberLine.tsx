"use client";

import React, { useState } from "react";
import { CheckCircle2, Eraser, LineChart, XCircle } from "lucide-react";
import {
  intervalNotation,
  relationSymbol,
  verifyIneqValue,
  type IneqRelation,
  type InequalityState,
} from "@/lib/math/ineq-engine";
import { formatRat, rat, toNumber, type Rational } from "@/lib/math/rational";
import { MiniNumberLine } from "./MiniNumberLine";

interface SolutionNumberLineProps {
  /** State pertidaksamaan yang sedang dikerjakan (dipakai untuk uji terhadap pertidaksamaan AWAL) */
  state: InequalityState;
  /** Relasi solusi (sudah terisolasi) */
  relation: IneqRelation;
  /** Batas solusi eksak */
  boundary: Rational;
}

/**
 * Garis bilangan solusi yang SINKRON dengan misi aktif:
 * muncul otomatis begitu solusi x ditemukan, dan setiap angka
 * pada sumbu dapat diklik untuk menguji memenuhi / tidak.
 */
export function SolutionNumberLine({
  state,
  relation,
  boundary,
}: SolutionNumberLineProps) {
  const [testValue, setTestValue] = useState<number | null>(null);
  const [testHolds, setTestHolds] = useState<boolean | null>(null);

  const boundaryNum = toNumber(boundary);
  const min = Math.min(-10, Math.floor(boundaryNum) - 4);
  const max = Math.max(10, Math.ceil(boundaryNum) + 4);

  function handlePick(v: number) {
    const check = verifyIneqValue(state, rat(v));
    setTestValue(v);
    setTestHolds(check.holds);
  }

  return (
    <div className="rounded-xl border border-[var(--cobalt)]/30 bg-[var(--cobalt-soft)]/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/80 text-[var(--cobalt)]">
            <LineChart className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-[var(--ink)]">
              Garis Bilangan Solusi
            </h3>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--ink-subtle)]">
              Sinkron dengan misi · klik angka untuk menguji
            </p>
          </div>
        </div>
        {testValue !== null && (
          <button
            type="button"
            onClick={() => {
              setTestValue(null);
              setTestHolds(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[var(--ink-muted)] transition hover:text-[var(--ink)]"
          >
            <Eraser className="h-3.5 w-3.5" />
            Hapus titik uji
          </button>
        )}
      </div>

      <div className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-white p-2">
        <MiniNumberLine
          relation={relation}
          boundary={boundaryNum}
          min={min}
          max={max}
          height={120}
          interactive
          testValue={testValue}
          testHolds={testHolds}
          onPick={handlePick}
          title={`x ${relationSymbol(relation)} ${formatRat(boundary)}`}
        />
      </div>

      {/* Tiga notasi setara — sama seperti Garis Bilangan Interaktif */}
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-center">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
            Pertidaksamaan
          </p>
          <p className="mt-1 font-mono text-lg font-bold leading-7 text-[var(--ink)]">
            x {relationSymbol(relation)} {formatRat(boundary)}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-center">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
            Notasi Interval
          </p>
          <p className="mt-1 font-mono text-lg font-bold leading-7 text-[var(--ink)]">
            {intervalNotation(relation, boundary)}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-center">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
            Pembentuk Himpunan
          </p>
          <p className="mt-1 font-mono text-sm font-bold leading-7 text-[var(--ink)]">
            {"{ x | x ∈ ℝ, x "}
            {relationSymbol(relation)} {formatRat(boundary)}
            {" }"}
          </p>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold text-[var(--ink-subtle)]">
          <span
            aria-hidden="true"
            className={`inline-block h-3 w-3 rounded-full ${
              relation === "<" || relation === ">"
                ? "border-2 border-[var(--cobalt)] bg-white"
                : "bg-[var(--cobalt)]"
            }`}
          />
          Titik batas{" "}
          {relation === "<" || relation === ">"
            ? "terbuka (tidak termasuk)"
            : "tertutup (termasuk)"}
        </p>
        {testValue !== null && testHolds !== null && (
          <p
            role="status"
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              testHolds
                ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
            }`}
          >
            {testHolds ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <XCircle className="h-3.5 w-3.5" />
            )}
            x = {testValue} {testHolds ? "memenuhi" : "tidak memenuhi"}
          </p>
        )}
      </div>
    </div>
  );
}
