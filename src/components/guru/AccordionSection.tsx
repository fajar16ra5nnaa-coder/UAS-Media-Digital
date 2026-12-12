"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/**
 * Bagian accordion untuk detail jawaban siswa di Panel Guru.
 * Tertutup secara default; guru membuka hanya bagian yang ingin dilihat.
 * Konten hanya dirender saat bagian dibuka.
 */
export function AccordionSection({
  title,
  subtitle,
  badges,
  children,
}: {
  title: string;
  subtitle?: string;
  badges?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-left transition hover:bg-[var(--surface-muted)]"
      >
        <span className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="font-display text-xs font-bold text-[var(--ink)]">
            {title}
          </span>
          {badges && (
            <span className="flex flex-wrap items-center gap-1.5">
              {badges}
            </span>
          )}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
          {open ? (
            <>
              Tutup <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Buka <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </span>
      </button>
      {subtitle && open && (
        <p className="border-t border-[var(--border-subtle)] px-3.5 pt-2 text-[11px] leading-snug text-[var(--ink-muted)]">
          {subtitle}
        </p>
      )}
      {open && (
        <div className="border-t border-[var(--border-subtle)] px-3.5 py-3">
          {children}
        </div>
      )}
    </div>
  );
}
