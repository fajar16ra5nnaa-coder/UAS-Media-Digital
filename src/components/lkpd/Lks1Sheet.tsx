"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  Pencil,
  PenLine,
  Scale,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { ScaffoldingLevel } from "@/lib/pedagogy/scaffolding";
import {
  LKS1_CONTENT,
  isAcceptedMathAnswer,
} from "@/lib/content/lkpd-user-content";
import {
  ReflectionBlock,
  SectionBadge,
  YesNoChecklist,
} from "./LksSharedBlocks";
import { LkpdPengantar, LkpdTahukah } from "./LkpdIntroSections";

function OpinionInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (key: string, value: string) => void;
}) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--ochre-border)] bg-[var(--ochre-bg)]/70 px-3.5 py-2.5">
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--ochre-ink)]">
        <PenLine className="h-3.5 w-3.5" />
        Pendapatmu
      </div>
      <textarea
        id={id}
        rows={2}
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        placeholder="..............."
        aria-label="Tuliskan pendapatmu"
        className="mt-1.5 w-full resize-none border-0 border-b-2 border-dotted border-[var(--ochre-ink)]/40 bg-transparent px-0.5 pb-1 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
      />
    </div>
  );
}

// Judul kecil bagian uraian: ubin ikon cobalt + judul (pola situs)
function UraianKicker({
  icon,
  children,
}: {
  icon: "eye" | "pencil";
  children: React.ReactNode;
}) {
  const Icon = icon === "eye" ? Eye : Pencil;
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--cobalt)] text-white shadow-xs">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <h4 className="font-display text-sm font-bold text-[var(--ink)]">
        {children}
      </h4>
    </div>
  );
}

// Gambar neraca dokumen di dalam bingkai putih di atas panel biru lembut
function NeracaFigure({
  src,
  alt,
  width,
  height,
  chip,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  chip?: string;
}) {
  return (
    <figure className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--cobalt-soft)]/50 p-3">
      <div className="rounded-lg bg-white p-2.5 shadow-xs ring-1 ring-[var(--border-subtle)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-40 select-none sm:w-48"
        />
      </div>
      {chip ? (
        <figcaption className="rounded-full bg-[var(--cobalt)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
          {chip}
        </figcaption>
      ) : null}
    </figure>
  );
}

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

