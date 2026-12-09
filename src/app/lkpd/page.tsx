"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cloud,
  HelpCircle,
  RotateCcw,
} from "lucide-react";
import {
  LKS1_CONTENT,
  LKS2_CONTENT,
  LKS3_CONTENT,
  isAcceptedMathAnswer,
} from "@/lib/content/lkpd-user-content";
import type { ScaffoldingLevel } from "@/lib/pedagogy/scaffolding";
import {
  allGroupsSent,
  allKeysFilled,
  groupOfKey,
  LKPD_GROUPS,
} from "@/lib/content/lkpd-groups";
import { Lks1Sheet } from "@/components/lkpd/Lks1Sheet";
import { Lks2Sheet } from "@/components/lkpd/Lks2Sheet";
import { Lks3Sheet } from "@/components/lkpd/Lks3Sheet";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase/client";

type LksNumber = 1 | 2 | 3;

interface LksScaffoldingState {
  unlockedLevel: 0 | ScaffoldingLevel;
  counts: { level1: number; level2: number; level3: number };
}

function createInitialScaff(): LksScaffoldingState {
  return { unlockedLevel: 0, counts: { level1: 0, level2: 0, level3: 0 } };
}

const LKS_TABS: readonly {
  num: LksNumber;
  code: string;
  label: string;
}[] = [
  {
    num: 1,
    code: LKS1_CONTENT.code,
    label: LKS1_CONTENT.shortTitle,
  },
  {
    num: 2,
    code: LKS2_CONTENT.code,
    label: LKS2_CONTENT.shortTitle,
  },
  {
    num: 3,
    code: LKS3_CONTENT.code,
    label: LKS3_CONTENT.shortTitle,
  },
];

