"use client";

import React from "react";
import Image from "next/image";
import { Lightbulb, Music } from "lucide-react";
import { LKS1_CONTENT } from "@/lib/content/lkpd-user-content";

/**
 * Bagian pembuka LKPD yang mengikuti dokumen LKPD asli (hal. 161):
 * Pengantar (cerita Raya + bubble + kotak tujuan) dan Tahukah kalian?.
 * Konten teks sama persis dengan dokumen; pola & warna memakai design
 * system situs (kartu putih, kicker cobalt, aksen ochre).
 */
export function LkpdPengantar({
  value,
  onChange,
  onSubmit,
  checked,
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => Promise<string>;
  checked: boolean;
}) {
  const [message, setMessage] = React.useState<string | null>(null);
  const [sending, setSending] = React.useState(false);

  async function handleSend() {
    setSending(true);
    try {
      setMessage(await onSubmit());
    } catch {
      setMessage("Terjadi kesalahan. Coba kirim lagi.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      {/* Kicker — pola yang sama dengan section lain di situs */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--cobalt)]">
          <Music className="h-4 w-4" strokeWidth={2.2} />
          Pengantar
        </p>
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

      {/* Kolom isian pendapat + tombol kirim */}
      <div className="mx-4 mt-3">
        <textarea
          rows={2}
          value={value}
          onChange={(e) => {
            setMessage(null);
            onChange(e.target.value);
          }}
          placeholder="Tuliskan pendapat awalmu: apakah Raya bisa membeli album rosie? Bagaimana cara menuliskannya dalam bentuk aljabar?"
          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none"
        />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSend}
            disabled={sending}
            className="rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cobalt-hover)] disabled:opacity-60"
          >
            {sending ? "Mengirim..." : "Kirim"}
          </button>
          {message && (
            <p role="status" className="text-xs text-[var(--ink-muted)]">
              {message}
            </p>
          )}
        </div>
        {checked && (
          <div className="mt-2 rounded-lg bg-[var(--cobalt-soft)]/70 p-3 text-xs text-[var(--ink)]">
            <strong>Koneksi PLSV:</strong>{" "}
            {LKS1_CONTENT.introContext.modelHint}
          </div>
        )}
      </div>

      {/* Dialog komik (kiri) + kotak tujuan belajar (kanan) */}
      <div className="grid gap-4 px-4 pt-4 md:grid-cols-2 md:items-center">
        <div>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <div className="rs-bubble rs-bubble--left">
              Aku ingin sekali membeli album “rosie” tetapi harganya mahal
            </div>
            <div className="rs-bubble rs-bubble--right">
              Memangnya berapa jumlah uangmu, Raya?
            </div>
          </div>
          <div className="mt-4 flex justify-center">
            <Image
              src="/images/raya-teman.png"
              alt="Raya (baju hijau, kuncir tinggi) berbincang dengan temannya (baju ungu, kilat kuning) yang sedang berpikir"
              width={520}
              height={475}
              draggable={false}
              className="w-36 select-none mix-blend-multiply sm:w-40"
            />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
          <p className="text-sm font-semibold leading-relaxed text-[var(--ink)]">
            Dengan mempelajari persamaan linear satu variabel, kita dapat
            memecahkan permasalahan di atas maupun masalah lain yang berkaitan
            dengan konsep persamaan linear satu variabel.
          </p>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}

export function LkpdTahukah() {
  return (
    <div className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/80 text-[var(--ochre-ink)]">
              <Lightbulb className="h-4 w-4" />
            </div>
            <h2 className="font-display text-sm font-bold text-[var(--ochre-ink)]">
              Tahukah kalian?
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
            Istilah “Fang Cheng (persamaan)” muncul di Jilid 8 teks Matematika
            Kuno berjudul Sembilan Bab dalam Seni Matematis yang disusun
            kira-kira pada abad Pertama pada Penanggalan Cina. Dalam buku
            tersebut, persamaan diselesaikan dengan mengubah susunan ‘tali
            hitung’ dalam ‘papan hitungan’. Dalam papan hitungan, hanya bilangan
            dan koefisien yang ditampilkan, tidak menyajikan simbol operasi
            ataupun huruf. Salah satu interpretasi dari “Fang Cheng” adalah
            bilangan pada kotak-kotak dan manipulasi tertentu pada tali-tali.
          </p>
        </div>

        <figure className="sm:w-48 sm:shrink-0">
          <Image
            src="/images/papan-hitungan.png"
            alt="Ilustrasi papan hitungan kuno dengan batang-batang hitung, gulungan bambu, dan kuas"
            width={1536}
            height={1024}
            className="w-full rounded-lg mix-blend-multiply"
          />
          <figcaption className="mt-1 text-center text-[10px] font-medium text-[var(--ochre-ink)]">
            Perkembangan matematika di Cina
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
