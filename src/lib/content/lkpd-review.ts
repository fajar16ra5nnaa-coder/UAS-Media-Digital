/**
 * Penyusun "tinjauan LKPD lengkap" untuk Panel Guru.
 *
 * Memetakan SETIAP kunci jawaban LKPD (LKS 1–3) menjadi kartu berisi:
 * teks pertanyaan persis seperti yang dilihat siswa, jawaban siswa, kunci /
 * pembahasan, dan status benar / salah / belum diisi / tinjau manual.
 *
 * Modul ini hanya dipakai di sisi Guru — halaman LKPD siswa tetap bersih
 * dari pembahasan & kunci jawaban.
 */
import {
  LKS1_CONTENT,
  LKS2_CONTENT,
  LKS3_CONTENT,
  isAcceptedMathAnswer,
} from "@/lib/content/lkpd-user-content";
import { LKPD_GROUPS, type LksNumber } from "@/lib/content/lkpd-groups";

export type LkpdReviewStatus = "correct" | "wrong" | "empty" | "review";

export interface LkpdReviewItem {
  key: string;
  /** Teks pertanyaan lengkap seperti yang dihadapi siswa. */
  question: string;
  /** Jawaban siswa (sudah diformat ringkas). */
  answer: string;
  /** Kunci jawaban (jika ada). */
  correctAnswer?: string;
  /** Pembahasan / langkah penyelesaian untuk guru. */
  pembahasan: string;
  status: LkpdReviewStatus;
}

export interface LkpdReviewGroup {
  id: string;
  label: string;
  items: LkpdReviewItem[];
}

function asTrimmed(val: unknown): string {
  return typeof val === "string" ? val.trim() : "";
}

/** Ringkas token kode menjadi label manusiawi untuk jawaban singkat. */
function formatAnswer(val: unknown): string {
  const v = asTrimmed(val);
  if (!v) return "(kosong)";
  const map: Record<string, string> = {
    ya: "Ya",
    tidak: "Tidak",
    plsv: "PLSV",
    bukan: "Bukan PLSV",
    benar: "Benar",
    salah: "Salah",
  };
  return map[v.toLowerCase()] ?? v;
}

function stripMarkup(text: string): string {
  return text.replace(/\*/g, "");
}

function verdictFor(isAllCorrect: boolean): string {
  return isAllCorrect ? "benar" : "salah";
}

function normalizeLoose(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/−/g, "-")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/\s+/g, "")
    .replace(/[|:;]/g, "");
}

/** Bandingkan notasi interval secara longgar (spasi, ∞/inf, −/-, pemisah ;/,). */
function intervalMatches(input: string, expected: string): boolean {
  const norm = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/−/g, "-")
      .replace(/∞|infty/g, "inf")
      .replace(/\s+/g, "")
      .replace(/;/g, ",");
  return norm(input) === norm(expected);
}

/** Bandingkan notasi pembentuk himpunan secara longgar. */
function setBuilderMatches(input: string, expected: string): boolean {
  const norm = (s: string) =>
    normalizeLoose(s).replace(/,/g, "");
  return norm(input) === norm(expected);
}

function mathMatches(input: string, accepted: readonly string[]): boolean {
  return isAcceptedMathAnswer(input, accepted);
}

interface RawSpec {
  key: string;
  question: string;
  /** undefined → tinjau manual (tidak ada kunci objektif). */
  grade?: (ans: string) => boolean;
  correctAnswer?: string;
  pembahasan: string;
}

function toItem(
  key: string,
  question: string,
  answers: Record<string, unknown>,
  grade: ((ans: string) => boolean) | undefined,
  correctAnswer: string | undefined,
  pembahasan: string,
): LkpdReviewItem {
  const raw = asTrimmed(answers[key]);
  let status: LkpdReviewStatus;
  if (!raw) status = "empty";
  else if (!grade) status = "review";
  else status = grade(raw) ? "correct" : "wrong";
  return {
    key,
    question,
    answer: formatAnswer(answers[key]),
    correctAnswer,
    pembahasan,
    status,
  };
}

