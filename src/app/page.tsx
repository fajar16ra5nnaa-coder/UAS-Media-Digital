import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  LayoutDashboard,
  MessageSquare,
  EqualNot,
  ListChecks,
  Scale,
  Trophy,
} from "lucide-react";
import { ProblemHeroCard } from "@/components/ProblemHeroCard";

const MODULES = [
  {
    code: "01",
    href: "/sandbox",
    title: "Lab Persamaan (PLSV)",
    tag: "Visual-Simbolik",
    icon: Scale,
    description:
      "Manipulasi keping +x, −x, +1, −1, pasangan nol, dan operasi setara di kedua ruas dengan jejak ekuivalensi otomatis (↔).",
  },
  {
    code: "02",
    href: "/pertidaksamaan",
    title: "Lab Pertidaksamaan (PtLSV)",
    tag: "Pertidaksamaan · Visual-Simbolik",
    icon: EqualNot,
    description:
      "Timbangan pertidaksamaan dengan aturan tanda berbalik otomatis (×/÷ negatif), garis bilangan interaktif, dan latihan 5 soal.",
  },
  {
    code: "03",
    href: "/lkpd",
    title: "LKPD Digital 3 LKS",
    tag: "PLSV & PtLSV · Scaffolding",
    icon: BookOpen,
    description:
      "LKS 1 (Konsep PLSV & Neraca), LKS 2 (Penyelesaian PLSV & Konsep PtLSV + Garis Bilangan), dan LKS 3 (Menyelesaikan PtLSV).",
  },
  {
    code: "04",
    href: "/evaluasi",
    title: "Evaluasi & Diagnostik",
    tag: "Berpikir Kreatif + 2-Tier",
    icon: ClipboardCheck,
    description:
      "4 soal uraian open-ended PLSV & PtLSV dengan feedback kunci multi-alternatif, dilengkapi tab diagnostik 2-tier 10 soal.",
  },
  {
    code: "05",
    href: "/kuis",
    title: "Kuis & Papan Peringkat",
    tag: "Kompetitif & Latihan",
    icon: Trophy,
    description:
      "Uji ketangkasan PLSV dalam Mode Kompetitif (Top 10 + Peringkat Pribadi) atau Mode Latihan Santai tanpa tekanan waktu.",
  },
  {
    code: "06",
    href: "/diskusi",
    title: "Ruang Diskusi Kelas",
    tag: "Real-Time · Guru & Siswa",
    icon: MessageSquare,
    description:
      "Diskusi 4 kanal topik dengan bilah simbol matematika, lencana peran GURU/SISWA, serta fitur verifikasi konsep oleh guru.",
  },
  {
    code: "07",
    href: "/guru",
    title: "Panel Analitik Guru",
    tag: "Intervensi Berbasis Data",
    icon: LayoutDashboard,
    description:
      "Pantau peta miskonsepsi kelas, ketuntasan LKPD tiap tahap, dan intensitas penggunaan scaffolding siswa secara real-time.",
  },
];

const LEARNING_OBJECTIVES = [
  "Siswa mampu mengidentifikasi kalimat terbuka dan tertutup",
  "Siswa mampu menentukan himpunan penyelesaian",
  "Siswa mampu mengidentifikasi persamaan linear satu variabel dan penyelesaiannya",
  "Siswa mampu menyelesaikan masalah kontekstual yang berhubungan dengan persamaan linear satu variabel",
  "Siswa mampu mengidentifikasi pertidaksamaan linear satu variabel",
  "Siswa mampu membedakan penggunaan bentuk tanda pertidaksamaan",
  "Siswa mampu menentukan dan menyajikan himpunan penyelesaian dari pertidaksamaan linear satu variabel dengan berbagai cara",
  "Siswa mampu menggunakan sifat-sifat pertidaksamaan dalam menyelesaikan masalah pertidaksamaan",
  "Siswa mampu menyelesaikan masalah kontekstual yang berkaitan dengan pertidaksamaan linear satu variabel",
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Editorial Hero */}
      <section className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.15] tracking-tight text-[var(--ink)] sm:text-5xl">
            Persamaan &amp; Pertidaksamaan Linear Satu Variabel{" "}
            <span className="text-[var(--cobalt)]">(PLSV &amp; PtLSV)</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            <strong className="text-[var(--ink)]">
              Ayo belajar PLSV &amp; PtLSV dengan cara yang lebih seru
            </strong>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/sandbox"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--cobalt)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--cobalt-hover)]"
            >
              Mulai Belajar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Tujuan Pembelajaran — panel ringkas, bahasa EYD */}
          <div className="mt-6 max-w-2xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs sm:p-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              <ListChecks className="h-4 w-4" strokeWidth={2.2} />
              Tujuan Pembelajaran
            </p>
            <ol className="mt-3 columns-1 gap-x-6 sm:columns-2">
              {LEARNING_OBJECTIVES.map((objective, index) => (
                <li
                  key={index}
                  className="mb-2 flex break-inside-avoid items-start gap-2 text-[12px] leading-snug text-[var(--ink-muted)]"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="font-semibold text-[var(--ink)]">
                      {index + 1}.
                    </span>{" "}
                    {objective}
                  </span>
                </li>
              ))}
            </ol>
          </div>

        </div>

        {/* Interactive Mini-Balance above the fold */}
        <div className="lg:col-span-5">
          <ProblemHeroCard />
        </div>
      </section>

      {/* Learning Pathway Grid */}
      <section className="mt-14">
        <div className="border-b border-[var(--border)] pb-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
            Tujuh fitur yang dapat digunakan di RuasSetara
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.code}
                href={mod.href}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--cobalt)] hover:shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--cobalt-soft)] text-[var(--cobalt)] transition group-hover:bg-[var(--cobalt)] group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                      {mod.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--cobalt)]">
                  Klik di sini
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
