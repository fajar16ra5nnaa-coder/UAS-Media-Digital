/**
 * Registry grup isian LKPD.
 *
 * Setiap grup = satu tombol "Kirim" di halaman LKPD. Grup hanya boleh dikirim
 * saat semua keys terisi, dan tombol "Kumpulkan" di akhir halaman hanya aktif
 * ketika seluruh grup sudah terkirim.
 *
 * PENTING: registry ini hanya menyimpan daftar kunci isian — tidak memuat
 * kunci jawaban maupun penilaian benar/salah. Penilaian dilakukan Guru melalui
 * Panel Guru.
 */
import {
  LKS1_CONTENT,
  LKS2_CONTENT,
  LKS3_CONTENT,
} from "@/lib/content/lkpd-user-content";

export type LksNumber = 1 | 2 | 3;

export type LksGroupDef = { id: string; label: string; keys: string[] };

const LKS1_RECALL_KEYS = ["r1a", "r1b", "r2a", "r2b"];

const LKS1_TABLE_KEYS = LKS1_CONTENT.openSentenceTable.flatMap((r) => [
  `${r.id}_f`,
  `${r.id}_v`,
  `${r.id}_t`,
  `${r.id}_fc`,
]);

const LKS1_OPINION_KEYS = [
  "lks1_neraca_pendapat1",
  "lks1_neraca_pendapat2",
  "lks1_neraca_pendapat3",
];

const LKS1_ANALYSIS_KEYS = LKS1_CONTENT.analysisCases.flatMap((c) => [
  `${c.id}_v`,
  `${c.id}_r`,
]);

const LKS2_ERROR_KEYS = LKS2_CONTENT.errorAuditCases.flatMap((c) => [
  `${c.id}_v`,
  `${c.id}_r`,
]);

const LKS2_REP_KEYS = LKS2_CONTENT.representationPractice.flatMap((r) => [
  `${r.id}_int`,
  `${r.id}_set`,
]);

export const LKPD_GROUPS: Record<LksNumber, LksGroupDef[]> = {
  1: [
    { id: "intro", label: "Pengantar", keys: ["lks1_intro"] },
    { id: "recall", label: "Ayo Mengingat Kembali", keys: LKS1_RECALL_KEYS },
    {
      id: "agreement1",
      label: "Apakah kalian setuju?",
      keys: [...LKS1_CONTENT.agreementGroup1.map((s) => s.id)],
    },
    {
      id: "table1",
      label: "Tabel Kalimat Matematika",
      keys: LKS1_TABLE_KEYS,
    },
    {
      id: "agreement2",
      label: "Apakah kalian setuju?",
      keys: [...LKS1_CONTENT.agreementGroup2.map((s) => s.id)],
    },
    {
      id: "classify",
      label: "PLSV atau Bukan",
      keys: [...LKS1_CONTENT.plsvClassifyItems.map((i) => i.id)],
    },
    {
      id: "definition",
      label: "Pendapat Benar/Salah",
      keys: [...LKS1_CONTENT.definitionStatements.map((s) => s.id)],
    },
    {
      id: "statements2",
      label: "Pernyataan Penyelesaian",
      keys: [...LKS1_CONTENT.solutionStatements.map((s) => s.id)],
    },
    { id: "opinions", label: "Pendapat Neraca", keys: LKS1_OPINION_KEYS },
    { id: "analysis", label: "Analisis Langkah", keys: LKS1_ANALYSIS_KEYS },
    {
      id: "equivalence",
      label: "Sifat Kesetaraan",
      keys: [...LKS1_CONTENT.equivalenceProperties.map((s) => s.id)],
    },
    {
      id: "reflection",
      label: "Kesimpulan",
      keys: ["lks1_kesimpulan", "lks1_pertanyaan"],
    },
  ],
  2: [
    { id: "intro", label: "Pengantar", keys: ["lks2_intro"] },
    {
      id: "recall",
      label: "Ayo Mengingat Kembali",
      keys: [
        ...LKS2_CONTENT.recallClassify.map((i) => i.id),
        "l2_err_recall_v",
        "l2_err_recall_r",
      ],
    },
    {
      id: "practice",
      label: "Mencari Tahu PLSV",
      keys: [...LKS2_CONTENT.solvePractice.map((s) => s.id)],
    },
    { id: "audit", label: "Audit Kesalahan", keys: LKS2_ERROR_KEYS },
    {
      id: "diskusi",
      label: "Ayo Berdiskusi",
      keys: ["lks2_jjg_x", "lks2_jjg_work", "lks2_sampah_k"],
    },
    {
      id: "alif",
      label: "Pasangkan Pernyataan Alif",
      keys: [...LKS2_CONTENT.alifMatching.map((r) => r.id)],
    },
    {
      id: "signs",
      label: "Tanda Pertidaksamaan",
      keys: [...LKS2_CONTENT.inequalitySignChecks.map((s) => s.id)],
    },
    { id: "representations", label: "3 Cara Penyajian HP", keys: LKS2_REP_KEYS },
    {
      id: "geometry",
      label: "Konteks Arktik & Geometri",
      keys: ["lks2_arctic", "lks2_tri", "lks2_perim"],
    },
    {
      id: "reflection",
      label: "Kesimpulan",
      keys: ["lks2_kesimpulan", "lks2_pertanyaan"],
    },
  ],
  3: [
    { id: "intro", label: "Pengantar", keys: ["lks3_intro"] },
    { id: "recall", label: "Ayo Mengingat Kembali", keys: ["lks3_recall"] },
    {
      id: "properties",
      label: "Sifat Pertidaksamaan",
      keys: [...LKS3_CONTENT.inequalityProperties.map((s) => s.id)],
    },
    { id: "eggs", label: "Timbangan Telur Ana", keys: ["lks3_eggs"] },
    {
      id: "limbah",
      label: "Ayo Berdiskusi: Limbah Pabrik",
      keys: ["lks3_limbah_jam", "lks3_limbah_work"],
    },
    {
      id: "pabrik",
      label: "Ayo Berdiskusi: Pabrik Baru",
      keys: ["lks3_pabrik_luas", "lks3_pabrik_work"],
    },
    {
      id: "reflection",
      label: "Kesimpulan",
      keys: ["lks3_kesimpulan", "lks3_pertanyaan"],
    },
  ],
};

/** Kumpulan kunci isian milik satu grup. */
export function groupKeys(lks: LksNumber, groupId: string): string[] {
  return LKPD_GROUPS[lks].find((g) => g.id === groupId)?.keys ?? [];
}

/** Cari grup pemilik sebuah kunci isian (dipakai untuk membatalkan status terkirim). */
export function groupOfKey(
  lks: LksNumber,
  key: string
): LksGroupDef | undefined {
  return LKPD_GROUPS[lks].find((g) => g.keys.includes(key));
}

/** Semua grup pada satu LKS sudah ditandai terkirim. */
export function allGroupsSent(
  lks: LksNumber,
  sent: Record<string, boolean>
): boolean {
  return LKPD_GROUPS[lks].every((g) => Boolean(sent[g.id]));
}

/** Semua isian pada satu LKS sudah terisi (tanpa spasi kosong). */
export function allKeysFilled(
  lks: LksNumber,
  answers: Record<string, string>
): boolean {
  return LKPD_GROUPS[lks].every((g) =>
    g.keys.every((k) => (answers[k] ?? "").trim().length > 0)
  );
}