const OPEN_PEMBAHASAN =
  "Tidak ada kunci objektif — jawaban esai/refleksi siswa. Tinjau manual dan berikan umpan balik.";

/* ------------------------------- LKS 1 ---------------------------------- */

function buildLks1(answers: Record<string, unknown>): LkpdReviewGroup[] {
  const c = LKS1_CONTENT;

  const specs: Record<string, RawSpec[]> = {
    intro: [
      {
        key: "lks1_intro",
        question: `${c.introContext.story}\nMenurutmu, apakah Raya bisa membeli album rosie tersebut?`,
        pembahasan: `Model jawaban: ${c.introContext.modelHint}`,
      },
    ],
    recall: c.recallItems.map((r) => ({
      key: r.id,
      question: `${r.label}\nHitunglah: ${r.expression}`,
      grade: (a: string) => mathMatches(a, r.acceptedAnswers),
      correctAnswer: r.canonicalAnswer,
      pembahasan: r.explanation,
    })),
    agreement1: c.agreementGroup1.map((s) => ({
      key: s.id,
      question: `Setujukah kamu?\n“${s.text}”`,
      grade: (a: string) => a.toLowerCase() === s.expected,
      correctAnswer: formatAnswer(s.expected),
      pembahasan: s.explanation,
    })),
    table1: c.openSentenceTable.flatMap((row): RawSpec[] => [
      {
        key: `${row.id}_f`,
        question: `${row.statement}\nTulislah kalimat matematika dari pernyataan tersebut!`,
        grade: (a: string) => mathMatches(a, row.acceptedFormulas),
        correctAnswer: row.expectedFormula,
        pembahasan: `Kalimat matematika: ${row.expectedFormula}. Variabel: ${row.expectedVar}. Contoh kalimat tertutup bernilai benar: “${row.sampleTrue}”; bernilai salah: “${row.sampleFalse}”.`,
      },
      {
        key: `${row.id}_v`,
        question: `${row.statement}\nManakah variabel pada kalimat matematika itu?`,
        grade: (a: string) =>
          a.trim().toLowerCase() === row.expectedVar.toLowerCase(),
        correctAnswer: row.expectedVar,
        pembahasan: `Variabelnya adalah ${row.expectedVar}.`,
      },
      {
        key: `${row.id}_t`,
        question: `${row.statement}\nBerikan satu contoh kalimat tertutup yang bernilai BENAR!`,
        correctAnswer: row.sampleTrue,
        pembahasan: `Contoh benar: “${row.sampleTrue}”.`,
      },
      {
        key: `${row.id}_fc`,
        question: `${row.statement}\nBerikan satu contoh kalimat tertutup yang bernilai SALAH!`,
        correctAnswer: row.sampleFalse,
        pembahasan: `Contoh salah: “${row.sampleFalse}”.`,
      },
    ]),
    agreement2: c.agreementGroup2.map((s) => ({
      key: s.id,
      question: `Setujukah kamu?\n“${s.text}”`,
      grade: (a: string) => a.toLowerCase() === s.expected,
      correctAnswer: formatAnswer(s.expected),
      pembahasan: s.explanation,
    })),
    classify: c.plsvClassifyItems.map((i) => ({
      key: i.id,
      question: `Apakah ${i.expression} termasuk persamaan linear satu variabel (PLSV)?`,
      grade: (a: string) => a.toLowerCase() === (i.isPlsv ? "plsv" : "bukan"),
      correctAnswer: i.isPlsv ? "PLSV" : "Bukan PLSV",
      pembahasan: i.explanation,
    })),
    definition: c.definitionStatements.map((s) => ({
      key: s.id,
      question: `Benar atau salah pernyataan berikut?\n“${s.text}”`,
      grade: (a: string) => a.toLowerCase() === s.expected,
      correctAnswer: formatAnswer(s.expected),
      pembahasan: s.explanation,
    })),
    statements2: c.solutionStatements.map((s) => ({
      key: s.id,
      question: `Setujukah kamu?\n“${s.text}”`,
      grade: (a: string) => a.toLowerCase() === s.expected,
      correctAnswer: formatAnswer(s.expected),
      pembahasan: s.explanation,
    })),
    opinions: [
      {
        key: "lks1_neraca_pendapat1",
        question:
          "Pernahkah kalian melihat neraca setimbang seperti gambar?\nInformasi apa yang kamu peroleh ketika melihat sebuah neraca setimbang?",
        correctAnswer: "Neraca setimbang berarti berat di kedua piringannya sama (setara).",
        pembahasan:
          "Referensi: neraca yang setimbang menunjukkan berat/beban di kedua piringan sama, sehingga benda yang tidak diketahui beratnya dapat dibandingkan dengan bandul-bandul yang diketahui beratnya.",
      },
      {
        key: "lks1_neraca_pendapat2",
        question:
          "Persamaan apakah yang diilustrasikan oleh neraca setimbang berikut?\n(Neraca: 5 bandul di piringan kiri, satu kotak di piringan kanan)",
        correctAnswer: "x = 5",
        pembahasan:
          "Referensi: satu kotak (variabel x) setara dengan 5 bandul, sehingga persamaan yang diilustrasikan adalah x = 5.",
      },
      {
        key: "lks1_neraca_pendapat3",
        question:
          "Menurutmu, bagaimana kita bisa mengetahui berat bola basket pada neraca tersebut?",
        correctAnswer: "2x + 3 = 9 + x  ↔  x = 6",
        pembahasan:
          "Referensi: dari neraca (2 bola + 3 bandul di kiri, 1 bola + 9 bandul di kanan): 2x + 3 = 9 + x ↔ 2x − x = 9 − 3 ↔ x = 6. Berat bola basket = 6 (dalam satuan bandul).",
      },
    ],
    analysis: c.analysisCases.flatMap((ac): RawSpec[] => {
      const lines = ac.groups
        .flatMap((g) => g.lines)
        .map(stripMarkup)
        .join("\n");
      const expected = verdictFor(ac.isAllCorrect);
      return [
        {
          key: `${ac.id}_v`,
          question: `Contoh ${ac.no} Periksa langkah-langkah penyelesaian berikut. Apakah seluruhnya benar?\n${lines}`,
          grade: (a: string) => a.toLowerCase() === expected,
          correctAnswer: ac.isAllCorrect
            ? "Benar (seluruh langkah benar)"
            : "Salah (ada langkah yang keliru)",
          pembahasan: ac.expectedAnswerText,
        },
        {
          key: `${ac.id}_r`,
          question: `Contoh ${ac.no} Alasan / penjelasan atas putusanmu:`,
          correctAnswer: ac.expectedAnswerText,
          pembahasan: ac.expectedAnswerText,
        },
      ];
    }),
    equivalence: c.equivalenceProperties.map((s) => ({
      key: s.id,
      question: `Setujukah kamu?\n“${s.text}”`,
      grade: (a: string) => a.toLowerCase() === s.expected,
      correctAnswer: formatAnswer(s.expected),
      pembahasan: s.explanation,
    })),
    reflection: [
      {
        key: "lks1_kesimpulan",
        question: "Kesimpulan LKS 1 — tuliskan kesimpulanmu tentang PLSV.",
        pembahasan: OPEN_PEMBAHASAN,
      },
      {
        key: "lks1_pertanyaan",
        question: "Pertanyaan siswa (hal yang belum dipahami).",
        pembahasan: OPEN_PEMBAHASAN,
      },
    ],
  };

  return toGroups(1, specs, answers);
}

