import React from "react";
import Image from "next/image";
import { Music } from "lucide-react";

export function ProblemHeroCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      {/* Header kicker — pola yang sama dengan section lain di situs */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
          <Music className="h-4 w-4" strokeWidth={2.2} />
          Pengantar · Masalah Nyata
        </p>
        <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--ink-muted)]">
          SMP · Kelas VII
        </span>
      </div>

      {/* Cerita masalah */}
      <div className="mx-4 mt-4 rounded-lg border border-[var(--border-subtle)] border-l-4 border-l-[var(--cobalt)] bg-[var(--surface-muted)]/60 px-3.5 py-3.5">
        <div className="flex items-start gap-3.5">
          <Image
            src="/images/rosie-album.png"
            alt="Sampul album solo Rosé BLACKPINK — 'rosie'"
            width={256}
            height={256}
            className="h-24 w-24 shrink-0 rounded-md border border-[var(--border-subtle)] object-cover shadow-xs sm:h-28 sm:w-28"
          />
          <p className="text-[12px] leading-relaxed text-[var(--ink-muted)] sm:text-[12.5px]">
            Raya sangat mengidolakan Rosé BLACKPINK. Ia sudah menabung sejak
            lama untuk membeli album solo Rosé yang berjudul{" "}
            <em className="font-semibold text-[var(--ink)]">“rosie”</em>. Harga
            album{" "}
            <em className="font-semibold text-[var(--ink)]">“rosie”</em> yang
            diinginkan Raya adalah{" "}
            <strong className="text-[var(--ink)]">35.000 Won</strong> atau
            setara dengan{" "}
            <strong className="text-[var(--ink)]">Rp4.000.000</strong>. Raya
            menyimpan uang di tabungan ayah dan tabungan ibunya dengan{" "}
            <strong className="text-[var(--ink)]">nominal yang sama</strong>.
            Raya juga memiliki uang yang ia simpan sendiri sebesar{" "}
            <strong className="text-[var(--ink)]">Rp500.000</strong>.{" "}
            <strong className="text-[var(--cobalt)]">
              Menurutmu, apakah Raya bisa membeli album rosie tersebut?
            </strong>
          </p>
        </div>
      </div>

      {/* Dialog komik — bubble mengarah ke dua anak di tengah */}
      <div className="flex flex-wrap items-start justify-center gap-2 px-4 pt-4 sm:flex-nowrap sm:gap-3">
        <div className="rs-bubble rs-bubble--left order-1 w-[47%] sm:w-[32%]">
          Aku ingin sekali membeli album “rosie” tetapi harganya mahal
        </div>
        <div className="rs-bubble rs-bubble--right order-2 w-[47%] sm:order-3 sm:w-[32%]">
          Memangnya berapa jumlah uangmu, Raya?
        </div>
        <div className="order-3 flex w-full justify-center pt-1 sm:order-2 sm:w-auto sm:flex-1 sm:pt-0">
          <Image
            src="/images/raya-teman.png"
            alt="Raya (baju hijau, kuncir tinggi) berbincang dengan temannya (baju ungu, kilat kuning) yang sedang berpikir"
            width={520}
            height={475}
            draggable={false}
            className="w-28 select-none mix-blend-multiply sm:w-32 lg:w-36"
          />
        </div>
      </div>

      {/* Penutup — kata saja, tanpa tombol */}
      <div className="px-4 pb-4 pt-3 text-center">
        <p className="text-[14px] font-bold leading-snug text-[var(--ink)] sm:text-[15px]">
          Ternyata, permasalahan Raya ini bisa kita selesaikan menggunakan{" "}
          <span className="text-[var(--cobalt)]">PLSV</span>.
        </p>
        <p className="mt-1 text-[11px] font-medium leading-snug text-[var(--ink-muted)]">
          Penasaran bagaimana caranya? Ayo, kita buktikan bersama di lab!
        </p>
      </div>
    </div>
  );
}
