import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Code2,
  Database,
  FileCode2,
  Figma,
  FlaskConical,
  Layers,
  Wind,
  BookOpen,
  ClipboardCheck,
  Trophy,
  MessageSquare,
  LayoutDashboard,
  Triangle,
  Github,
  Globe,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  Scale,
  GraduationCap,
  Sparkles,
  Users,
  BadgeCheck,
  Languages,
  ListChecks,
  Phone,
  MapPin,
  ChevronDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Profil Pengembang — RuasSetara",
  description:
    "Profil pengembang RuasSetara: media pembelajaran digital interaktif PLSV & PtLSV — oleh Rahma Budiasti, S2 Pendidikan Matematika Pascasarjana UNY.",
};

const TECH_STACK = [
  { name: "Next.js 15 + React", Icon: Layers, bg: "#E8EEF5", ink: "#0B1B33" },
  { name: "TypeScript", Icon: FileCode2, bg: "#DBEAFE", ink: "#1D4ED8" },
  { name: "Tailwind CSS", Icon: Wind, bg: "#CFFAFE", ink: "#0E7490" },
  { name: "Supabase", Icon: Database, bg: "#DCFCE7", ink: "#047857" },
  { name: "Vitest", Icon: FlaskConical, bg: "#F3E8FF", ink: "#7C3AED" },
  { name: "Figma", Icon: Figma, bg: "#FFE4E6", ink: "#BE123D" },
  { name: "VS Code", Icon: Code2, bg: "#E0F2FE", ink: "#0369A1" },
  { name: "GitHub", Icon: Github, bg: "#E8EEF5", ink: "#0B1B33" },
  { name: "Vercel", Icon: Triangle, bg: "#E8EEF5", ink: "#0B1B33" },
  { name: "Netlify", Icon: Globe, bg: "#CCFBF1", ink: "#0F766E" },
] as const;

const FEATURES = [
  {
    title: "Lab Eksplorasi Aljabar",
    body: "Jelajahi konsep PLSV dan PtLSV melalui timbangan interaktif, operasi aljabar, dan garis bilangan. Temukan bagaimana hubungan kedua ruas tetap terjaga.",
    note: "Mencakup Lab Persamaan dan Lab Pertidaksamaan",
    Icon: Scale,
    bg: "#FEF3C7",
    ink: "#B45309",
  },
  {
    title: "LKPD Digital (3 LKS)",
    body: "Ikuti kegiatan belajar berbasis inkuiri melalui tiga LKS dengan scaffolding tiga level, mulai dari pemahaman konkret hingga bentuk simbolik.",
    note: null,
    Icon: BookOpen,
    bg: "#DCFCE7",
    ink: "#047857",
  },
  {
    title: "Evaluasi dan Diagnostik",
    body: "Uji pemahaman melalui empat soal uraian terbuka dan sepuluh soal diagnostik dua tingkat (two-tier) pada materi PLSV dan PtLSV.",
    note: null,
    Icon: ClipboardCheck,
    bg: "#DBEAFE",
    ink: "#1D4ED8",
  },
  {
    title: "Kuis dan Papan Peringkat",
    body: "Asah pemahaman melalui kuis dengan papan peringkat 10 besar atau berlatih secara santai tanpa batasan waktu.",
    note: null,
    Icon: Trophy,
    bg: "#F3E8FF",
    ink: "#7C3AED",
  },
  {
    title: "Ruang Diskusi Kelas",
    body: "Bertukar ide dan membahas materi melalui empat kanal diskusi secara real-time, dengan verifikasi pemahaman konsep oleh guru.",
    note: null,
    Icon: MessageSquare,
    bg: "#CFFAFE",
    ink: "#0E7490",
  },
  {
    title: "Panel Analitik Guru",
    body: "Pantau perkembangan belajar siswa melalui peta miskonsepsi kelas, ketuntasan belajar, dan penggunaan scaffolding.",
    note: null,
    Icon: LayoutDashboard,
    bg: "#FFE4E6",
    ink: "#BE123D",
  },
] as const;