/* ------------------------------- LKS 2 ---------------------------------- */

function buildLks2(answers: Record<string, unknown>): LkpdReviewGroup[] {
  const c = LKS2_CONTENT;

  const recallErrorLines = c.recallErrorCase.steps
    .map((s) => stripMarkup(s.math))
    .join("\n");

  const specs: Record<string, RawSpec[]> = {
    intro: [
      {
        key: "lks2_intro",
        question: `${c.introContext.story}\nBenarkah Bu Ani telah menyimpan kalung tersebut selama 5 tahun?`,
        correctAnswer: "Tidak benar (t = 2,6 tahun)",
        pembahasan: `Model jawaban: ${c.introContext.feedback}`,
      },
    ],
    recall: [
      ...c.recallClassify.map(
        (i): RawSpec => ({
          key: i.id,
          question: `Apakah ${i.expression} termasuk persamaan linear satu variabel (PLSV)? Sebutkan alasanmu!`,
          grade: (a: string) => a.toLowerCase() === (i.isPlsv ? "plsv" : "bukan"),
          correctAnswer: i.isPlsv ? "PLSV" : "Bukan PLSV",
          pembahasan: i.explanation,
        }),
      ),
      ...c.recallClassify.map(
        (i): RawSpec => ({
          key: `${i.id}_alasan`,
          question: `${i.expression}\nSebutkan alasanmu!`,
          correctAnswer: i.explanation,
          pembahasan: `Referensi alasan: ${i.explanation}`,
        }),
      ),
      {
        key: "l2_err_recall_v",
        question: `${c.recallErrorCase.title}\nApakah seluruh langkah penyelesaian berikut benar?\n${recallErrorLines}`,
        grade: (a: string) =>
          a.toLowerCase() === verdictFor(c.recallErrorCase.isAllCorrect),
        correctAnswer: c.recallErrorCase.isAllCorrect
          ? "Benar"
          : "Salah (ada langkah yang keliru)",
        pembahasan: c.recallErrorCase.expectedAnswerText,
      },
      {
        key: "l2_err_recall_r",
        question: `${c.recallErrorCase.title}\nAlasan / langkah perbaikan atas putusanmu:`,
        correctAnswer: c.recallErrorCase.expectedAnswerText,
        pembahasan: c.recallErrorCase.expectedAnswerText,
      },
    ],
    practice: c.solvePractice.flatMap(
      (sp): RawSpec[] => [
        {
          key: `${sp.id}_tahapan`,
          question: `${sp.equation}\nTuliskan tahapan penyelesaianmu!`,
          correctAnswer: sp.steps,
          pembahasan: `Tahapan: ${sp.steps}`,
        },
        {
          key: sp.id,
          question: `${sp.equation}\nPenyelesaian (nilai variabel):`,
          grade: (a: string) => mathMatches(a, sp.acceptedAnswers),
          correctAnswer: sp.canonicalAnswer,
          pembahasan: sp.steps,
        },
        {
          key: `${sp.id}_bukti`,
          question: `${sp.equation}\nBukti / uji substitusi:`,
          correctAnswer: sp.steps,
          pembahasan: `Uji substitusi: ${sp.steps}`,
        },
      ],
    ),
    audit: c.errorAuditCases.flatMap((ac): RawSpec[] => {
      const lines = ac.steps.map((s) => stripMarkup(s.math)).join("\n");
      const expected = verdictFor(ac.isAllCorrect);
      return [
        {
          key: `${ac.id}_v`,
          question: `${ac.title}\nApakah seluruh langkah penyelesaian berikut benar?\n${lines}`,
          grade: (a: string) => a.toLowerCase() === expected,
          correctAnswer: ac.isAllCorrect
            ? "Benar"
            : "Salah (ada langkah yang keliru)",
          pembahasan: ac.expectedAnswerText,
        },
        {
          key: `${ac.id}_r`,
          question: `${ac.title}\nAlasan / langkah perbaikan atas putusanmu:`,
          correctAnswer: ac.expectedAnswerText,
          pembahasan: ac.expectedAnswerText,
        },
      ];
    }),
    diskusi: [
      {
        key: "lks2_jjg_x",
        question: `${c.contextualDiskusi.jajargenjang.prompt}`,
        grade: (a: string) =>
          mathMatches(a, c.contextualDiskusi.jajargenjang.acceptedX),
        correctAnswer: "x = 6 cm",
        pembahasan: c.contextualDiskusi.jajargenjang.feedback,
      },
      {
        key: "lks2_jjg_work",
        question:
          "Tuliskan persamaan linear satu variabel dari soal jajargenjang di atas beserta langkah penyelesaianmu!",
        correctAnswer: "16 × 2x = 192  ↔  x = 6",
        pembahasan: c.contextualDiskusi.jajargenjang.feedback,
      },
      {
        key: "lks2_sampah_k",
        question: `${c.contextualDiskusi.bankSampah.prompt}`,
        grade: (a: string) =>
          mathMatches(a, c.contextualDiskusi.bankSampah.acceptedKeluarga),
        correctAnswer: "44 keluarga",
        pembahasan: c.contextualDiskusi.bankSampah.feedback,
      },
      {
        key: "lks2_sampah_work",
        question:
          "Tuliskan persamaan linear satu variabel dari soal Bank Sampah Lestari di atas beserta langkah penyelesaianmu!",
        correctAnswer: "5k + (1/3) × 330 = 330  ↔  k = 44",
        pembahasan: c.contextualDiskusi.bankSampah.feedback,
      },
    ],
    observe: [
      {
        key: "lks2_observe_diff",
        question: c.observe.diffQuestion1,
        correctAnswer: c.observe.diffAnswer,
        pembahasan: c.observe.diffAnswer,
      },
      {
        key: "lks2_hp_diff",
        question: c.observe.diffQuestion2,
        correctAnswer: c.observe.diffAnswer,
        pembahasan: c.observe.diffAnswer,
      },
      ...c.observe.statements.map(
        (s): RawSpec => ({
          key: s.id,
          question: `Setujukah kamu?\n“${s.text}”`,
          grade: (a: string) => a.toLowerCase() === s.expected,
          correctAnswer: formatAnswer(s.expected),
          pembahasan: s.explanation,
        }),
      ),
    ],
    alif: [
      ...c.alifMatching.map(
        (row): RawSpec => ({
          key: row.id,
          question: `Alif menganggap dirinya berhasil/gagal melewati ujian matematika jika nilainya ...\n${row.sentence}\nPilih bentuk PtLSV yang tepat!`,
          grade: (a: string) =>
            a.trim().toLowerCase() === row.expectedSymbol.toLowerCase(),
          correctAnswer: row.expectedSymbol,
          pembahasan: `Kunci: ${row.expectedSymbol} · HP ${row.hp}`,
        }),
      ),
      ...c.alifMatching.map(
        (row): RawSpec => ({
          key: `${row.id}_hp`,
          question: `${row.sentence}\nTentukan himpunan penyelesaiannya!`,
          correctAnswer: row.hp,
          pembahasan: `Kunci: HP ${row.hp}`,
        }),
      ),
      ...c.inequalitySignChecks.map((s) => ({
        key: s.id,
        question: `Menurut pengamatanmu, setujukah kalian dengan pernyataan berikut?\n“${s.text}”`,
        grade: (a: string) => a.toLowerCase() === s.expected.toLowerCase(),
        correctAnswer: formatAnswer(s.expected),
        pembahasan: s.explanation,
      })),
    ],
    intervaldiff: [
      {
        key: "lks2_interval_diff",
        question: c.intervalDiffPrompt,
        correctAnswer: c.intervalDiffAnswer,
        pembahasan: c.intervalDiffAnswer,
      },
    ],
    representations: c.representationPractice.flatMap((rep): RawSpec[] => [
      {
        key: `${rep.id}_hp`,
        question: `${rep.inequality} — Tentukan himpunan penyelesaiannya!`,
        correctAnswer: rep.sampleHp,
        pembahasan: `Tinjau manual — model jawaban HP: ${rep.sampleHp}. Terima bentuk lain yang benar (anggota sesuai batas; batas ikut/tidak ikut sesuai tanda).`,
      },
      {
        key: `${rep.id}_int`,
        question: `${rep.inequality} — Sajikan himpunan penyelesaian dalam Notasi Interval!`,
        grade: (a: string) => intervalMatches(a, rep.expectedInterval),
        correctAnswer: rep.expectedInterval,
        pembahasan: `Kunci: ${rep.expectedInterval} · HP ${rep.sampleHp}`,
      },
      {
        key: `${rep.id}_set`,
        question: `${rep.inequality} — Sajikan himpunan penyelesaian dalam Notasi Pembentuk Himpunan!`,
        grade: (a: string) => setBuilderMatches(a, rep.expectedSetBuilder),
        correctAnswer: rep.expectedSetBuilder,
        pembahasan: `Kunci: ${rep.expectedSetBuilder} · HP ${rep.sampleHp}`,
      },
      {
        key: `${rep.id}_nb_dot`,
        question: `${rep.inequality} — Garis bilangan: jenis titik pada batas ${rep.boundaryLabel}?`,
        grade: (a: string) =>
          a.trim() === (rep.op === ">=" || rep.op === "<=" ? "filled" : "open"),
        correctAnswer:
          rep.op === ">=" || rep.op === "<="
            ? "Titik penuh (●, batas termasuk)"
            : "Titik kosong (○, batas tidak termasuk)",
        pembahasan: `Tanda ${rep.inequality.split(" ")[1]} ${
          rep.op === ">=" || rep.op === "<="
            ? "memakai titik PENUH (●) karena batas termasuk"
            : "memakai titik KOSONG (○) karena batas tidak termasuk"
        }.`,
      },
      {
        key: `${rep.id}_nb_dir`,
        question: `${rep.inequality} — Garis bilangan: arah daerah penyelesaian?`,
        grade: (a: string) =>
          a.trim() === (rep.op === ">=" || rep.op === ">" ? "right" : "left"),
        correctAnswer:
          rep.op === ">=" || rep.op === ">" ? "Ke kanan →" : "← Ke kiri",
        pembahasan: `Arah panah mengikuti tanda: > dan ≥ mengarah ke kanan, < dan ≤ mengarah ke kiri.`,
      },
    ]),
    geometry: [
      {
        key: "lks2_ptlsv_example",
        question: c.ptlsvExamplePrompt,
        correctAnswer: c.ptlsvExampleAnswer,
        pembahasan: c.ptlsvExampleAnswer,
      },
      {
        key: "lks2_arctic",
        question: `${c.arcticAndGeometry.arcticStory}\nTulislah PtLSV yang terbentuk dari situasi di atas!`,
        correctAnswer: "L ≤ 230.000 · L < 55.000 · V ≤ 225.000",
        pembahasan: c.arcticAndGeometry.arcticFeedback,
      },
      {
        key: "lks2_tri",
        question: `${c.arcticAndGeometry.trianglePrompt}\nTulislah PtLSV dan selesaikan!`,
        correctAnswer: c.arcticAndGeometry.triangleAnswer,
        pembahasan: c.arcticAndGeometry.triangleAnswer,
      },
      {
        key: "lks2_perim",
        question: `${c.arcticAndGeometry.perimeterPrompt}\nTulislah PtLSV dan selesaikan!`,
        correctAnswer: c.arcticAndGeometry.perimeterAnswer,
        pembahasan: c.arcticAndGeometry.perimeterAnswer,
      },
    ],
    reflection: [
      {
        key: "lks2_kesimpulan",
        question: "Kesimpulan LKS 2 — tuliskan kesimpulanmu.",
        pembahasan: OPEN_PEMBAHASAN,
      },
      {
        key: "lks2_pertanyaan",
        question: "Pertanyaan siswa (hal yang belum dipahami).",
        pembahasan: OPEN_PEMBAHASAN,
      },
    ],
  };

  return toGroups(2, specs, answers);
}

