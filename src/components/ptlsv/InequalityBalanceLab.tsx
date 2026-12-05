"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  FlaskConical,
  RotateCcw,
  Scale,
  Sparkles,
  Undo2,
} from "lucide-react";
import {
  applyIneqBothSides,
  applyIneqSingleSide,
  checkIsolated,
  createInequality,
  formatInequality,
  relationSymbol,
  verifyIneqValue,
  type InequalityState,
  type IneqRelation,
} from "@/lib/math/ineq-engine";
import { formatRat, isIntegerRat, rat, toNumber } from "@/lib/math/rational";
import { formatSide, type BothSidesOp, type LinearSide } from "@/lib/math/plsv-engine";
import {
  getContingentScaffoldingForInequality,
  type IneqScaffoldPattern,
  type ScaffoldingLevel,
} from "@/lib/pedagogy/scaffolding";
import { ScaffoldingDrawer } from "@/components/ScaffoldingDrawer";
import { SolutionNumberLine } from "./SolutionNumberLine";

interface InequalityBalanceLabProps {
  leftX: number;
  leftC: number;
  rightX: number;
  rightC: number;
  relation: IneqRelation;
  missionLabel?: string;
  missionDescription?: string;
  compact?: boolean;
  onSolved?: (solution: { relation: IneqRelation; boundary: string }) => void;
}

function renderSideTiles(side: LinearSide, prefix: string) {
  const xIsInt = isIntegerRat(side.x);
  const cIsInt = isIntegerRat(side.c);
  const xVal = toNumber(side.x);
  const cVal = toNumber(side.c);
  const xAbs = Math.abs(Math.round(xVal));
  const cAbs = Math.abs(Math.round(cVal));

  const elements: React.ReactNode[] = [];

  if (side.x.num !== 0) {
    if (xIsInt && xAbs <= 8) {
      for (let i = 0; i < xAbs; i++) {
        elements.push(
          <span
            key={`${prefix}-x-${i}`}
            className={`${
              xVal > 0 ? "tile-x" : "tile-neg-x"
            } inline-flex h-9 min-w-[44px] items-center justify-center rounded-md px-2 font-mono text-xs font-bold`}
          >
            {xVal > 0 ? "+x" : "−x"}
          </span>
        );
      }
    } else {
      elements.push(
        <span
          key={`${prefix}-x-grouped`}
          className={`${
            xVal > 0 ? "tile-x" : "tile-neg-x"
          } inline-flex h-9 items-center justify-center rounded-md px-3 font-mono text-xs font-bold`}
        >
          {formatRat(side.x)}x
        </span>
      );
    }
  }

  if (side.c.num !== 0) {
    if (cIsInt && cAbs <= 12) {
      for (let i = 0; i < cAbs; i++) {
        elements.push(
          <span
            key={`${prefix}-c-${i}`}
            className={`${
              cVal > 0 ? "tile-one" : "tile-neg-one"
            } inline-flex h-8 w-8 items-center justify-center rounded-md font-mono text-xs font-bold`}
          >
            {cVal > 0 ? "+1" : "−1"}
          </span>
        );
      }
    } else {
      elements.push(
        <span
          key={`${prefix}-c-grouped`}
          className={`${
            cVal > 0 ? "tile-one" : "tile-neg-one"
          } inline-flex h-8 items-center justify-center rounded-md px-2.5 font-mono text-xs font-bold`}
        >
          {cVal > 0 ? `+${formatRat(side.c)}` : formatRat(side.c)}
        </span>
      );
    }
  }

  if (elements.length === 0) {
    elements.push(
      <span
        key={`${prefix}-zero`}
        className="inline-flex h-8 items-center rounded-md border border-dashed border-[var(--border)] px-3 font-mono text-xs font-semibold text-[var(--ink-subtle)]"
      >
        0 (kosong)
      </span>
    );
  }

  return elements;
}