function DotGrid({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id="dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="1.6" fill="#BFE0FF" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}

export default function ProfilPengembangPage() {
  return (
    <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 px-1 pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)] transition hover:text-[var(--cobalt)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Beranda
        </Link>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--ink-subtle)]">
          Profil Pengembang
        </p>
      </div>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#D6E9FB] bg-gradient-to-br from-[#EAF4FE] via-[#F2F9FF] to-[#E3F0FD] shadow-sm">
        <DotGrid className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
        {/* soft blobs */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#FFE9A8]/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-16 h-72 w-72 rounded-full bg-[#BFD8FF]/60 blur-3xl" />

        <div className="relative grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:py-14 lg:pl-14">
          {/* Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE0FF] bg-white/80 py-1.5 pl-2 pr-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8] backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Mahasiswi S2 · Pendidikan Matematika
            </span>
            <h1 className="mt-5 font-display font-extrabold tracking-tight text-[#0B1B33]">
              <span className="block text-4xl leading-[1.05] sm:text-6xl">
                Hi, saya Rahma Budiasti
              </span>
              <span className="mt-4 block max-w-lg text-2xl leading-snug text-[#1D4ED8] sm:text-3xl">
                Saya suka mengeksplorasi cara baru untuk belajar matematika.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#3B4A63] sm:text-lg">
              Sebagai pengembang Media Pembelajaran{" "}
              <strong className="text-[#0B1B33]">RuasSetara</strong>. Saya
              ingin media ini dapat mengajak siswa belajar PLSV dan PtLSV
              dengan cara yang lebih menarik, interaktif, dan mudah dipahami.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#media"
                aria-label="Gulir ke detail Media Pembelajaran RuasSetara"
                className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#1D4ED8]/25 transition hover:bg-[#1E40AF]"
              >
                Jelajahi RuasSetara
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#tentang"
                aria-label="Gulir ke bagian Tentang Saya"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B1B33] bg-white/70 px-6 py-[10px] text-sm font-bold text-[#0B1B33] backdrop-blur transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                Kenali Saya Lebih Jauh
                <ChevronDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-6">
            {/* dashed orbit ring */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[#9CC8F5]"
            />
            <div className="relative overflow-hidden rounded-full border-[6px] border-white bg-[#DCEEFF] shadow-2xl shadow-[#1D4ED8]/15 ring-1 ring-[#BFE0FF]">
              <Image
                src="/images/profil-rahma.webp"
                alt="Ilustrasi 3D Rahma Budiasti — berkaca mata bulat, cardigan kuning mustard, memegang laptop dengan kalung liontin timbangan"
                width={1024}
                height={1536}
                priority
                className="h-auto w-full object-cover object-top"
              />
            </div>

            {/* Floating chips */}
            <span
              aria-hidden="true"
              className="animate-rs-float absolute -left-1 top-8 flex items-center gap-2 rounded-2xl border border-[#FFE3A3] bg-white/95 px-3 py-2 text-xs font-extrabold text-[#B45309] shadow-lg backdrop-blur sm:-left-6"
            >
              <Scale className="h-4 w-4" />
              x = 6
            </span>
            <span
              aria-hidden="true"
              className="animate-rs-float-delayed absolute -right-1 top-1/3 flex items-center gap-2 rounded-2xl border border-[#C7D2FE] bg-white/95 px-3 py-2 text-xs font-extrabold text-[#4338CA] shadow-lg backdrop-blur sm:-right-5"
            >
              PLSV &amp; PtLSV
            </span>
            <span
              aria-hidden="true"
              className="animate-rs-float absolute -bottom-2 left-4 flex items-center gap-2 rounded-2xl border border-[#FDE68A] bg-white/95 px-3 py-2 text-xs font-extrabold text-[#92400E] shadow-lg backdrop-blur"
            >
              <GraduationCap className="h-4 w-4" />
              UNY 2026 · TDPM
            </span>
          </div>
        </div>
      </section>

      {/* ============ #2 · DETAIL MEDIA PEMBELAJARAN ============ */}
      <section id="media" aria-label="Detail Media Pembelajaran RuasSetara" className="mt-6 scroll-mt-6 space-y-6">
        {/* Kartu utama media */}
        <div className="rounded-[2rem] border border-[#E3ECF5] bg-white px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#1D4ED8]">
                Detail Media Pembelajaran
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0B1B33] sm:text-4xl">
                RuasSetara: Belajar
                <span className="text-[#1D4ED8]"> PLSV &amp; PtLSV</span> Jadi Lebih Mudah
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3B4A63]">
                Media pembelajaran digital interaktif yang membantu siswa
                memahami persamaan dan pertidaksamaan linear satu variabel
                melalui ilustrasi timbangan, LKPD berbasis inkuiri, dan
                evaluasi diagnostik. Pembelajaran dirancang menggunakan model
                Problem Based Learning dan Discovery Learning dengan dukungan
                scaffolding tiga level.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#1D4ED8]/25 transition hover:bg-[#1E40AF]"
            >
              Buka RuasSetara
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>


          {/* Dibangun dengan */}
          <div className="mt-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#5B6B86]">
              Dibangun Dengan
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {TECH_STACK.map(({ name, Icon, bg, ink }) => (
                <li
                  key={name}
                  className="flex h-full flex-col items-center rounded-2xl border border-[#E3ECF5] bg-[#F8FBFF] px-3 py-4 text-center transition hover:-translate-y-0.5 hover:border-[#9CC8F5]"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: bg, color: ink }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="mt-2.5 font-display text-[11px] font-bold leading-tight text-[#0B1B33]">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fitur utama */}
          <div className="mt-8 border-t border-[#EDF2F8] pt-7">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#1D4ED8]">
              Fitur Utama
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1B33]">
              6 Fitur untuk Pengalaman Belajar yang Lebih Menarik
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <article
                  key={f.title}
                  className="flex gap-4 rounded-2xl border border-[#E3ECF5] bg-[#F8FBFF] p-5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: f.bg, color: f.ink }}
                  >
                    <f.Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <span>
                    <h4 className="font-display text-sm font-bold text-[#0B1B33]">
                      {f.title}
                    </h4>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#3B4A63]">
                      {f.body}
                    </p>
                    {f.note && (
                      <span className="mt-2 inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-1 text-[9px] font-semibold text-[#1D4ED8]">
                        {f.note}
                      </span>
                    )}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ #3 · TENTANG SAYA — CV selaras palet web ============ */}
      <section id="tentang" aria-label="Tentang Saya" className="mt-6 scroll-mt-6">
        <div className="overflow-hidden rounded-[2rem] border border-[#E3ECF5] bg-white shadow-sm">
          {/* ===== Identity band (gaya hero: gradien langit + titik) ===== */}
          <div className="relative overflow-hidden border-b border-[#E3ECF5] bg-gradient-to-br from-[#EAF4FE] via-[#F2F9FF] to-[#E3F0FD]">
            <DotGrid className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
            <div className="relative flex flex-col items-center gap-6 px-6 py-8 text-center sm:flex-row sm:px-10 sm:py-10 sm:text-left lg:gap-9">
              <div className="relative shrink-0">
                <div className="pointer-events-none absolute -inset-3 rounded-[2.5rem] border-2 border-dashed border-[#9CC8F5]" aria-hidden="true" />
                <Image
                  src="/images/profil-rahma.webp"
                  alt="Ilustrasi 3D Rahma Budiasti — berkaca mata bulat, cardigan kuning mustard, memegang laptop dengan kalung liontin timbangan"
                  width={1024}
                  height={1536}
                  className="h-44 w-36 rounded-[1.75rem] border-4 border-white object-cover object-top shadow-xl sm:h-52 sm:w-44"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#1D4ED8]">
                  Tentang Saya · Pengembang
                </p>
                <h2 className="mt-2 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0B1B33] sm:text-5xl">
                  Rahma Budiasti
                </h2>
                <p className="mt-2 font-mono text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[#5B6B86] sm:text-[11px]">
                  Pendidikan Matematika · Pengembang Media Pembelajaran
                </p>
                <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <li>
                    <a href="mailto:rahmaasti06@gmail.com" className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE0FF] bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-[#1D4ED8] backdrop-blur transition hover:bg-white">
                      <Mail className="h-3.5 w-3.5" />
                      rahmaasti06@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+628884164096" className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE0FF] bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-[#1D4ED8] backdrop-blur transition hover:bg-white">
                      <Phone className="h-3.5 w-3.5" />
                      +62-888-4164-096
                    </a>
                  </li>
                  <li>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE0FF] bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-[#3B4A63] backdrop-blur">
                      <MapPin className="h-3.5 w-3.5" />
                      Yogyakarta
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <a href="https://www.linkedin.com/in/rahmabudiasti/" target="_blank" rel="noreferrer" aria-label="LinkedIn — in/rahmabudiasti" title="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BFE0FF] bg-white/85 text-[#1D4ED8] backdrop-blur transition hover:bg-[#1D4ED8] hover:text-white">
                      <Linkedin className="h-4 w-4" strokeWidth={1.8} />
                    </a>
                    <a href="https://www.instagram.com/rhm.asti/" target="_blank" rel="noreferrer" aria-label="Instagram — @rhm.asti" title="Instagram" className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BFE0FF] bg-white/85 text-[#1D4ED8] backdrop-blur transition hover:bg-[#1D4ED8] hover:text-white">
                      <Instagram className="h-4 w-4" strokeWidth={1.8} />
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=100089806098536" target="_blank" rel="noreferrer" aria-label="Facebook — Rahma Budiasti" title="Facebook" className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BFE0FF] bg-white/85 text-[#1D4ED8] backdrop-blur transition hover:bg-[#1D4ED8] hover:text-white">
                      <Facebook className="h-4 w-4" strokeWidth={1.8} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* ===== Isi CV: kolom utama + sidebar terang ===== */}
          <div className="grid lg:grid-cols-12">
            {/* --- Kolom utama --- */}
            <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
              {/* PROFIL */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DBEAFE]"><Sparkles className="h-3.5 w-3.5" /></span>
                  Profil
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#3B4A63]">
                  Lulusan Sarjana Pendidikan Matematika Universitas Negeri
                  Yogyakarta dengan IPK 3,84 dan predikat lulusan terbaik
                  program studi. Berpengalaman dalam penelitian dan pengembangan
                  pembelajaran matematika, publikasi ilmiah, kepemimpinan
                  organisasi, dan pengabdian masyarakat — dengan komitmen untuk
                  berkontribusi pada peningkatan kualitas pendidikan di
                  Indonesia.
                </p>
              </div>

              {/* PENDIDIKAN */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DCFCE7] text-[#047857]"><GraduationCap className="h-4 w-4" /></span>
                  Pendidikan
                </h3>
                <div className="mt-2 rounded-2xl border border-[#E3ECF5] bg-[#F8FBFF] p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div>
                      <p className="text-[13px] font-bold text-[#0B1B33]">
                        Sarjana Pendidikan Matematika
                      </p>
                      <p className="text-[11px] font-medium text-[#5B6B86]">
                        Universitas Negeri Yogyakarta (UNY), Yogyakarta
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#1D4ED8]">
                        Sep 2021 – Mei 2025
                      </p>
                      <p className="font-mono text-[10px] font-bold text-[#0B1B33]">IPK 3.84 / 4.00</p>
                    </div>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[11px] leading-snug text-[#3B4A63]">
                    <li>
                      Lulusan terbaik program studi Pendidikan Matematika FMIPA
                      UNY pada wisuda periode Mei 2025.
                    </li>
                    <li>Mahasiswa berprestasi di bidang penalaran tahun 2025.</li>
                  </ul>
                </div>
              </div>

              {/* PENGALAMAN */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FEF3C7] text-[#B45309]"><BookOpen className="h-3.5 w-3.5" /></span>
                  Pengalaman
                </h3>
                <ol className="mt-2 divide-y divide-[#EDF2F8]">
                  <li className="py-3 first:pt-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="text-[13px] font-bold text-[#0B1B33]">
                        Pengembang Media Pembelajaran RuasSetara
                      </p>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#1D4ED8]">2026</p>
                    </div>
                    <p className="text-[11px] font-medium text-[#5B6B86]">
                      Project Teknologi Digital Pembelajaran Matematika (TDPM) · Yogyakarta
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#3B4A63]">
                      Merancang dan membangun media pembelajaran PLSV &amp;
                      PtLSV: Lab Timbangan, Lab Pertidaksamaan, LKPD inkuiri,
                      evaluasi diagnostik, kuis, dan ruang diskusi — NIM
                      26031140124.
                    </p>
                  </li>
                  <li className="py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="text-[13px] font-bold text-[#0B1B33]">
                        Tentor Bimbingan Belajar Privat
                      </p>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#1D4ED8]">Feb 2022 – Sekarang</p>
                    </div>
                    <p className="text-[11px] font-medium text-[#5B6B86]">Yogyakarta</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#3B4A63]">
                      Mengajar privat matematika siswa pada jenjang SD, SMP, dan
                      SMA.
                    </p>
                  </li>
                  <li className="py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="text-[13px] font-bold text-[#0B1B33]">
                        Tentor Bimbingan Belajar di Berbagai Lembaga
                      </p>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#1D4ED8]">Jun 2023 – Nov 2025</p>
                    </div>
                    <p className="text-[11px] font-medium text-[#5B6B86]">Yogyakarta</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#3B4A63]">
                      Mengajar matematika SD–SMA secara klasikal maupun privat
                      di Nexus Education, Tiger University, Amanah, Kindy
                      Eduka, dan 123edu.
                    </p>
                  </li>
                  <li className="py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="text-[13px] font-bold text-[#0B1B33]">
                        Magang — SMP Negeri 1 Sleman
                      </p>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#1D4ED8]">Juli – Sep 2024</p>
                    </div>
                    <p className="text-[11px] font-medium text-[#5B6B86]">Yogyakarta</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#3B4A63]">
                      Menyusun perangkat pembelajaran, mengajar, dan melakukan
                      penilaian matematika pada siswa kelas 7.
                    </p>
                  </li>
                </ol>
              </div>

              {/* PENGALAMAN ORGANISASI & KEPEMIMPINAN */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F3E8FF] text-[#7C3AED]"><Users className="h-3.5 w-3.5" /></span>
                  Organisasi &amp; Kepemimpinan
                </h3>
                <ol className="mt-2 divide-y divide-[#EDF2F8] text-[11px] leading-snug">
                  {[
                    {
                      title: "Ikatan Mahasiswa Bantul — Kepala Bidang Pendidikan",
                      org: "Yogyakarta",
                      dates: "Okt 2024 – Jan 2026",
                      line: "Memimpin 4 program kerja pendidikan, literasi, dan pengabdian masyarakat di Kabupaten Bantul.",
                    },
                    {
                      title: "Ikatan Mahasiswa Muhammadiyah — Sekretaris Bidang Riset & Pengembangan Keilmuan",
                      org: "Yogyakarta",
                      dates: "Nov 2023 – Jan 2025",
                      line: "Penanggung jawab administrasi bidang; melaksanakan 5 proker riset & pengembangan.",
                    },
                    {
                      title: "MIPA English Club — Moderator Leader",
                      org: "FMIPA UNY, Yogyakarta",
                      dates: "Apr – Des 2024",
                      line: "Memimpin divisi moderator program peningkatan kemampuan berbicara Bahasa Inggris mahasiswa FMIPA.",
                    },
                    {
                      title: "Haska JMF FMIPA UNY — Staf Ahli Bidang Pelayanan Umat",
                      org: "Yogyakarta",
                      dates: "Feb – Des 2023",
                      line: "Melaksanakan 11 proker bidang syiar, advokasi, dan sosial.",
                    },
                    {
                      title: "PPK Ormawa Haska — Wakil Ketua",
                      org: "Yogyakarta",
                      dates: "Jul – Des 2023",
                      line: "Mengkoordinir 5 kelas pintar di Desa Giring; memastikan administrasi & kepengurusan berjalan serta menjalin kerja sama dengan dinas.",
                    },
                    {
                      title: "PKKMB FMIPA UNY — Staf Acara",
                      org: "Yogyakarta",
                      dates: "Jul – Agu 2023",
                      line: "Penanggung jawab acara hari ke-2 untuk 973 mahasiswa baru FMIPA UNY 2023.",
                    },
                  ].map((o) => (
                    <li key={o.title} className="py-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                        <p className="font-bold text-[#0B1B33]">{o.title}</p>
                        <p className="shrink-0 font-mono text-[9px] font-bold uppercase tracking-widest text-[#1D4ED8]">{o.dates}</p>
                      </div>
                      <p className="mt-0.5 text-[#3B4A63]">{o.line}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* --- Sidebar terang --- */}
            <div className="space-y-6 border-t border-[#EDF2F8] bg-[#F8FBFF] p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              {/* PENGHARGAAN */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FEF3C7] text-[#B45309]"><Trophy className="h-3.5 w-3.5" /></span>
                  Penghargaan &amp; Pendanaan
                </h3>
                <ol className="mt-2 space-y-2.5 text-[11px] leading-snug">
                  {[
                    { t: "Pemakalah Terbaik — Seminar Nasional Universitas Papua", d: "Juni 2025", l: "Pengembangan prototipe media pembelajaran digital sebagai respons fenomena short attention span." },
                    { t: "Awardee Beasiswa Bank Indonesia", d: "Feb 2024 – Mar 2025", l: "Bantuan dana pendidikan dan peningkatan keterampilan dari Bank Indonesia." },
                    { t: "Pendanaan Program Kreativitas Mahasiswa", d: "Apr – Agu 2024", l: "Rp9 juta (Belmawa) untuk produk sunscreen body lotion dari ekstrak kitosan dan Aloe vera." },
                    { t: "Pendanaan Program Penguatan Kapasitas Organisasi Mahasiswa", d: "Jul – Des 2023", l: "Rp38,5 juta (Belmawa) untuk pengembangan rumah pintar di Desa Giring, Gunungkidul." },
                  ].map((a) => (
                    <li key={a.t} className="rounded-xl border border-[#E3ECF5] bg-white p-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <p className="font-bold text-[#0B1B33]">{a.t}</p>
                        <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#1D4ED8]">{a.d}</p>
                      </div>
                      <p className="mt-1 text-[#3B4A63]">{a.l}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* KEGIATAN ILMIAH & PUBLIKASI */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DBEAFE] text-[#1D4ED8]"><FlaskConical className="h-3.5 w-3.5" /></span>
                  Kegiatan Ilmiah &amp; Publikasi
                </h3>
                <ol className="mt-2 space-y-2 text-[11px] leading-snug">
                  {[
                    { t: "Semnas Pendidikan Matematika Universitas Papua", d: "Juni 2025", l: "Paper: prototipe media pembelajaran digital sebagai respons short attention span." },
                    { t: "Lomba & Seminar Matematika Universitas Negeri Yogyakarta", d: "Jan 2024", l: "Paper: faktor sosial ekonomi yang berpengaruh terhadap skor PISA bidang Matematika." },
                    { t: "Poster Produk KiLoev Sunscreen Body Lotion (Kitosan & Aloe vera)", d: "Juli 2024", l: "Poster komposisi dan langkah pembuatan produk tabir surya alami." },
                    { t: "International Seminar of Innovation in Mathematics and Mathematics Education", d: "Nov 2022", l: "Paper: sikap positif untuk mengurangi fobia matematika." },
                  ].map((s2) => (
                    <li key={s2.t} className="rounded-xl border border-[#E3ECF5] bg-white p-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <p className="font-bold text-[#0B1B33]">{s2.t}</p>
                        <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-[#1D4ED8]">{s2.d}</p>
                      </div>
                      <p className="mt-1 text-[#3B4A63]">{s2.l}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* SERTIFIKASI & PELATIHAN */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#CFFAFE] text-[#0E7490]"><BadgeCheck className="h-3.5 w-3.5" /></span>
                  Sertifikasi &amp; Pelatihan
                </h3>
                <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-[#3B4A63]">
                  {[
                    { t: "TOEFL ITP (Skor 540)", d: "Nov 2025" },
                    { t: "Pelatihan Kepenulisan", d: "Agu 2025" },
                    { t: "Pelatihan Public Relation", d: "Jan 2025" },
                    { t: "Pelatihan Digital Marketing", d: "Des 2024" },
                    { t: "Guru Tahsin Metode UMMI", d: "Jan 2024" },
                  ].map((c) => (
                    <li key={c.t} className="flex items-baseline justify-between gap-3 rounded-lg border border-[#E3ECF5] bg-white px-3 py-2">
                      <span>{c.t}</span>
                      <span className="shrink-0 font-mono text-[8px] font-bold uppercase tracking-widest text-[#5B6B86]">{c.d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* BAHASA */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DCFCE7] text-[#047857]"><Languages className="h-3.5 w-3.5" /></span>
                  Bahasa
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  <li className="rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 text-[10px] font-semibold text-[#047857]">
                    Indonesia — Penutur Asli
                  </li>
                  <li className="rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 text-[10px] font-semibold text-[#047857]">
                    Inggris — Kemahiran Profesional
                  </li>
                </ul>
              </div>

              {/* KETERAMPILAN */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F3E8FF] text-[#7C3AED]"><ListChecks className="h-3.5 w-3.5" /></span>
                  Keterampilan
                </h3>
                <div className="mt-2 space-y-2">
                  <div className="rounded-xl border border-[#E3ECF5] bg-white p-3">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#5B6B86]">Interpersonal</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#3B4A63]">
                      Kepemimpinan · Komunikasi · Kolaborasi · Manajemen waktu ·
                      Public speaking
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E3ECF5] bg-white p-3">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#5B6B86]">Teknis</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#3B4A63]">
                      Microsoft Office · SPSS · Euler Math Toolbox · Octave ·
                      Visual Studio Code
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