/* ------------------------------- LKS 3 ---------------------------------- */

function buildLks3(answers: Record<string, unknown>): LkpdReviewGroup[] {
  const c = LKS3_CONTENT;

  const specs: Record<string, RawSpec[]> = {
    intro: [
      {
        key: "lks3_intro",
        question: `${c.introContext.story}\nMenurutmu, apakah Rp50.000 cukup untuk membayar tarif ojek online itu?`,
        correctAnswer: "Cukup (biaya < Rp48.000)",
        pembahasan: `Model jawaban: ${c.introContext.feedback}`,
      },
    ],
    recall: [
      {
        key: "lks3_recall",
        question: `1. ${c.recallPrompt}\n“${c.recallStatement}”`,
        correctAnswer: "x ≤ 75",
        pembahasan: `Model jawaban: ${c.recallFeedback}`,
      },
    ],
    observe: [
      ...c.observationPatterns.map((p, i) => ({
        key: `lks3_obs${i + 1}`,
        question: `Baris ${i + 1} — Tuliskan informasi yang kamu peroleh dari pengamatanmu:\n${p.left}\n${p.right}`,
        correctAnswer: p.signChanged
          ? "Operasi perkalian/pembagian dengan bilangan NEGATIF pada kedua ruas MEMBALIK arah tanda pertidaksamaan."
          : "Operasi penjumlahan/pengurangan, serta perkalian/pembagian dengan bilangan POSITIF pada kedua ruas, TIDAK mengubah arah tanda pertidaksamaan.",
        pembahasan: p.signChanged
          ? "Amati hasilnya: −7k < 14 → k > −2 dan −1/4 m < 12 → m > −48. Tanda berubah arah karena kedua ruas dibagi/dikali bilangan negatif."
          : "Amati hasilnya: menambah/mengurangi (atau mengalikan/membagi dengan bilangan positif) kedua ruas dengan bilangan yang sama TIDAK mengubah arah tanda.",
      })),
      ...c.inequalityProperties.map((s) => ({
        key: s.id,
        question: `Menurut pengamatanmu, setujukah kalian dengan pernyataan berikut?\n“${s.text}”`,
        grade: (a: string) => a.toLowerCase() === s.expected.toLowerCase(),
        correctAnswer: formatAnswer(s.expected),
        pembahasan: s.explanation,
      })),
    ],
    eggs: [
      {
        key: "lks3_eggs",
        question: `${c.anaEggsProblem.story}\n${c.anaEggsProblem.question}`,
        correctAnswer: "250 < T < 260 gram (50 < t < 52 gram per butir)",
        pembahasan: `Model jawaban: ${c.anaEggsProblem.feedback}`,
      },
    ],
    diskusi: [
      {
        key: "lks3_limbah_a",
        question:
          "1a. Buatlah bentuk pertidaksamaan yang menyatakan durasi pabrik boleh operasi dalam sehari.",
        correctAnswer:
          "Misal x = jam operasi per hari dalam 5 hari kerja → 5(2 + 16x) ≤ 410  ↔  2 + 16x ≤ 82",
        pembahasan: c.diskusiProblems.limbahPabrik.feedback,
      },
      {
        key: "lks3_limbah_b",
        question:
          "1b. Tentukan beberapa himpunan penyelesaian dari pertidaksamaan yang telah kamu buat dan nyatakan himpunan tersebut dalam 3 cara yang berbeda.",
        correctAnswer:
          "x ≤ 5 — Notasi interval: (−∞, 5]; Pembentuk himpunan: {x | x ≤ 5}; Garis bilangan: titik penuh di 5, arsir ke kiri",
        pembahasan: c.diskusiProblems.limbahPabrik.feedback,
      },
      {
        key: "lks3_limbah_jam",
        question:
          "1b. Himpunan penyelesaian: x ≤ berapa jam per hari?",
        grade: (a: string) =>
          mathMatches(a, c.diskusiProblems.limbahPabrik.acceptedMaxHours),
        correctAnswer: "x ≤ 5 jam per hari",
        pembahasan: c.diskusiProblems.limbahPabrik.feedback,
      },
      {
        key: "lks3_limbah_c",
        question:
          "1c. Apabila pabrik tersebut beroperasi selama 8 jam dalam sehari, apakah berpotensi membuat kualitas air menjadi buruk?",
        correctAnswer:
          "Ya. 8 > 5 jam, sehingga limbah melebihi 410 liter dalam lima hari kerja dan kualitas air berpotensi menjadi buruk.",
        pembahasan: c.diskusiProblems.limbahPabrik.feedback,
      },
      {
        key: "lks3_pabrik_a",
        question:
          "2a. Tuliskan berbagai kemungkinan ukuran panjang dari pabrik baru agar luasnya minimal 640 m² dengan ukuran lebarnya tetap 20 m.",
        correctAnswer:
          "Misal p = panjang pabrik → 20p ≥ 640 ↔ p ≥ 32, dan p ≤ 40 (lahan) → 32 ≤ p ≤ 40 (misal p = 32, 34, 36, 38, 40 m)",
        pembahasan: c.diskusiProblems.pabrikBaru.feedback,
      },
      {
        key: "lks3_pabrik_b",
        question:
          "2b. Jika perusahaan menginginkan pabrik baru dengan ukuran paling luas yang dapat dibangun dari tanah tersebut, berapakah luas yang mungkin?",
        correctAnswer: "Luas terbesar 40 m × 20 m = 800 m²",
        pembahasan: c.diskusiProblems.pabrikBaru.feedback,
      },
      {
        key: "lks3_pabrik_luas",
        question:
          "2b. Berapa luas terbesar pabrik baru yang dapat dibangun? (angka)",
        grade: (a: string) =>
          mathMatches(a, c.diskusiProblems.pabrikBaru.acceptedMaxArea),
        correctAnswer: "800 m²",
        pembahasan: c.diskusiProblems.pabrikBaru.feedback,
      },
    ],
    reflection: [
      {
        key: "lks3_kesimpulan",
        question: "Kesimpulan LKS 3 — tuliskan kesimpulanmu.",
        pembahasan: OPEN_PEMBAHASAN,
      },
      {
        key: "lks3_pertanyaan",
        question: "Pertanyaan siswa (hal yang belum dipahami).",
        pembahasan: OPEN_PEMBAHASAN,
      },
    ],
  };

  return toGroups(3, specs, answers);
}

