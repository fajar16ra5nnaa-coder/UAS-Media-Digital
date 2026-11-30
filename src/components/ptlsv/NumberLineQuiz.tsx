"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";
import type { IneqRelation } from "@/lib/math/ineq-engine";
import { MiniNumberLine } from "./MiniNumberLine";

const BEST_KEY = "ruassetara_ptlsv_numberline_quiz_v1";

interface GraphSpec {
  relation: IneqRelation;
  boundary: number;
}

type Question =
  | {
      id: string;
      kind: "graph";
      prompt: string;
      options: GraphSpec[];
      answer: number;
      explanation: string;
    }
  | {
      id: string;
      kind: "inequality";
      graphShown: GraphSpec;
      options: string[];
      answer: number;
      explanation: string;
    };

const QUESTIONS: Question[] = [
  {
    id: "q1",
    kind: "graph",
    prompt: "x > 2",
    options: [
      { relation: ">", boundary: 2 },
      { relation: ">=", boundary: 2 },
      { relation: "<", boundary: 2 },
      { relation: ">", boundary: -2 },
    ],
    answer: 0,
    explanation:
      "x > 2 berarti titik 2 TIDAK termasuk (lingkaran terbuka) dan arsiran ke kanan.",
  },
  {
    id: "q2",
    kind: "graph",
    prompt: "x ≤ −3",
    options: [
      { relation: "<", boundary: -3 },
      { relation: "<=", boundary: 3 },
      { relation: ">=", boundary: -3 },
      { relation: "<=", boundary: -3 },
    ],
    answer: 3,
    explanation:
      "x ≤ −3: titik −3 TERMASUK (lingkaran penuh), arsiran ke kiri (bilangan lebih kecil).",
  },
  {
    id: "q3",
    kind: "graph",
    prompt: "x ≥ 0",
    options: [
      { relation: ">=", boundary: 0 },
      { relation: ">", boundary: 0 },
      { relation: "<=", boundary: 0 },
      { relation: ">=", boundary: 4 },
    ],
    answer: 0,
    explanation:
      "x ≥ 0: titik 0 termasuk (lingkaran penuh) dan arsiran ke kanan, mulai dari 0.",
  },
  {
    id: "q4",
    kind: "graph",
    prompt: "x < 1",
    options: [
      { relation: "<=", boundary: 1 },
      { relation: ">", boundary: 1 },
      { relation: "<", boundary: -1 },
      { relation: "<", boundary: 1 },
    ],
    answer: 3,
    explanation:
      "x < 1: titik 1 tidak termasuk (terbuka), arsiran ke kiri.",
  },
  {
    id: "q5",
    kind: "graph",
    prompt: "x ≤ 5",
    options: [
      { relation: ">=", boundary: 5 },
      { relation: "<=", boundary: 5 },
      { relation: "<", boundary: 5 },
      { relation: "<=", boundary: -5 },
    ],
    answer: 1,
    explanation:
      "x ≤ 5: titik 5 termasuk (penuh), arsiran ke kiri.",
  },
  {
    id: "q6",
    kind: "graph",
    prompt: "x > −4",
    options: [
      { relation: ">=", boundary: -4 },
      { relation: "<", boundary: -4 },
      { relation: ">", boundary: 4 },
      { relation: ">", boundary: -4 },
    ],
    answer: 3,
    explanation:
      "x > −4: titik −4 tidak termasuk (terbuka), arsiran ke kanan.",
  },
  {
    id: "q7",
    kind: "inequality",
    graphShown: { relation: "<", boundary: -1 },
    options: ["x ≤ −1", "x < −1", "x ≥ −1", "x > −1"],
    answer: 1,
    explanation:
      "Lingkaran terbuka di −1 → batas tidak termasuk; arsiran ke kiri → x lebih kecil dari −1. Jadi x < −1.",
  },
  {
    id: "q8",
    kind: "inequality",
    graphShown: { relation: ">=", boundary: 3 },
    options: ["x > 3", "x ≤ 3", "x ≥ 3", "x < 3"],
    answer: 2,
    explanation:
      "Lingkaran penuh di 3 → batas termasuk; arsiran ke kanan → x ≥ 3.",
  },
  {
    id: "q9",
    kind: "inequality",
    graphShown: { relation: ">", boundary: 0 },
    options: ["x ≥ 0", "x < 0", "x ≤ 0", "x > 0"],
    answer: 3,
    explanation:
      "Lingkaran terbuka di 0, arsiran ke kanan → x > 0.",
  },
  {
    id: "q10",
    kind: "inequality",
    graphShown: { relation: "<=", boundary: -2 },
    options: ["x < −2", "x ≥ −2", "x ≤ −2", "x > −2"],
    answer: 2,
    explanation:
      "Lingkaran penuh di −2, arsiran ke kiri → x ≤ −2.",
  },
];

