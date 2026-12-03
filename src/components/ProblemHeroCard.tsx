"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CircleHelp,
  EqualNot,
  Lightbulb,
  RotateCcw,
  Scale,
  Sparkles,
} from "lucide-react";

export function ProblemHeroCard() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      {/* Visual header — sampul album */}
      <div className="relative h-36 sm:h-40">
        <Image
          src="/images/rosie-album.png"
          alt="Sampul album solo Rosé BLACKPINK — 'rosie'"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 480px"
          className="object-cover object-[50%_12%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Scrim agar teks terbaca (kontras tinggi) */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1B33]/90 via-[#0B1B33]/45 to-[#0B1B33]/5"
          aria-hidden="true"
        />
        {/* Chip konteks */}
        <span className="absolute right-3 top-3 rotate-[-2deg] rounded-md bg-white/95 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--ink)] shadow-md">
          K-Pop · PBL
        </span>
        {revealed && (
          <button
            type="button"
            onClick={() => setRevealed(false)}
            className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-black/45 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur-sm transition hover:bg-black/60"
          >
            <RotateCcw className="h-3 w-3" />
            Ulangi
          </button>
        )}
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Masalah Nyata · PBL
          </span>
          <h2 className="mt-0.5 font-display text-2xl font-extrabold leading-tight text-white drop-shadow-sm">
            Raya dan Album &lsquo;rosie&rsquo;
          </h2>
        </div>
      </div>

      {/* Isi kartu */}
      <div className="space-y-3 p-4">
        {/* Cerita masalah */}
        <blockquote className="rounded-lg border-l-4 border-[var(--cobalt)] bg-[var(--surface-muted)] px-3.5 py-3 text-[12.5px] leading-relaxed text-[var(--ink)] sm:text-[13px]">
          Raya sangat mengidolakan Rosé BLACKPINK. Ia sudah menabung sejak
          lama untuk membeli album solo Rosé yang berjudul{" "}
          <em className="font-semibold">&ldquo;rosie&rdquo;</em>. Harga album{" "}
          <em className="font-semibold">&ldquo;rosie&rdquo;</em> yang diinginkan
          Raya adalah <strong>35.000 Won</strong> atau setara dengan{" "}
          <strong>Rp4.000.000</strong>. Raya menyimpan uang di tabungan ayah
          dan tabungan ibunya dengan <strong>nominal yang sama</strong>. Raya
          juga memiliki uang yang ia simpan sendiri sebesar{" "}
          <strong>Rp500.000</strong>.
        </blockquote>

        {/* Pertanyaan pemantik */}
        <div className="flex items-start gap-2 rounded-lg border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-3 py-2.5">
          <CircleHelp
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ochre-ink)]"
            strokeWidth={2.2}
          />
          <p className="text-[13px] font-bold leading-snug text-[var(--ochre-ink)]">
            Menurutmu, apakah Raya bisa membeli album{" "}
            <em>&ldquo;rosie&rdquo;</em> tersebut?
          </p>
        </div>

      {/* Tombol aksi utama */}
      <button
        type="button"
        aria-expanded={revealed}
        aria-controls="solusi-raya"
        onClick={() => setRevealed((v) => !v)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--cobalt)]"
      >
        {revealed ? (
          <>Sembunyikan Solusi</>
        ) : (
          <>
            Buka Lab Eksplorasi
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      {/* Solusi — muncul saat tombol diklik */}
      {revealed && (
        <div id="solusi-raya" className="mt-3 space-y-3">
          <div className="rounded-lg border border-[var(--emerald)]/30 bg-[var(--emerald-soft)]/60 p-4">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[var(--emerald)]">
              <Lightbulb className="h-4 w-4" />
              Penyelesaian dengan PLSV
            </div>
            <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink)]">
              <li>
                <strong>1.</strong> Misalkan{" "}
                <code className="rounded bg-white/70 px-1 font-mono font-bold">x</code>{" "}
                = besar tabungan Raya di ayah, sekaligus di ibu (nominalnya sama).
              </li>
              <li>
                <strong>2.</strong> Total uang Raya:{" "}
                <code className="rounded bg-white/70 px-1 font-mono font-bold">
                  x + x + 500.000 = 2x + 500.000
                </code>
              </li>
              <li>
                <strong>3.</strong> Agar cukup membeli album:{" "}
                <code className="rounded bg-white/70 px-1 font-mono font-bold">
                  2x + 500.000 = 4.000.000
                </code>
              </li>
              <li>
                <strong>4.</strong> Kurangi 500.000 di kedua ruas:{" "}
                <code className="rounded bg-white/70 px-1 font-mono font-bold">
                  2x = 3.500.000
                </code>
              </li>
              <li>
                <strong>5.</strong> Bagi kedua ruas dengan 2:{" "}
                <code className="rounded bg-white/70 px-1 font-mono font-bold">
                  x = 1.750.000
                </code>
              </li>
            </ol>
            <div className="mt-3 border-t border-[var(--emerald)]/25 pt-2.5 text-xs leading-relaxed text-[var(--ink)]">
              Total = 2(Rp1.750.000) + Rp500.000 ={" "}
              <strong>Rp4.000.000 — tepat sama dengan harga album!</strong>
            </div>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--emerald)] px-3 py-1 text-[11px] font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              Jadi, YA — Raya bisa membeli album &lsquo;rosie&rsquo;! 🎉
            </p>
          </div>

          {/* Jembatan ke PtLSV */}
          <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
            Kalau uang Raya <em>belum tentu cukup</em>, ceritanya berubah jadi{" "}
            <strong className="text-[var(--ink)]">PtLSV</strong>:{" "}
            <code className="rounded bg-[var(--surface-muted)] px-1 font-mono font-bold">
              2x + 500.000 ≥ 4.000.000
            </code>
            . Di sinilah tanda &ge; berperan — &ldquo;cukup atau tidak?&rdquo;
          </p>

          {/* Lanjut ke lab */}
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-subtle)]">
              Lanjut jelajahi di
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <Link
                href="/sandbox"
                className="group flex flex-col items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-center transition hover:border-[var(--cobalt)] hover:bg-[var(--surface-muted)]"
              >
                <Scale className="h-5 w-5 text-[var(--cobalt)]" strokeWidth={1.8} />
                <span className="text-sm font-bold text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                  Lab PLSV
                </span>
                <span className="text-[10px] leading-tight text-[var(--ink-muted)]">
                  Seimbangkan kedua ruas seperti kasus Raya
                </span>
              </Link>
              <Link
                href="/pertidaksamaan"
                className="group flex flex-col items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-center transition hover:border-[var(--cobalt)] hover:bg-[var(--surface-muted)]"
              >
                <EqualNot className="h-5 w-5 text-[var(--cobalt)]" strokeWidth={1.8} />
                <span className="text-sm font-bold text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                  Lab PtLSV
                </span>
                <span className="text-[10px] leading-tight text-[var(--ink-muted)]">
                  Untuk pertanyaan &ldquo;cukup atau tidak?&rdquo;
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