// Tabel langkah: potongan *...* dirender merah (operasi menurut dokumen)
function renderHighlightSegments(text: string) {
  return text.split("*").map((seg, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-semibold text-[var(--vermilion)]">
        {seg}
      </span>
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

        {/* Pengantar kalimat terbuka/tertutup (dokumen asli) */}
        <div className="space-y-2.5">
          <h4 className="font-display text-sm font-bold text-[var(--ink)]">
            Perhatikan pernyataan berikut!
          </h4>
          <p className="rounded-lg border-l-4 border-[var(--cobalt)] bg-[var(--cobalt-soft)]/40 px-3 py-2 text-sm font-medium text-[var(--ink)]">
            &ldquo;Enam dikurangi suatu bilangan x menghasilkan 2&rdquo;.
          </p>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Pernyataan di atas apabila diubah menjadi kalimat matematika akan
            menjadi sebagai berikut.
          </p>
          <p className="text-center font-mono text-base font-bold text-[var(--ink)]">
            6 &minus; x = 2
          </p>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Kita tidak dapat menentukan nilai kebenaran kalimat matematika di
            atas karena masih mengandung variabel x. Dengan demikian, kalimat
            itu disebut sebagai{" "}
            <strong className="font-semibold text-[var(--ink)]">
              kalimat terbuka
            </strong>
            .
          </p>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Apabila kita mengganti variabel x dengan 4, maka kalimat tersebut
            menjadi bernilai benar. Hal ini karena{" "}
            <span className="font-mono font-semibold text-[var(--ink)]">
              6 &minus; 4 = 2
            </span>{" "}
            itu benar. Sementara itu, jika variabel x diganti dengan 3, maka
            kalimat tersebut menjadi bernilai salah. Hal ini karena,{" "}
            <span className="font-mono font-semibold text-[var(--ink)]">
              6 &minus; 3 = 2
            </span>{" "}
            itu salah. Kalimat yang bernilai benar atau bernilai salah itu
            disebut{" "}
            <strong className="font-semibold text-[var(--ink)]">
              kalimat tertutup
            </strong>
            .
          </p>
        </div>

        {/* Lengkapilah tabel berikut (dokumen asli) */}
        <div>
          <h4 className="mb-2 font-display text-sm font-bold text-[var(--ink)]">
            Lengkapilah tabel berikut!
          </h4>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)] font-mono text-[11px] uppercase text-[var(--ink-subtle)]">
                  <th className="p-2.5">Pernyataan</th>
                  <th className="p-2.5">Kalimat Terbuka</th>
                  <th className="p-2.5">Variabel</th>
                  <th className="p-2.5">Kalimat Tertutup</th>
                  <th className="p-2.5">Nilai Kebenaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-white">
                <tr className="bg-[var(--cobalt-soft)]/30">
                  <td className="p-2.5 text-[var(--ink)]">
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
                  <td className="p-2.5 font-mono font-bold">
                    <div>{LKS1_CONTENT.openSentenceExample.trueClosed}</div>
                    <div className="mt-1.5">
                      {LKS1_CONTENT.openSentenceExample.falseClosed}
                    </div>
                  </td>
                  <td className="p-2.5 text-[var(--ink)]">
                    <div>Benar</div>
                    <div className="mt-1.5">Salah</div>
                  </td>
                </tr>
                {LKS1_CONTENT.openSentenceTable.map((row) => {
                  const formulaVal = answers[`${row.id}_f`] ?? "";
                  const varVal = answers[`${row.id}_v`] ?? "";
                  const trueVal = answers[`${row.id}_t`] ?? "";
                  const falseVal = answers[`${row.id}_fc`] ?? "";
                  const formulaOk = isAcceptedMathAnswer(
                    formulaVal,
                    row.acceptedFormulas
                  );
                  const varOk =
                    varVal.trim().toLowerCase() ===
                    row.expectedVar.toLowerCase();

                  return (
                    <tr key={row.id}>
                      <td className="p-2.5 text-[var(--ink)]">
                        {row.statement}
                      </td>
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
                          value={trueVal}
                          onChange={(e) =>
                            setAnswer(`${row.id}_t`, e.target.value)
                          }
                          placeholder="contoh bernilai benar"
                          className="w-full rounded border border-[var(--border)] px-2 py-1 font-mono text-xs"
                        />
                        <input
                          type="text"
                          value={falseVal}
                          onChange={(e) =>
                            setAnswer(`${row.id}_fc`, e.target.value)
                          }
                          placeholder="contoh bernilai salah"
                          className="mt-1.5 w-full rounded border border-[var(--border)] px-2 py-1 font-mono text-xs"
                        />
                        {checked && (
                          <div className="mt-1 text-[11px] text-[var(--ink-muted)]">
                            Contoh: {row.sampleTrue} · {row.sampleFalse}
                          </div>
                        )}
                      </td>
                      <td className="p-2.5 text-[var(--ink)]">
                        <div>Benar</div>
                        <div className="mt-1.5">Salah</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Kotak pernyataan 1 */}
        <YesNoChecklist
          title="Apakah kalian setuju dengan pernyataan-pernyataan berikut?"
          items={LKS1_CONTENT.agreementGroup2}
          values={answers}
          onChange={setAnswer}
          checked={checked}
        />

        {/* Tabel penyelesaian & himpunan penyelesaian (dokumen asli) */}
        <div>
          <h4 className="mb-2 font-display text-sm font-bold text-[var(--ink)]">
            Perhatikan tabel berikut!
          </h4>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)] font-mono text-[11px] uppercase text-[var(--ink-subtle)]">
                  <th className="p-2.5">Pernyataan</th>
                  <th className="p-2.5">Kalimat Terbuka</th>
                  <th className="p-2.5">
                    Kalimat Tertutup yang Bernilai Benar
                  </th>
                  <th className="p-2.5">Penyelesaian</th>
                  <th className="p-2.5">Himpunan Penyelesaian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-white">
                {LKS1_CONTENT.solutionTable.map((row) => (
                  <tr key={row.id}>
                    <td className="p-2.5 text-[var(--ink)]">{row.statement}</td>
                    <td className="p-2.5 font-mono font-semibold text-[var(--ink)]">
                      {row.open}
                    </td>
                    <td className="p-2.5 text-[var(--ink)]">
                      {row.closed.map((c) => (
                        <div key={c}>{c}</div>
                      ))}
                    </td>
                    <td className="p-2.5 text-[var(--ink)]">
                      {row.solutions.map((sol) => (
                        <div key={sol}>{sol}</div>
                      ))}
                    </td>
                    <td className="p-2.5 font-mono font-bold text-[var(--ink)]">
                      {row.solutionSet}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Kotak pernyataan 2 */}
        <YesNoChecklist
          title="Apakah kalian setuju dengan pernyataan-pernyataan berikut?"
          items={LKS1_CONTENT.solutionStatements}
          values={answers}
          onChange={setAnswer}
          checked={checked}
        />

        {/* Contoh PLSV vs bukan PLSV (dokumen asli) */}
        <div>
          <h4 className="mb-2 font-display text-sm font-bold text-[var(--ink)]">
            Perhatikan tabel berikut!
          </h4>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[var(--border)]">
              <div className="bg-[var(--emerald-soft)] px-3 py-2 text-center font-display text-sm font-bold text-[var(--emerald)]">
                Persamaan Linear Satu Variabel
              </div>
              <ul className="divide-y divide-[var(--border-subtle)] bg-white text-center font-mono text-sm text-[var(--ink)]">
                {LKS1_CONTENT.plsvExampleEquations.plsv.map((eq) => (
                  <li key={eq} className="px-3 py-2">
                    {eq}
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-xl border border-[var(--border)]">
              <div className="bg-[var(--ochre-bg)] px-3 py-2 text-center font-display text-sm font-bold text-[var(--ochre-ink)]">
                Bukan Persamaan Linear Satu Variabel
              </div>
              <ul className="divide-y divide-[var(--border-subtle)] bg-white text-center font-mono text-sm text-[var(--ink)]">
                {LKS1_CONTENT.plsvExampleEquations.bukan.map((eq) => (
                  <li key={eq} className="px-3 py-2">
                    {eq}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          Berdasarkan pengamatanmu pada tabel di atas. Tentukanlah apakah kalimat
          matematika ini termasuk persamaan linear satu variabel!
        </p>

        {/* Identifikasi Ya / Bukan (tabel sesuai dokumen) */}
        <div className="overflow-hidden rounded-xl border border-[var(--border)]">
          <div className="grid grid-cols-12 border-b border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 font-mono text-[11px] font-bold uppercase text-[var(--ink-subtle)]">
            <div className="col-span-8 sm:col-span-6">
              Persamaan Linear Satu Variabel
            </div>
            <div className="col-span-2 text-center sm:col-span-3">Ya</div>
            <div className="col-span-2 text-center sm:col-span-3">Bukan</div>
          </div>
          <div className="divide-y divide-[var(--border-subtle)] bg-white">
            {LKS1_CONTENT.plsvClassifyItems.map((item) => {
              const val = answers[item.id];
              const answered = val === "plsv" || val === "bukan";
              const isCorrect = answered && (val === "plsv") === item.isPlsv;
              return (
                <div key={item.id} className="p-3">
                  <div className="grid items-center gap-2 grid-cols-12">
                    <div className="col-span-8 font-mono text-sm font-bold text-[var(--ink)] sm:col-span-6">
                      {item.expression}
                    </div>
                    <div className="col-span-2 flex justify-center sm:col-span-3">
                      <button
                        type="button"
                        onClick={() => setAnswer(item.id, "plsv")}
                        className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                          val === "plsv"
                            ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                            : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                        }`}
                      >
                        Ya
                      </button>
                    </div>
                    <div className="col-span-2 flex justify-center sm:col-span-3">
                      <button
                        type="button"
                        onClick={() => setAnswer(item.id, "bukan")}
                        className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                          val === "bukan"
                            ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                            : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                        }`}
                      >
                        Bukan
                      </button>
                    </div>
                  </div>
                  {checked && (
                    <p
                      className={`mt-2 rounded-md p-2 text-xs ${
                        isCorrect
                          ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                          : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                      }`}
                    >
                      <strong>Kunci: {item.isPlsv ? "Ya" : "Bukan"}.</strong>{" "}
                      {item.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Kotak pendapat (Benar / Salah) */}
        <YesNoChecklist
          title="Kemukakan pendapatmu mengenai pernyataan-pernyataan berikut?"
          items={LKS1_CONTENT.definitionStatements}
          values={answers}
          onChange={setAnswer}
          checked={checked}
          optionLabels={["benar", "salah"]}
          columnLabel="Pilihan (Benar / Salah)"
        />

        {/* Uraian bentuk umum PLSV (dokumen asli) */}
        <div className="space-y-2.5">
          <h4 className="font-display text-sm font-bold text-[var(--ink)]">
            Perhatikan uraian berikut!
          </h4>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Bentuk umum persamaan linear satu variabel dapat dinyatakan sebagai
            berikut.
          </p>
          <p className="text-center font-mono text-lg font-bold text-[var(--ink)]">
            ax + b = c
          </p>
          <div className="text-sm leading-relaxed text-[var(--ink-muted)]">
            <p>Dengan,</p>
            <p className="font-mono text-xs">x = variabel</p>
            <p className="font-mono text-xs">a = koefisien</p>
            <p className="font-mono text-xs">b, c = konstanta</p>
          </div>
        </div>

        {/* Kutipan motivasi (dokumen asli) */}
        <div className="flex justify-center pt-1">
          <div
            className="w-full max-w-2xl bg-[var(--ochre-border)] p-[2px]"
            style={{
              clipPath:
                "polygon(3% 0, 97% 0, 100% 50%, 97% 100%, 3% 100%, 0 50%)",
            }}
          >
            <div
              className="bg-[var(--ochre-bg)] px-8 py-3.5 text-center"
              style={{
                clipPath:
                  "polygon(3% 0, 97% 0, 100% 50%, 97% 100%, 3% 100%, 0 50%)",
              }}
            >
              <p className="font-display text-sm font-bold text-[var(--ochre-ink)]">
                &ldquo;Keingintahuan adalah kekuatan pendorong di balik setiap
                inovasi dan penemuan&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ayo Berdiskusi: Neraca Setimbang */}
      <section className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {/* garis aksen tiga warna utama situs */}
        <div className="h-1 bg-gradient-to-r from-[var(--cobalt)] via-[var(--emerald)] to-[var(--ochre-border)]" />

        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] bg-[var(--cobalt-soft)]/60 px-5 py-4">
          <SectionBadge
            label="Ayo Berdiskusi"
            title="Menemukan Sifat Kesetaraan Kedua Ruas"
          />
          <Link
            href="/sandbox"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cobalt)] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[var(--cobalt-hover)]"
          >
            <Scale className="h-3.5 w-3.5" />
            Uji di Lab Timbangan
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-5 p-5">
          {/* Uraian pembuka: neraca setimbang & persamaan x = 5 (dokumen hal. 166) */}
          <div className="space-y-3">
            <UraianKicker icon="eye">Perhatikan uraian berikut!</UraianKicker>
            <NeracaFigure
              src="/images/neraca-pertanyaan.png"
              alt="Neraca setimbang dengan satu bandul di setiap piringan"
              width={175}
              height={130}
            />
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              Pernahkah kalian melihat neraca setimbang seperti gambar di atas?
              Informasi apa yang kamu peroleh ketika melihat sebuah neraca
              setimbang?
            </p>
            <OpinionInput
              id="lks1_neraca_pendapat1"
              value={answers.lks1_neraca_pendapat1 ?? ""}
              onChange={setAnswer}
            />
            <div className="border-t border-dashed border-[var(--border)]" />
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              Sebuah persamaan linear satu variabel dapat diilustrasikan sebagai
              sebuah neraca setimbang. Contohnya persamaan x = 5, variabel x
              diilustrasikan sebagai kotak dan konstanta 5 diibaratkan sebagai
              bandul yang berjumlah 5 buah.
            </p>
            <NeracaFigure
              src="/images/neraca-x5.png"
              alt="Neraca setimbang: satu kotak di piringan kiri dan lima bandul di piringan kanan"
              width={177}
              height={130}
              chip="x = 5"
            />
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              Persamaan apakah yang diilustrasikan oleh neraca setimbang
              berikut?
            </p>
            <NeracaFigure
              src="/images/neraca-x5-balik.png"
              alt="Neraca setimbang: lima bandul di piringan kiri dan satu kotak di piringan kanan"
              width={184}
              height={138}
            />
            <OpinionInput
              id="lks1_neraca_pendapat2"
              value={answers.lks1_neraca_pendapat2 ?? ""}
              onChange={setAnswer}
            />
          </div>

          {/* Latihan ilustrasi 2x + 3 = 4 + x + tentukan berat kotak (interaktif) */}
          <div className="space-y-3 rounded-xl border border-[var(--ochre-border)]/70 bg-[var(--ochre-bg)]/60 p-4">
            <UraianKicker icon="pencil">
              Coba ilustrasikanlah persamaan 2x + 3 = 4 + x dalam sebuah neraca
              setimbang!
            </UraianKicker>
            <NeracaFigure
              src="/images/neraca-kosong.png"
              alt="Neraca kosong, siap diilustrasikan dengan persamaan 2x + 3 = 4 + x"
              width={187}
              height={138}
              chip="2x + 3 = 4 + x"
            />
            <div className="rounded-lg border border-[var(--border-subtle)] bg-white p-3.5 shadow-xs">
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
              {checked && (
                <div
                  className={`mt-2 rounded-md p-2 text-xs ${
                    isAcceptedMathAnswer(answers.lks1_neraca_x ?? "", ["1", "x=1"])
                      ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                      : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                  }`}
                >
                  <strong>Kunci: x = 1 bandul.</strong> 2x + 3 = 4 + x ↔ x + 3
                  = 4 ↔ x = 1. Himpunan penyelesaian = {"{1}"}.
                </div>
              )}
            </div>
          </div>

          {/* Menuju contoh bola basket (dokumen hal. 166) */}
          <div className="space-y-3">
            <UraianKicker icon="eye">Perhatikan uraian berikut!</UraianKicker>
            <NeracaFigure
              src="/images/neraca-bola.png"
              alt="Neraca setimbang: dua bola basket dan tiga bandul di piringan kiri, satu bola basket dan sembilan bandul di piringan kanan"
              width={183}
              height={135}
              chip="2x + 3 = 9 + x"
            />
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              Menurutmu, bagaimana kita bisa mengetahui berat bola basket pada
              neraca tersebut?
            </p>
            <OpinionInput
              id="lks1_neraca_pendapat3"
              value={answers.lks1_neraca_pendapat3 ?? ""}
              onChange={setAnswer}
            />
            <div className="border-t border-dashed border-[var(--border)]" />
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              Menyelesaikan persamaan linear satu variabel dapat diilustrasikan
              dengan mengetahui berat satu benda dalam sebuah neraca dengan
              membuatnya tetap setimbang. Perhatikan contoh berikut!
            </p>
          </div>

          {/* Contoh langkah bola basket (dokumen hal. 167) */}
          <div className="space-y-3">
            {LKS1_CONTENT.basketballWorkedExample.stages.map((st, idx) =>
              st.image ? (
                <article
                  key={st.caption}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-white"
                >
                  <header className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] bg-[var(--cobalt-soft)]/70 px-4 py-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--cobalt)] font-display text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <h5 className="font-display text-xs font-bold text-[var(--ink)]">
                      {st.caption}
                    </h5>
                  </header>
                  <div className="grid gap-4 p-4 md:grid-cols-2">
                    <div className="flex items-center justify-center rounded-lg bg-[var(--cobalt-soft)]/45 p-3">
                      <div className="rounded-lg bg-white p-2.5 shadow-xs ring-1 ring-[var(--border-subtle)]">
                        <Image
                          src={st.image}
                          alt={st.caption}
                          width={202}
                          height={154}
                          className="h-auto w-44 select-none sm:w-52"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center gap-1.5 rounded-lg bg-[var(--surface-muted)]/70 p-3.5">
                      {st.lines.map((ln) => {
                        const isProse = /^[A-Za-z]{2,}\s/.test(ln);
                        const isResult = /^[a-z] = -?\d+$/.test(
                          ln.replace(/\*/g, "")
                        );
                        return (
                          <p
                            key={ln}
                            className={
                              isProse
                                ? "text-[13px] leading-relaxed text-[var(--ink-muted)]"
                                : isResult
                                  ? "font-mono text-sm font-bold text-[var(--emerald)]"
                                  : "font-mono text-sm font-bold text-[var(--ink)]"
                            }
                          >
                            {isProse ? ln : renderHighlightSegments(ln)}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </article>
              ) : (
                <div
                  key={st.caption}
                  className="rounded-xl border border-[var(--emerald)]/40 bg-[var(--emerald-soft)]/70 p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--emerald)]" />
                    <p className="font-display text-sm font-bold text-[var(--ink)]">
                      {st.caption}
                    </p>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {st.lines[0]}
                  </p>
                </div>
              )
            )}
          </div>

          {/* Analisis langkah penyelesaian (dokumen hal. 168) */}
          <div className="space-y-3">
            <p className="rounded-lg border-l-4 border-[var(--cobalt)] bg-[var(--cobalt-soft)]/45 px-3.5 py-2.5 text-sm font-medium leading-relaxed text-[var(--ink)]">
              Cermatilah langkah-langkah penentuan himpunan penyelesaian dari
              persamaan berikut. Menurutmu, apakah langkah-langkah tersebut
              benar? Tuliskan pendapatmu!
            </p>
            <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
              <table className="w-full min-w-[860px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[var(--cobalt)] font-mono text-[11px] font-bold uppercase tracking-wide text-white">
                    <th className="border border-[var(--cobalt)]/70 p-2.5">
                      No
                    </th>
                    <th className="border border-[var(--cobalt)]/70 p-2.5">
                      Langkah Penyelesaian
                    </th>
                    <th className="border border-[var(--cobalt)]/70 p-2.5">
                      Keterangan
                    </th>
                    <th className="border border-[var(--cobalt)]/70 bg-[var(--ochre-ink)] p-2.5">
                      Tuliskan pendapatmu!
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {LKS1_CONTENT.analysisCases.map((c) => (
                    <React.Fragment key={c.id}>
                      {c.groups.map((g, gi) => {
                        const verdict = answers[`${c.id}_v`] ?? "";
                        const verdictOk =
                          verdict === (c.isAllCorrect ? "benar" : "salah");
                        return (
                          <tr
                            key={`${c.id}_${gi}`}
                            className="odd:bg-white even:bg-[var(--surface-muted)]/50"
                          >
                            {gi === 0 && (
                              <td
                                rowSpan={c.groups.length}
                                className="border border-[var(--border)] p-2.5 align-top font-mono text-base font-bold text-[var(--cobalt)]"
                              >
                                {c.no}
                              </td>
                            )}
                            <td className="border border-[var(--border)] p-2.5 align-top">
                              <div className="space-y-1">
                                {g.lines.map((ln) => (
                                  <div
                                    key={ln}
                                    className="font-mono text-[13px] text-[var(--ink)]"
                                  >
                                    {renderHighlightSegments(ln)}
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td className="border border-[var(--border)] p-2.5 align-top text-[var(--ink-muted)]">
                              {g.note}
                            </td>
                            {gi === 0 && (
                              <td
                                rowSpan={c.groups.length}
                                className="border border-[var(--border)] bg-[var(--ochre-bg)]/70 p-2.5 align-top"
                              >
                                <div className="flex flex-col gap-1.5">
                                  {(["benar", "salah"] as const).map((opt) => (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => setAnswer(`${c.id}_v`, opt)}
                                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                                        verdict === opt
                                          ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                                          : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                                      }`}
                                    >
                                      {opt === "benar"
                                        ? "Semua Langkah Benar"
                                        : "Ada Kesalahan Langkah"}
                                    </button>
                                  ))}
                                </div>
                                <textarea
                                  rows={3}
                                  value={answers[`${c.id}_r`] ?? ""}
                                  onChange={(e) =>
                                    setAnswer(`${c.id}_r`, e.target.value)
                                  }
                                  placeholder="Tuliskan pendapatmu tentang langkah-langkah di atas..."
                                  className="mt-2 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none"
                                />
                                {checked && (
                                  <div
                                    className={`mt-2 rounded-md p-2 text-xs ${
                                      verdictOk
                                        ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                                        : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                                    }`}
                                  >
                                    <strong>Pembahasan:</strong>{" "}
                                    {c.expectedAnswerText}
                                  </div>
                                )}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Kotak pernyataan sifat kesetaraan (dokumen hal. 168) */}
          <YesNoChecklist
            title="Dengan demikian, setujukah kalian dengan pernyataan berikut?"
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
