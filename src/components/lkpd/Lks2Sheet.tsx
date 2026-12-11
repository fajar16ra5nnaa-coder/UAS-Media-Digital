"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { Lightbulb, Quote } from "lucide-react";
import {
  LKS2_CONTENT,
} from "@/lib/content/lkpd-user-content";
import {
  HintLadder,
  NumberLineInput,
  ReflectionBlock,
  SectionBadge,
  SendGroupButton,
  YesNoChecklist,
} from "./LksSharedBlocks";
import { groupKeys } from "@/lib/content/lkpd-groups";

function GroupKirim({
  groupId,
  answers,
  onSubmitGroup,
  sentGroups,
}: {
  groupId: string;
  answers: Record<string, string>;
  onSubmitGroup: (groupId: string, keys: string[]) => Promise<string>;
  sentGroups: Record<string, boolean>;
}) {
  return (
    <SendGroupButton
      groupId={groupId}
      keys={groupKeys(2, groupId)}
      answers={answers}
      onSubmit={onSubmitGroup}
      sent={Boolean(sentGroups[groupId])}
    />
  );
}

/**
 * Pasangkan kalimat ↔ simbol dengan cara "tarik garis" seperti di dokumen:
 * klik titik pada kalimat, lalu klik titik pada simbol (atau sebaliknya).
 * Garis bezier digambar via SVG overlay; hasil dipetakan ke answers[alifN]
 * agar alur Simpan Jawaban / Panel Guru tidak berubah.
 */
const PLSV_AUDIT_HINTS = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Ingat sifat operasi pada persamaan",
    body: "Menambah atau mengurangi kedua ruas dengan bilangan yang sama, dan mengalikan atau membagi kedua ruas dengan bilangan yang sama (bukan nol), tidak mengubah penyelesaian. Cocokkan setiap langkah dengan salah satu sifat ini.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Menelusuri langkah demi langkah",
    body: "Sederhanakan ruas kiri dan kanan dari satu baris ke baris berikutnya. Jika suatu suku pindah ruas melewati tanda “=”, tandanya berbalik (+ jadi − dan sebaliknya). Tandai baris yang perubahannya tidak sesuai sifat operasi.",
  },
  {
    level: 3,
    tag: "Level 3 · Soal Kontekstual",
    title: "Dari cerita ke persamaan",
    body: "Pilih satu huruf untuk hal yang belum diketahui, susun kalimat matematika dari cerita, selesaikan dengan operasi yang sama pada kedua ruas, lalu periksa jawabanmu dengan mensubstitusikan kembali ke cerita awal.",
  },
] as const;

const ALIF_HINTS = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Kata kunci pembanding",
    body: "Tandai kata kunci pada tiap kalimat: lebih dari → >, kurang dari → <, lebih dari/sama dengan (minimal, tidak kurang dari) → ≥, dan kurang dari/sama dengan (maksimal, paling banyak) → ≤.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Menentukan himpunan penyelesaian",
    body: "Cocokkan kalimat dengan simbolnya, lalu tuliskan HP: untuk ≥ dan ≤ batas IKUT menjadi anggota (bulatan penuh), untuk > dan < batas TIDAK termasuk (bulatan kosong). Daftarkan beberapa anggota awal HP.",
  },
  {
    level: 3,
    tag: "Level 3 · Memeriksa Jawaban",
    title: "Uji kembali tulisan HP-mu",
    body: "Pastikan anggota HP sesuai dengan tanda (misal untuk x ≥ 80, batas 80 ikut dan anggota setelahnya 81, 82, …) dan jenis titik pada garis bilangan cocok dengan tanda ≥/≤ atau >/<.",
  },
] as const;

const PTLSV_HINTS = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Kata kunci pembanding pada cerita",
    body: "Cari frasa pembanding pada cerita (lebih dari, kurang dari, tidak lebih dari, tidak kurang dari, dst.) — frasa itulah yang menentukan simbol pertidaksamaannya.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Dari cerita ke PtLSV",
    body: "Pilih simbol sesuai kata kunci (ingat: “tidak lebih dari” berarti ≤ dan “tidak kurang dari” berarti ≥), ganti hal yang belum diketahui dengan huruf, lalu susun menjadi kalimat matematika.",
  },
  {
    level: 3,
    tag: "Level 3 · Menyelesaikan",
    title: "Selesaikan lalu periksa",
    body: "Lakukan operasi yang sama pada kedua ruas dengan hati-hati. Setelah memperoleh batasnya, substitusikan kembali satu nilai ke cerita awal untuk memastikan jawabanmu masuk akal.",
  },
] as const;

const DOC_SYMBOL_ORDER = ["x ≥ 80", "x ≤ 80", "x > 80", "x < 80"] as const;

