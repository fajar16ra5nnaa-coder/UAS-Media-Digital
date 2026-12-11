"use client";

import React from "react";
import Image from "next/image";
import { Quote, Terminal } from "lucide-react";
import { LKS3_CONTENT } from "@/lib/content/lkpd-user-content";
import {
  HintLadder,
  ReflectionBlock,
  SectionBadge,
  SendGroupButton,
  YesNoChecklist,
} from "./LksSharedBlocks";
import { groupKeys } from "@/lib/content/lkpd-groups";

function GroupKirim({
  groupId,
  answers,
  onSubmitGroup,
  sentGroups,
}: {
  groupId: string;
  answers: Record<string, string>;
  onSubmitGroup: (groupId: string, keys: string[]) => Promise<string>;
  sentGroups: Record<string, boolean>;
}) {
  return (
    <SendGroupButton
      groupId={groupId}
      keys={groupKeys(3, groupId)}
      answers={answers}
      onSubmit={onSubmitGroup}
      sent={Boolean(sentGroups[groupId])}
    />
  );
}

const OBS_HINTS = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Apa yang sama di kedua contoh?",
    body: "Lihat contoh kiri (tanda <) dan kanan (tanda >) pada baris yang sama. Operasi apa yang dilakukan pada kedua ruas? Perhatikan bahwa operasi yang sama dilakukan pada kedua ruas.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Bandingkan langkah demi langkah",
    body: "Untuk tiap baris, catat: (1) operasi yang dilakukan pada kedua ruas, (2) apakah arah tandanya tetap atau berbalik, (3) hasil akhirnya. Bandingkan contoh pembagian dengan bilangan positif dan dengan bilangan negatif.",
  },
  {
    level: 3,
    tag: "Level 3 · Mengisi Informasi",
    title: "Kelompokkan polanya",
    body: "Setelah mencatat keenam baris, kelompokkan: operasi penjumlahan/pengurangan, serta perkalian/pembagian dengan bilangan POSITIF — manakah yang tidak mengubah tanda, dan manakah yang membalik tanda? Itulah informasi yang diminta.",
  },
] as const;

const EGGS_HINTS = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Baca pengamatan pertama",
    body: "Timbangan pertama memakai bandul 250 gram (100 g + 100 g + 50 g) dan sisi telur lebih berat — berarti berat 5 butir telur lebih dari 250 gram.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Baca pengamatan kedua",
    body: "Setelah ditambah bandul 10 gram (total 260 gram), sisi bandul menjadi lebih berat — berarti berat 5 butir telur kurang dari 260 gram.",
  },
  {
    level: 3,
    tag: "Level 3 · Menggabungkan",
    title: "Susun pertidaksamaan ganda",
    body: "Gabungkan kedua pengamatan menjadi satu pertidaksamaan ganda untuk berat 5 butir telur, lalu bagi semuanya dengan 5 untuk memperkirakan berat rata-rata 1 butir.",
  },
] as const;

const DISKUSI_HINTS = [
  {
    level: 1,
    tag: "Level 1 · Arahan Konseptual",
    title: "Hitung batas per hari dulu",
    body: "Soal limbah: jumlah limbah total tidak boleh melebihi 410 liter dalam LIMA hari kerja — hitung dulu berapa batas limbah per hari sebelum menyusun pertidaksamaan.",
  },
  {
    level: 2,
    tag: "Level 2 · Strategi Pengerjaan",
    title: "Susun PtLSV-nya",
    body: "Limbah per hari = limbah awal (2 liter) + 16 liter × banyak jam operasi (x). Batasnya adalah hasil bagi 410 liter dengan 5 hari. Selesaikan dengan operasi yang sama pada kedua ruas.",
  },
  {
    level: 3,
    tag: "Level 3 · Soal Pabrik Baru",
    title: "Luas = panjang × lebar",
    body: "Soal pabrik: luas = panjang × 20 ≥ 640, tentukan kemungkinan panjang terkecilnya — ingat, panjang tidak boleh melebihi 40 m (lebar lahan 30 m tidak dipakai). Untuk bagian (b), luas terbesar = panjang terbesar yang diizinkan × 20.",
  },
] as const;

