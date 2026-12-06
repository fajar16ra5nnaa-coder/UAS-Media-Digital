"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Scale,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { ScaffoldingLevel } from "@/lib/pedagogy/scaffolding";
import {
  LKS1_CONTENT,
  isAcceptedMathAnswer,
} from "@/lib/content/lkpd-user-content";
import { NeracaIllustration } from "@/components/math/CurriculumDiagrams";
import {
  PlsvClassifyBlock,
  ReflectionBlock,
  SectionBadge,
  StepAuditCard,
  YesNoChecklist,
} from "./LksSharedBlocks";
import { LkpdPengantar, LkpdTahukah } from "./LkpdIntroSections";

const RECALL_LETTERS = ["a", "b"] as const;

const RECALL_GROUPS: {
  num: number;
  instruction: string;
  itemIds: readonly string[];
}[] = [
  {
    num: 1,
    instruction: "Tentukan hasil operasi bilangan di bawah ini!",
    itemIds: ["r1a", "r1b"],
  },
  {
    num: 2,
    instruction: "Sederhanakanlah bentuk aljabar di bawah ini!",
    itemIds: ["r2a", "r2b"],
  },
];

const RECALL_HINT_TIERS: {
  level: 1 | 2 | 3;
  tag: string;
  title: string;
  body: string;
}[] = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Urutan Operasi",
    body: "Ingat urutan kerja: yang di dalam kurung dulu, lalu perkalian/pembagian, terakhir penjumlahan/pengurangan. Untuk bilangan bulat, dua tanda sama (− dengan −) menjadi +, sedangkan dua tanda berbeda menjadi −.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Contoh Operasi Bilangan",
    body: "23 + (−6) − 2: karena + dengan − menjadi −, maka 23 − 6 = 17, lalu 17 − 2 = 15. Untuk (−13) − 4 + 20: −13 − 4 = −17, kemudian −17 + 20 = 3.",
  },
  {
    level: 3,
    tag: "Level 3 · Contoh Langkah Utuh",
    title: "Sederhanakan Bentuk Aljabar",
    body: "x − 16 + 3x + 7: kelompokkan suku sejenis → (x + 3x) + (−16 + 7) = 4x − 9. Untuk 9y − 3(y + 4): distribusikan −3 → 9y − 3y − 12 = 6y − 12.",
  },
];

const SPEAKER_STYLE: Record<string, string> = {
  Moderator: "text-[var(--cobalt)]",
  "Andi (Tim A)": "text-[var(--emerald)]",
  "Sari (Tim B)": "text-[var(--ochre-ink)]",
};

// Teks transkrip: potongan ~...~ dirender sebagai huruf miring (sesuai dokumen)
function renderItalicSegments(text: string) {
  return text.split("~").map((seg, i) =>
    i % 2 === 1 ? (
      <em key={i} className="italic">
        {seg}
      </em>
    ) : (
      <React.Fragment key={i}>{seg}</React.Fragment>
    )
  );
}

