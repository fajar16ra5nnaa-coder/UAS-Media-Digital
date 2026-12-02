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

      {/* ============ #3 · TENTANG SAYA — gaya CV, selaras palet web ============ */}
      <section id="tentang" aria-label="Tentang Saya" className="mt-6 scroll-mt-6">
        <div className="overflow-hidden rounded-[2rem] border border-[#E3ECF5] bg-white shadow-sm">
          <div className="grid lg:grid-cols-12">
            {/* ===== Kolom utama ===== */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#1D4ED8]">
                Tentang Saya · Pengembang
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0B1B33] sm:text-5xl">
                RAHMA BUDIASTI
              </h2>
              <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5B6B86]">
                Pengembang Media Pembelajaran
              </p>

              {/* PROFIL */}
              <div className="mt-7 border-t-2 border-[#E3ECF5] pt-6">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  Profil
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#3B4A63]">
                  Di kelas, saya melihat pola yang berulang: siswa bisa
                  menghitung, tetapi tidak paham <em>mengapa</em> kedua ruas
                  harus selalu setimbang. Tanda “=” dihafal sebagai perintah,
                  bukan pernyataan hubungan. RuasSetara lahir dari pertanyaan
                  sederhana —{" "}
                  <strong className="text-[#0B1B33]">
                    bisakah layar gawai menimbang persamaan secara hidup?
                  </strong>{" "}
                  Dengan timbangan aljabar interaktif, siswa menaruh dan
                  mengambil keping <strong>+x</strong> dan{" "}
                  <strong>−x</strong> di kedua ruas — lalu ia sendiri yang
                  menyimpulkan mengapa persamaan tetap setara, sebelum dibawa
                  ke notasi formal.
                </p>
              </div>

              {/* PENGALAMAN */}
              <div className="mt-7 border-t-2 border-[#E3ECF5] pt-6">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  Pengalaman
                </h3>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <p className="text-[15px] font-bold text-[#0B1B33]">
                      Pengembang Media Pembelajaran RuasSetara
                    </p>
                    <p className="text-xs font-medium text-[#5B6B86]">
                      Project Teknologi Digital Pembelajaran Matematika (TDPM)
                    </p>
                  </div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1D4ED8]">
                    2026 — Sekarang
                  </p>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-[#3B4A63]">
                  <li>
                    Merancang alur visual-simbolik: Lab Timbangan PLSV, Lab
                    Pertidaksamaan PtLSV (tanda berbalik otomatis), garis
                    bilangan interaktif, dan kuis 10 soal.
                  </li>
                  <li>
                    Menyusun LKPD inkuiri 3 LKS dengan scaffolding tiga level —
                    dari konkret-piktorial ke simbolik.
                  </li>
                  <li>
                    Membangun evaluasi: 4 soal uraian open-ended + diagnostik
                    2-tier 10 soal; 48 tes otomatis (Vitest) hijau dan
                    keamanan data Supabase (RLS).
                  </li>
                  <li>
                    Dual-hosting Vercel + Netlify agar situs mudah diakses dari
                    jaringan kampus, dengan akun demo untuk penilai.
                  </li>
                </ul>
              </div>

              {/* PENDIDIKAN */}
              <div className="mt-7 border-t-2 border-[#E3ECF5] pt-6">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                  Pendidikan
                </h3>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <p className="text-[15px] font-bold text-[#0B1B33]">
                      S2 Pendidikan Matematika
                    </p>
                    <p className="text-xs font-medium text-[#5B6B86]">
                      Pascasarjana Universitas Negeri Yogyakarta
                    </p>
                  </div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1D4ED8]">
                    TDPM · 2026
                  </p>
                </div>
                <p className="mt-3 inline-flex rounded-full border border-[#D6E9FB] bg-[#F8FBFF] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#3B4A63]">
                  NIM 26031140124
                </p>
              </div>
            </div>

            {/* ===== Sidebar (selaras palet: navy ink, teks lembut) ===== */}
            <aside className="relative bg-gradient-to-b from-[#122B4A] via-[#0B1B33] to-[#0B1B33] p-6 text-[#DCE9F7] sm:p-8 lg:col-span-5">
              <Image
                src="/images/profil-rahma.webp"
                alt="Ilustrasi 3D Rahma Budiasti — berkaca mata bulat, cardigan kuning mustard, memegang laptop dengan kalung liontin timbangan"
                width={1024}
                height={1536}
                className="mx-auto h-52 w-40 rounded-2xl border border-white/15 object-cover object-top shadow-lg sm:h-56 sm:w-44"
              />

              {/* KONTAK */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300">
                  Kontak
                </h3>
                <ul className="mt-3 space-y-2 text-[11px] leading-snug">
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#8FBBF0]" strokeWidth={1.8} />
                    <a href="mailto:rahmabudiasti.2026@student.uny.ac.id" className="break-all transition hover:text-white">
                      rahmabudiasti.2026@student.uny.ac.id
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 shrink-0 text-[#8FBBF0]" strokeWidth={1.8} />
                    <a href="https://github.com/fajar16ra5nnaa-coder/UAS-Media-Digital" target="_blank" rel="noreferrer" className="break-all transition hover:text-white">
                      github.com/fajar16ra5nnaa-coder/UAS-Media-Digital
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 shrink-0 text-[#8FBBF0]" strokeWidth={1.8} />
                    <a href="https://ruassetara.netlify.app" target="_blank" rel="noreferrer" className="break-all transition hover:text-white">
                      ruassetara.netlify.app
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 shrink-0 text-[#8FBBF0]" strokeWidth={1.8} />
                    <a href="https://www.linkedin.com/in/rahmabudiasti/" target="_blank" rel="noreferrer" className="transition hover:text-white">
                      in/rahmabudiasti
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 shrink-0 text-[#8FBBF0]" strokeWidth={1.8} />
                    <a href="https://www.instagram.com/rhm.asti/" target="_blank" rel="noreferrer" className="transition hover:text-white">
                      @rhm.asti
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Facebook className="h-4 w-4 shrink-0 text-[#8FBBF0]" strokeWidth={1.8} />
                    <a href="https://www.facebook.com/profile.php?id=100089806098536" target="_blank" rel="noreferrer" className="transition hover:text-white">
                      Rahma Budiasti
                    </a>
                  </li>
                </ul>
              </div>

              {/* KEAHLIAN */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300">
                  Keahlian
                </h3>
                <ul className="mt-3 space-y-1.5 text-[11px] leading-snug">
                  {[
                    "Pengembangan Media Pembelajaran Interaktif",
                    "Desain Pembelajaran (PBL & Discovery Learning)",
                    "Evaluasi & Asesmen Diagnostik (2-Tier)",
                    "Scaffolding & Remediasi Miskonsepsi",
                    "Penyusunan LKPD Berbasis Inkuiri",
                  ].map((k) => (
                    <li key={k} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/80" />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>

              {/* PERANGKAT LUNAK */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300">
                  Perangkat Lunak
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    "Next.js",
                    "React",
                    "TypeScript",
                    "Tailwind CSS",
                    "Supabase",
                    "Vitest",
                    "Figma",
                    "VS Code",
                    "GitHub",
                    "Vercel",
                    "Netlify",
                  ].map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#C9E0FF]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              {/* BAHASA */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300">
                  Bahasa
                </h3>
                <ul className="mt-3 space-y-1.5 text-[11px] leading-snug">
                  <li>Bahasa Indonesia</li>
                  <li>Bahasa Inggris</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