export function Lks3Sheet({
  answers,
  setAnswer,
  onSubmitGroup,
  sentGroups,
}: {
  answers: Record<string, string>;
  setAnswer: (key: string, val: string) => void;
  onSubmitGroup: (groupId: string, keys: string[]) => Promise<string>;
  sentGroups: Record<string, boolean>;
}) {
  const c = LKS3_CONTENT;

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="font-mono text-xs font-bold uppercase text-[var(--cobalt)]">
          {c.code} · Materi Penyelesaian PtLSV
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-[var(--ink)]">
          {c.title}
        </h2>
        <div className="mt-3 rounded-lg bg-[var(--surface-muted)] p-3">
          <div className="font-mono text-[11px] font-bold uppercase text-[var(--ink-subtle)]">
            Tujuan Pembelajaran
          </div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--ink)]">
            {c.objectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pengantar — dokumen hal. 177 */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <SectionBadge
          label="Pengantar"
          title={c.introContext.title}
        />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <Image
            src="/images/lkpd-l3-buani.png"
            alt="Bu Ani naik ojek online bersama pengemudinya"
            width={176}
            height={132}
            className="h-32 w-44 shrink-0 rounded-lg border border-[var(--border-subtle)] object-cover"
          />
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {c.introContext.story}
          </p>
        </div>
        <div className="mt-3 rounded-lg border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-4 py-3 text-xs font-medium leading-relaxed text-[var(--ochre-ink)]">
          {c.introContext.callout}
        </div>
        <textarea
          rows={2}
          value={answers.lks3_intro ?? ""}
          onChange={(e) => setAnswer("lks3_intro", e.target.value)}
          placeholder="Menurutmu, apakah Rp50.000 cukup? Tuliskan alasan matematismu..."
          aria-label="Pendapat tentang ongkos ojek online Bu Ani"
          className="mt-3 w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs"
        />
        <GroupKirim
          groupId="intro"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />

        {/* Tahukah Kalian? — dokumen hal. 177 (pola diadaptasi ke desain website) */}
        <div className="mt-4 rounded-2xl border border-[var(--ochre-border)] bg-gradient-to-br from-[#FFF6DE] via-[var(--ochre-bg)] to-[#FBE3BB] p-4 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Image
              src="/images/lkpd-l3-tahukah-kid.png"
              alt="Ilustrasi anak penasaran dengan kaca pembesar"
              width={130}
              height={165}
              className="mx-auto h-28 w-auto shrink-0 drop-shadow-sm sm:mx-0 sm:h-32"
            />
            <div className="min-w-0 flex-1">
              <h4 className="font-display text-lg font-extrabold tracking-tight text-[var(--ochre-ink)]">
                Tahukah Kalian?
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">
                {c.introContext.tahukahKalian.text}
              </p>
            </div>
            <figure className="mx-auto shrink-0 sm:mx-0">
              <div
                aria-hidden
                className="rounded-xl border border-slate-700/60 bg-gradient-to-br from-slate-900 via-[#10243a] to-[#0f3a52] px-5 py-3.5 text-center shadow-inner"
              >
                <Terminal className="mx-auto h-4 w-4 text-emerald-400/90" />
                <div className="mt-1 font-mono text-base font-extrabold tracking-[0.28em] text-emerald-300">
                  ALGORITMA
                </div>
                <div className="mt-1.5 space-y-0.5 font-mono text-[8.5px] leading-snug text-slate-300/85">
                  <div>if (x ≥ batas) stop()</div>
                  <div>else lanjut()</div>
                  <div>tanpa batas → crash</div>
                </div>
              </div>
              <figcaption className="mt-1.5 text-right font-mono text-[9px] uppercase tracking-wide text-[var(--ochre-ink)]/80">
                sumber: {c.introContext.tahukahKalian.source}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Ayo Mengingat Kembali — dokumen hal. 178 */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <SectionBadge
          label="Ayo Mengingat Kembali"
          title="Menyatakan Syarat Remedial dalam 3 Cara"
        />
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          {c.recallContext}
        </p>
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          <span className="font-display font-bold">1. </span>
          {c.recallPrompt}
        </p>
        <p className="pl-6 font-serif text-sm italic leading-relaxed text-[var(--ink)]">
          &ldquo;{c.recallStatement}&rdquo;
        </p>
        <textarea
          rows={5}
          value={answers.lks3_recall ?? ""}
          onChange={(e) => setAnswer("lks3_recall", e.target.value)}
          placeholder={
            "Model PtLSV: ...\n1. Notasi interval: ...\n2. Pembentuk himpunan: ...\n3. Garis bilangan: ..."
          }
          aria-label="PtLSV syarat remedial dan 3 cara penyajiannya"
          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed"
        />
        <GroupKirim
          groupId="recall"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Mengamati — dokumen hal. 178–179 (tabel contoh + informasi diperolehi) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mengamati"
          title="Kapan Tanda Pertidaksamaan Berubah Arah?"
        />
        <p className="text-sm font-semibold leading-relaxed text-[var(--ink)]">
          Perhatikan contoh pertidaksamaan serta penyelesaiannya di bawah ini.
          Tuliskan informasi yang kalian peroleh berdasarkan pengamatanmu.
        </p>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full min-w-[48rem] border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--surface-muted)] font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--ink-subtle)]">
                <th colSpan={2} className="border-b-2 border-r border-[var(--border-subtle)] px-3 py-2.5 text-center">
                  Penyelesaian Pertidaksamaan Linear Satu Variabel
                </th>
                <th className="border-b-2 border-[var(--border-subtle)] px-3 py-2.5 text-center">
                  Informasi yang Diperoleh
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {c.observationPatterns.map((p, i) => (
                <tr
                  key={i}
                  className={`align-middle ${i % 2 === 1 ? "bg-[var(--surface-muted)]/50" : "bg-white"}`}
                >
                  <td className="border-r border-[var(--border-subtle)] px-3 py-2.5 text-center font-mono leading-relaxed text-[var(--ink)]">
                    {p.left.split("→").map((line, j) => (
                      <div key={j}>{line.trim()}</div>
                    ))}
                  </td>
                  <td className="border-r border-[var(--border-subtle)] px-3 py-2.5 text-center font-mono leading-relaxed text-[var(--ink)]">
                    {p.right.split("→").map((line, j) => (
                      <div key={j}>{line.trim()}</div>
                    ))}
                  </td>
                  <td className="px-3 py-2">
                    <textarea
                      rows={3}
                      value={answers[`lks3_obs${i + 1}`] ?? ""}
                      onChange={(e) => setAnswer(`lks3_obs${i + 1}`, e.target.value)}
                      placeholder="Tuliskan informasi / pola yang kamu peroleh..."
                      aria-label={`Informasi yang diperolehi untuk baris ${i + 1}`}
                      className="w-full min-w-[13rem] resize-none rounded border border-[var(--border)] bg-white px-2 py-1.5 text-[11px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pernyataan sifat ketidaksamaan — verbatim dokumen hal. 179 */}
        <YesNoChecklist
          title="Menurut pengamatanmu, setujukah kalian dengan pernyataan berikut?"
          items={c.inequalityProperties}
          values={answers}
          onChange={setAnswer}
        />
        <HintLadder
          title="Scaffolding: Mengamati Sifat Pertidaksamaan"
          tiers={OBS_HINTS}
        />
        <GroupKirim
          groupId="observe"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Mencari Tahu — dokumen hal. 179–180 (Timbangan Telur Ana) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <SectionBadge
          label="Ayo Mencari Tahu"
          title="Eksplorasi Timbangan Tradisional: 5 Butir Telur Ana"
        />
        <p className="text-sm font-semibold leading-relaxed text-[var(--ink)]">
          Perhatikan paragraf berikut.
        </p>
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          {c.anaEggsProblem.story}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-3">
            <Image
              src="/images/lkpd-l3-timbangan-250g.png"
              alt="Timbangan tradisional: bandul 250 gram (50g, 100g, 100g) di piringan kiri, 5 butir telur di piringan kanan; sisi telur lebih rendah, artinya telur lebih berat"
              width={535}
              height={284}
              className="mx-auto h-auto w-full max-w-[19rem] select-none"
            />
            <figcaption className="mt-2 text-center font-mono text-[10px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              Bandul 250 g — telur lebih berat
            </figcaption>
          </figure>
          <figure className="rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-3">
            <Image
              src="/images/lkpd-l3-timbangan-260g.png"
              alt="Timbangan tradisional: bandul 260 gram (50g, 100g, 100g ditambah 10g) di piringan kiri, 5 butir telur di piringan kanan; sisi bandul lebih rendah, artinya bandul lebih berat"
              width={505}
              height={257}
              className="mx-auto h-auto w-full max-w-[19rem] select-none"
            />
            <figcaption className="mt-2 text-center font-mono text-[10px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              Bandul 260 g (250 g + 10 g) — bandul lebih berat
            </figcaption>
          </figure>
        </div>
        <p className="text-sm font-semibold leading-relaxed text-[var(--ink)]">
          {c.anaEggsProblem.question}
        </p>
        <textarea
          rows={3}
          value={answers.lks3_eggs ?? ""}
          onChange={(e) => setAnswer("lks3_eggs", e.target.value)}
          placeholder="Tuliskan pertidaksamaan berat 5 butir telur dan perkiraan berat 1 butir telur..."
          aria-label="Jawaban timbangan telur Ana"
          className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs"
        />
        {/* Kutipan penutup dokumen hal. 180 */}
        <figure className="rounded-xl border border-[var(--ochre-border)] bg-[var(--ochre-bg)] px-6 py-4 text-center">
          <Quote
            aria-hidden
            className="mx-auto mb-1.5 h-4 w-4 text-[var(--ochre-ink)] opacity-70"
          />
          <blockquote className="font-display text-sm font-semibold italic leading-snug text-[var(--ochre-ink)]">
            “Banyak hal-hal besar dalam hidup dimulai dari rasa ingin tahu.”
          </blockquote>
        </figure>
        <HintLadder
          title="Scaffolding: Menimbang 5 Butir Telur"
          tiers={EGGS_HINTS}
        />
        <GroupKirim
          groupId="eggs"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Berdiskusi — dokumen hal. 180–181 (Limbah Pabrik & Pabrik Baru) */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-5">
        <SectionBadge
          label="Ayo Berdiskusi"
          title="Aplikasi PtLSV pada Masalah Lingkungan & Perancangan Lahan"
        />

        {/* Nomor 1 — Limbah Cair (dokumen hal. 180) */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 p-4 space-y-3">
          <div className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink)]">
            <span className="font-display text-sm font-bold">1.</span>
            <p>{c.diskusiProblems.limbahPabrik.story}</p>
          </div>

          <div className="space-y-1.5 sm:pl-6">
            <label
              htmlFor="lks3_limbah_a"
              className="block text-xs leading-relaxed text-[var(--ink)]"
            >
              <span className="font-semibold">a.</span> Buatlah bentuk
              pertidaksamaan yang menyatakan durasi pabrik boleh operasi dalam
              sehari.
            </label>
            <textarea
              id="lks3_limbah_a"
              rows={3}
              value={answers.lks3_limbah_a ?? ""}
              onChange={(e) => setAnswer("lks3_limbah_a", e.target.value)}
              placeholder="Tuliskan bentuk pertidaksamaannya..."
              className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed"
            />
          </div>

          <div className="space-y-1.5 sm:pl-6">
            <label
              htmlFor="lks3_limbah_b"
              className="block text-xs leading-relaxed text-[var(--ink)]"
            >
              <span className="font-semibold">b.</span> Tentukan beberapa
              himpunan penyelesaian dari pertidaksamaan yang telah kamu buat
              dan nyatakan himpunan tersebut dalam 3 cara yang berbeda.
            </label>
            <textarea
              id="lks3_limbah_b"
              rows={4}
              value={answers.lks3_limbah_b ?? ""}
              onChange={(e) => setAnswer("lks3_limbah_b", e.target.value)}
              placeholder={
                "1. Notasi interval: ...\n2. Pembentuk himpunan: ...\n3. Garis bilangan: ..."
              }
              className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed"
            />
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="lks3_limbah_jam"
                className="text-xs text-[var(--ink-muted)]"
              >
                Himpunan penyelesaiannya: x ≤
              </label>
              <input
                id="lks3_limbah_jam"
                type="text"
                inputMode="decimal"
                value={answers.lks3_limbah_jam ?? ""}
                onChange={(e) => setAnswer("lks3_limbah_jam", e.target.value)}
                placeholder="angka"
                className="w-20 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 font-mono text-sm"
              />
              <span className="text-xs text-[var(--ink-muted)]">
                jam per hari
              </span>
            </div>
          </div>

          <div className="space-y-1.5 sm:pl-6">
            <label
              htmlFor="lks3_limbah_c"
              className="block text-xs leading-relaxed text-[var(--ink)]"
            >
              <span className="font-semibold">c.</span> Apabila pabrik tersebut
              beroperasi selama 8 jam dalam sehari, apakah berpotensi membuat
              kualitas air menjadi buruk?
            </label>
            <textarea
              id="lks3_limbah_c"
              rows={3}
              value={answers.lks3_limbah_c ?? ""}
              onChange={(e) => setAnswer("lks3_limbah_c", e.target.value)}
              placeholder="Ya / Tidak, karena ..."
              className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed"
            />
          </div>
        </div>

        {/* Nomor 2 — Pabrik Baru (dokumen hal. 180–181) */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 p-4 space-y-3">
          <div className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink)]">
            <span className="font-display text-sm font-bold">2.</span>
            <p>{c.diskusiProblems.pabrikBaru.story}</p>
          </div>

          <div className="space-y-1.5 sm:pl-6">
            <label
              htmlFor="lks3_pabrik_a"
              className="block text-xs leading-relaxed text-[var(--ink)]"
            >
              <span className="font-semibold">a.</span> Tuliskan berbagai
              kemungkinan ukuran panjang dari pabrik baru agar luasnya minimal
              640 m² dengan ukuran lebarnya tetap 20 m.
            </label>
            <textarea
              id="lks3_pabrik_a"
              rows={4}
              value={answers.lks3_pabrik_a ?? ""}
              onChange={(e) => setAnswer("lks3_pabrik_a", e.target.value)}
              placeholder="Misal p = panjang pabrik baru. Kemungkinan ukurannya: ..."
              className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed"
            />
          </div>

          <div className="space-y-1.5 sm:pl-6">
            <label
              htmlFor="lks3_pabrik_b"
              className="block text-xs leading-relaxed text-[var(--ink)]"
            >
              <span className="font-semibold">b.</span> Jika perusahaan
              menginginkan pabrik baru dengan ukuran paling luas yang dapat
              dibangun dari tanah tersebut, berapakah luas yang mungkin?
            </label>
            <textarea
              id="lks3_pabrik_b"
              rows={3}
              value={answers.lks3_pabrik_b ?? ""}
              onChange={(e) => setAnswer("lks3_pabrik_b", e.target.value)}
              placeholder="Tuliskan alasan dan luas yang mungkin..."
              className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs leading-relaxed"
            />
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="lks3_pabrik_luas"
                className="text-xs text-[var(--ink-muted)]"
              >
                Luas terbesar:
              </label>
              <input
                id="lks3_pabrik_luas"
                type="text"
                inputMode="decimal"
                value={answers.lks3_pabrik_luas ?? ""}
                onChange={(e) => setAnswer("lks3_pabrik_luas", e.target.value)}
                placeholder="angka"
                className="w-24 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 font-mono text-sm"
              />
              <span className="text-xs text-[var(--ink-muted)]">m²</span>
            </div>
          </div>
        </div>

        <HintLadder
          title="Scaffolding: Menyelesaikan Masalah Kontekstual"
          tiers={DISKUSI_HINTS}
        />
        <GroupKirim
          groupId="diskusi"
          answers={answers}
          onSubmitGroup={onSubmitGroup}
          sentGroups={sentGroups}
        />
      </section>

      {/* Ayo Menyimpulkan & Ayo Bertanya — dokumen hal. 181 */}
      <ReflectionBlock
        prefix="lks3"
        values={answers}
        onChange={setAnswer}
        footer={
          <GroupKirim
            groupId="reflection"
            answers={answers}
            onSubmitGroup={onSubmitGroup}
            sentGroups={sentGroups}
          />
        }
      />
    </div>
  );
}