function computeLksScore(
  lks: LksNumber,
  ans: Record<string, string>
): number {
  let correct = 0;
  let total = 0;

  if (lks === 1) {
    for (const r of LKS1_CONTENT.recallItems) {
      total++;
      if (isAcceptedMathAnswer(ans[r.id] ?? "", r.acceptedAnswers)) correct++;
    }
    for (const s of [
      ...LKS1_CONTENT.agreementGroup1,
      ...LKS1_CONTENT.agreementGroup2,
      ...LKS1_CONTENT.solutionStatements,
      ...LKS1_CONTENT.definitionStatements,
      ...LKS1_CONTENT.equivalenceProperties,
    ]) {
      total++;
      if (ans[s.id] === s.expected) correct++;
    }
    for (const c of LKS1_CONTENT.plsvClassifyItems) {
      total++;
      if (ans[c.id] === (c.isPlsv ? "plsv" : "bukan")) correct++;
    }
  } else if (lks === 2) {
    for (const c of LKS2_CONTENT.recallClassify) {
      total++;
      if (ans[c.id] === (c.isPlsv ? "plsv" : "bukan")) correct++;
    }
    total++;
    if (ans.l2_err_recall_v === "salah") correct++;
    for (const sp of LKS2_CONTENT.solvePractice) {
      total++;
      if (isAcceptedMathAnswer(ans[sp.id] ?? "", sp.acceptedAnswers)) correct++;
    }
    for (const ea of LKS2_CONTENT.errorAuditCases) {
      total++;
      if (ans[`${ea.id}_v`] === "salah") correct++;
    }
    for (const al of LKS2_CONTENT.alifMatching) {
      total++;
      if (ans[al.id] === al.expectedSymbol) correct++;
    }
    for (const isc of LKS2_CONTENT.inequalitySignChecks) {
      total++;
      if (ans[isc.id] === isc.expected) correct++;
    }
    total++;
    if (
      isAcceptedMathAnswer(
        ans.lks2_jjg_x ?? "",
        LKS2_CONTENT.contextualDiskusi.jajargenjang.acceptedX
      )
    ) {
      correct++;
    }
    total++;
    if (
      isAcceptedMathAnswer(
        ans.lks2_sampah_k ?? "",
        LKS2_CONTENT.contextualDiskusi.bankSampah.acceptedKeluarga
      )
    ) {
      correct++;
    }
  } else {
    for (const ip of LKS3_CONTENT.inequalityProperties) {
      total++;
      if (ans[ip.id] === ip.expected) correct++;
    }
    total++;
    if (
      isAcceptedMathAnswer(
        ans.lks3_limbah_jam ?? "",
        LKS3_CONTENT.diskusiProblems.limbahPabrik.acceptedMaxHours
      )
    ) {
      correct++;
    }
    total++;
    if (
      isAcceptedMathAnswer(
        ans.lks3_pabrik_luas ?? "",
        LKS3_CONTENT.diskusiProblems.pabrikBaru.acceptedMaxArea
      )
    ) {
      correct++;
    }
    for (const k of [
      "lks3_intro",
      "lks3_recall",
      "lks3_eggs",
      "lks3_kesimpulan",
    ]) {
      total++;
      if ((ans[k] ?? "").trim().length >= 5) correct++;
    }
  }

  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

export default function LkpdPage() {
  const { user } = useAuth();
  const [activeLks, setActiveLks] = useState<LksNumber>(1);
  const [answersByLks, setAnswersByLks] = useState<
    Record<LksNumber, Record<string, string>>
  >({ 1: {}, 2: {}, 3: {} });
  const [checkedByLks, setCheckedByLks] = useState<Record<LksNumber, boolean>>({
    1: false,
    2: false,
    3: false,
  });
  const [completedLks, setCompletedLks] = useState<Record<LksNumber, boolean>>({
    1: false,
    2: false,
    3: false,
  });
  const [scoresByLks, setScoresByLks] = useState<
    Record<LksNumber, number | null>
  >({ 1: null, 2: null, 3: null });
  const [scaffoldingByLks, setScaffoldingByLks] = useState<
    Record<LksNumber, LksScaffoldingState>
  >({
    1: createInitialScaff(),
    2: createInitialScaff(),
    3: createInitialScaff(),
  });
  const [sentGroups, setSentGroups] = useState<
    Record<LksNumber, Record<string, boolean>>
  >({ 1: {}, 2: {}, 3: {} });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [groupRows, setGroupRows] = useState<string[]>(["", "", "", ""]);
  const [submittedNames, setSubmittedNames] = useState<string[] | null>(null);
  const [sendingGroup, setSendingGroup] = useState(false);
  const [groupMessage, setGroupMessage] = useState<string | null>(null);
  const lastSavedNamesRef = useRef<string[] | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const supabase = createClient();
    supabase
      .from("lkpd_submissions")
      .select("*")
      .eq("user_id", user.id)
      .then(({ data }) => {
        if (!active || !data) return;
        const done: Record<LksNumber, boolean> = { 1: false, 2: false, 3: false };
        const scores: Record<LksNumber, number | null> = {
          1: null,
          2: null,
          3: null,
        };
        const restored: Record<LksNumber, Record<string, string>> = {
          1: {},
          2: {},
          3: {},
        };
        // Grup dianggap terkirim bila seluruh isianya sudah ada di data tersimpan
        const sent: Record<LksNumber, Record<string, boolean>> = {
          1: {},
          2: {},
          3: {},
        };

        for (const row of data) {
          const stNum = Number(row.stage_number);
          if (stNum === 1 || stNum === 2 || stNum === 3) {
            const st: LksNumber = stNum;
            done[st] = Boolean(row.is_completed);
            scores[st] = typeof row.score === "number" ? row.score : null;
            if (row.answers && typeof row.answers === "object") {
              const strMap: Record<string, string> = {};
              for (const [k, v] of Object.entries(
                row.answers as Record<string, unknown>
              )) {
                if (typeof v === "string") strMap[k] = v;
              }
              restored[st] = strMap;
              for (const g of LKPD_GROUPS[st]) {
                if (g.keys.every((k) => (strMap[k] ?? "").trim())) {
                  sent[st][g.id] = true;
                }
              }
            }
          }
        }
        setCompletedLks(done);
        setScoresByLks(scores);
        setSentGroups((prev) => ({
          1: { ...prev[1], ...sent[1] },
          2: { ...prev[2], ...sent[2] },
          3: { ...prev[3], ...sent[3] },
        }));
        setAnswersByLks((prev) => ({
          1: { ...restored[1], ...prev[1] },
          2: { ...restored[2], ...prev[2] },
          3: { ...restored[3], ...prev[3] },
        }));
      });
    return () => {
      active = false;
    };
  }, [user]);

  // Muat daftar nama anggota kelompok yang pernah dikirim
  useEffect(() => {
    if (!user) {
      setSubmittedNames(null);
      setGroupRows(["", "", "", ""]);
      lastSavedNamesRef.current = null;
      setGroupMessage(null);
      return;
    }
    let active = true;
    const supabase = createClient();
    supabase
      .from("lkpd_groups")
      .select("member_names")
      .eq("user_id", user.id)
      .limit(1)
      .then(({ data }) => {
        if (!active || !data || data.length === 0) return;
        const raw = (data[0] as { member_names?: unknown }).member_names;
        const names = Array.isArray(raw)
          ? raw
              .filter((n): n is string => typeof n === "string")
              .map((n) => n.trim())
              .filter(Boolean)
          : [];
        if (names.length > 0) {
          lastSavedNamesRef.current = names;
          setSubmittedNames(names);
          setGroupRows(["", "", "", ""]);
        }
      });
    return () => {
      active = false;
    };
  }, [user]);

  function setAnswer(key: string, val: string) {
    setAnswersByLks((prev) => ({
      ...prev,
      [activeLks]: { ...prev[activeLks], [key]: val },
    }));
    // Jawaban grup yang sudah terkirim berubah → status terkirim dibatalkan
    const grp = groupOfKey(activeLks, key);
    if (grp && sentGroups[activeLks][grp.id]) {
      setSentGroups((prev) => {
        const next = { ...prev[activeLks] };
        delete next[grp.id];
        return { ...prev, [activeLks]: next };
      });
    }
  }

  function handleUnlockNextScaffolding() {
    setScaffoldingByLks((prev) => {
      const cur = prev[activeLks];
      if (cur.unlockedLevel >= 3) return prev;
      const next = (cur.unlockedLevel + 1) as ScaffoldingLevel;
      return {
        ...prev,
        [activeLks]: {
          unlockedLevel: next,
          counts: {
            level1: cur.counts.level1 + (next === 1 ? 1 : 0),
            level2: cur.counts.level2 + (next === 2 ? 1 : 0),
            level3: cur.counts.level3 + (next === 3 ? 1 : 0),
          },
        },
      };
    });
  }

  async function handleCheckAndSave() {
    const currentAnswers = answersByLks[activeLks];
    const score = computeLksScore(activeLks, currentAnswers);

    setCheckedByLks((prev) => ({ ...prev, [activeLks]: true }));
    setCompletedLks((prev) => ({ ...prev, [activeLks]: true }));
    setScoresByLks((prev) => ({ ...prev, [activeLks]: score }));
    setSaveMessage(null);

    if (!user) {
      setSaveMessage(
        `Feedback LKS ${activeLks} terbuka (capaian cek otomatis: ${score}%). Masuk akun untuk menyimpan lembar kerjamu ke Panel Guru.`
      );
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("lkpd_submissions").upsert(
        {
          user_id: user.id,
          stage_number: activeLks,
          answers: currentAnswers,
          scaffolding_used: scaffoldingByLks[activeLks].counts,
          score,
          is_completed: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,stage_number" }
      );
      if (error) {
        setSaveMessage(
          `Feedback terbuka, namun simpan awan gagal: ${error.message}`
        );
      } else {
        setSaveMessage(
          `LKS ${activeLks} tersimpan ke Supabase (capaian cek otomatis: ${score}%) dan dapat ditinjau Guru pada Panel Guru.`
        );
      }
    } catch {
      setSaveMessage("Feedback terbuka secara lokal.");
    } finally {
      setSaving(false);
    }
  }

  // Kirim satu grup jawaban (per LKS) tanpa membuka kunci/benar-salah
  async function submitGroup(
    lks: LksNumber,
    groupId: string,
    keys: string[]
  ): Promise<string> {
    const answers = answersByLks[lks];
    if (!keys.every((k) => (answers[k] ?? "").trim())) {
      return "Lengkapi jawaban pada bagian ini terlebih dahulu.";
    }
    if (!user) return "Masuk akun untuk mengirim jawabanmu kepada Guru.";
    try {
      const supabase = createClient();
      const { error } = await supabase.from("lkpd_submissions").upsert(
        {
          user_id: user.id,
          stage_number: lks,
          answers,
          scaffolding_used: scaffoldingByLks[lks].counts,
          score: computeLksScore(lks, answers),
          is_completed: completedLks[lks],
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,stage_number" }
      );
      if (error) return `Gagal mengirim: ${error.message}`;
      setSentGroups((prev) => ({
        ...prev,
        [lks]: { ...prev[lks], [groupId]: true },
      }));
      return "Terkirim.";
    } catch {
      return "Jawaban gagal dikirim. Coba kirim lagi.";
    }
  }

  const handleSubmitGroup = (groupId: string, keys: string[]) =>
    submitGroup(activeLks, groupId, keys);

  // Semua grup LKS aktif sudah terisi dan terkirim?
  const lksComplete =
    allKeysFilled(activeLks, answersByLks[activeLks]) &&
    allGroupsSent(activeLks, sentGroups[activeLks]);
  const lksGroups = LKPD_GROUPS[activeLks];

  // Kumpulkan: hanya aktif setelah seluruh bagian terisi & terkirim
  async function handleKumpulkan() {
    if (!lksComplete) {
      setSaveMessage("Lengkapi dan kirim semua bagian LKPD terlebih dahulu.");
      return;
    }
    if (!user) {
      setSaveMessage("Masuk akun untuk mengumpulkan LKPD kepada Guru.");
      return;
    }
    setSaving(true);
    setSaveMessage(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("lkpd_submissions").upsert(
        {
          user_id: user.id,
          stage_number: activeLks,
          answers: answersByLks[activeLks],
          scaffolding_used: scaffoldingByLks[activeLks].counts,
          score: computeLksScore(activeLks, answersByLks[activeLks]),
          is_completed: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,stage_number" }
      );
      if (error) {
        setSaveMessage(`Gagal mengumpulkan: ${error.message}`);
        return;
      }
      setCompletedLks((prev) => ({ ...prev, [activeLks]: true }));
      setSaveMessage(
        `LKPD LKS ${activeLks} terkumpul. Guru dapat meninjaunya di Panel Guru.`
      );
    } catch {
      setSaveMessage("LKPD gagal dikumpulkan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  function handleResetLks() {
    setCheckedByLks((prev) => ({ ...prev, [activeLks]: false }));
    setSaveMessage(null);
  }

  async function handleGroupSubmit(e: React.FormEvent) {
    e.preventDefault();
    const names = groupRows.map((r) => r.trim()).filter(Boolean);
    if (names.length === 0) {
      setGroupMessage("Masukkan minimal satu nama anggota kelompok.");
      return;
    }
    if (!user) {
      setGroupMessage(
        "Masuk akun untuk mengirim daftar nama anggota kelompok ke Guru."
      );
      return;
    }
    setSendingGroup(true);
    setGroupMessage(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("lkpd_groups").upsert(
        {
          user_id: user.id,
          member_names: names,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );
      if (error) {
        setGroupMessage(`Pengiriman gagal: ${error.message}`);
      } else {
        lastSavedNamesRef.current = names;
        setSubmittedNames(names);
        setGroupRows(["", "", "", ""]);
        setGroupMessage(
          `Terkirim — ${names.length} nama anggota kelompok tersimpan dan dapat dilihat Guru.`
        );
      }
    } catch {
      setGroupMessage("Pengiriman gagal. Coba lagi.");
    } finally {
      setSendingGroup(false);
    }
  }

  function handleEditName(index: number, value: string) {
    setSubmittedNames((prev) =>
      prev ? prev.map((n, i) => (i === index ? value : n)) : prev
    );
  }

  // Simpan hasil edit nama (upsert menimpa — daftar tidak pernah bertumpuk)
  async function handleEditNamesBlur() {
    if (!user || !submittedNames) return;
    const names = submittedNames.map((n) => n.trim()).filter(Boolean);
    const last = lastSavedNamesRef.current;
    if (
      last &&
      names.length === last.length &&
      names.every((n, i) => n === last[i])
    ) {
      return; // tidak ada perubahan nyata — cegah simpan berulang
    }
    if (names.length === 0) {
      setGroupMessage("Minimal satu nama anggota kelompok.");
      return;
    }
    try {
      const supabase = createClient();
      const { error } = await supabase.from("lkpd_groups").upsert(
        {
          user_id: user.id,
          member_names: names,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );
      if (error) {
        setGroupMessage(`Gagal menyimpan perubahan: ${error.message}`);
      } else {
        lastSavedNamesRef.current = names;
        setSubmittedNames(names);
        setGroupMessage("Perubahan nama tersimpan.");
      }
    } catch {
      setGroupMessage("Gagal menyimpan perubahan. Coba lagi.");
    }
  }

  const completedCount = Object.values(completedLks).filter(Boolean).length;
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-[280px] flex-1 max-w-4xl">
          <h1 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
            Lembar Kerja Peserta Didik Digital
          </h1>

          <div className="mt-3 flex flex-wrap items-start gap-x-6 gap-y-4">
            <form onSubmit={handleGroupSubmit} className="min-w-[240px] flex-1">
              <span className="mb-1.5 block text-[11px] font-semibold text-[var(--ink-muted)]">
                Masukkan nama anggota kelompok
              </span>
              <div className="space-y-1.5">
                {groupRows.map((row, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-4 shrink-0 font-mono text-xs font-bold text-[var(--ink-subtle)]">
                      {i + 1}.
                    </span>
                    <input
                      type="text"
                      value={row}
                      disabled={submittedNames !== null}
                      onChange={(e) =>
                        setGroupRows((prev) =>
                          prev.map((r, idx) =>
                            idx === i ? e.target.value : r
                          )
                        )
                      }
                      placeholder={i === 0 ? "Nama anggota" : ""}
                      aria-label={`Anggota kelompok baris ${i + 1}`}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--ink)] disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:text-[var(--ink-muted)]"
                    />
                  </div>
                ))}
              </div>
              <button
                type="submit"
                disabled={sendingGroup || submittedNames !== null}
                className="mt-2 rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)] disabled:opacity-60"
              >
                {sendingGroup ? "Mengirim..." : "Kirim"}
              </button>
            </form>

            {submittedNames && (
              <div className="min-w-[220px] flex-1">
                <span className="mb-1.5 block text-[11px] font-semibold text-[var(--ink-muted)]">
                  Daftar nama anggota kelompok
                </span>
                <ol className="space-y-1.5">
                  {submittedNames.map((name, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-4 shrink-0 font-mono text-xs font-bold text-[var(--cobalt)]">
                        {i + 1}.
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => handleEditName(i, e.target.value)}
                        onBlur={handleEditNamesBlur}
                        aria-label={`Nama terkirim baris ${i + 1}`}
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--ink)]"
                      />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {groupMessage && (
            <p role="status" className="mt-1.5 text-xs text-[var(--ink-muted)]">
              {groupMessage}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
          <BookOpen className="h-4 w-4 text-[var(--cobalt)]" />
          <span className="font-mono text-xs font-semibold text-[var(--ink)]">
            Progres: {completedCount}/3 LKS
          </span>
        </div>
      </div>

      {/* Petunjuk LKPD */}
      <div className="mb-6 rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/80 text-[var(--ochre-ink)]">
            <HelpCircle className="h-4 w-4" />
          </div>
          <h2 className="font-display text-sm font-bold text-[var(--ochre-ink)]">
            PETUNJUK
          </h2>
        </div>
        <ol className="mt-3 space-y-1.5 text-sm text-[var(--ink)]">
          <li className="flex gap-2">
            <span className="shrink-0 font-semibold text-[var(--ochre-ink)]">
              1)
            </span>
            <span>Mulailah pembelajaran dengan berdoa.</span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 font-semibold text-[var(--ochre-ink)]">
              2)
            </span>
            <span>
              Perhatikan instruksi dari guru sebelum memulai Lembar Kegiatan
              Siswa ini.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 font-semibold text-[var(--ochre-ink)]">
              3)
            </span>
            <span>
              Pahami petunjuk yang ada dan ikuti langkah-langkah yang telah
              disediakan dalam setiap kegiatan.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 font-semibold text-[var(--ochre-ink)]">
              4)
            </span>
            <span>
              Diskusikan bersama kelompokmu untuk memahami masalah dan mencari
              solusinya.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 font-semibold text-[var(--ochre-ink)]">
              5)
            </span>
            <span>
              Ajukan pertanyaan kepada guru jika ada hal-hal yang kurang jelas
              dalam Lembar Kegiatan Siswa ini.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="shrink-0 font-semibold text-[var(--ochre-ink)]">
              6)
            </span>
            <span>
              Presentasikan hasil diskusi kelompok kalian di depan kelas.
            </span>
          </li>
        </ol>
      </div>

      {/* 3-LKS Stepper Tabs */}
      <div className="mb-6 grid gap-2.5 md:grid-cols-3">
        {LKS_TABS.map((tab) => {
          const active = activeLks === tab.num;
          const done = completedLks[tab.num];
          const sc = scoresByLks[tab.num];
          return (
            <button
              key={tab.num}
              type="button"
              onClick={() => {
                setActiveLks(tab.num);
                setSaveMessage(null);
              }}
              className={`rounded-xl border p-3.5 text-left transition ${
                active
                  ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)]/70 ring-1 ring-[var(--cobalt)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase text-[var(--cobalt)]">
                  {tab.code}
                </span>
                {done && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--emerald)]">
                    <CheckCircle2 className="h-3 w-3" />
                    {sc !== null ? `${sc}%` : "Tersimpan"}
                  </span>
                )}
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[var(--ink)]">
                {tab.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-12">
          {activeLks === 1 && (
            <Lks1Sheet
              answers={answersByLks[1]}
              setAnswer={setAnswer}
              checked={checkedByLks[1]}
              onSubmitIntro={() => handleSubmitGroup("intro", ["lks1_intro"])}
              onSubmitGroup={handleSubmitGroup}
              sentGroups={sentGroups[1]}
              scaffLevel={scaffoldingByLks[1].unlockedLevel}
              onUnlockScaff={handleUnlockNextScaffolding}
            />
          )}
          {activeLks === 2 && (
            <Lks2Sheet
              answers={answersByLks[2]}
              setAnswer={setAnswer}
              checked={checkedByLks[2]}
              onSubmitGroup={handleSubmitGroup}
              sentGroups={sentGroups[2]}
            />
          )}
          {activeLks === 3 && (
            <Lks3Sheet
              answers={answersByLks[3]}
              setAnswer={setAnswer}
              checked={checkedByLks[3]}
              onSubmitGroup={handleSubmitGroup}
              sentGroups={sentGroups[3]}
            />
          )}

          {/* Action Bar */}
          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            {saveMessage && (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--emerald)]/30 bg-[var(--emerald-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--emerald)]">
                <Cloud className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{saveMessage}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCheckAndSave}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--cobalt)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--cobalt-hover)] disabled:opacity-60"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {saving
                    ? "Menyimpan..."
                    : `Periksa Pembahasan & Simpan LKS ${activeLks}`}
                </button>
                {checkedByLks[activeLks] && (
                  <button
                    type="button"
                    onClick={handleResetLks}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Sembunyikan Pembahasan
                  </button>
                )}
              </div>

              {activeLks < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveLks((activeLks + 1) as LksNumber);
                    setSaveMessage(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--cobalt)]/30 bg-[var(--cobalt-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]/80"
                >
                  Lanjut ke LKS {activeLks + 1}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  href="/evaluasi"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--emerald)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Lanjut ke Evaluasi (4 Soal)
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Kumpulkan LKPD — hanya aktif setelah semua bagian terisi & terkirim */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-display text-sm font-bold text-[var(--ink)]">
                  Kumpulkan LKPD LKS {activeLks}
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  {lksGroups.filter((g) => sentGroups[activeLks][g.id]).length}{" "}
                  dari {lksGroups.length} bagian terkirim. Tombol aktif setelah
                  seluruh bagian terisi dan dikirim.
                </p>
              </div>
              <button
                type="button"
                onClick={handleKumpulkan}
                disabled={!lksComplete || saving}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  lksComplete
                    ? "bg-[var(--emerald)] hover:opacity-90"
                    : "bg-[var(--ink-subtle)]"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {saving ? "Mengumpulkan..." : "Kumpulkan"}
              </button>
            </div>
            {completedLks[activeLks] && (
              <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[var(--emerald-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--emerald)]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                LKPD LKS {activeLks} sudah dikumpulkan.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