export function InequalityBalanceLab({
  leftX,
  leftC,
  rightX,
  rightC,
  relation,
  missionLabel,
  missionDescription,
  onSolved,
}: InequalityBalanceLabProps) {
  const [stack, setStack] = useState<InequalityState[]>(() => [
    createInequality(leftX, leftC, rightX, rightC, relation),
  ]);
  const [controlMode, setControlMode] = useState<"both" | "single">("both");
  const [customKind, setCustomKind] =
    useState<BothSidesOp["kind"]>("sub_const");
  const [customAmount, setCustomAmount] = useState<string>("1");
  const [singleSide, setSingleSide] = useState<"left" | "right">("left");
  const [singleKind, setSingleKind] = useState<
    "add_const" | "sub_const" | "add_x" | "sub_x"
  >("sub_const");
  const [singleAmount, setSingleAmount] = useState<string>("1");
  const [feedback, setFeedback] = useState<{
    tone: "info" | "warn" | "error" | "success";
    message: string;
  } | null>(null);
  const [flippedFlash, setFlippedFlash] = useState(false);
  const [activePattern, setActivePattern] =
    useState<IneqScaffoldPattern>("GENERAL_STUCK");
  const [unlockedHint, setUnlockedHint] = useState<0 | ScaffoldingLevel>(0);
  const [subInput, setSubInput] = useState<string>("");
  const [subResult, setSubResult] = useState<{
    leftStr: string;
    rightStr: string;
    holds: boolean;
    candidate: string;
    relationSymbolText: string;
  } | null>(null);
  const [hasNotifiedSolved, setHasNotifiedSolved] = useState(false);

  useEffect(() => {
    setStack([createInequality(leftX, leftC, rightX, rightC, relation)]);
    setFeedback(null);
    setFlippedFlash(false);
    setSubInput("");
    setSubResult(null);
    setHasNotifiedSolved(false);
    setActivePattern("GENERAL_STUCK");
    setUnlockedHint(0);
  }, [leftX, leftC, rightX, rightC, relation]);

  useEffect(() => {
    if (!flippedFlash) return;
    const t = setTimeout(() => setFlippedFlash(false), 1100);
    return () => clearTimeout(t);
  }, [flippedFlash]);

  const current = stack[stack.length - 1];
  const isolated = checkIsolated(current);
  const solved = isolated.solved;
  const solutionRelation = solved ? isolated.relation : null;
  const solutionBoundary = isolated.boundary ? formatRat(isolated.boundary) : null;
  const isStrict = current.relation === "<" || current.relation === ">";
  const angle = isStrict ? 8.5 : 5;
  const rawAngle =
    current.relation === ">" || current.relation === ">=" ? -angle : angle;

  useEffect(() => {
    if (solved && !hasNotifiedSolved && solutionRelation && isolated.boundary) {
      setHasNotifiedSolved(true);
      setSubInput(formatRat(isolated.boundary));
      onSolved?.({
        relation: solutionRelation,
        boundary: formatRat(isolated.boundary),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved]);

  function executeBothSides(op: BothSidesOp) {
    const result = applyIneqBothSides(current, op);
    if (!result.ok) {
      setFeedback({ tone: "error", message: result.message });
      setActivePattern("DIVIDE_BY_ZERO");
      setUnlockedHint((prev) => (prev === 0 ? 1 : prev));
      return;
    }

    setStack((prev) => [...prev, result.state]);

    if (result.flipped) {
      setFlippedFlash(true);
      setFeedback({
        tone: "warn",
        message: `Tanda BERBALIK! Kamu ${
          op.kind === "div_const" ? "membagi" : "mengalikan"
        } dengan bilangan negatif (${op.amount}), sehingga ${
          relationSymbol(current.relation)
        } menjadi ${relationSymbol(result.state.relation)}.`,
      });
      setActivePattern("SIGN_FLIP_NEGATIVE");
      setUnlockedHint((prev) => (prev === 0 ? 1 : prev));
    } else if (result.warningCode === "PRODUCES_FRACTION") {
      setFeedback({
        tone: "warn",
        message:
          "Operasi sah secara matematis (pecahan eksak), namun kamu juga bisa netralkan konstanta dulu agar bilangan bulat.",
      });
      setActivePattern("PRODUCES_FRACTION");
    } else {
      setFeedback({
        tone: "info",
        message: `Operasi diterapkan pada kedua ruas — tanda ${relationSymbol(
          result.state.relation
        )} tetap.`,
      });
      setActivePattern("GENERAL_STUCK");
    }
  }

  function handleCustomSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(customAmount);
    if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
      setFeedback({
        tone: "error",
        message: "Masukkan bilangan bulat untuk operasi timbangan.",
      });
      return;
    }
    executeBothSides({ kind: customKind, amount: parsed });
  }

  function executeSingleSide(
    side: "left" | "right",
    deltaX: number,
    deltaC: number
  ) {
    const next = applyIneqSingleSide(current, side, deltaX, deltaC);
    setStack((prev) => [...prev, next]);
    setFeedback({
      tone: "error",
      message: `Mengubah ${
        side === "left" ? "ruas kiri" : "ruas kanan"
      } saja membuat pertidaksamaan tidak lagi ekuivalen dengan soal awal — solusi yang benar berubah. Urungkan langkahmu.`,
    });
    setActivePattern("SINGLE_SIDE_OP");
    setUnlockedHint((prev) => (prev === 0 ? 1 : prev));
  }

  function handleSingleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(singleAmount);
    if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
      setFeedback({
        tone: "error",
        message: "Masukkan bilangan bulat untuk operasi timbangan.",
      });
      return;
    }
    if (parsed === 0) {
      setFeedback({
        tone: "error",
        message: "Masukkan bilangan selain 0 agar operasi memberi perubahan.",
      });
      return;
    }
    const deltaX =
      singleKind === "add_x" ? parsed : singleKind === "sub_x" ? -parsed : 0;
    const deltaC =
      singleKind === "add_const"
        ? parsed
        : singleKind === "sub_const"
          ? -parsed
          : 0;
    executeSingleSide(singleSide, deltaX, deltaC);
  }

  function handleUndo() {
    if (stack.length <= 1) return;
    setStack((prev) => prev.slice(0, -1));
    setFeedback({ tone: "info", message: "Langkah terakhir diurungkan." });
  }

  function handleReset() {
    setStack([createInequality(leftX, leftC, rightX, rightC, relation)]);
    setFeedback(null);
    setFlippedFlash(false);
    setSubInput("");
    setSubResult(null);
    setHasNotifiedSolved(false);
    setActivePattern("GENERAL_STUCK");
    setUnlockedHint(0);
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = subInput.trim();
    let candidate = rat(0);
    if (trimmed.includes("/")) {
      const [nStr, dStr] = trimmed.split("/");
      const n = Number(nStr);
      const d = Number(dStr);
      if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return;
      candidate = rat(n, d);
    } else {
      const num = Number(trimmed);
      if (!Number.isFinite(num)) return;
      const scaled = Math.round(num * 100);
      candidate = rat(scaled, 100);
    }

    const check = verifyIneqValue(current, candidate);
    setSubResult({
      leftStr: formatRat(check.leftVal),
      rightStr: formatRat(check.rightVal),
      holds: check.holds,
      candidate: formatRat(candidate),
      relationSymbolText: relationSymbol(check.relation),
    });
  }

  const scaffoldingResponse =
    unlockedHint > 0
      ? getContingentScaffoldingForInequality(
          activePattern,
          current,
          Math.min(unlockedHint, 3) as ScaffoldingLevel
        )
      : null;

  function handleUnlockNextHint() {
    setUnlockedHint(
      (prev) => Math.min(3, prev + 1) as 0 | ScaffoldingLevel
    );
  }

  const ineqText = formatInequality(current.left, current.right, current.relation);

  return (
    <div className="space-y-4">
      {/* Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5">
        <div>
          {missionLabel && (
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--cobalt)]">
              {missionLabel}
            </div>
          )}
          <div className="mt-0.5 flex flex-wrap items-center gap-3">
            <span className="font-mono text-2xl font-bold tracking-tight text-[var(--ink)]">
              {ineqText}
            </span>
          </div>
          {missionDescription && (
            <p className="mt-1 text-xs text-[var(--ink-muted)]">{missionDescription}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={stack.length <= 1}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] transition hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Urungkan
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-muted)] transition hover:bg-[var(--surface-muted)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi
          </button>
        </div>
      </div>

      {/* Banner terpantul (×/÷ negatif) */}
      {flippedFlash && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-4 py-3 text-xs font-semibold text-[var(--ochre-ink)]"
        >
          <ArrowLeftRight className="h-4 w-4 shrink-0" />
          Tanda pertidaksamaan TERPANTUL terhadap 0 — karena kamu mengalikan atau
          membagi dengan bilangan negatif!
        </div>
      )}

      {/* Area Utama: Timbangan (7) + Panel Kontrol (5) */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Kartu timbangan */}
        <div className="space-y-4 lg:col-span-7">
          <div className="math-grid-bg relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-[var(--ink-subtle)]">
              <span className="font-mono uppercase tracking-wider">
                Papan Timbangan Pertidaksamaan
              </span>
              <div className="flex items-center gap-2 font-mono">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[var(--cobalt)]" /> +x
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[var(--emerald)]" /> +1
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[var(--vermilion)]" /> −1
                </span>
              </div>
            </div>

            <div className="py-4">
              <div
                className={`mx-auto max-w-xl transition-transform duration-500 ease-out ${
                  flippedFlash ? "animate-rs-flip" : ""
                }`}
                style={{ transform: `rotate(${rawAngle}deg)` }}
              >
                <div className="grid grid-cols-2 gap-6">
                  {/* Ruas Kiri */}
                  <div className="flex flex-col items-center">
                    <div className="flex min-h-[120px] w-full flex-col justify-between rounded-xl border-2 border-[var(--vermilion)]/50 bg-[var(--surface)]/95 p-3 shadow-xs">
                      <div className="flex flex-wrap content-start gap-1.5">
                        {renderSideTiles(current.left, "left")}
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-1.5 font-mono text-xs">
                        <span className="text-[10px] uppercase text-[var(--ink-subtle)]">
                          Ruas Kiri
                        </span>
                        <span className="font-bold text-[var(--ink)]">
                          {formatSide(current.left)}
                        </span>
                      </div>
                    </div>
                    <div className="h-3 w-1.5 bg-[var(--ink)]" />
                  </div>

                  {/* Ruas Kanan */}
                  <div className="flex flex-col items-center">
                    <div className="flex min-h-[120px] w-full flex-col justify-between rounded-xl border-2 border-[var(--vermilion)]/50 bg-[var(--surface)]/95 p-3 shadow-xs">
                      <div className="flex flex-wrap content-start gap-1.5">
                        {renderSideTiles(current.right, "right")}
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-1.5 font-mono text-xs">
                        <span className="text-[10px] uppercase text-[var(--ink-subtle)]">
                          Ruas Kanan
                        </span>
                        <span className="font-bold text-[var(--ink)]">
                          {formatSide(current.right)}
                        </span>
                      </div>
                    </div>
                    <div className="h-3 w-1.5 bg-[var(--ink)]" />
                  </div>
                </div>

                {/* Beam */}
                <div className="h-2.5 w-full rounded-full bg-[var(--vermilion)]" />
              </div>

              {/* Fulcrum */}
              <div className="flex flex-col items-center">
                <div
                  className={`-mt-1 flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-lg font-extrabold shadow-xs transition ${
                    isStrict
                      ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                      : "border-[var(--ochre-border)] bg-[var(--ochre-bg)] text-[var(--ochre-ink)]"
                  }`}
                  aria-live="polite"
                  title={
                    isStrict
                      ? "Batas TIDAK termasuk"
                      : "Batas TERMASUK (boleh sama)"
                  }
                >
                  {relationSymbol(current.relation)}
                </div>
                <div className="h-2 w-28 rounded-t-md bg-[var(--ink)]" />
                <div className="h-1.5 w-40 rounded-full bg-[var(--border)]" />
              </div>
            </div>

            {/* Live Feedback Bar */}
            {feedback && (
              <div
                role="status"
                className={`mt-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                  feedback.tone === "error"
                    ? "border-[var(--vermilion)]/30 bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                    : feedback.tone === "warn"
                    ? "border-[var(--ochre-border)] bg-[var(--ochre-bg)] text-[var(--ochre-ink)]"
                    : feedback.tone === "success"
                    ? "border-[var(--emerald)]/30 bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    : "border-[var(--cobalt)]/25 bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                }`}
              >
                {feedback.message}
              </div>
            )}
          </div>

          {/* Operation Console */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div className="inline-flex rounded-lg bg-[var(--surface-muted)] p-1">
                <button
                  type="button"
                  onClick={() => setControlMode("both")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    controlMode === "both"
                      ? "bg-[var(--surface)] text-[var(--cobalt)] shadow-2xs"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Scale className="h-3.5 w-3.5" />
                  Operasi Pada Kedua Ruas
                </button>
                <button
                  type="button"
                  onClick={() => setControlMode("single")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    controlMode === "single"
                      ? "bg-[var(--surface)] text-[var(--vermilion)] shadow-2xs"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  Operasi Pada Satu Ruas
                </button>
              </div>
            </div>

            {controlMode === "both" ? (
              <div className="mt-3 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => executeBothSides({ kind: "add_const", amount: 1 })}
                    className="tile-one rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition hover:opacity-90"
                  >
                    +1 kedua ruas
                  </button>
                  <button
                    type="button"
                    onClick={() => executeBothSides({ kind: "sub_const", amount: 1 })}
                    className="tile-neg-one rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition hover:opacity-90"
                  >
                    −1 kedua ruas
                  </button>
                  <button
                    type="button"
                    onClick={() => executeBothSides({ kind: "add_x", amount: 1 })}
                    className="tile-x rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition hover:opacity-90"
                  >
                    +x kedua ruas
                  </button>
                  <button
                    type="button"
                    onClick={() => executeBothSides({ kind: "sub_x", amount: 1 })}
                    className="tile-neg-x rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition hover:opacity-90"
                  >
                    −x kedua ruas
                  </button>
                </div>

                <form
                  onSubmit={handleCustomSubmit}
                  className="flex flex-wrap items-end gap-2 border-t border-[var(--border-subtle)] pt-3"
                >
                  <div className="min-w-[170px] flex-1">
                    <label
                      htmlFor="ineq-op-kind"
                      className="mb-1 block text-[11px] font-semibold text-[var(--ink-muted)]"
                    >
                      Jenis Operasi Kedua Ruas
                    </label>
                    <select
                      id="ineq-op-kind"
                      value={customKind}
                      onChange={(e) =>
                        setCustomKind(e.target.value as BothSidesOp["kind"])
                      }
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
                    >
                      <option value="add_const">Tambah konstanta (+)</option>
                      <option value="sub_const">Kurangi konstanta (−)</option>
                      <option value="add_x">Tambah variabel (+ax)</option>
                      <option value="sub_x">Kurangi variabel (−ax)</option>
                      <option value="mul_const">Kalikan kedua ruas (×)</option>
                      <option value="div_const">Bagi kedua ruas (÷)</option>
                    </select>
                  </div>
                  <div className="w-24">
                    <label
                      htmlFor="ineq-op-amount"
                      className="mb-1 block text-[11px] font-semibold text-[var(--ink-muted)]"
                    >
                      Bilangan
                    </label>
                    <input
                      id="ineq-op-amount"
                      type="number"
                      step="1"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs font-semibold text-[var(--ink)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)]"
                  >
                    Terapkan Kedua Ruas
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  Coba ubah <strong>satu ruas saja</strong> dan lihat bagaimana
                  solusi pertidaksamaan berbeda dari soal awal.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-3">
                    <div className="mb-2 font-mono text-[11px] font-bold uppercase text-[var(--ink)]">
                      Hanya Ruas Kiri
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => executeSingleSide("left", 0, 1)}
                        className="tile-one rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        +1
                      </button>
                      <button
                        type="button"
                        onClick={() => executeSingleSide("left", 0, -1)}
                        className="tile-neg-one rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        −1
                      </button>
                      <button
                        type="button"
                        onClick={() => executeSingleSide("left", 1, 0)}
                        className="tile-x rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        +x
                      </button>
                      <button
                        type="button"
                        onClick={() => executeSingleSide("left", -1, 0)}
                        className="tile-neg-x rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        −x
                      </button>
                    </div>
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-3">
                    <div className="mb-2 font-mono text-[11px] font-bold uppercase text-[var(--ink)]">
                      Hanya Ruas Kanan
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => executeSingleSide("right", 0, 1)}
                        className="tile-one rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        +1
                      </button>
                      <button
                        type="button"
                        onClick={() => executeSingleSide("right", 0, -1)}
                        className="tile-neg-one rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        −1
                      </button>
                      <button
                        type="button"
                        onClick={() => executeSingleSide("right", 1, 0)}
                        className="tile-x rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        +x
                      </button>
                      <button
                        type="button"
                        onClick={() => executeSingleSide("right", -1, 0)}
                        className="tile-neg-x rounded px-2.5 py-1 font-mono text-xs font-bold transition hover:opacity-90"
                      >
                        −x
                      </button>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleSingleSubmit}
                  className="flex flex-wrap items-end gap-2 border-t border-[var(--border-subtle)] pt-3"
                >
                  <div className="min-w-[150px] flex-1">
                    <label
                      htmlFor="ineq-single-side"
                      className="mb-1 block text-[11px] font-semibold text-[var(--ink-muted)]"
                    >
                      Ruas yang Diubah
                    </label>
                    <select
                      id="ineq-single-side"
                      value={singleSide}
                      onChange={(e) =>
                        setSingleSide(e.target.value as "left" | "right")
                      }
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
                    >
                      <option value="left">Ruas Kiri Saja</option>
                      <option value="right">Ruas Kanan Saja</option>
                    </select>
                  </div>
                  <div className="min-w-[170px] flex-1">
                    <label
                      htmlFor="ineq-single-kind"
                      className="mb-1 block text-[11px] font-semibold text-[var(--ink-muted)]"
                    >
                      Jenis Operasi Satu Ruas
                    </label>
                    <select
                      id="ineq-single-kind"
                      value={singleKind}
                      onChange={(e) =>
                        setSingleKind(
                          e.target.value as
                            | "add_const"
                            | "sub_const"
                            | "add_x"
                            | "sub_x"
                        )
                      }
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
                    >
                      <option value="sub_const">Kurangi konstanta (−)</option>
                      <option value="add_const">Tambah konstanta (+)</option>
                      <option value="sub_x">Kurangi variabel (−ax)</option>
                      <option value="add_x">Tambah variabel (+ax)</option>
                    </select>
                  </div>
                  <div className="w-24">
                    <label
                      htmlFor="ineq-single-amount"
                      className="mb-1 block text-[11px] font-semibold text-[var(--ink-muted)]"
                    >
                      Bilangan
                    </label>
                    <input
                      id="ineq-single-amount"
                      type="number"
                      step="1"
                      value={singleAmount}
                      onChange={(e) => setSingleAmount(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs font-semibold text-[var(--ink)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)]"
                  >
                    Terapkan Satu Ruas
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>

        {/* Panel kanan: Aturan + Jejak + Uji nilai */}
        <div className="space-y-4 lg:col-span-5">
          {/* Aturan Tanda */}
          <div className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--ochre-ink)]">
              <AlertTriangle className="h-4 w-4" />
              Aturan Tanda Pertidaksamaan
            </p>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-[var(--ink)]">
              <li>
                <strong>1.</strong> Kedua ruas <strong>+ / −</strong> bilangan apa pun → tanda{" "}
                <strong>TETAP</strong>.
              </li>
              <li>
                <strong>2.</strong> Kedua ruas <strong>× / ÷</strong> bilangan{" "}
                <strong>POSITIF</strong> → tanda <strong>TETAP</strong>.
              </li>
              <li>
                <strong>3.</strong> Kedua ruas <strong>× / ÷</strong> bilangan{" "}
                <strong>NEGATIF</strong> → tanda <strong>BERBALIK</strong> (&lt; ↔ &gt;, ≤ ↔ ≥).
              </li>
            </ul>
          </div>

          {/* Langkah-langkah penyelesaian */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
              <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                Langkah-langkah penyelesaian
              </h3>
              <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                {current.history.length - 1} langkah
              </span>
            </div>
            <ol className="mt-3 max-h-[240px] space-y-2 overflow-y-auto pr-1">
              {current.history.map((step, i) => (
                <li
                  key={i}
                  className={`rounded-lg border px-3 py-2 ${
                    step.flipped
                      ? "border-[var(--ochre-border)] bg-[var(--ochre-bg)]"
                      : i === current.history.length - 1
                      ? "border-[var(--cobalt)]/40 bg-[var(--cobalt-soft)]/60"
                      : "border-[var(--border-subtle)] bg-[var(--surface-muted)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-[var(--ink)]">
                      {i > 0 && (
                        <span className="mr-1.5 text-[var(--cobalt)]">↔</span>
                      )}
                      {step.expression}
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {step.flipped && (
                        <span className="rounded bg-[var(--vermilion)] px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">
                          BERBALIK
                        </span>
                      )}
                      <span className="font-mono text-[10px] text-[var(--ink-subtle)]">
                        #{i}
                      </span>
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                    {step.operationLabel}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Adaptive 3-Level Scaffolding */}
          <ScaffoldingDrawer
            response={scaffoldingResponse}
            unlockedLevel={unlockedHint}
            maxAllowedLevel={3}
            onUnlockNext={handleUnlockNextHint}
          />

          {/* Garis Bilangan Solusi — muncul otomatis saat x ditemukan */}
          {solved && solutionRelation && isolated.boundary && (
            <SolutionNumberLine
              state={current}
              relation={solutionRelation}
              boundary={isolated.boundary}
            />
          )}

          {/* Uji Substitusi */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--emerald)]" />
              <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                Uji Substitusi ke Pertidaksamaan Awal
              </h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
              Masukkan nilai <code className="font-mono font-bold">x</code>{" "}
              untuk membuktikan bahwa nilainya memenuhi pertidaksamaan awal{" "}
              <code className="font-mono font-semibold text-[var(--ink)]">
                {formatInequality(
                  current.initialLeft,
                  current.initialRight,
                  current.initialRelation
                )}
              </code>
              .
            </p>
            <form
              onSubmit={handleVerify}
              className="mt-2.5 flex items-center gap-2"
            >
              <span className="font-mono text-xs font-bold text-[var(--ink)]">
                x =
              </span>
              <input
                id="ineq-sub-input"
                type="text"
                inputMode="text"
                value={subInput}
                onChange={(e) => setSubInput(e.target.value)}
                placeholder="mis. 5 atau -2 atau 7/2"
                className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink)]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[var(--emerald)] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
              >
                Uji Nilai
              </button>
            </form>
            {subResult && (
              <div
                role="status"
                className={`mt-2.5 rounded-lg border px-3 py-2 font-mono text-xs ${
                  subResult.holds
                    ? "border-[var(--emerald)]/30 bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    : "border-[var(--vermilion)]/30 bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                }`}
              >
                Jika x = {subResult.candidate}: Ruas Kiri = {subResult.leftStr}{" "}
                {subResult.relationSymbolText} Ruas Kanan ={" "}
                {subResult.rightStr} →{" "}
                <strong>
                  {subResult.holds
                    ? "MEMENUHI!"
                    : "TIDAK MEMENUHI, cek lagi!"}
                </strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
