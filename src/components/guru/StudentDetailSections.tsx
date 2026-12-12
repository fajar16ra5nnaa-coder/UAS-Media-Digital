"use client";

/**
 * Detail jawaban siswa untuk Panel Guru ("Lihat Jawaban").
 * Seluruh bagian memakai accordion tertutup secara default agar guru
 * hanya merender bagian yang dibuka.
 */
import React from "react";
import {
  CheckCircle2,
  Circle,
  Eye,
  XCircle,
} from "lucide-react";
import { AccordionSection } from "./AccordionSection";
import { LkpdReadOnly } from "./LkpdReadOnly";
import {
  buildLkpdReview,
  countReviewStatus,
  type LkpdReviewStatus,
} from "@/lib/content/lkpd-review";
import { DIAGNOSTIC_QUESTIONS } from "@/lib/content/plsv-curriculum";
import {
  gradeDiagnosticAttempt,
  CATEGORY_LABELS,
  type DiagnosticUserAnswer,
  type DiagnosticTierStatus,
  type MisconceptionCategory,
} from "@/lib/pedagogy/diagnostic-engine";
import type {
  DiagnosticAttemptRow,
  LkpdSubmissionRow,
  QuizAttemptRow,
} from "@/lib/supabase/types";

export interface LeaderboardEntry {
  user_id: string;
  full_name: string;
  class_name: string;
  best_score: number;
  correct_count: number;
  max_streak: number;
}

const STATUS_BADGE: Record<
  LkpdReviewStatus,
  { label: string; className: string; Icon: typeof CheckCircle2 }
> = {
  correct: {
    label: "Benar",
    className: "bg-[var(--emerald-soft)] text-[var(--emerald)]",
    Icon: CheckCircle2,
  },
  wrong: {
    label: "Salah",
    className: "bg-red-50 text-[var(--vermilion)] border border-red-200",
    Icon: XCircle,
  },
  empty: {
    label: "Kosong",
    className: "bg-[var(--surface-muted)] text-[var(--ink-subtle)]",
    Icon: Circle,
  },
  review: {
    label: "Tinjau",
    className: "bg-[var(--ochre-bg)] text-[var(--ochre-ink)] border border-[var(--ochre-border)]",
    Icon: Eye,
  },
};

const TIER_BADGE: Record<DiagnosticTierStatus, { label: string; className: string }> = {
  paham_konsep: {
    label: "Paham Konsep",
    className: "bg-[var(--emerald-soft)] text-[var(--emerald)]",
  },
  tebak_benar: {
    label: "Tebak Benar",
    className: "bg-[var(--ochre-bg)] text-[var(--ochre-ink)] border border-[var(--ochre-border)]",
  },
  miskonsepsi: {
    label: "Miskonsepsi",
    className: "bg-red-50 text-[var(--vermilion)] border border-red-200",
  },
  tidak_paham: {
    label: "Tidak Paham",
    className: "bg-[var(--surface-muted)] text-[var(--ink-subtle)]",
  },
};

const CATEGORY_SHORT: Record<MisconceptionCategory, string> = {
  klasifikasional: "Klasifikasional",
  korelasional: "Korelasional",
  teoritikal: "Teoritikal",
};

