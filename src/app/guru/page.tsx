"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FileText,
  Lock,
  MessageSquare,
  RefreshCw,
  Users,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import {
  StudentDetailSections,
  type LeaderboardEntry,
} from "@/components/guru/StudentDetailSections";
import type {
  DiagnosticAttemptRow,
  LkpdSubmissionRow,
  Profile,
  QuizAttemptRow,
} from "@/lib/supabase/types";

interface StudentSummary {
  profile: Profile;
  lkpdCompleted: number;
  lkpdAvgScore: number;
  lkpdRows: LkpdSubmissionRow[];
  scaffoldingTotal: { l1: number; l2: number; l3: number };
  latestDiagnosticScore: number | null;
  dominantMisconception: string | null;
  latestCreativeAttempt: DiagnosticAttemptRow | null;
  latestDiagnosticAttempt: DiagnosticAttemptRow | null;
}

function isCreativePosttest(row: DiagnosticAttemptRow): boolean {
  return (
    row.misconception_summary?.mode === "creative_posttest" ||
    (row.answers &&
      typeof row.answers === "object" &&
      (row.answers as Record<string, unknown>).mode === "creative_posttest")
  );
}

export default function GuruPanelPage() {
  const { profile, loading, loginDemo } = useAuth();
  const [fetching, setFetching] = useState(false);
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(
    null,
  );
  const [quizRows, setQuizRows] = useState<QuizAttemptRow[]>([]);
  const [chatCount, setChatCount] = useState(0);
  const [misconceptionTotals, setMisconceptionTotals] = useState({
    klasifikasional: 0,
    korelasional: 0,
    teoritikal: 0,
  });

  async function loadAnalytics() {
    setFetching(true);
    try {
      const supabase = createClient();
      const [profRes, lkpdRes, diagRes, chatRes, quizRes] = await Promise.all([
        supabase
          .from("profiles")
          .select("*")
          .eq("role", "siswa")
          .order("full_name", { ascending: true }),
        supabase.from("lkpd_submissions").select("*"),
        supabase
          .from("diagnostic_attempts")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("chat_messages")
          .select("id", { count: "exact", head: true }),
        supabase.from("quiz_attempts").select("*"),
      ]);

      const quizAll = (quizRes.data ?? []) as QuizAttemptRow[];
      setQuizRows(quizAll);

      const siswaList = (profRes.data ?? []) as Profile[];
      const lkpdRows = (lkpdRes.data ?? []) as LkpdSubmissionRow[];
      const diagRows = (diagRes.data ?? []) as DiagnosticAttemptRow[];
      setChatCount(chatRes.count ?? 0);

      let klas = 0;
      let kor = 0;
      let teor = 0;

      const summaries: StudentSummary[] = siswaList.map((s) => {
        const myLkpd = lkpdRows
          .filter(
            (r) =>
              r.user_id === s.id && r.stage_number >= 1 && r.stage_number <= 3,
          )
          .sort((a, b) => a.stage_number - b.stage_number);
        const completed = myLkpd.filter((r) => r.is_completed);
        const avgLkpd =
          completed.length > 0
            ? Math.round(
                completed.reduce((acc, r) => acc + r.score, 0) /
                  completed.length,
              )
            : 0;

        const scaff = myLkpd.reduce(
          (acc, r) => ({
            l1: acc.l1 + (r.scaffolding_used?.level1 ?? 0),
            l2: acc.l2 + (r.scaffolding_used?.level2 ?? 0),
            l3: acc.l3 + (r.scaffolding_used?.level3 ?? 0),
          }),
          { l1: 0, l2: 0, l3: 0 },
        );

        const myAttempts = diagRows.filter((d) => d.user_id === s.id);
        const latestTwoTier = myAttempts.find((d) => !isCreativePosttest(d));
        const latestCreative =
          myAttempts.find((d) => isCreativePosttest(d)) ?? null;

        if (latestTwoTier?.misconception_summary) {
          klas += latestTwoTier.misconception_summary.klasifikasional ?? 0;
          kor += latestTwoTier.misconception_summary.korelasional ?? 0;
          teor += latestTwoTier.misconception_summary.teoritikal ?? 0;
        }

        return {
          profile: s,
          lkpdCompleted: completed.length,
          lkpdAvgScore: avgLkpd,
          lkpdRows: myLkpd,
          scaffoldingTotal: scaff,
          latestDiagnosticScore: latestTwoTier ? latestTwoTier.score : null,
          dominantMisconception:
            latestTwoTier?.misconception_summary?.dominantType ?? null,
          latestCreativeAttempt: latestCreative,
          latestDiagnosticAttempt: latestTwoTier ?? null,
        };
      });

      setStudents(summaries);
      setMisconceptionTotals({
        klasifikasional: klas,
        korelasional: kor,
        teoritikal: teor,
      });
    } catch {
      // ignore offline
    } finally {
      setFetching(false);
    }
  }

  useEffect(() => {
    if (profile?.role === "guru") {
      loadAnalytics();
    }
  }, [profile]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="h-64 animate-pulse rounded-xl bg-[var(--surface-muted)]" />
      </div>
    );
  }

  if (!profile || profile.role !== "guru") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold text-[var(--ink)]">
            Panel Guru
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Halaman ini khusus akun berperan <strong>GURU</strong>. Masuk dengan
            akun guru atau akun demo untuk mencobanya.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => loginDemo("guru")}
              className="rounded-lg bg-[var(--emerald)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Masuk sebagai Guru Demo
            </button>
            <Link
              href="/masuk"
              className="rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
            >
              Halaman Masuk
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const leaderboard = useMemo<LeaderboardEntry[]>(() => {
    const best = new Map<string, QuizAttemptRow>();
    for (const row of quizRows) {
      if (row.mode !== "kompetitif") continue;
      const cur = best.get(row.user_id);
      if (!cur || row.score > cur.score) best.set(row.user_id, row);
    }
    const profMap = new Map(students.map((s) => [s.profile.id, s.profile]));
    return Array.from(best.entries())
      .map(([user_id, row]) => ({
        user_id,
        full_name: profMap.get(user_id)?.full_name ?? "Peserta",
        class_name: profMap.get(user_id)?.class_name ?? "-",
        best_score: row.score,
        correct_count: row.correct_count,
        max_streak: row.max_streak,
      }))
      .sort((a, b) => b.best_score - a.best_score);
  }, [quizRows, students]);

  const diagScores = students
    .map((s) => s.latestDiagnosticScore)
    .filter((v): v is number => v !== null);
  const avgDiag =
    diagScores.length > 0
      ? Math.round(diagScores.reduce((a, b) => a + b, 0) / diagScores.length)
      : 0;
  const totalLkpdDone = students.reduce((a, s) => a + s.lkpdCompleted, 0);
  const creativeCount = students.filter((s) => s.latestCreativeAttempt).length;
  const totalMisc = Math.max(
    1,
    misconceptionTotals.klasifikasional +
      misconceptionTotals.korelasional +
      misconceptionTotals.teoritikal,
  );

  const dominantClassMisc = (
    [
      {
        key: "korelasional",
        label: "Korelasional (Operasi Kedua Ruas)",
        count: misconceptionTotals.korelasional,
        action:
          "Ulang Lab Timbangan untuk variabel di kedua ruas dan koefisien negatif pada apersepsi.",
      },
      {
        key: "teoritikal",
        label: "Teoritikal (Sifat Distributif)",
        count: misconceptionTotals.teoritikal,
        action:
          "Perkuat contoh sifat distributif di LKS 2 (kalikan seluruh suku).",
      },
      {
        key: "klasifikasional",
        label: "Klasifikasional (PLSV vs PtLSV)",
        count: misconceptionTotals.klasifikasional,
        action:
          "Ulangi klasifikasi tanda '=', '<', '>', '≤', '≥' di LKS 1–2.",
      },
    ] as const
  )
    .slice()
    .sort((a, b) => b.count - a.count)[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
            Dashboard Guru
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadAnalytics}
            disabled={fetching}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${fetching ? "animate-spin" : ""}`}
            />
            Muat Ulang
          </button>
          <Link
            href="/diskusi"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--emerald)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Moderasi Diskusi
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
            <span>Siswa Terdaftar</span>
            <Users className="h-4 w-4 text-[var(--cobalt)]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-[var(--ink)]">
            {students.length}
          </div>
          <div className="mt-1 text-[11px] text-[var(--ink-subtle)]">
            {creativeCount} evaluasi uraian masuk
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
            <span>Rata-Rata Diagnostik 2-Tier</span>
            <BarChart3 className="h-4 w-4 text-[var(--emerald)]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-[var(--cobalt)]">
            {avgDiag}
            <span className="text-base font-normal text-[var(--ink-subtle)]">
              /100
            </span>
          </div>
          <div className="mt-1 text-[11px] text-[var(--ink-subtle)]">
            Dari {diagScores.length} siswa tes 2-tier
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
            <span>LKPD Tuntas (LKS 1–3)</span>
            <BookOpen className="h-4 w-4 text-[var(--cobalt)]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-[var(--emerald)]">
            {totalLkpdDone}
          </div>
          <div className="mt-1 text-[11px] text-[var(--ink-subtle)]">
            Dari {students.length * 3} target LKS
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
            <span>Interaksi Diskusi</span>
            <MessageSquare className="h-4 w-4 text-[var(--emerald)]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-[var(--ink)]">
            {chatCount}
          </div>
          <div className="mt-1 text-[11px] text-[var(--ink-subtle)]">
            Pesan di 4 kanal kelas
          </div>
        </div>
      </div>

      {/* Class Misconception Breakdown */}
      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-[var(--ink)]">
            Distribusi Miskonsepsi Kelas
          </h2>

          <div className="mt-4 space-y-4">
            {[
              {
                label: "Korelasional (Operasi Kedua Ruas & 'Pindah Ruas')",
                count: misconceptionTotals.korelasional,
                color: "bg-[var(--vermilion)]",
              },
              {
                label: "Teoritikal (Distributif & Penyederhanaan Suku)",
                count: misconceptionTotals.teoritikal,
                color: "bg-[var(--ochre-ink)]",
              },
              {
                label: "Klasifikasional (Identifikasi Bentuk PLSV & PtLSV)",
                count: misconceptionTotals.klasifikasional,
                color: "bg-[var(--cobalt)]",
              },
            ].map((bar) => {
              const pct = Math.round((bar.count / totalMisc) * 100);
              return (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink)]">
                      {bar.label}
                    </span>
                    <span className="font-mono font-bold text-[var(--ink-muted)]">
                      {bar.count} temuan ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className={`h-full rounded-full ${bar.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-5 lg:col-span-5">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--ochre-ink)]">
            <AlertTriangle className="h-4.5 w-4.5" />
            Rekomendasi Intervensi
          </div>
          <p className="mt-2 text-xs font-semibold text-[var(--ink)]">
            Paling dominan:
          </p>
          <p className="mt-1 rounded-lg bg-white/85 px-3 py-2 font-display text-sm font-bold text-[var(--vermilion)]">
            {dominantClassMisc.label}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--ink)]">
            {dominantClassMisc.action}
          </p>
        </aside>
      </div>

      {/* Student Progress & Scaffolding Matrix + Expandable Essay Inspector */}
      <section className="mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-5 py-4">
          <h2 className="font-display text-lg font-bold text-[var(--ink)]">
            Progres Siswa
          </h2>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            Klik <strong>Lihat Jawaban</strong> untuk detail per siswa.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface-muted)] font-mono text-[11px] uppercase text-[var(--ink-subtle)]">
              <tr>
                <th className="px-4 py-3">Nama Siswa</th>
                <th className="px-4 py-3">Kelas</th>
                <th className="px-4 py-3">LKPD (LKS 1–3)</th>
                <th className="px-4 py-3">Scaffolding (L1/L2/L3)</th>
                <th className="px-4 py-3">Evaluasi Uraian</th>
                <th className="px-4 py-3">Diagnostik 2-Tier</th>
                <th className="px-4 py-3">Tinjau</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {students.map((st) => {
                const score = st.latestDiagnosticScore;
                const expanded = expandedStudentId === st.profile.id;

                return (
                  <React.Fragment key={st.profile.id}>
                    <tr className="hover:bg-[var(--surface-muted)]/40">
                      <td className="px-4 py-3 font-semibold text-[var(--ink)]">
                        {st.profile.full_name}
                      </td>
                      <td className="px-4 py-3 font-mono text-[var(--ink-muted)]">
                        {st.profile.class_name || "-"}
                      </td>
                      <td className="px-4 py-3 font-mono">
                        <span className="font-bold text-[var(--ink)]">
                          {st.lkpdCompleted}/3 LKS
                        </span>{" "}
                        <span className="text-[var(--ink-subtle)]">
                          (rata {st.lkpdAvgScore}%)
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[var(--ink-muted)]">
                        {st.scaffoldingTotal.l1} / {st.scaffoldingTotal.l2} /{" "}
                        {st.scaffoldingTotal.l3}
                      </td>
                      <td className="px-4 py-3">
                        {st.latestCreativeAttempt ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[var(--emerald)]">
                            <FileText className="h-3 w-3" />
                            Terkumpul (
                            {st.latestCreativeAttempt.misconception_summary
                              ?.answeredProblems ?? 4}
                            /4)
                          </span>
                        ) : (
                          <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                            Belum kumpul
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[var(--cobalt)]">
                        {score !== null ? `${score}/100` : "-"}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedStudentId(
                              expanded ? null : st.profile.id,
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                        >
                          {expanded ? (
                            <>
                              Tutup <ChevronUp className="h-3 w-3" />
                            </>
                          ) : (
                            <>
                              Lihat Jawaban <ChevronDown className="h-3 w-3" />
                            </>
                          )}
                        </button>
                      </td>
                    </tr>

                    {expanded && (
                      <tr className="bg-[var(--surface-muted)]/40">
                        <td colSpan={7} className="px-5 py-4">
                          <StudentDetailSections
                            creativeAttempt={st.latestCreativeAttempt}
                            lkpdRows={st.lkpdRows}
                            latestDiagnostic={st.latestDiagnosticAttempt}
                            quizAttempts={quizRows.filter(
                              (r) => r.user_id === st.profile.id,
                            )}
                            leaderboard={leaderboard}
                            currentUserId={st.profile.id}
                          />
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
