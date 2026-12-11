"use client";

import React from "react";
import { CheckCircle2, HelpCircle, Lightbulb, Sparkles } from "lucide-react";
import type {
  LksClassifyItem,
  StepReviewCase,
  YesNoStatement,
} from "@/lib/content/lkpd-user-content";

export function SectionBadge({
  label,
  title,
}: {
  label: string;
  title?: string;
}) {
  return (
    <div className="mb-3">
      <span className="inline-block rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
        {label}
      </span>
      {title && (
        <h3 className="mt-1 font-display text-lg font-bold text-[var(--ink)]">
          {title}
        </h3>
      )}
    </div>
  );
}

export function YesNoChecklist({
  items,
  values,
  onChange,
  title,
  optionLabels = ["ya", "tidak"],
  columnLabel = "Pilihan (Ya / Tidak)",
}: {
  items: readonly YesNoStatement[];
  values: Record<string, string>;
  onChange: (id: string, val: "ya" | "tidak") => void;
  title?: string;
  optionLabels?: readonly [string, string];
  columnLabel?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
      {title && (
        <div className="border-b border-[var(--border)] bg-[var(--ochre-bg)] px-3 py-2.5 font-display text-sm font-bold text-[var(--ochre-ink)]">
          {title}
        </div>
      )}
      <div className="grid grid-cols-12 border-b border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 font-mono text-[11px] font-bold uppercase text-[var(--ink-subtle)]">
        <div className="col-span-8 sm:col-span-9">Pernyataan</div>
        <div className="col-span-4 text-center sm:col-span-3">
          {columnLabel}
        </div>
      </div>
      <div className="divide-y divide-[var(--border-subtle)]">
        {items.map((item) => {
          const val = values[item.id];
          return (
            <div key={item.id} className="p-3">
              <div className="grid items-center gap-2 grid-cols-12">
                <p className="col-span-8 whitespace-pre-line text-xs leading-relaxed text-[var(--ink)] sm:col-span-9 sm:text-sm">
                  {item.text}
                </p>
                <div className="col-span-4 flex justify-center gap-1.5 sm:col-span-3">
                  {(["ya", "tidak"] as const).map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onChange(item.id, opt)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-semibold capitalize transition ${
                        val === opt
                          ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                          : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      {optionLabels[idx]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PlsvClassifyBlock({
  items,
  values,
  onChange,
}: {
  items: readonly LksClassifyItem[];
  values: Record<string, string>;
  onChange: (id: string, val: "plsv" | "bukan") => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const val = values[item.id];
        return (
          <div
            key={item.id}
            className="rounded-xl border border-[var(--border)] bg-white p-3.5"
          >
            <div className="font-mono text-base font-bold text-[var(--ink)]">
              {item.expression}
            </div>
            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => onChange(item.id, "plsv")}
                className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  val === "plsv"
                    ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                    : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                Termasuk PLSV
              </button>
              <button
                type="button"
                onClick={() => onChange(item.id, "bukan")}
                className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  val === "bukan"
                    ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                    : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                Bukan PLSV
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StepAuditCard({
  item,
  verdict,
  reason,
  onVerdictChange,
  onReasonChange,
}: {
  item: StepReviewCase;
  verdict: string;
  reason: string;
  onVerdictChange: (val: "benar" | "salah") => void;
  onReasonChange: (val: string) => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-4">
      <div className="font-display text-sm font-bold text-[var(--ink)]">
        {item.title}
      </div>
      <div className="mt-2 space-y-1 rounded-lg bg-[var(--surface-muted)] p-3 font-mono text-xs text-[var(--ink)]">
        {item.steps.map((s, idx) => (
          <div key={idx} className="flex flex-wrap justify-between gap-2">
            <span>
              {idx + 1}. {s.math}
            </span>
            {s.note && (
              <span className="text-[11px] text-[var(--ink-subtle)]">
                ({s.note})
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[var(--ink-muted)]">
          Penilaianmu:
        </span>
        {(["benar", "salah"] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onVerdictChange(opt)}
            className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
              verdict === opt
                ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            {opt === "benar" ? "Semua Langkah Benar" : "Ada Kesalahan Langkah"}
          </button>
        ))}
      </div>

      <textarea
        rows={2}
        value={reason}
        onChange={(e) => onReasonChange(e.target.value)}
        placeholder="Tuliskan penjelasanmu / langkah perbaikan jika ada kesalahan..."
        className="mt-2.5 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none"
      />
    </div>
  );
}

export function ReflectionBlock({
  prefix,
  values,
  onChange,
  footer,
}: {
  prefix: string;
  values: Record<string, string>;
  onChange: (key: string, val: string) => void;
  /** Konten opsional di dalam kotak (mis. tombol Simpan Jawaban), rata kiri bawah. */
  footer?: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4 md:grid-cols-2">
      <div>
        <label
          htmlFor={`${prefix}_kesimpulan`}
          className="block font-display text-sm font-bold text-[var(--ink)]"
        >
          Ayo Menyimpulkan
        </label>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
          Tuliskan kesimpulan utama yang kamu peroleh dari LKS ini dengan
          bahasamu sendiri:
        </p>
        <textarea
          id={`${prefix}_kesimpulan`}
          rows={3}
          value={values[`${prefix}_kesimpulan`] ?? ""}
          onChange={(e) => onChange(`${prefix}_kesimpulan`, e.target.value)}
          placeholder="Menurut saya, hal penting yang dipelajari pada LKS ini adalah..."
          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor={`${prefix}_pertanyaan`}
          className="flex items-center gap-1.5 font-display text-sm font-bold text-[var(--ink)]"
        >
          <HelpCircle className="h-4 w-4 text-[var(--cobalt)]" />
          Ayo Bertanya
        </label>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
          Apakah ada materi atau langkah yang masih membuatmu ragu? Tulis
          pertanyaan untuk didiskusikan dengan Guru/teman:
        </p>
        <textarea
          id={`${prefix}_pertanyaan`}
          rows={3}
          value={values[`${prefix}_pertanyaan`] ?? ""}
          onChange={(e) => onChange(`${prefix}_pertanyaan`, e.target.value)}
          placeholder="Bagian yang masih ingin saya tanyakan adalah..."
          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none"
        />
      </div>

      {footer && <div className="md:col-span-2 -mt-1">{footer}</div>}
    </div>
  );
}

export type HintTier = {
  level: number;
  tag: string;
  title: string;
  body: string;
};

// Petunjuk bertingkat 3 level (pola yang sama dengan bagian Ayo Mengingat Kembali)
export function HintLadder({
  title,
  tiers,
}: {
  title: string;
  tiers: readonly HintTier[];
}) {
  const [level, setLevel] = React.useState(0);
  const visible = tiers.filter((t) => t.level <= level);

  return (
    <div className="mt-4 rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/80 text-[var(--ochre-ink)]">
          <Lightbulb className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-display text-sm font-bold text-[var(--ochre-ink)]">
            {title}
          </h3>
          <p className="text-[11px] text-[var(--ochre-ink)]/80">
            Petunjuk bertingkat 3 level (Anghileri, 2006)
          </p>
        </div>
      </div>

      <div className="mt-3">
        {level < tiers.length ? (
          <button
            type="button"
            onClick={() => setLevel((l) => l + 1)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--ochre-ink)]/30 bg-white px-3 py-2 text-xs font-semibold text-[var(--ochre-ink)] transition hover:bg-[var(--ochre-ink)] hover:text-white"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {level === 0
              ? "Minta Petunjuk Level 1"
              : `Buka Petunjuk Level ${level + 1}`}
          </button>
        ) : (
          <div className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-white/80 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--ochre-ink)]">
            <Sparkles className="h-3 w-3" />
            Semua 3 Level Petunjuk Terbuka
          </div>
        )}
      </div>

      {visible.length > 0 && (
        <div className="mt-3 space-y-2.5">
          {visible.map((tier) => (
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
  );
}

// Tombol Simpan Jawaban per bagian: aktif hanya jika semua isian bagian itu sudah diisi
export function SendGroupButton({
  groupId,
  keys,
  answers,
  onSubmit,
  sent,
  hint,
}: {
  groupId: string;
  keys: readonly string[];
  answers: Record<string, string>;
  onSubmit: (groupId: string, keys: string[]) => Promise<string>;
  sent: boolean;
  hint?: string;
}) {
  const filled = keys.every((k) => (answers[k] ?? "").trim().length > 0);
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={busy || !filled || sent}
        onClick={async () => {
          setBusy(true);
          try {
            setMessage(await onSubmit(groupId, [...keys]));
          } catch {
            setMessage("Jawaban gagal disimpan. Coba simpan lagi.");
          } finally {
            setBusy(false);
          }
        }}
        className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition disabled:opacity-60 ${
          sent
            ? "bg-[var(--emerald)]"
            : "bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)]"
        }`}
      >
        {sent ? (
          <>
            <CheckCircle2 className="h-3.5 w-3.5" />
            Tersimpan
          </>
        ) : busy ? (
          "Menyimpan..."
        ) : (
          "Simpan Jawaban"
        )}
      </button>
      {!filled && !sent && (
        <p className="text-xs text-[var(--ink-muted)]">
          {hint ?? "Lengkapi semua isian pada bagian ini terlebih dahulu."}
        </p>
      )}
      {message && !sent && (
        <p role="status" className="text-xs text-[var(--ink-muted)]">
          {message}
        </p>
      )}
    </div>
  );
}

/**
 * Input garis bilangan interaktif (pengganti menggambar di kertas).
 * Siswa memilih jenis titik batas (penuh/kosong) dan arah daerah
 * penyelesaian; pratinjau ikut tergambar langsung pada sumbu.
 * Konsep & penggunaan sama dengan "mengarsir garis bilangan" pada dokumen,
 * hanya bentuk medianya yang diadaptasi ke web.
 */
export function NumberLineInput({
  boundaryLabel,
  dot,
  dir,
  onDotChange,
  onDirChange,
}: {
  boundaryLabel: string;
  dot: string; // "" | "filled" | "open"
  dir: string; // "" | "left" | "right"
  onDotChange: (val: "filled" | "open") => void;
  onDirChange: (val: "left" | "right") => void;
}) {
  const CX = 105;
  const AXIS_Y = 24;
  const arrowRight =
    dir === "right"
      ? `M ${CX + 6} ${AXIS_Y} L 192 ${AXIS_Y} M 186 ${AXIS_Y - 5} L 194 ${AXIS_Y} L 186 ${AXIS_Y + 5}`
      : null;
  const arrowLeft =
    dir === "left"
      ? `M ${CX - 6} ${AXIS_Y} L 18 ${AXIS_Y} M 24 ${AXIS_Y - 5} L 16 ${AXIS_Y} L 24 ${AXIS_Y + 5}`
      : null;

  return (
    <div className="w-52 select-none">
      <svg
        viewBox="0 0 210 52"
        role="img"
        aria-label={`Pratinjau garis bilangan dengan batas ${boundaryLabel}`}
        className="w-full"
      >
        {/* Sumbu dengan panah di kedua ujung */}
        <line x1="8" y1={AXIS_Y} x2="202" y2={AXIS_Y} stroke="var(--ink)" strokeWidth="1.6" />
        <path d="M 14 19 L 6 24 L 14 29" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M 196 19 L 204 24 L 196 29" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        {/* Tanda tick */}
        {[30, 68, 142, 180].map((x) => (
          <line key={x} x1={x} y1={AXIS_Y - 5} x2={x} y2={AXIS_Y + 5} stroke="var(--ink-muted)" strokeWidth="1.2" />
        ))}
        {/* Daerah penyelesaian (pratinjau) */}
        {arrowRight && (
          <path d={arrowRight} fill="none" stroke="var(--cobalt)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {arrowLeft && (
          <path d={arrowLeft} fill="none" stroke="var(--cobalt)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {/* Titik batas */}
        {dot === "filled" && <circle cx={CX} cy={AXIS_Y} r="6.5" fill="var(--cobalt)" />}
        {dot === "open" && (
          <circle cx={CX} cy={AXIS_Y} r="6.5" fill="white" stroke="var(--cobalt)" strokeWidth="2.2" />
        )}
        {!dot && <circle cx={CX} cy={AXIS_Y} r="5.5" fill="var(--surface-muted)" stroke="var(--ink-subtle)" strokeWidth="1.4" strokeDasharray="3 2" />}
        {/* Label batas */}
        <text x={CX} y="46" textAnchor="middle" fontSize="12" fontFamily="ui-monospace, monospace" fontWeight="700" fill="var(--ink)">
          {boundaryLabel}
        </text>
      </svg>

      {/* Jenis titik batas */}
      <div className="mt-1 flex items-center gap-1">
        <span className="font-mono text-[9px] font-bold uppercase text-[var(--ink-subtle)]">
          Titik
        </span>
        {(
          [
            ["filled", "● Penuh"],
            ["open", "○ Kosong"],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => onDotChange(val)}
            aria-pressed={dot === val}
            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition ${
              dot === val
                ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Arah daerah penyelesaian */}
      <div className="mt-1 flex items-center gap-1">
        <span className="font-mono text-[9px] font-bold uppercase text-[var(--ink-subtle)]">
          Arah
        </span>
        {(
          [
            ["left", "← Kiri"],
            ["right", "Kanan →"],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => onDirChange(val)}
            aria-pressed={dir === val}
            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition ${
              dir === val
                ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