function scoreLabel(score: number): string {
  if (score === 10) return "Sempurna! Kamu ahli garis bilangan 🏆";
  if (score >= 8) return "Hebat! Tinggal sedikit lagi menuju sempurna.";
  if (score >= 6) return "Sudah cukup baik — baca pembahasan soal yang salah.";
  if (score >= 4) return "Masih perlu latihan. Perhatikan lingkaran terbuka/tertutupnya.";
  return "Ulangi materinya dulu, lalu coba lagi. Kamu pasti bisa!";
}

export function NumberLineQuiz() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array(QUESTIONS.length).fill(null)
  );
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BEST_KEY);
      if (saved !== null) {
        const parsed = Number(saved);
        if (Number.isFinite(parsed)) setBest(parsed);
      }
    } catch {
      // abaikan error storage
    }
  }, []);

  const question = QUESTIONS[idx];
  const score = useMemo(
    () => answers.filter((a, i) => a === QUESTIONS[i].answer).length,
    [answers]
  );

  function choose(optionIndex: number) {
    if (locked) return;
    setSelected(optionIndex);
    setLocked(true);
    setAnswers((prev) => {
      const next = [...prev];
      next[idx] = optionIndex;
      return next;
    });
  }

  function next() {
    if (idx < QUESTIONS.length - 1) {
      setIdx(idx + 1);
      setSelected(null);
      setLocked(false);
      return;
    }
    setFinished(true);
    try {
      const prevBest = best ?? -1;
      if (score > prevBest) {
        localStorage.setItem(BEST_KEY, String(score));
        setBest(score);
      }
    } catch {
      // abaikan error storage
    }
  }

  function retry() {
    setIdx(0);
    setSelected(null);
    setLocked(false);
    setAnswers(Array(QUESTIONS.length).fill(null));
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center sm:p-10">
        <Award
          className={`mx-auto h-16 w-16 ${
            score >= 8 ? "text-[var(--emerald)]" : score >= 6 ? "text-[var(--ochre-ink)]" : "text-[var(--vermilion)]"
          }`}
          strokeWidth={1.5}
        />
        <h3 className="mt-4 font-display text-3xl font-extrabold text-[var(--ink)]">
          Skor kamu: {score}/{QUESTIONS.length}
        </h3>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">{scoreLabel(score)}</p>
        {best !== null && (
          <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
            Skor terbaik: {best}/{QUESTIONS.length}
          </p>
        )}
        {/* Rekap per soal */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {QUESTIONS.map((q, i) => {
            const ok = answers[i] === q.answer;
            return (
              <span
                key={q.id}
                title={`Soal ${i + 1}: ${ok ? "benar" : "salah"}`}
                className={`flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                  ok
                    ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                }`}
              >
                {i + 1}
              </span>
            );
          })}
        </div>
        <button
          type="button"
          onClick={retry}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--cobalt)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--cobalt-dark,#1E40AF)]"
        >
          <RotateCcw className="h-4 w-4" />
          Ulangi Kuis
        </button>
      </div>
    );
  }

  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      {/* Header kuis */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-muted)]/50 px-5 py-3">
        <div className="flex items-center gap-3">
          <Target className="h-5 w-5 text-[var(--cobalt)]" />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              Latihan · {QUESTIONS.length} Soal
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Soal {idx + 1} dari {QUESTIONS.length} · {answeredCount} terjawab
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {QUESTIONS.map((q, i) => (
            <span
              key={q.id}
              className={`h-2 w-4 rounded-full ${
                answers[i] === null
                  ? "bg-[var(--border)]"
                  : answers[i] === q.answer
                    ? "bg-[var(--emerald)]"
                    : "bg-[var(--vermilion)]"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* Pertanyaan */}
        {question.kind === "graph" ? (
          <>
            <p className="text-sm font-semibold text-[var(--ink)]">
              Garis bilangan yang tepat untuk
            </p>
            <p className="mt-1 font-mono text-3xl font-bold text-[var(--ink)]">
              {question.prompt}
            </p>
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
              Pilih salah satu opsi di bawah.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {question.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = i === question.answer;
                let cls =
                  "border-[var(--border)] hover:border-[var(--cobalt)] bg-white";
                if (locked) {
                  if (isCorrect)
                    cls = "border-[var(--emerald)] bg-[var(--emerald-soft)] ring-2 ring-[var(--emerald)]/40";
                  else if (isSelected)
                    cls = "border-[var(--vermilion)] bg-[var(--vermilion-soft)] ring-2 ring-[var(--vermilion)]/30";
                  else cls = "border-[var(--border)] bg-white opacity-60";
                }
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={locked}
                    className={`rounded-xl border p-2 text-left transition ${cls}`}
                    aria-pressed={isSelected}
                  >
                    <MiniNumberLine
                      relation={opt.relation}
                      boundary={opt.boundary}
                      width={280}
                      height={96}
                      showLabels
                      labelStep={5}
                    />
                    <span className="mt-1 block text-center font-mono text-[10px] font-semibold text-[var(--ink-subtle)]">
                      Opsi {String.fromCharCode(65 + i)}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-[var(--ink)]">
              Pertidaksamaan yang sesuai dengan garis bilangan berikut adalah…
            </p>
            <div className="mt-3 rounded-xl border border-[var(--border)] bg-white p-3">
              <MiniNumberLine
                relation={question.graphShown.relation}
                boundary={question.graphShown.boundary}
                width={560}
                height={150}
                labelStep={2}
              />
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {question.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = i === question.answer;
                let cls =
                  "border-[var(--border)] bg-white hover:border-[var(--cobalt)] text-[var(--ink)]";
                if (locked) {
                  if (isCorrect)
                    cls =
                      "border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--emerald)] ring-2 ring-[var(--emerald)]/40";
                  else if (isSelected)
                    cls =
                      "border-[var(--vermilion)] bg-[var(--vermilion-soft)] text-[var(--vermilion)] ring-2 ring-[var(--vermilion)]/30";
                  else cls = "border-[var(--border)] bg-white text-[var(--ink)] opacity-60";
                }
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={locked}
                    className={`rounded-xl border px-4 py-3 text-center font-mono text-lg font-bold transition ${cls}`}
                    aria-pressed={isSelected}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Umpan balik setelah menjawab */}
        {locked && (
          <div
            role="status"
            className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
              selected === question.answer
                ? "border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--emerald)]"
                : "border-[var(--vermilion)] bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
            }`}
          >
            {selected === question.answer ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>
              <strong>
                {selected === question.answer ? "Benar!" : "Kurang tepat."}
              </strong>{" "}
              {question.explanation}
            </span>
          </div>
        )}

        <div className="mt-5 flex items-center justify-end">
          <button
            type="button"
            onClick={next}
            disabled={!locked}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-bold text-white transition enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
          >
            {idx < QUESTIONS.length - 1 ? "Soal Berikutnya" : "Lihat Hasil"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