function ReviewStatusBadge({ status }: { status: LkpdReviewStatus }) {
  const { label, className, Icon } = STATUS_BADGE[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide ${className}`}
    >
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDurationSeconds(total: number | null | undefined): string {
  if (total == null || Number.isNaN(total)) return "-";
  const s = Math.max(0, Math.round(total));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  if (m === 0) return `${rest} dtk`;
  return `${m} mnt ${rest.toString().padStart(2, "0")} dtk`;
}

function TallyBadges({
  tally,
}: {
  tally: { correct: number; wrong: number; review: number; empty: number };
}) {
  return (
    <>
      <span className="rounded-full bg-[var(--emerald-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--emerald)]">
        Benar {tally.correct}
      </span>
      <span className="rounded-full bg-red-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--vermilion)]">
        Salah {tally.wrong}
      </span>
      <span className="rounded-full bg-[var(--ochre-bg)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ochre-ink)]">
        Tinjau {tally.review}
      </span>
      <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-subtle)]">
        Kosong {tally.empty}
      </span>
    </>
  );
}

function StatCell({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2.5 py-2">
      <div className="font-mono text-[9px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
        {label}
      </div>
      <div className="mt-0.5 font-mono text-sm font-bold text-[var(--ink)]">
        {value}
      </div>
    </div>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3 py-2.5 text-xs text-[var(--ink-muted)]">
      {children}
    </p>
  );
}

function CreativeEvaluationSection({
  attempt,
}: {
  attempt: DiagnosticAttemptRow | null;
}) {
  const creativeAns = attempt?.answers as
    | {
        responses?: Record<string, string>;
        quickChecks?: Record<string, string>;
        [key: string]: unknown;
      }
    | undefined;
  const responses = creativeAns?.responses ?? {};
  const quickChecks = creativeAns?.quickChecks ?? {};
  const hasResponses = Object.keys(responses).length > 0;
  const hasQuickChecks = Object.keys(quickChecks).length > 0;

  return (
    <AccordionSection
      title="Evaluasi Uraian"
      subtitle="Jawaban uraian (problem posing dan kreasi soal) pada Evaluasi, 4 soal."
      badges={
        attempt ? (
          <span className="rounded-full bg-[var(--emerald-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--emerald)]">
            Terkumpul
          </span>
        ) : (
          <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-subtle)]">
            Belum kumpul
          </span>
        )
      }
    >
      {!attempt ? (
        <EmptyState>Siswa belum mengumpulkan Evaluasi Uraian.</EmptyState>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-[var(--ink-muted)]">
            {attempt.created_at && (
              <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5">
                Dikumpulkan {formatDateTime(attempt.created_at)}
              </span>
            )}
            <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5">
              {attempt.misconception_summary?.answeredProblems ??
                Object.keys(responses).length}
              /4 soal dijawab
            </span>
            {attempt.duration_seconds != null && (
              <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5">
                Durasi {formatDurationSeconds(attempt.duration_seconds)}
              </span>
            )}
          </div>
          {hasResponses ? (
            <div className="space-y-2">
              {Object.entries(responses).map(([key, value]) => (
                <div
                  key={key}
                  className="rounded-md border border-[var(--border-subtle)] bg-white p-2.5"
                >
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                    {key}
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-[var(--ink)]">
                    {value || "(kosong)"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState>Tidak ada jawaban uraian yang tersimpan.</EmptyState>
          )}
          {hasQuickChecks && (
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                Quick Check
              </div>
              <div className="mt-1.5 space-y-2">
                {Object.entries(quickChecks).map(([key, value]) => (
                  <div
                    key={key}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-2.5"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase text-[var(--ink-subtle)]">
                      {key}
                    </div>
                    <p className="mt-1 whitespace-pre-wrap text-xs text-[var(--ink)]">
                      {value || "(kosong)"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </AccordionSection>
  );
}

function LkpdSummarySection({ rows }: { rows: LkpdSubmissionRow[] }) {
  return (
    <AccordionSection
      title="Ringkasan LKPD"
      subtitle="Capaian per LKS 1-3: skor, status pengumpulan, dan bantuan yang dipakai."
      badges={
        <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-muted)]">
          {rows.filter((r) => r.is_completed).length}/3 selesai
        </span>
      }
    >
      {rows.length === 0 ? (
        <EmptyState>Belum ada pengumpulan LKS 1-3.</EmptyState>
      ) : (
        <div className="space-y-2">
          {[1, 2, 3].map((n) => {
            const row = rows.find((r) => Number(r.stage_number) === n);
            if (!row) {
              return (
                <div
                  key={n}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3 py-2 text-xs"
                >
                  <span className="font-mono font-bold text-[var(--ink)]">
                    LKS {n}
                  </span>
                  <span className="text-[var(--ink-subtle)]">Belum dikerjakan</span>
                </div>
              );
            }
            return (
              <div
                key={n}
                className="rounded-md border border-[var(--border-subtle)] bg-white px-3 py-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[var(--ink)]">
                    LKS {n} · Capaian {row.score ?? 0}%
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      row.is_completed
                        ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                        : "bg-[var(--ochre-bg)] text-[var(--ochre-ink)]"
                    }`}
                  >
                    {row.is_completed ? "Dikumpulkan" : "Belum dikumpulkan"}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-2 font-mono text-[10px] text-[var(--ink-muted)]">
                  <span>
                    Scaffolding: L1 {row.scaffolding_used?.level1 ?? 0} · L2{" "}
                    {row.scaffolding_used?.level2 ?? 0} · L3{" "}
                    {row.scaffolding_used?.level3 ?? 0}
                  </span>
                  {row.updated_at && (
                    <span>· Terakhir diubah {formatDateTime(row.updated_at)}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AccordionSection>
  );
}

function LkpdLksSection({
  lks,
  rows,
}: {
  lks: 1 | 2 | 3;
  rows: LkpdSubmissionRow[];
}) {
  const row = rows.find((r) => Number(r.stage_number) === lks);
  const ansObj = (row?.answers ?? {}) as Record<string, unknown>;
  const groups = row ? buildLkpdReview(lks, ansObj) : [];
  const tally = countReviewStatus(groups);

  return (
    <AccordionSection
      title={`LKPD LKS ${lks}`}
      subtitle="LKPD ditampilkan utuh seperti yang dilihat siswa (baca-saja, jawaban siswa terisi), disusul kunci dan pembahasan per butir."
      badges={row ? <TallyBadges tally={tally} /> : (
        <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-subtle)]">
          Belum dikerjakan
        </span>
      )}
    >
      {!row ? (
        <EmptyState>Siswa belum mengirim jawaban untuk LKS {lks}.</EmptyState>
      ) : (
        <div className="space-y-4">
          <LkpdReadOnly lks={lks} answers={ansObj} />

          <div>
            <div className="font-display text-xs font-bold uppercase tracking-wider text-[var(--cobalt)]">
              Kunci &amp; Pembahasan per Butir
            </div>
            <p className="mt-0.5 text-[10px] text-[var(--ink-muted)]">
              Jawaban esai tidak dinilai otomatis (ditandai Tinjau).
            </p>
            <div className="mt-2 space-y-3">
              {groups.map((g) => (
                <div
                  key={g.id}
                  className="overflow-hidden rounded-md border border-[var(--border-subtle)]"
                >
                  <div className="border-b border-[var(--border-subtle)] bg-[var(--ochre-bg)]/40 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ochre-ink)]">
                    {g.label}
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)]">
                    {g.items.map((item) => (
                      <div key={item.key} className="px-3 py-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="whitespace-pre-wrap text-[11px] font-medium leading-snug text-[var(--ink)]">
                            {item.question}
                          </p>
                          <ReviewStatusBadge status={item.status} />
                        </div>
                        <div className="mt-1.5 grid gap-1.5 md:grid-cols-2">
                          <div className="rounded border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2 py-1.5">
                            <div className="font-mono text-[9px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                              Jawaban siswa
                            </div>
                            <p className="mt-0.5 whitespace-pre-wrap text-[11px] leading-snug text-[var(--ink)]">
                              {item.answer}
                            </p>
                          </div>
                          <div className="rounded border border-[var(--emerald)]/20 bg-[var(--emerald-soft)]/40 px-2 py-1.5">
                            <div className="font-mono text-[9px] font-bold uppercase tracking-wide text-[var(--emerald)]">
                              Kunci &amp; pembahasan
                            </div>
                            {item.correctAnswer && (
                              <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink)]">
                                <span className="font-semibold">Kunci: </span>
                                {item.correctAnswer}
                              </p>
                            )}
                            <p className="mt-0.5 whitespace-pre-wrap text-[11px] leading-snug text-[var(--ink-muted)]">
                              {item.pembahasan}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AccordionSection>
  );
}

function DiagnosticSection({ attempt }: { attempt: DiagnosticAttemptRow | null }) {
  let report: ReturnType<typeof gradeDiagnosticAttempt> | null = null;
  let gradeFailed = false;
  if (attempt) {
    try {
      report = gradeDiagnosticAttempt(
        DIAGNOSTIC_QUESTIONS,
        (attempt.answers ?? {}) as Record<string, DiagnosticUserAnswer>,
      );
    } catch {
      gradeFailed = true;
    }
  }

  const summary = attempt?.misconception_summary;
  const dominant = summary?.dominantType ?? null;
  const dominantLabel =
    dominant === "klasifikasional" ||
    dominant === "korelasional" ||
    dominant === "teoritikal"
      ? CATEGORY_SHORT[dominant as MisconceptionCategory]
      : dominant;

  return (
    <AccordionSection
      title="Hasil Diagnostik 2-Tier"
      subtitle="Percobaan diagnostik terakhir (bukan Creative Post-test). Ringkasan miskonsepsi dan detail per butir soal."
      badges={
        attempt ? (
          <span className="rounded-full bg-[var(--cobalt-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--cobalt)]">
            {attempt.score}/100
          </span>
        ) : (
          <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-subtle)]">
            Belum ada
          </span>
        )
      }
    >
      {!attempt ? (
        <EmptyState>Siswa belum menyelesaikan Diagnostik 2-Tier.</EmptyState>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <StatCell label="Skor" value={`${attempt.score}/100`} />
            <StatCell
              label="Benar"
              value={`${attempt.correct_count}/${attempt.total_questions} soal`}
            />
            <StatCell
              label="Durasi"
              value={formatDurationSeconds(attempt.duration_seconds)}
            />
            <StatCell label="Tanggal" value={formatDateTime(attempt.created_at)} />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(["klasifikasional", "korelasional", "teoritikal"] as MisconceptionCategory[]).map(
              (cat) => (
                <StatCell
                  key={cat}
                  label={`Miskonsepsi ${CATEGORY_SHORT[cat]}`}
                  value={summary?.[cat] ?? 0}
                />
              ),
            )}
            <StatCell label="Tipe dominan" value={dominantLabel ?? "-"} />
          </div>

          {gradeFailed && (
            <EmptyState>
              Detail per butir tidak dapat disusun ulang dari jawaban tersimpan.
            </EmptyState>
          )}

          {report && (
            <div className="space-y-2">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                Detail per Butir
              </div>
              {report.itemReviews.map((item) => {
                const tier = TIER_BADGE[item.tierStatus];
                return (
                  <div
                    key={item.questionId}
                    className="rounded-md border border-[var(--border-subtle)] bg-white p-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="whitespace-pre-wrap text-[11px] font-medium leading-snug text-[var(--ink)]">
                        <span className="font-mono font-bold">
                          Soal {item.number}.{" "}
                        </span>
                        {item.prompt}
                        {item.equationDisplay && (
                          <span className="mt-1 block font-mono text-[12px] font-bold text-[var(--cobalt)]">
                            {item.equationDisplay}
                          </span>
                        )}
                      </p>
                      <span
                        className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide ${tier.className}`}
                      >
                        {tier.label}
                      </span>
                    </div>
                    <div className="mt-1.5 grid gap-1.5 md:grid-cols-2">
                      <div className="rounded border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2 py-1.5">
                        <div className="font-mono text-[9px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                          Jawaban siswa
                        </div>
                        <p className="mt-0.5 whitespace-pre-wrap text-[11px] leading-snug text-[var(--ink)]">
                          {item.selectedLabel}
                        </p>
                        <p className="mt-1 font-mono text-[9px] uppercase text-[var(--ink-subtle)]">
                          Tingkat keyakinan:{" "}
                          <span className="font-bold text-[var(--ink)]">
                            {item.confidence === "yakin" ? "Yakin" : "Ragu"}
                          </span>
                        </p>
                      </div>
                      <div className="rounded border border-[var(--emerald)]/20 bg-[var(--emerald-soft)]/40 px-2 py-1.5">
                        <div className="font-mono text-[9px] font-bold uppercase tracking-wide text-[var(--emerald)]">
                          Kunci &amp; pembahasan
                        </div>
                        <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink)]">
                          <span className="font-semibold">Kunci: </span>
                          {item.correctLabel}
                        </p>
                        <p className="mt-0.5 whitespace-pre-wrap text-[11px] leading-snug text-[var(--ink-muted)]">
                          {item.feedback}
                        </p>
                        {item.equivalenceSteps.length > 0 && (
                          <ol className="mt-1.5 list-decimal space-y-0.5 pl-4 text-[10px] leading-snug text-[var(--ink-muted)]">
                            {item.equivalenceSteps.map((step, idx) => (
                              <li key={idx}>{step}</li>
                            ))}
                          </ol>
                        )}
                        <p className="mt-1.5 text-[10px] italic leading-snug text-[var(--ink-subtle)]">
                          {item.conceptSummary}
                        </p>
                      </div>
                    </div>
                    <div className="mt-1 font-mono text-[9px] uppercase text-[var(--ink-subtle)]">
                      Kategori: {CATEGORY_LABELS[item.category]}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </AccordionSection>
  );
}

function QuizHistoryTable({ attempts }: { attempts: QuizAttemptRow[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-[var(--border-subtle)]">
      <table className="w-full min-w-[520px] text-left text-[11px]">
        <thead className="border-b border-[var(--border-subtle)] bg-[var(--surface-muted)] font-mono text-[9px] uppercase tracking-wide text-[var(--ink-subtle)]">
          <tr>
            <th className="px-2.5 py-1.5">Tanggal</th>
            <th className="px-2.5 py-1.5">Skor</th>
            <th className="px-2.5 py-1.5">Benar</th>
            <th className="px-2.5 py-1.5">Streak</th>
            <th className="px-2.5 py-1.5">Durasi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)]">
          {attempts.map((a) => (
            <tr key={a.id}>
              <td className="px-2.5 py-1.5 text-[var(--ink-muted)]">
                {formatDateTime(a.created_at)}
              </td>
              <td className="px-2.5 py-1.5 font-mono font-bold text-[var(--ink)]">
                {a.score}
              </td>
              <td className="px-2.5 py-1.5 font-mono text-[var(--ink)]">
                {a.correct_count}/{a.total_questions}
              </td>
              <td className="px-2.5 py-1.5 font-mono text-[var(--ink)]">
                {a.max_streak}
              </td>
              <td className="px-2.5 py-1.5 font-mono text-[var(--ink)]">
                {formatDurationSeconds(a.duration_seconds)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function QuizSection({
  mode,
  attempts,
  leaderboard,
  currentUserId,
}: {
  mode: "kompetitif" | "latihan";
  attempts: QuizAttemptRow[];
  leaderboard: LeaderboardEntry[];
  currentUserId: string;
}) {
  const isTantangan = mode === "kompetitif";
  const sorted = [...attempts].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
  const best = attempts.reduce<QuizAttemptRow | null>(
    (acc, a) => (!acc || a.score > acc.score ? a : acc),
    null,
  );
  const latest = sorted[0] ?? null;
  const bestStreak = attempts.reduce((m, a) => Math.max(m, a.max_streak ?? 0), 0);
  const rankIdx = leaderboard.findIndex((e) => e.user_id === currentUserId);
  const rank = rankIdx >= 0 ? rankIdx + 1 : null;

  const title = isTantangan ? "Kuis Mode Tantangan" : "Kuis Mode Santai";
  const subtitle = isTantangan
    ? "Mode kompetitif: skor terbaik masuk papan peringkat publik. Riwayat semua percobaan ditampilkan."
    : "Mode latihan santai: skor tersimpan sebagai catatan pribadi dan tidak masuk papan peringkat publik.";

  return (
    <AccordionSection
      title={title}
      subtitle={subtitle}
      badges={
        best ? (
          <>
            <span className="rounded-full bg-[var(--cobalt-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--cobalt)]">
              Terbaik {best.score}
            </span>
            <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-muted)]">
              {attempts.length}x coba
            </span>
            {isTantangan && rank !== null && (
              <span className="rounded-full bg-[var(--ochre-bg)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ochre-ink)]">
                Peringkat #{rank}
              </span>
            )}
          </>
        ) : (
          <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-subtle)]">
            Belum ada
          </span>
        )
      }
    >
      {attempts.length === 0 ? (
        <EmptyState>
          Siswa belum mencoba {isTantangan ? "mode tantangan" : "mode santai"}.
        </EmptyState>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <StatCell label="Skor terbaik" value={best?.score ?? 0} />
            <StatCell label="Percobaan" value={attempts.length} />
            <StatCell
              label="Benar terakhir"
              value={
                latest
                  ? `${latest.correct_count}/${latest.total_questions}`
                  : "-"
              }
            />
            <StatCell label="Streak terbaik" value={bestStreak} />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <StatCell
              label="Percobaan terakhir"
              value={latest ? formatDateTime(latest.created_at) : "-"}
            />
            <StatCell
              label="Durasi terakhir"
              value={latest ? formatDurationSeconds(latest.duration_seconds) : "-"}
            />
            {isTantangan ? (
              <StatCell
                label="Peringkat tantangan"
                value={
                  rank !== null
                    ? `#${rank} dari ${leaderboard.length}`
                    : "Belum masuk peringkat"
                }
              />
            ) : (
              <StatCell label="Sifat" value="Catatan pribadi" />
            )}
            <StatCell
              label="Skor terakhir"
              value={latest?.score ?? 0}
            />
          </div>

          {isTantangan && (
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                  Papan Peringkat Mode Tantangan
                </div>
                <div className="font-mono text-[9px] uppercase text-[var(--ink-subtle)]">
                  Berdasar skor terbaik per siswa ({leaderboard.length} siswa)
                </div>
              </div>
              <div className="mt-1.5 max-h-56 overflow-y-auto rounded-md border border-[var(--border-subtle)]">
                {leaderboard.length === 0 ? (
                  <p className="px-3 py-2 text-[11px] text-[var(--ink-muted)]">
                    Belum ada skor mode tantangan tercatat.
                  </p>
                ) : (
                  <ol className="divide-y divide-[var(--border-subtle)]">
                    {leaderboard.map((entry, idx) => {
                      const isCurrent = entry.user_id === currentUserId;
                      return (
                        <li
                          key={entry.user_id}
                          className={`flex items-center gap-2 px-2.5 py-1.5 ${
                            isCurrent ? "bg-[var(--cobalt-soft)]/60" : ""
                          }`}
                        >
                          <span className="w-7 shrink-0 font-mono text-[11px] font-bold text-[var(--ink-muted)]">
                            #{idx + 1}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-[var(--ink)]">
                            {entry.full_name}
                            <span className="ml-1.5 font-mono text-[9px] uppercase text-[var(--ink-subtle)]">
                              {entry.class_name}
                            </span>
                          </span>
                          <span className="font-mono text-[11px] font-bold text-[var(--cobalt)]">
                            {entry.best_score}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            </div>
          )}

          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
              Riwayat Semua Percobaan ({attempts.length})
            </div>
            <div className="mt-1.5">
              <QuizHistoryTable attempts={sorted} />
            </div>
          </div>
        </div>
      )}
    </AccordionSection>
  );
}

export function StudentDetailSections({
  creativeAttempt,
  lkpdRows,
  latestDiagnostic,
  quizAttempts,
  leaderboard,
  currentUserId,
}: {
  creativeAttempt: DiagnosticAttemptRow | null;
  lkpdRows: LkpdSubmissionRow[];
  latestDiagnostic: DiagnosticAttemptRow | null;
  quizAttempts: QuizAttemptRow[];
  leaderboard: LeaderboardEntry[];
  currentUserId: string;
}) {
  const tantangan = quizAttempts.filter((a) => a.mode === "kompetitif");
  const santai = quizAttempts.filter((a) => a.mode === "latihan");

  return (
    <div className="space-y-2.5">
      <CreativeEvaluationSection attempt={creativeAttempt} />
      <LkpdSummarySection rows={lkpdRows} />
      <LkpdLksSection lks={1} rows={lkpdRows} />
      <LkpdLksSection lks={2} rows={lkpdRows} />
      <LkpdLksSection lks={3} rows={lkpdRows} />
      <DiagnosticSection attempt={latestDiagnostic} />
      <QuizSection
        mode="kompetitif"
        attempts={tantangan}
        leaderboard={leaderboard}
        currentUserId={currentUserId}
      />
      <QuizSection
        mode="latihan"
        attempts={santai}
        leaderboard={leaderboard}
        currentUserId={currentUserId}
      />
    </div>
  );
}