export function Lks1Sheet({
  answers,
  setAnswer,
  checked,
  onSubmitIntro,
  onSubmitRecall,
  onSubmitAgreement,
  scaffLevel,
  onUnlockScaff,
}: {
  answers: Record<string, string>;
  setAnswer: (key: string, val: string) => void;
  checked: boolean;
  onSubmitIntro: () => Promise<string>;
  onSubmitRecall: () => Promise<string>;
  onSubmitAgreement: () => Promise<string>;
  scaffLevel: 0 | ScaffoldingLevel;
  onUnlockScaff: () => void;
}) {
  const visibleHintTiers = RECALL_HINT_TIERS.filter(
    (t) => t.level <= scaffLevel
  );
  const [recallMessage, setRecallMessage] = React.useState<string | null>(null);
  const [sendingRecall, setSendingRecall] = React.useState(false);
  const [recallFeedback, setRecallFeedback] = React.useState(false);
  const [agreementMessage, setAgreementMessage] = React.useState<string | null>(
    null
  );
  const [sendingAgreement, setSendingAgreement] = React.useState(false);
  const [agreementFeedback, setAgreementFeedback] = React.useState(false);
  const allRecallAnswered = RECALL_GROUPS.every((grp) =>
    grp.itemIds.every((id) => (answers[id] ?? "").trim())
  );
  const allAgreementAnswered = LKS1_CONTENT.agreementGroup1.every((s) =>
    (answers[s.id] ?? "").trim()
  );

  async function handleSendRecall() {
    setSendingRecall(true);
    setRecallFeedback(true);
    try {
      setRecallMessage(await onSubmitRecall());
    } catch {
      setRecallMessage("Terjadi kesalahan. Coba kirim lagi.");
    } finally {
      setSendingRecall(false);
    }
  }

  async function handleSendAgreement() {
    setSendingAgreement(true);
    setAgreementFeedback(true);
    try {
      setAgreementMessage(await onSubmitAgreement());
    } catch {
      setAgreementMessage("Terjadi kesalahan. Coba kirim lagi.");
    } finally {
      setSendingAgreement(false);
    }
  }

  return (
    <div className="space-y-7">
      {/* Header & Objectives */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="font-mono text-xs font-bold uppercase text-[var(--cobalt)]">
          {LKS1_CONTENT.code} · Materi PLSV
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-[var(--ink)]">
          {LKS1_CONTENT.title}
        </h2>
        <div className="mt-3 rounded-lg bg-[var(--surface-muted)] p-3">
          <div className="font-mono text-[11px] font-bold uppercase text-[var(--ink-subtle)]">
            Tujuan Pembelajaran
          </div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--ink)]">
            {LKS1_CONTENT.objectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pengantar (dokumen asli hal. 161) — khusus LKS 1; memuat isian pendapat */}
      <LkpdPengantar
        value={answers.lks1_intro ?? ""}
        onChange={(val) => setAnswer("lks1_intro", val)}
        onSubmit={onSubmitIntro}
        checked={checked}
      />

      {/* Tahukah kalian? (dokumen asli hal. 161) — khusus LKS 1 */}
      <LkpdTahukah />

      {/* Ayo Mengingat Kembali */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <SectionBadge
          label="Ayo Mengingat Kembali"
          title="Operasi Bilangan Bulat & Bentuk Aljabar"
        />
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          Kalian telah mempelajari materi bilangan bulat dan aljabar sebelumnya,
          masih ingatkah kalian cara untuk mengoperasikan bilangan dan
          menyederhanakan bentuk aljabar? Sebelum mempelajari konsep persamaan
          linear satu variabel, jawablah pertanyaan-pertanyaan berikut!
        </p>

        <div className="mt-4 space-y-3">
          {RECALL_GROUPS.map((grp) => (
            <div
              key={grp.num}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 p-3.5"
            >
              <p className="text-sm font-semibold text-[var(--ink)]">
                <span className="font-mono text-[var(--cobalt)]">
                  {grp.num}.
                </span>{" "}
                {grp.instruction}
              </p>
              <div className="mt-3 space-y-2.5">
                {grp.itemIds.map((id, idx) => {
                  const item = LKS1_CONTENT.recallItems.find(
                    (r) => r.id === id
                  );
                  if (!item) return null;
                  const val = answers[item.id] ?? "";
                  const ok = isAcceptedMathAnswer(val, item.acceptedAnswers);
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3"
                    >
                      <div className="flex items-center gap-2 sm:w-52 sm:shrink-0 sm:pt-1.5">
                        <span className="font-mono text-xs font-bold text-[var(--cobalt)]">
                          {RECALL_LETTERS[idx]})
                        </span>
                        <span className="font-mono text-sm font-bold text-[var(--ink)]">
                          {item.expression}
                        </span>
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => {
                            setRecallMessage(null);
                            setAnswer(item.id, e.target.value);
                          }}
                          placeholder="Tulis hasil..."
                          aria-label={`Jawaban ${item.label}`}
                          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 font-mono text-sm focus:border-[var(--cobalt)] focus:outline-none"
                        />
                        {(checked || recallFeedback) && (
                          <div
                            className={`mt-1.5 flex items-start gap-1.5 rounded-md p-2 text-xs ${
                              ok
                                ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                                : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                            }`}
                          >
                            {ok ? (
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            )}
                            <span>
                              <strong>Kunci: {item.canonicalAnswer}.</strong>{" "}
                              {item.explanation}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Tombol kirim jawaban */}
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSendRecall}
            disabled={sendingRecall || !allRecallAnswered}
            className="rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)] disabled:opacity-60"
          >
            {sendingRecall ? "Mengirim..." : "Kirim"}
          </button>
          {!allRecallAnswered ? (
            <p className="text-xs text-[var(--ink-muted)]">
              Isi keempat jawaban dulu untuk mengirim.
            </p>
          ) : (
            recallMessage && (
              <p role="status" className="text-xs text-[var(--ink-muted)]">
                {recallMessage}
              </p>
            )
          )}
        </div>

        {/* Scaffolding khusus bagian ini */}
        <div className="mt-4 rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/80 text-[var(--ochre-ink)]">
              <Lightbulb className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--ochre-ink)]">
                Scaffolding: Ayo Mengingat Kembali
              </h3>
              <p className="text-[11px] text-[var(--ochre-ink)]/80">
                Petunjuk bertingkat 3 level (Anghileri, 2006)
              </p>
            </div>
          </div>

          <div className="mt-3">
            {scaffLevel < 3 ? (
              <button
                type="button"
                onClick={onUnlockScaff}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--ochre-ink)]/30 bg-white px-3 py-2 text-xs font-semibold text-[var(--ochre-ink)] transition hover:bg-[var(--ochre-ink)] hover:text-white"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {scaffLevel === 0
                  ? "Minta Petunjuk Level 1"
                  : `Buka Petunjuk Level ${scaffLevel + 1}`}
              </button>
            ) : (
              <div className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-white/80 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--ochre-ink)]">
                <Sparkles className="h-3 w-3" />
                Semua 3 Level Petunjuk Terbuka
              </div>
            )}
          </div>

          {visibleHintTiers.length > 0 && (
            <div className="mt-3 space-y-2.5">
              {visibleHintTiers.map((tier) => (
                <div
                  key={tier.level}
                  className="rounded-lg border border-[var(--ochre-border)] bg-white/95 p-3"
                >
                  <span className="rounded bg-[var(--ochre-bg)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--ochre-ink)]">
                    {tier.tag}
                  </span>
                  <div className="mt-1 font-display text-xs font-bold text-[var(--ink)]">
                    {tier.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {tier.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Ayo Mengamati */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mengamati"
          title={LKS1_CONTENT.quizDialogueSummary.title}
        />
        <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
          Cermatilah percakapan moderator, tim A, dan tim B yang sedang melakukan
          quiz berikut!
        </p>

        {/* Transkrip kuis Jelajah Tata Surya (verbatim dokumen) */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 p-4">
          <div className="space-y-2">
            {LKS1_CONTENT.quizDialogueSummary.transcript.map((line, i) => (
              <div key={i} className="flex gap-2">
                <span
                  className={`w-[84px] shrink-0 text-[11px] font-semibold sm:w-[104px] sm:text-xs ${
                    SPEAKER_STYLE[line.speaker] ?? "text-[var(--ink)]"
                  }`}
                >
                  {line.speaker}
                </span>
                <span className="text-[11px] text-[var(--ink-subtle)] sm:text-xs">
                  :
                </span>
                <span className="flex-1 text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
                  {renderItalicSegments(line.text)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
          Berdasarkan percakapan di atas, terdapat tiga kelompok kalimat yaitu
          kalimat yang tidak dapat dinilai kebenarannya, kalimat yang bernilai
          benar, dan kalimat yang bernilai salah. Perhatikan pengelompokan
          kalimat berikut!
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {LKS1_CONTENT.quizDialogueSummary.groups.map((grp) => (
            <div
              key={grp.heading}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)]/50 p-3"
            >
              <div className="font-display text-xs font-bold text-[var(--cobalt)]">
                {grp.heading}
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink)]">
                {grp.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <p className="text-sm font-semibold text-[var(--ink)]">
            Dengan demikian, setujukah kalian dengan pernyataan-pernyataan
            berikut?
          </p>
          <div className="mt-2">
            <YesNoChecklist
              items={LKS1_CONTENT.agreementGroup1}
              values={answers}
              onChange={(id, val) => {
                setAgreementMessage(null);
                setAnswer(id, val);
              }}
              checked={checked || agreementFeedback}
            />
          </div>
          {/* Tombol kirim jawaban pernyataan */}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSendAgreement}
              disabled={sendingAgreement || !allAgreementAnswered}
              className="rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)] disabled:opacity-60"
            >
              {sendingAgreement ? "Mengirim..." : "Kirim"}
            </button>
            {!allAgreementAnswered ? (
              <p className="text-xs text-[var(--ink-muted)]">
                Pilih jawaban untuk ketiga pernyataan dulu untuk mengirim.
              </p>
            ) : (
              agreementMessage && (
                <p
                  role="status"
                  className="text-xs text-[var(--ink-muted)]"
                >
                  {agreementMessage}
                </p>
              )
            )}
          </div>
        </div>
      </section>

      {/* Ayo Mencari Tahu */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-5">
        <SectionBadge
          label="Ayo Mencari Tahu"
          title="Kalimat Terbuka, Kalimat Tertutup, Himpunan Penyelesaian & Ciri PLSV"
        />

        {/* Open Sentence Table */}
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)] font-mono text-[11px] uppercase text-[var(--ink-subtle)]">
                <th className="p-2.5">Pernyataan</th>
                <th className="p-2.5">Kalimat Terbuka</th>
                <th className="p-2.5">Variabel</th>
                <th className="p-2.5">Contoh Bernilai Benar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] bg-white">
              <tr className="bg-[var(--cobalt-soft)]/30">
                <td className="p-2.5 font-medium">
                  {LKS1_CONTENT.openSentenceExample.statement}{" "}
                  <span className="font-mono text-[10px] text-[var(--cobalt)]">
                    (Contoh)
                  </span>
                </td>
                <td className="p-2.5 font-mono font-bold">
                  {LKS1_CONTENT.openSentenceExample.formula}
                </td>
                <td className="p-2.5 font-mono font-bold">
                  {LKS1_CONTENT.openSentenceExample.variable}
                </td>
                <td className="p-2.5 font-mono">
                  {LKS1_CONTENT.openSentenceExample.trueClosed}
                </td>
              </tr>
              {LKS1_CONTENT.openSentenceTable.map((row) => {
                const formulaVal = answers[`${row.id}_f`] ?? "";
                const varVal = answers[`${row.id}_v`] ?? "";
                const formulaOk = isAcceptedMathAnswer(
                  formulaVal,
                  row.acceptedFormulas
                );
                const varOk =
                  varVal.trim().toLowerCase() === row.expectedVar.toLowerCase();

                return (
                  <tr key={row.id}>
                    <td className="p-2.5 text-[var(--ink)]">{row.statement}</td>
                    <td className="p-2.5">
                      <input
                        type="text"
                        value={formulaVal}
                        onChange={(e) =>
                          setAnswer(`${row.id}_f`, e.target.value)
                        }
                        placeholder="misal: y + 2 > 15"
                        className="w-full rounded border border-[var(--border)] px-2 py-1 font-mono text-xs"
                      />
                      {checked && (
                        <div
                          className={`mt-1 text-[11px] font-semibold ${
                            formulaOk
                              ? "text-[var(--emerald)]"
                              : "text-[var(--vermilion)]"
                          }`}
                        >
                          Kunci: {row.expectedFormula}
                        </div>
                      )}
                    </td>
                    <td className="p-2.5">
                      <input
                        type="text"
                        value={varVal}
                        onChange={(e) =>
                          setAnswer(`${row.id}_v`, e.target.value)
                        }
                        placeholder="huruf"
                        className="w-16 rounded border border-[var(--border)] px-2 py-1 font-mono text-xs"
                      />
                      {checked && (
                        <div
                          className={`mt-1 text-[11px] font-semibold ${
                            varOk
                              ? "text-[var(--emerald)]"
                              : "text-[var(--vermilion)]"
                          }`}
                        >
                          {row.expectedVar}
                        </div>
                      )}
                    </td>
                    <td className="p-2.5">
                      <input
                        type="text"
                        value={answers[`${row.id}_t`] ?? ""}
                        onChange={(e) =>
                          setAnswer(`${row.id}_t`, e.target.value)
                        }
                        placeholder="ganti variabel..."
                        className="w-full rounded border border-[var(--border)] px-2 py-1 font-mono text-xs"
                      />
                      {checked && (
                        <div className="mt-1 text-[11px] text-[var(--ink-muted)]">
                          Contoh: {row.sampleTrue}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <YesNoChecklist
          items={LKS1_CONTENT.agreementGroup2}
          values={answers}
          onChange={setAnswer}
          checked={checked}
        />

        <div>
          <h4 className="mb-2 font-display text-sm font-bold text-[var(--ink)]">
            Identifikasi: Manakah yang Termasuk PLSV dan Bukan PLSV?
          </h4>
          <PlsvClassifyBlock
            items={LKS1_CONTENT.plsvClassifyItems}
            values={answers}
            onChange={setAnswer}
            checked={checked}
          />
        </div>

        <YesNoChecklist
          items={LKS1_CONTENT.definitionStatements}
          values={answers}
          onChange={setAnswer}
          checked={checked}
        />
      </section>

      {/* Ayo Berdiskusi: Neraca Setimbang */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <SectionBadge
            label="Ayo Berdiskusi · Analogi Neraca Setimbang"
            title="Menemukan Sifat Kesetaraan Kedua Ruas"
          />
          <Link
            href="/sandbox"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cobalt)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--cobalt-hover)]"
          >
            <Scale className="h-3.5 w-3.5" />
            Uji di Lab Timbangan
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Visual Neraca 1: 2x + 3 = 4 + x */}
        <div className="grid gap-4 md:grid-cols-2">
          <NeracaIllustration
            leftBoxes={2}
            leftWeights={3}
            rightBoxes={1}
            rightWeights={4}
            caption="Neraca Latihan: 2x + 3 = x + 4"
          />
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)]/50 p-3.5">
            <div>
              <div className="font-display text-sm font-bold text-[var(--ink)]">
                Tentukan berat 1 kotak (x) pada neraca 2x + 3 = 4 + x
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Ambil 1 kotak (x) dari kedua piringan, lalu ambil 3 bandul dari
                kedua piringan agar tetap setimbang!
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <label
                  htmlFor="lks1_neraca_x"
                  className="font-mono text-xs font-bold text-[var(--ink)]"
                >
                  Nilai x =
                </label>
                <input
                  id="lks1_neraca_x"
                  type="text"
                  value={answers.lks1_neraca_x ?? ""}
                  onChange={(e) => setAnswer("lks1_neraca_x", e.target.value)}
                  placeholder="angka"
                  className="w-24 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1 font-mono text-sm"
                />
                <span className="text-xs text-[var(--ink-muted)]">bandul</span>
              </div>
            </div>
            {checked && (
              <div
                className={`mt-2 rounded-md p-2 text-xs ${
                  isAcceptedMathAnswer(answers.lks1_neraca_x ?? "", ["1", "x=1"])
                    ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                }`}
              >
                <strong>Kunci: x = 1 bandul.</strong> 2x + 3 = 4 + x ↔ x + 3 = 4
                ↔ x = 1. Himpunan penyelesaian = {"{1}"}.
              </div>
            )}
          </div>
        </div>

        {/* Contoh Neraca Bola Basket (Fixed x = 6!) */}
        <div className="rounded-xl border border-[var(--cobalt)]/25 bg-[var(--cobalt-soft)]/30 p-4">
          <div className="font-display text-sm font-bold text-[var(--cobalt)]">
            Contoh Terbimbing: Neraca Bola Basket (2x + 3 = 9 + x)
          </div>
          <div className="mt-3 grid items-center gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <NeracaIllustration
                leftBoxes={2}
                leftWeights={3}
                rightBoxes={1}
                rightWeights={9}
                boxLabel="B"
                caption="2 bola + 3 bandul = 1 bola + 9 bandul"
              />
            </div>
            <div className="space-y-1.5 md:col-span-7">
              <div className="rounded-lg bg-white p-3 font-mono text-xs text-[var(--ink)] space-y-1">
                {LKS1_CONTENT.basketballWorkedExample.steps.map((st, idx) => (
                  <div key={idx}>{st}</div>
                ))}
              </div>
              <p className="text-xs font-medium text-[var(--emerald)]">
                {LKS1_CONTENT.basketballWorkedExample.conclusion}
              </p>
            </div>
          </div>
        </div>

        {/* Step Review 2x + 18 = 12 - 4x and 9 - (1/3)y = 2 */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold text-[var(--ink)]">
            Analisis Langkah Penyelesaian PLSV Tanpa Neraca
          </h4>
          {LKS1_CONTENT.balanceStepReview.map((c) => (
            <StepAuditCard
              key={c.id}
              item={c}
              verdict={answers[`${c.id}_v`] ?? ""}
              reason={answers[`${c.id}_r`] ?? ""}
              onVerdictChange={(v) => setAnswer(`${c.id}_v`, v)}
              onReasonChange={(r) => setAnswer(`${c.id}_r`, r)}
              checked={checked}
            />
          ))}
        </div>

        {/* 4 Sifat Kesetaraan */}
        <div>
          <h4 className="mb-2 font-display text-sm font-bold text-[var(--ink)]">
            Cek Pemahaman: Sifat-Sifat Kesetaraan PLSV
          </h4>
          <YesNoChecklist
            items={LKS1_CONTENT.equivalenceProperties}
            values={answers}
            onChange={setAnswer}
            checked={checked}
          />
        </div>
      </section>

      <ReflectionBlock
        prefix="lks1"
        values={answers}
        onChange={setAnswer}
      />
    </div>
  );
}
