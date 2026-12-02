"use client";

import React, { useState } from "react";
import { CheckCircle2, Eraser, LineChart, XCircle } from "lucide-react";
import {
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

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-bold text-[var(--ink)]">
          Batas: x = {formatRat(boundary)}{" "}
          <span className="text-[var(--ink-subtle)]">
            ({relation === "<" || relation === ">" ? "tidak termasuk" : "termasuk"})
          </span>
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