function LineMatchBlock({
  items,
  answers,
  onChange,
}: {
  items: readonly { id: string; sentence: string }[];
  answers: Record<string, string>;
  onChange: (key: string, val: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftRefs = useRef(new Map<string, HTMLButtonElement | null>());
  const rightRefs = useRef(new Map<string, HTMLButtonElement | null>());
  const [pending, setPending] = useState<{ side: "left" | "right"; id: string } | null>(null);
  const [lines, setLines] = useState<{ id: string; d: string }[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  const connections = items
    .map((item) => ({ leftId: item.id, symbol: answers[item.id] ?? "" }))
    .filter((conn) => conn.symbol);

  const recompute = () => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const w = cRect.width;
    const h = cRect.height;
    setBox((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    const next: { id: string; d: string }[] = [];
    for (const conn of connections) {
      const l = leftRefs.current.get(conn.leftId);
      const r = rightRefs.current.get(conn.symbol);
      if (!l || !r) continue;
      const lr = l.getBoundingClientRect();
      const rr = r.getBoundingClientRect();
      const x1 = lr.right - cRect.left - 1;
      const y1 = lr.top + lr.height / 2 - cRect.top;
      const x2 = rr.left - cRect.left + 1;
      const y2 = rr.top + rr.height / 2 - cRect.top;
      const dx = Math.max(48, (x2 - x1) / 2);
      next.push({
        id: conn.leftId,
        d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
      });
    }
    setLines((prev) =>
      prev.length === next.length &&
      prev.every((line, i) => line.id === next[i].id && line.d === next[i].d)
        ? prev
        : next,
    );
  };

  // PENTING: jangan setState tanpa dependency — render loop tak berhenti.
  // Hanya hitung ulang saat pasangan berubah (answers) atau resize.
  useLayoutEffect(() => {
    recompute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);

  useEffect(() => {
    const onResize = () => recompute();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connect = (leftId: string, symbol: string) => {
    if ((answers[leftId] ?? "") === symbol) {
      onChange(leftId, "");
      return;
    }
    for (const item of items) {
      if (item.id !== leftId && (answers[item.id] ?? "") === symbol) {
        onChange(item.id, "");
      }
    }
    onChange(leftId, symbol);
  };

  const onNode = (side: "left" | "right", id: string) => {
    if (!pending) {
      setPending({ side, id });
      return;
    }
    if (pending.side === side) {
      setPending(pending.id === id ? null : { side, id });
      return;
    }
    const leftId = side === "left" ? id : pending.id;
    const symbol = side === "right" ? id : pending.id;
    connect(leftId, symbol);
    setPending(null);
  };

  const nodeClass = (active: boolean, linked: boolean) =>
    `flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt)] ${
      active
        ? "border-[var(--cobalt)] bg-[var(--cobalt)]"
        : linked
          ? "border-[var(--cobalt)] bg-[var(--cobalt)]"
          : "border-[var(--border-strong)] bg-white hover:border-[var(--cobalt)]"
    }`;

  const dotClass = (active: boolean, linked: boolean) =>
    `h-2.5 w-2.5 rounded-full transition ${
      active || linked ? "bg-white" : "bg-[var(--border-strong)]"
    }`;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/50 p-3 sm:p-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
          Klik titik pada kalimat, lalu klik titik pada simbol
        </p>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-bold tabular-nums text-[var(--ink-muted)]">
            {connections.length}/{items.length} terhubung
          </span>
          <button
            type="button"
            onClick={() => items.forEach((item) => onChange(item.id, ""))}
            className="rounded-md border border-[var(--border)] bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-muted)] transition hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
          >
            Reset
          </button>
        </div>
      </div>

      <div ref={containerRef} className="relative">
        {/* Garis-garis pasangan */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${Math.max(box.w, 1)} ${Math.max(box.h, 1)}`}
          aria-hidden="true"
        >
          {lines.map((line) => (
            <path
              key={line.id}
              d={line.d}
              fill="none"
              stroke="var(--cobalt)"
              strokeWidth={2.5}
              strokeLinecap="round"
              opacity={0.9}
            />
          ))}
        </svg>

        <div className="relative grid grid-cols-2 gap-x-8 gap-y-2.5 sm:gap-x-16">
          {/* Baris: kalimat kiri ↔ simbol kanan (urutan dokumen), tinggi sama */}
          {items.map((item, rowIndex) => {
            const symbol = DOC_SYMBOL_ORDER[rowIndex] ?? DOC_SYMBOL_ORDER[0];
            const val = answers[item.id] ?? "";
            const leftActive = pending?.side === "left" && pending.id === item.id;
            const leftLinked = Boolean(val);
            const rightActive =
              pending?.side === "right" && pending.id === symbol;
            const rightLinked = connections.some(
              (conn) => conn.symbol === symbol,
            );
            return (
              <React.Fragment key={item.id}>
                {/* Kartu kalimat */}
                <div
                  className={`flex h-full items-center gap-2 rounded-lg border bg-white py-2 pl-3 pr-1.5 transition ${
                    leftActive
                      ? "border-[var(--cobalt)] ring-1 ring-[var(--cobalt)]"
                      : leftLinked
                        ? "border-[var(--cobalt)]/60"
                        : "border-[var(--border)]"
                  }`}
                >
                  <p className="flex-1 text-[11px] leading-snug text-[var(--ink)]">
                    {item.sentence}
                  </p>
                  <button
                    ref={(el) => {
                      leftRefs.current.set(item.id, el);
                    }}
                    type="button"
                    onClick={() => onNode("left", item.id)}
                    aria-label={`Titik pasangan untuk: ${item.sentence}`}
                    aria-pressed={leftLinked}
                    className={nodeClass(leftActive, leftLinked)}
                  >
                    <span className={dotClass(leftActive, leftLinked)} />
                  </button>
                </div>

                {/* Kartu simbol */}
                <div
                  className={`flex h-full items-center gap-2 rounded-lg border bg-white py-2 pl-1.5 pr-3 transition ${
                    rightActive
                      ? "border-[var(--cobalt)] ring-1 ring-[var(--cobalt)]"
                      : rightLinked
                        ? "border-[var(--cobalt)]/60"
                        : "border-[var(--border)]"
                  }`}
                >
                  <button
                    ref={(el) => {
                      rightRefs.current.set(symbol, el);
                    }}
                    type="button"
                    onClick={() => onNode("right", symbol)}
                    aria-label={`Titik pasangan untuk simbol ${symbol}`}
                    aria-pressed={rightLinked}
                    className={nodeClass(rightActive, rightLinked)}
                  >
                    <span className={dotClass(rightActive, rightLinked)} />
                  </button>
                  <p className="flex-1 text-center font-mono text-sm font-bold text-[var(--ink)]">
                    {symbol}
                  </p>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Lks2Sheet({
  answers,
  setAnswer,
  onSubmitGroup,
  sentGroups,
}: {
  answers: Record<string, string>;
  setAnswer: (key: string, val: string) => void;
  onSubmitGroup: (groupId: string, keys: string[]) => Promise<string>;
  sentGroups: Record<string, boolean>;
}) {
  const c = LKS2_CONTENT;

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="font-mono text-xs font-bold uppercase text-[var(--cobalt)]">
          {c.code} · Materi PLSV &amp; Konsep PtLSV
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-[var(--ink)]">
          {c.title}
        </h2>
        <div className="mt-3 rounded-lg bg-[var(--surface-muted)] p-3">
          <div className="font-mono text-[11px] font-bold uppercase text-[var(--ink-subtle)]">
            Tujuan Pembelajaran
          </div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--ink)]">
            {c.objectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pengantar Kalung Emas Bu Ani */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <SectionBadge
          label="Pengantar Kontekstual"
          title={c.introContext.title}
        />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <Image
            src="/images/lkpd-l2-toko-emas.png"
            alt="Toko emas tempat Bu Ani membeli kalungnya"
            width={368}
            height={292}
            className="w-full shrink-0 rounded-lg border border-[var(--border-subtle)] object-cover sm:w-44"
          />
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {c.introContext.story}
          </p>
        </div>
        <textarea
          rows={2}
          value={answers.lks2_intro ?? ""}
          onChange={(e) => setAnswer("lks2_intro", e.target.value)}
          placeholder="Tuliskan perhitunganmu untuk mengecek apakah benar 5 tahun..."
          className="mt-3 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)]"
        />
        <div className="mt-3 rounded-lg border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-3.5 py-2.5">
          <p className="text-sm font-semibold leading-relaxed text-[var(--ink)]">
            {c.introContext.caption}
          </p>
        </div>
        <GroupKirim
          groupId="intro"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Tahukah Kalian? — Papirus Rhind (dokumen asli hal. 169) */}
      <div className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/80 text-[var(--ochre-ink)]">
                <Lightbulb className="h-4 w-4" />
              </div>
              <h2 className="font-display text-sm font-bold text-[var(--ochre-ink)]">
                {c.tahukah.title}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
              {c.tahukah.body}
            </p>
          </div>
          <figure className="sm:w-56 sm:shrink-0">
            <Image
              src={c.tahukah.image}
              alt="Potongan Papirus Rhind berisi persamaan linear dari Mesir Kuno"
              width={400}
              height={70}
              className="w-full rounded-lg border border-[var(--ochre-border)]"
            />
            <figcaption className="mt-1 text-center text-[10px] font-medium text-[var(--ochre-ink)]">
              sumber: {c.tahukah.source}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Ayo Mengingat Kembali! — dokumen asli hal. 170 */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mengingat Kembali"
          title="Klasifikasi PLSV &amp; Audit Kesalahan Langkah"
        />
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          Kalian telah mempelajari materi konsep persamaan linear satu variabel
          pada pertemuan lalu. Sebelum mempelajari cara menyelesaikan
          persamaan linear satu variabel, jawablah pertanyaan-pertanyaan
          berikut!
        </p>

        {/* 1. Klasifikasi PLSV + alasan (per butir) */}
        <div>
          <div className="flex items-start gap-2">
            <span className="font-display text-base font-bold leading-6 text-[var(--cobalt)]">
              1.
            </span>
            <p className="text-sm font-semibold leading-6 text-[var(--ink)]">
              Apakah kalimat berikut ini termasuk persamaan linear satu
              variabel? Sebutkan alasanmu!
            </p>
          </div>
          <div className="mt-2.5 space-y-2.5">
            {c.recallClassify.map((item, idx) => {
              const val = answers[item.id] ?? "";
              const letters = ["a)", "b)", "c)"];
              const alasanKey = `${item.id}_alasan`;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border)] bg-white p-3.5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--surface-muted)] font-mono text-xs font-bold text-[var(--ink-muted)]">
                      {letters[idx] ?? `${idx + 1})`}
                    </span>
                    <span className="font-mono text-base font-bold text-[var(--ink)]">
                      {item.expression}
                    </span>
                    <div className="ml-auto flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setAnswer(item.id, "plsv")}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          val === "plsv"
                            ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                            : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                        }`}
                      >
                        Termasuk PLSV
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnswer(item.id, "bukan")}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          val === "bukan"
                            ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                            : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                        }`}
                      >
                        Bukan PLSV
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={answers[alasanKey] ?? ""}
                    onChange={(e) => setAnswer(alasanKey, e.target.value)}
                    placeholder="Sebutkan alasanmu..."
                    aria-label={`Alasan untuk ${item.expression}`}
                    className="mt-2.5 w-full border-b border-dashed border-[var(--border)] bg-transparent px-1 py-1.5 text-xs text-[var(--ink)] placeholder:italic placeholder:text-[var(--ink-subtle)] focus:border-b-2 focus:border-[var(--cobalt)] focus:outline-none"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Audit langkah penyelesaian — tabel Langkah | Keterangan | Pendapat */}
        <div>
          <div className="flex items-start gap-2">
            <span className="font-display text-base font-bold leading-6 text-[var(--cobalt)]">
              2.
            </span>
            <p className="text-sm font-semibold leading-6 text-[var(--ink)]">
              Apakah langkah-langkah penyelesaian linear satu variabel ini
              benar? Tuliskan pendapatmu!
            </p>
          </div>

          <div className="mt-2.5 overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-[var(--surface-muted)] font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
                    <th className="px-3 py-2 text-center">
                      Langkah Penyelesaian
                    </th>
                    <th className="border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                      Keterangan
                    </th>
                    <th className="border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                      Tuliskan pendapatmu!
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {c.recallErrorCase.steps.map((s, idx) => {
                    const [before, after] = s.math
                      .split("→")
                      .map((part) => part.trim());
                    return (
                      <tr key={idx} className="align-middle">
                        <td className="px-3 py-3 text-center font-mono text-[11px] leading-relaxed text-[var(--ink)]">
                          <div>{before}</div>
                          {after && (
                            <div className="mt-0.5 border-t border-dashed border-[var(--border-subtle)] pt-0.5">
                              {after}
                            </div>
                          )}
                        </td>
                        <td className="border-l border-[var(--border-subtle)] px-3 py-3 text-center text-[11px] leading-snug text-[var(--ink-muted)]">
                          {s.note ?? "—"}
                        </td>
                        {idx === 0 && (
                          <td
                            rowSpan={c.recallErrorCase.steps.length}
                            className="border-l border-[var(--border-subtle)] p-2 align-stretch"
                          >
                            <textarea
                              rows={8}
                              value={answers.l2_err_recall_r ?? ""}
                              onChange={(e) =>
                                setAnswer("l2_err_recall_r", e.target.value)
                              }
                              placeholder="Tuliskan pendapatmu: apakah langkah-langkah di samping benar? Jika ada yang salah, tunjukkan letak dan perbaikannya..."
                              className="h-full min-h-[9.5rem] w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-[11px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                            />
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Penilaianmu */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[var(--ink-muted)]">
              Penilaianmu:
            </span>
            {(
              [
                { value: "benar", label: "Semua Langkah Benar" },
                { value: "salah", label: "Ada Kesalahan Langkah" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAnswer("l2_err_recall_v", opt.value)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  answers.l2_err_recall_v === opt.value
                    ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                    : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <GroupKirim
          groupId="recall"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Mencari Tahu! — dokumen asli hal. 170: tabel Persamaan | Tahapan | Penyelesaian | Bukti/Alasan */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mencari Tahu"
          title="Tentukan Himpunan Penyelesaian Persamaan"
        />
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          {c.solveWorkedExample.prompt}
        </p>

        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] text-xs">
              <thead>
                <tr className="bg-[var(--surface-muted)] font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
                  <th className="w-[16%] px-3 py-2 text-center">Persamaan</th>
                  <th className="border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                    Tahapan
                  </th>
                  <th className="w-[17%] border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                    Penyelesaian
                  </th>
                  <th className="w-[24%] border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                    Bukti / Alasan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {/* Contoh y + 3 = 7 (terbimbing) */}
                <tr className="align-middle bg-[var(--cobalt-soft)]/25">
                  <td className="px-3 py-3 text-center font-mono text-sm font-bold text-[var(--ink)]">
                    {c.solveWorkedExample.equation}
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-3 text-center font-mono text-[11px] leading-relaxed text-[var(--ink)]">
                    {c.solveWorkedExample.tahapan.map((line, i) =>
                      i === 1 ? (
                        <div key={i}>
                          y + 3
                          <span className="font-bold text-[var(--vermilion)]">
                            {" "}− 3
                          </span>{" "}
                          = 7
                          <span className="font-bold text-[var(--vermilion)]">
                            {" "}− 3
                          </span>
                        </div>
                      ) : (
                        <div key={i}>{line}</div>
                      ),
                    )}
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-3 text-center font-mono text-sm font-bold text-[var(--cobalt)]">
                    y = 4
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-3 text-center font-mono text-[11px] leading-relaxed text-[var(--ink)]">
                    {c.solveWorkedExample.bukti.map((line, i) => (
                      <div
                        key={i}
                        className={
                          line === "(benar)"
                            ? "font-semibold text-[var(--emerald)]"
                            : undefined
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </td>
                </tr>

                {/* Latihan: siswa mengisi Tahapan, Penyelesaian, Bukti */}
                {c.solvePractice.map((sp) => {
                  const val = answers[sp.id] ?? "";
                  return (
                    <tr key={sp.id} className="align-stretch">
                      <td className="px-3 py-3 text-center align-middle font-mono text-sm font-bold text-[var(--ink)]">
                        {sp.equation}
                      </td>
                      <td className="border-l border-[var(--border-subtle)] p-2 align-top">
                        <textarea
                          rows={5}
                          value={answers[`${sp.id}_tahapan`] ?? ""}
                          onChange={(e) =>
                            setAnswer(`${sp.id}_tahapan`, e.target.value)
                          }
                          placeholder="Tuliskan tahapan penyelesaianmu..."
                          aria-label={`Tahapan penyelesaian ${sp.equation}`}
                          className="h-full min-h-[6.5rem] w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-[11px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                        />
                      </td>
                      <td className="border-l border-[var(--border-subtle)] p-2 align-middle">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => setAnswer(sp.id, e.target.value)}
                          placeholder="nilai variabel..."
                          aria-label={`Penyelesaian ${sp.equation}`}
                          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-center font-mono text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                        />
                      </td>
                      <td className="border-l border-[var(--border-subtle)] p-2 align-top">
                        <textarea
                          rows={5}
                          value={answers[`${sp.id}_bukti`] ?? ""}
                          onChange={(e) =>
                            setAnswer(`${sp.id}_bukti`, e.target.value)
                          }
                          placeholder="Uji substitusi / bukti..."
                          aria-label={`Bukti ${sp.equation}`}
                          className="h-full min-h-[6.5rem] w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 font-mono text-[11px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Kutipan Albert Einstein (dokumen hal. 170) */}
        <figure className="mx-auto max-w-2xl rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-5 py-3 text-center">
          <blockquote className="font-display text-sm font-bold italic leading-snug text-[var(--ochre-ink)]">
            “Saya tidak memiliki bakat khusus. Saya hanya sangat ingin tahu.”
          </blockquote>
          <figcaption className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--ochre-ink)]/80">
            Albert Einstein
          </figcaption>
        </figure>

        <GroupKirim
          groupId="practice"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Berdiskusi (PLSV) — audit langkah & masalah kontekstual */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-5">
        <SectionBadge
          label="Ayo Berdiskusi (PLSV)"
          title="Periksa Langkah Penyelesaian & Masalah Kontekstual"
        />
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          <span className="font-display font-bold">1. </span>
          Perhatikan penyelesaian persamaan linear satu variabel berikut!
          Apakah setiap langkah penyelesaiannya benar? Jelaskan jawabanmu.
        </p>

        {/* Soal 1 — tabel a/b/c: persamaan (ochre) | langkah | penjelasan */}
        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-xs">
              <thead>
                <tr className="bg-[var(--surface-muted)] font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
                  <th className="w-12 px-2 py-2">Soal</th>
                  <th className="border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                    Langkah Penyelesaian
                  </th>
                  <th className="w-[34%] border-l border-[var(--border-subtle)] px-3 py-2 text-center">
                    Jelaskan Jawabanmu!
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {c.errorAuditCases.map((ac, idx) => {
                  const letters = ["a.", "b.", "c."];
                  const lines = ac.steps.flatMap((s) =>
                    s.math.split(/\s*→\s*/).map((t) => t.trim()),
                  );
                  const rowCount = lines.length + 1;
                  return (
                    <React.Fragment key={ac.id}>
                      {/* Baris persamaan (ochre) */}
                      <tr className="align-middle">
                        <td
                          rowSpan={rowCount}
                          className="px-2 py-2 text-center align-middle font-display text-sm font-bold text-[var(--ink-muted)]"
                        >
                          {letters[idx] ?? `${idx + 1}.`}
                        </td>
                        <td className="border-l border-[var(--border-subtle)] bg-[var(--ochre-bg)] px-3 py-2.5 text-center font-mono text-[12px] font-bold text-[var(--ochre-ink)]">
                          {ac.equation}
                        </td>
                        <td
                          rowSpan={rowCount}
                          className="border-l border-[var(--border-subtle)] p-2 align-stretch"
                        >
                          <div className="flex h-full min-h-[11rem] flex-col gap-1.5">
                            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
                              Jelaskan jawabanmu!
                            </span>
                            <textarea
                              rows={7}
                              value={answers[`${ac.id}_r`] ?? ""}
                              onChange={(e) =>
                                setAnswer(`${ac.id}_r`, e.target.value)
                              }
                              placeholder="Tuliskan penjelasanmu / langkah perbaikan jika ada kesalahan..."
                              aria-label={`Penjelasan ${ac.title}`}
                              className="min-h-[7rem] w-full flex-1 resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-[11px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                            />
                            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]">
                              Penilaianmu
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {(
                                [
                                  { value: "benar", label: "Semua Langkah Benar" },
                                  { value: "salah", label: "Ada Kesalahan Langkah" },
                                ] as const
                              ).map((opt) => (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setAnswer(`${ac.id}_v`, opt.value)
                                  }
                                  className={`rounded-md border px-2 py-1 text-[10px] font-semibold transition ${
                                    answers[`${ac.id}_v`] === opt.value
                                      ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                                      : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                      {/* Baris-baris langkah */}
                      {lines.map((line, i) => (
                        <tr key={i} className="align-middle">
                          <td className="border-l border-[var(--border-subtle)] px-3 py-1.5 text-center font-mono text-[11px] leading-relaxed text-[var(--ink)]">
                            {line}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <GroupKirim
          groupId="audit"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />

        {/* Soal 2: Jajargenjang 96 cm² (dokumen hal. 172) */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="font-display text-sm font-bold text-[var(--ink)]">
            2. Perhatikan gambar berikut!
          </div>
          <div className="mt-3 grid gap-4 md:grid-cols-12">
            <div className="flex justify-center md:col-span-5">
              <Image
                src="/images/lkpd-l2-jajargenjang.png"
                alt="Persegi panjang 16 cm dipotong pola segitiga siku-siku menjadi jajargenjang berlebar x"
                width={337}
                height={236}
                className="w-full max-w-[260px] rounded-lg border border-[var(--border-subtle)] bg-white"
              />
            </div>
            <div className="space-y-3 md:col-span-7">
              <p className="text-xs leading-relaxed text-[var(--ink)]">
                {c.contextualDiskusi.jajargenjang.prompt}
              </p>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="lks2_jjg_x"
                  className="font-mono text-xs font-bold text-[var(--ink)]"
                >
                  Nilai x =
                </label>
                <input
                  id="lks2_jjg_x"
                  type="text"
                  value={answers.lks2_jjg_x ?? ""}
                  onChange={(e) => setAnswer("lks2_jjg_x", e.target.value)}
                  placeholder="cm"
                  className="w-24 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 font-mono text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                />
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  cm
                </span>
              </div>
            </div>
          </div>
          <label
            htmlFor="lks2_jjg_work"
            className="mt-3 block font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]"
          >
            Persamaan PLSV &amp; himpunan penyelesaiannya
          </label>
          <textarea
            id="lks2_jjg_work"
            rows={5}
            value={answers.lks2_jjg_work ?? ""}
            onChange={(e) => setAnswer("lks2_jjg_work", e.target.value)}
            placeholder="Tuliskan persamaan linear satu variabel dari gambar di atas, langkah penyelesaian, dan himpunan penyelesaiannya..."
            className="mt-1 w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
          />
        </div>

        {/* Soal 3: Bank Sampah Lestari (dokumen hal. 172) */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="font-display text-sm font-bold text-[var(--ink)]">
            3. Bank Sampah Lestari Desa Makmur
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]">
            {c.contextualDiskusi.bankSampah.prompt}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <label
              htmlFor="lks2_sampah_k"
              className="font-mono text-xs font-bold text-[var(--ink)]"
            >
              Banyak keluarga =
            </label>
            <input
              id="lks2_sampah_k"
              type="text"
              value={answers.lks2_sampah_k ?? ""}
              onChange={(e) => setAnswer("lks2_sampah_k", e.target.value)}
              placeholder="angka"
              className="w-24 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 font-mono text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
            />
            <span className="text-xs text-[var(--ink-muted)]">keluarga</span>
          </div>
          <label
            htmlFor="lks2_sampah_work"
            className="mt-3 block font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-subtle)]"
          >
            Persamaan PLSV &amp; langkah penyelesaiannya
          </label>
          <textarea
            id="lks2_sampah_work"
            rows={5}
            value={answers.lks2_sampah_work ?? ""}
            onChange={(e) => setAnswer("lks2_sampah_work", e.target.value)}
            placeholder="Tuliskan persamaan linear satu variabel dari soal di atas beserta langkah penyelesaianmu..."
            className="mt-1 w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
          />
        </div>
        <HintLadder
          title="Scaffolding: Memeriksa Langkah & Masalah Kontekstual"
          tiers={PLSV_AUDIT_HINTS}
        />
        <GroupKirim
          groupId="diskusi"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Mengamati! — perbedaan PLSV & PtLSV (dokumen hal. 172) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mengamati"
          title="Perbedaan Persamaan &amp; Pertidaksamaan Linear Satu Variabel"
        />

        <p className="text-sm leading-relaxed text-[var(--ink)]">
          Perhatikan tabel di bawah ini!
        </p>

        {/* Tabel contoh PLSV vs PtLSV — grid penuh, matematika di tengah (dokumen hal. 172) */}
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full min-w-[36rem] table-fixed text-center text-sm">
            <thead className="bg-[var(--surface-muted)]">
              <tr className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                <th className="border-b border-[var(--border)] px-3 py-2.5">
                  Persamaan Linear Satu Variabel
                </th>
                <th className="border-b border-l border-[var(--border)] px-3 py-2.5">
                  Pertidaksamaan Linear Satu Variabel
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] font-mono text-[13px] text-[var(--ink)]">
              {c.observe.plsvVsPtlsv.map((row) => (
                <tr key={row.plsv}>
                  <td className="px-3 py-3">{row.plsv}</td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-3">
                    {row.ptlsv}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold leading-relaxed text-[var(--ink)]">
            {c.observe.diffQuestion1}
          </p>
          <textarea
            rows={2}
            value={answers.lks2_observe_diff ?? ""}
            onChange={(e) => setAnswer("lks2_observe_diff", e.target.value)}
            placeholder="Tuliskan jawabanmu di sini..."
            aria-label={c.observe.diffQuestion1}
            className="w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
          />
        </div>

        {/* Tabel himpunan penyelesaian — label baris rowspan ala dokumen */}
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full min-w-[36rem] table-fixed text-center text-sm">
            <thead className="bg-[var(--surface-muted)]">
              <tr className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                <th
                  aria-hidden="true"
                  className="w-32 border-b border-[var(--border)] bg-[var(--ochre-bg)]"
                />
                <th className="border-b border-l border-[var(--border)] px-3 py-2.5">
                  Persamaan Linear Satu Variabel
                </th>
                <th className="border-b border-l border-[var(--border)] px-3 py-2.5">
                  Pertidaksamaan Linear Satu Variabel
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
                <td
                  rowSpan={2}
                  className="bg-[var(--ochre-bg)] px-2 py-3 align-middle font-display text-[11px] font-bold leading-snug text-[var(--ochre-ink)]"
                >
                  Himpunan Penyelesaian
                </td>
                <td className="px-3 py-2.5 font-mono text-[13px] font-semibold text-[var(--ink)]">
                  x = 7
                </td>
                <td className="px-3 py-2.5 font-mono text-[13px] font-semibold text-[var(--ink)]">
                  x ≤ 7
                </td>
              </tr>
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-3 py-2.5 font-mono text-[13px] text-[var(--ink)]">
                  {c.observe.hpPlsv}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] leading-relaxed text-[var(--ink)]">
                  {c.observe.hpPtlsv}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold leading-relaxed text-[var(--ink)]">
            {c.observe.diffQuestion2}
          </p>
          <textarea
            rows={2}
            value={answers.lks2_hp_diff ?? ""}
            onChange={(e) => setAnswer("lks2_hp_diff", e.target.value)}
            placeholder="Tuliskan jawabanmu di sini..."
            aria-label={c.observe.diffQuestion2}
            className="w-full resize-none rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
          />
        </div>

        {/* Pernyataan — panel ochre ala dokumen, tetap interaktif Ya/Tidak */}
        <YesNoChecklist
          items={c.observe.statements}
          values={answers}
          onChange={setAnswer}
          title="Menurut pengamatanmu, setujukah kalian dengan pernyataan berikut?"
        />
        <GroupKirim
          groupId="observe"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Mencari Tahu (PtLSV) — uraian + matching tarik garis + HP (dokumen hal. 173) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mencari Tahu"
          title="Kalimat PtLSV, Simbol, &amp; Himpunan Penyelesaian"
        />

        <p className="text-sm leading-relaxed text-[var(--ink)]">
          Perhatikan uraian berikut!
        </p>

        {/* Uraian contoh — grid penuh ala dokumen */}
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full min-w-[40rem] text-xs">
            <thead className="bg-[var(--surface-muted)]">
              <tr className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                <th className="border-b border-[var(--border)] px-3 py-2.5 text-left">
                  Kalimat
                </th>
                <th className="border-b border-l border-[var(--border)] px-3 py-2.5 text-center">
                  Pertidaksamaan Linear Satu Variabel
                </th>
                <th className="border-b border-l border-[var(--border)] px-3 py-2.5 text-center">
                  Himpunan Penyelesaian
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {c.observeSentenceExamples.map((row) => (
                <tr key={row.ptlsv}>
                  <td className="px-3 py-2.5 leading-relaxed text-[var(--ink)]">
                    {row.sentence}
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-2.5 text-center font-mono text-[13px] text-[var(--ink)]">
                    {row.ptlsv}
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-2.5 text-center font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
                    {row.hp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Matching Alif — tarik garis ala dokumen */}
        <h4 className="text-xs font-semibold leading-relaxed text-[var(--ink)]">
          Perhatikan kalimat-kalimat berikut, kemudian pasangkanlah kalimat
          tersebut dengan bentuk pertidaksamaan linear satu variabel yang
          sesuai.
        </h4>
        <LineMatchBlock
          items={c.alifMatching}
          answers={answers}
          onChange={setAnswer}
        />

        {/* Himpunan Penyelesaian dari pasangan Alif — grid ala dokumen */}
        <h4 className="text-xs font-semibold leading-relaxed text-[var(--ink)]">
          Tentukan himpunan penyelesaian dari pertidaksamaan yang telah kalian
          pasangkan.
        </h4>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full min-w-[40rem] text-xs">
            <thead className="bg-[var(--surface-muted)]">
              <tr className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                <th className="border-b border-[var(--border)] px-3 py-2.5 text-left">
                  Kalimat
                </th>
                <th className="w-36 border-b border-l border-[var(--border)] px-3 py-2.5 text-center">
                  PtLSV
                </th>
                <th className="w-56 border-b border-l border-[var(--border)] px-3 py-2.5 text-center">
                  Himpunan Penyelesaian
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {c.alifMatching.map((row) => (
                <tr key={row.id}>
                  <td className="px-3 py-2.5 leading-relaxed text-[var(--ink)]">
                    {row.sentence}
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-3 py-2.5 text-center font-mono text-[13px] font-semibold text-[var(--ink)]">
                    {answers[row.id] || "…"}
                  </td>
                  <td className="border-l border-[var(--border-subtle)] px-2 py-2">
                    <input
                      type="text"
                      value={answers[`${row.id}_hp`] ?? ""}
                      onChange={(e) =>
                        setAnswer(`${row.id}_hp`, e.target.value)
                      }
                      placeholder="…"
                      aria-label={`Himpunan penyelesaian untuk: ${row.sentence}`}
                      className="w-full rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 text-center font-mono text-[11px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pernyataan tanda pertidaksamaan — verbatim dokumen hal. 173 */}
        <YesNoChecklist
          items={c.inequalitySignChecks}
          values={answers}
          onChange={setAnswer}
          title="Menurut pengamatanmu, setujukah kalian dengan pernyataan berikut?"
        />
        <HintLadder
          title="Scaffolding: Kalimat, Simbol & Himpunan Penyelesaian"
          tiers={ALIF_HINTS}
        />
        <GroupKirim
          groupId="alif"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Mengamati (3 Cara Penyajian) — dokumen hal. 174–175 */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mengamati (3 Cara Penyajian)"
          title="Notasi Interval, Notasi Pembentuk Himpunan &amp; Garis Bilangan"
        />
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          Perhatikan uraian berikut! Terdapat beberapa cara untuk menyatakan
          himpunan penyelesaian sebuah pertidaksamaan linear satu variabel
          yakni notasi interval, notasi pembentuk himpunan, dan garis bilangan.
          Perhatikan tabel berikut.
        </p>

        {/* Tabel ilustasi 3 cara */}
        <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--surface-muted)] font-mono text-[10px] uppercase text-[var(--ink-subtle)]">
              <tr>
                <th className="px-3 py-2">Pertidaksamaan</th>
                <th className="px-3 py-2">Himpunan Penyelesaian</th>
                <th className="px-3 py-2">Notasi Interval</th>
                <th className="px-3 py-2">Notasi Pembentuk Himpunan</th>
                <th className="px-3 py-2">Garis Bilangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {c.intervalTable.map((row) => (
                <tr key={row.inequality} className="align-middle">
                  <td className="px-3 py-2 font-mono font-bold text-[var(--ink)]">
                    {row.inequality}
                  </td>
                  <td className="px-3 py-2 font-mono text-[var(--ink)]">
                    {row.hp}
                  </td>
                  <td className="px-3 py-2 font-mono text-[var(--ink)]">
                    {row.interval}
                  </td>
                  <td className="px-3 py-2 font-mono text-[var(--ink)]">
                    {row.setBuilder}
                  </td>
                  <td className="px-3 py-2">
                    <Image
                      src={row.image}
                      alt={row.alt}
                      width={row.image.includes("nb-ge") ? 390 : row.image.includes("nb-g") ? 382 : row.image.includes("nb-le") ? 379 : 399}
                      height={60}
                      className="h-8 w-auto"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <textarea
          rows={2}
          value={answers.lks2_interval_diff ?? ""}
          onChange={(e) => setAnswer("lks2_interval_diff", e.target.value)}
          placeholder="Tuliskan pendapatmu: apa perbedaan yang nampak dari tabel di atas?"
          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)]"
        />
        <GroupKirim
          groupId="intervaldiff"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />


        {/* Latihan 4 pertidaksamaan — tabel seperti dokumen: 5 kolom */}
        <h4 className="font-display text-sm font-bold text-[var(--ink)]">
          Tentukanlah himpunan penyelesaian pertidaksamaan linear satu variabel
          berikut. Kemudian, nyatakanlah himpunan penyelesaian tersebut dalam
          bentuk notasi interval, notasi pembentuk himpunan dan garis bilangan.
        </h4>
        <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
          <table className="w-full min-w-[52rem] text-xs">
            <thead className="bg-[var(--surface-muted)] font-mono text-[10px] uppercase text-[var(--ink-subtle)]">
              <tr>
                <th className="px-3 py-2 text-left">Pertidaksamaan</th>
                <th className="px-3 py-2 text-left">Himpunan Penyelesaian</th>
                <th className="px-3 py-2 text-left">Notasi Interval</th>
                <th className="px-3 py-2 text-left">Notasi Pembentuk Himpunan</th>
                <th className="px-3 py-2 text-left">Garis Bilangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {c.representationPractice.map((rep) => (
                <tr key={rep.id} className="align-middle">
                  <td className="px-3 py-3">
                    <span className="inline-block rounded-md bg-[var(--cobalt-soft)] px-2.5 py-1 font-mono text-sm font-bold text-[var(--cobalt)]">
                      {rep.inequality}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={answers[`${rep.id}_hp`] ?? ""}
                      onChange={(e) => setAnswer(`${rep.id}_hp`, e.target.value)}
                      placeholder={`misal: ${rep.sampleHp}`}
                      aria-label={`Himpunan penyelesaian untuk ${rep.inequality}`}
                      className="w-full min-w-[9.5rem] rounded border border-[var(--border)] px-2 py-1.5 font-mono text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={answers[`${rep.id}_int`] ?? ""}
                      onChange={(e) => setAnswer(`${rep.id}_int`, e.target.value)}
                      placeholder="misal: [8, ∞)"
                      aria-label={`Notasi interval untuk ${rep.inequality}`}
                      className="w-full min-w-[8rem] rounded border border-[var(--border)] px-2 py-1.5 font-mono text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={answers[`${rep.id}_set`] ?? ""}
                      onChange={(e) => setAnswer(`${rep.id}_set`, e.target.value)}
                      placeholder="misal: {x | x ≥ 8}"
                      aria-label={`Notasi pembentuk himpunan untuk ${rep.inequality}`}
                      className="w-full min-w-[9.5rem] rounded border border-[var(--border)] px-2 py-1.5 font-mono text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <NumberLineInput
                      boundaryLabel={rep.boundaryLabel}
                      dot={answers[`${rep.id}_nb_dot`] ?? ""}
                      dir={answers[`${rep.id}_nb_dir`] ?? ""}
                      onDotChange={(v) => setAnswer(`${rep.id}_nb_dot`, v)}
                      onDirChange={(v) => setAnswer(`${rep.id}_nb_dir`, v)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GroupKirim
          groupId="representations"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />

        {/* Kutipan penutup dokumen hal. 174 */}
        <figure className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-6 py-4 text-center">
          <Quote
            aria-hidden
            className="mx-auto mb-1.5 h-4 w-4 text-[var(--ochre-ink)] opacity-70"
          />
          <blockquote className="font-display text-sm font-semibold italic leading-snug text-[var(--ochre-ink)]">
            “Berbahagialah orang yang ingin tahu karena mereka akan memiliki
            petualangan”
          </blockquote>
        </figure>
      </section>

      {/* Ayo Berdiskusi (PtLSV) — contoh & memodelkan fenomena (dokumen hal. 175–176) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-5">
        <SectionBadge
          label="Ayo Berdiskusi (PtLSV)"
          title="Menuliskan &amp; Memodelkan Pertidaksamaan"
        />

        {/* Q1: satu contoh PtLSV */}
        <div className="space-y-2">
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            <span className="font-display font-bold">1. </span>
            {c.ptlsvExamplePrompt}
          </p>
          <textarea
            rows={3}
            value={answers.lks2_ptlsv_example ?? ""}
            onChange={(e) => setAnswer("lks2_ptlsv_example", e.target.value)}
            placeholder="Contoh PtLSV: ...&#10;Himpunan penyelesaian: ...&#10;Cara penyajian lain: ..."
            className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)]"
          />
        </div>

        {/* Q2: Es Kutub Utara */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)]/50 p-4">
          <div className="font-display text-sm font-bold text-[var(--ink)]">
            2. Es Abadi di Kutub Utara (Data NSIDC)
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">
            {c.arcticAndGeometry.arcticStory}
          </p>
          <textarea
            rows={3}
            value={answers.lks2_arctic ?? ""}
            onChange={(e) => setAnswer("lks2_arctic", e.target.value)}
            placeholder="Temukanlah pertidaksamaan linear satu variabel yang dapat dibentuk dari cerita di atas..."
            className="mt-2.5 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs"
          />
        </div>

        {/* Q3: Geometri */}
        <div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            <span className="font-display font-bold">3. </span>
            Nyatakanlah permasalahan matematika berikut dalam bentuk
            pertidaksamaan linear satu variabel.
          </p>
          <div className="mt-2 grid gap-4 md:grid-cols-2">
            {/* Segitiga */}
            <div className="rounded-xl border border-[var(--border)] bg-white p-4 space-y-2.5">
              <div className="flex justify-center">
                <Image
                  src="/images/lkpd-l2-segitiga.png"
                  alt="Segitiga dengan alas 10 cm dan tinggi x cm"
                  width={222}
                  height={165}
                  className="h-32 w-auto"
                />
              </div>
              <div>
                              <p className="mt-0.5 text-xs font-medium text-[var(--ink)]">
                  {c.arcticAndGeometry.trianglePrompt}
                </p>
              </div>
              <input
                type="text"
                value={answers.lks2_tri ?? ""}
                onChange={(e) => setAnswer("lks2_tri", e.target.value)}
                placeholder="Tuliskan bentuk PtLSV..."
                className="w-full rounded-lg border border-[var(--border)] px-3 py-1.5 font-mono text-xs"
              />
            </div>

            {/* Keliling Bangun */}
            <div className="rounded-xl border border-[var(--border)] bg-white p-4 space-y-2.5">
              <div className="flex justify-center">
                <Image
                  src="/images/lkpd-l2-keliling.png"
                  alt="Bangun (dua sisi bawah 8 cm) dengan empat sisi atas sepanjang w"
                  width={214}
                  height={166}
                  className="h-32 w-auto"
                />
              </div>
              <div>
                              <p className="mt-0.5 text-xs font-medium text-[var(--ink)]">
                  {c.arcticAndGeometry.perimeterPrompt}
                </p>
              </div>
              <input
                type="text"
                value={answers.lks2_perim ?? ""}
                onChange={(e) => setAnswer("lks2_perim", e.target.value)}
                placeholder="Tuliskan bentuk PtLSV..."
                className="w-full rounded-lg border border-[var(--border)] px-3 py-1.5 font-mono text-xs"
              />
            </div>
          </div>
        </div>
        <HintLadder
          title="Scaffolding: Menuliskan & Memodelkan Pertidaksamaan"
          tiers={PTLSV_HINTS}
        />
        <GroupKirim
          groupId="geometry"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      <ReflectionBlock
        prefix="lks2"
        values={answers}
        onChange={setAnswer}
        footer={
          <GroupKirim
            groupId="reflection"
            answers={answers}
            onSubmitGroup={onSubmitGroup}
            sentGroups={sentGroups}
          />
        }
      />
    </div>
  );
}