/* ------------------------------ Perakitan ------------------------------- */

function toGroups(
  lks: LksNumber,
  specs: Record<string, RawSpec[]>,
  answers: Record<string, unknown>,
): LkpdReviewGroup[] {
  return LKPD_GROUPS[lks].map((g) => ({
    id: g.id,
    label: g.label,
    items: (specs[g.id] ?? []).map((s) =>
      toItem(s.key, s.question, answers, s.grade, s.correctAnswer, s.pembahasan),
    ),
  }));
}

/** Bangun tinjauan lengkap satu LKS untuk jawaban siswa tertentu. */
export function buildLkpdReview(
  lks: LksNumber,
  rawAnswers: Record<string, unknown> | null | undefined,
): LkpdReviewGroup[] {
  const answers = rawAnswers ?? {};
  if (lks === 1) return buildLks1(answers);
  if (lks === 2) return buildLks2(answers);
  return buildLks3(answers);
}

/** Hitung ringkasan status benar/salah/kosong/tinjau pada satu LKS. */
export function countReviewStatus(groups: LkpdReviewGroup[]): {
  correct: number;
  wrong: number;
  empty: number;
  review: number;
  total: number;
} {
  const tally = { correct: 0, wrong: 0, empty: 0, review: 0, total: 0 };
  for (const g of groups) {
    for (const item of g.items) {
      tally[item.status] += 1;
      tally.total += 1;
    }
  }
  return tally;
}
