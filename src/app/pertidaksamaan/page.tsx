import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  EqualNot,
  Scale,
  Spline,
  ClipboardCheck,
  AlertTriangle,
} from "lucide-react";
import { PtlsvLab } from "@/components/ptlsv/PtlsvLab";
import { NumberLineDirect } from "@/components/ptlsv/NumberLineDirect";
import { NumberLineQuiz } from "@/components/ptlsv/NumberLineQuiz";

export const metadata: Metadata = {
  title: "Lab Pertidaksamaan (PtLSV) — RuasSetara",
  description:
    "Pertidaksamaan linear satu variabel secara interaktif: Lab Timbangan PtLSV dengan aturan tanda berbalik otomatis, garis bilangan interaktif, dan latihan 10 soal.",
};

export default function PertidaksamaanPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-end">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--ink-subtle)] transition hover:text-[var(--cobalt)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </Link>
          <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
            Modul 01 · Perluasan PtLSV
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
            Lab Pertidaksamaan Linear
            <span className="text-[var(--cobalt)]"> Satu Variabel</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
            Kalau PLSV bicara tentang dua ruas yang{" "}
            <strong>setimbang</strong>, PtLSV bicara tentang dua ruas yang{" "}
            <strong>salah satunya lebih berat</strong>. Di sini kamu bisa
            menimbang pertidaksamaan, membalik tanda dengan benar, dan membaca
            solusinya di garis bilangan.
          </p>
        </div>
        <Link
          href="/sandbox"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
        >
          <Scale className="h-4 w-4" />
          Lab PLSV (persamaan)
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Aturan ringkas */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--emerald)]">
            Aturan 1
          </p>
          <p className="mt-1 text-xs leading-snug text-[var(--ink)]">
            Kedua ruas <strong>ditambah/dikurangi</strong> bilangan apa pun → tanda{" "}
            <strong>tetap</strong>.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--emerald)]">
            Aturan 2
          </p>
          <p className="mt-1 text-xs leading-snug text-[var(--ink)]">
            Kedua ruas <strong>dikali/dibagi bilangan positif</strong> → tanda{" "}
            <strong>tetap</strong>.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
          <p className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--ochre-ink)]">
            <AlertTriangle className="h-3 w-3" /> Aturan 3
          </p>
          <p className="mt-1 text-xs leading-snug text-[var(--ink)]">
            Kedua ruas <strong>dikali/dibagi bilangan negatif</strong> → tanda{" "}
            <strong>BERBALIK</strong> (&lt;↔&gt;, ≤↔≥).
          </p>
        </div>
      </div>

      {/* ============ LAB TIMBANGAN PtLSV ============ */}
      <section aria-labelledby="lab-ptlsv" className="mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              <EqualNot className="h-4 w-4" /> Bagian 1
            </p>
            <h2
              id="lab-ptlsv"
              className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]"
            >
              Lab Timbangan PtLSV
            </h2>
            <p className="mt-0.5 max-w-xl text-xs text-[var(--ink-muted)]">
              Selesaikan 8 misi (atau rancang pertidaksamaanmu sendiri). Semua
              operasi tersedia — termasuk kali/bagi negatif, dan tandanya akan
              berbalik otomatis sesuai kaidah matematika.
            </p>
          </div>
        </div>
        <PtlsvLab />
      </section>

      {/* ============ GARIS BILANGAN INTERAKTIF ============ */}
      <section aria-labelledby="garis-bilangan" className="mt-10">
        <div className="mb-3">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
            <Spline className="h-4 w-4" /> Bagian 2
          </p>
          <h2
            id="garis-bilangan"
            className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]"
          >
            Garis Bilangan Interaktif
          </h2>
          <p className="mt-0.5 max-w-xl text-xs text-[var(--ink-muted)]">
            Pilih tanda relasi dan geser titik batas — arsiran himpunan
            penyelesaian, titik terbuka/tertutup, dan tiga notasi kesetaraannya
            langsung diperbarui.
          </p>
        </div>
        <NumberLineDirect />
      </section>

      {/* ============ LATIHAN KUIS ============ */}
      <section aria-labelledby="latihan-ptlsv" className="mt-10 mb-4">
        <div className="mb-3">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
            <ClipboardCheck className="h-4 w-4" /> Bagian 3
          </p>
          <h2
            id="latihan-ptlsv"
            className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]"
          >
            Latihan: Pilih Garis Bilangan yang Tepat
          </h2>
          <p className="mt-0.5 max-w-xl text-xs text-[var(--ink-muted)]">
            10 soal — sebagian memilih grafik yang benar, sebagian membaca
            grafik lalu menentukan pertidaksamaannya. Umpan balik langsung
            setelah setiap jawaban.
          </p>
        </div>
        <NumberLineQuiz />
      </section>
    </div>
  );
}
