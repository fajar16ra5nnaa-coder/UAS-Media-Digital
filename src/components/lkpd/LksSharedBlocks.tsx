"use client";

import React from "react";
import {
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Sparkles,
  XCircle,
} from "lucide-react";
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
  title: string;
}) {
  return (
    <div className="mb-3">
      <span className="inline-block rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
        {label}
      </span>
      <h3 className="mt-1 font-display text-lg font-bold text-[var(--ink)]">
        {title}
      </h3>
    </div>
  );
}

export function YesNoChecklist({
  items,
  values,
  onChange,
  checked,
  title,
  optionLabels = ["ya", "tidak"],
  columnLabel = "Pilihan (Ya / Tidak)",
}: {
  items: readonly YesNoStatement[];
  values: Record<string, string>;
  onChange: (id: string, val: "ya" | "tidak") => void;
  checked: boolean;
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
        <div className="col-span-4 text-center sm:col-span-3">{columnLabel}</div>
      </div>
      <div className="divide-y divide-[var(--border-subtle)]">
        {items.map((item) => {
          const val = values[item.id];
          const isCorrect = val === item.expected;
          const expectedLabel =
            item.expected === "ya" ? optionLabels[0] : optionLabels[1];
          return (
            <div key={item.id} className="p-3">
              <div className="grid items-center gap-2 grid-cols-12">
                <p className="col-span-8 text-xs leading-relaxed text-[var(--ink)] sm:col-span-9 sm:text-sm">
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
              {checked && (
                <div
                  className={`mt-2 flex items-start gap-1.5 rounded-md px-2.5 py-1.5 text-xs ${
                    isCorrect
                      ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                      : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    <strong>Kunci: {expectedLabel.toUpperCase()}.</strong>{" "}
                    {item.explanation}
                  </span>
                </div>
              )}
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
  checked,
}: {
  items: readonly LksClassifyItem[];
  values: Record<string, string>;
  onChange: (id: string, val: "plsv" | "bukan") => void;
  checked: boolean;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const val = values[item.id];
        const expected = item.isPlsv ? "plsv" : "bukan";
        const isCorrect = val === expected;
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
            {checked && (
              <p
                className={`mt-2 rounded-md p-2 text-xs ${
                  isCorrect
                    ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                }`}
              >
                {item.explanation}
              </p>
            )}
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
  checked,
}: {
  item: StepReviewCase;
  verdict: string;
  reason: string;
  onVerdictChange: (val: "benar" | "salah") => void;
  onReasonChange: (val: string) => void;
  checked: boolean;
}) {
  const expected = item.isAllCorrect ? "benar" : "salah";
  const isCorrect = verdict === expected;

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

      {checked && (
        <div
          className={`mt-2.5 rounded-lg p-2.5 text-xs ${
            isCorrect
              ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
              : "bg-[var(--ochre-bg)] text-[var(--ochre-ink)]"
          }`}
        >
          <strong>Pembahasan:</strong> {item.expectedAnswerText}
        </div>
      )}
    </div>
  );
}

export function ReflectionBlock({
  prefix,
  values,
  onChange,
}: {
  prefix: string;
  values: Record<string, string>;
  onChange: (key: string, val: string) => void;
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
    </div>
  );
}

export type HintTier = {
  level: number;
  tag: string;
  title: string;
  body: string;
  placeholder?: string;
  // Jawaban dianggap benar bila cocok dengan pola ini
  accept: RegExp;
  // Umpan balik saat benar / saat belum tepat
  kunci: string;
  retry: string;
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
  const [drafts, setDrafts] = React.useState<Record<number, string>>({});
  const [results, setResults] = React.useState<
    Record<number, "benar" | "salah">
  >({});
  const visible = tiers.filter((t) => t.level <= level);

  function checkTier(tier: HintTier) {
    const value = (drafts[tier.level] ?? "").trim();
    setResults((prev) => ({
      ...prev,
      [tier.level]: tier.accept.test(value) ? "benar" : "salah",
    }));
  }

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
              <form
                className="mt-2 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  checkTier(tier);
                }}
              >
                <input
                  type="text"
                  value={drafts[tier.level] ?? ""}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [tier.level]: e.target.value,
                    }))
                  }
                  placeholder={tier.placeholder ?? "Tulis jawabanmu di sini..."}
                  aria-label={`Jawaban petunjuk level ${tier.level}`}
                  className="w-full rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 text-xs text-[var(--ink)] placeholder:italic placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-[var(--cobalt)] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)]"
                >
                  Periksa
                </button>
              </form>
              {results[tier.level] && (
                <div
                  role="status"
                  className={`mt-2 rounded-md px-2.5 py-2 text-xs leading-relaxed ${
                    results[tier.level] === "benar"
                      ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                      : "bg-[var(--vermilion-soft)] text-[var(--vermilion)]"
                  }`}
                >
                  {results[tier.level] === "benar" ? tier.kunci : tier.retry}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
