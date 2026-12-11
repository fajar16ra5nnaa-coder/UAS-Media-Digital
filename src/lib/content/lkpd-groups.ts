/**
 * Registry grup isian LKPD.
 *
 * Setiap grup = satu tombol "Simpan Jawaban" di halaman LKPD. Grup hanya boleh disimpan
 * saat semua keys terisi, dan tombol "Kumpulkan" di akhir halaman hanya aktif
 * ketika seluruh grup sudah disimpan.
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

const OPINION_KEYS = [
  "lks1_neraca_pendapat1",
  "lks1_neraca_pendapat2",
  "lks1_neraca_pendapat3",
];

const LKS1_RECALL_KEYS = ["r1a", "r1b", "r2a", "r2b"];

const LKS1_TABLE_KEYS = LKS1_CONTENT.openSentenceTable.flatMap((r) => [
  `${r.id}_f`,
  `${r.id}_v`,
  `${r.id}_t`,
  `${r.id}_fc`,
]);

const LKS1_ANALYSIS_KEYS = LKS1_CONTENT.analysisCases.flatMap((c) => [
  `${c.id}_v`,
  `${c.id}_r`,
]);

const LKS2_ERROR_KEYS = LKS2_CONTENT.errorAuditCases.flatMap((c) => [
  `${c.id}_v`,
  `${c.id}_r`,
]);

const LKS2_REP_KEYS = LKS2_CONTENT.representationPractice.flatMap((r) => [
  `${r.id}_hp`,
  `${r.id}_int`,
  `${r.id}_set`,
  `${r.id}_nb_dot`,
  `${r.id}_nb_dir`,
]);

const LKS2_OBSERVE_KEYS = [
  "lks2_observe_diff",
  "lks2_hp_diff",
  ...LKS2_CONTENT.observe.statements.map((s) => s.id),
];

const LKS2_ALIF_HP_KEYS = LKS2_CONTENT.alifMatching.map((r) => `${r.id}_hp`);

const LKS3_OBSERVE_KEYS = Array.from(
  { length: LKS3_CONTENT.observationPatterns.length },
  (_, i) => `lks3_obs${i + 1}`,
);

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
    { id: "opinions", label: "Pendapat Neraca", keys: OPINION_KEYS },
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
        ...LKS2_CONTENT.recallClassify.map((i) => `${i.id}_alasan`),
        "l2_err_recall_v",
        "l2_err_recall_r",
      ],
    },
    {
      id: "practice",
      label: "Mencari Tahu PLSV",
      keys: [
        ...LKS2_CONTENT.solvePractice.flatMap((s) => [
          `${s.id}_tahapan`,
          s.id,
          `${s.id}_bukti`,
        ]),
      ],
    },
    { id: "audit", label: "Audit Kesalahan", keys: LKS2_ERROR_KEYS },
    {
      id: "diskusi",
      label: "Ayo Berdiskusi",
      keys: ["lks2_jjg_x", "lks2_jjg_work", "lks2_sampah_k", "lks2_sampah_work"],
    },
    {
      id: "observe",
      label: "Ayo Mengamati · PLSV & PtLSV",
      keys: LKS2_OBSERVE_KEYS,
    },
    {
      id: "alif",
      label: "Pasangkan Pernyataan Alif, Tentukan HP & Pernyataan Tanda",
      keys: [
        ...LKS2_CONTENT.alifMatching.map((r) => r.id),
        ...LKS2_ALIF_HP_KEYS,
        ...LKS2_CONTENT.inequalitySignChecks.map((s) => s.id),
      ],
    },
    {
      id: "intervaldiff",
      label: "Perbedaan Tabel 3 Cara Penyajian",
      keys: ["lks2_interval_diff"],
    },
    {
      id: "representations",
      label: "3 Cara Penyajian HP",
      keys: LKS2_REP_KEYS,
    },
    {
      id: "geometry",
      label: "Ayo Berdiskusi (PtLSV)",
      keys: ["lks2_ptlsv_example", "lks2_arctic", "lks2_tri", "lks2_perim"],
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
      id: "observe",
      label: "Ayo Mengamati (Sifat Pertidaksamaan)",
      keys: [
        ...LKS3_OBSERVE_KEYS,
        ...LKS3_CONTENT.inequalityProperties.map((s) => s.id),
      ],
    },
    { id: "eggs", label: "Timbangan Telur Ana", keys: ["lks3_eggs"] },
    {
      id: "diskusi",
      label: "Ayo Berdiskusi (Limbah Pabrik & Pabrik Baru)",
      keys: [
        "lks3_limbah_a",
        "lks3_limbah_b",
        "lks3_limbah_jam",
        "lks3_limbah_c",
        "lks3_pabrik_a",
        "lks3_pabrik_b",
        "lks3_pabrik_luas",
      ],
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

/** Cari grup pemilik sebuah kunci isian (dipakai untuk membatalkan status tersimpan). */
export function groupOfKey(
  lks: LksNumber,
  key: string,
): LksGroupDef | undefined {
  return LKPD_GROUPS[lks].find((g) => g.keys.includes(key));
}

/** Semua grup pada satu LKS sudah ditandai tersimpan. */
export function allGroupsSent(
  lks: LksNumber,
  sent: Record<string, boolean>,
): boolean {
  return LKPD_GROUPS[lks].every((g) => Boolean(sent[g.id]));
}

/** Semua isian pada satu LKS sudah terisi (tanpa spasi kosong). */
export function allKeysFilled(
  lks: LksNumber,
  answers: Record<string, string>,
): boolean {
  return LKPD_GROUPS[lks].every((g) =>
    g.keys.every((k) => (answers[k] ?? "").trim().length > 0),
  );
}

/**
 * Label manusiawi untuk setiap kunci isian — dipakai Panel Guru agar Guru
 * membaca jawaban siswa per pertanyaan, bukan sekadar kode kunci.
 */
const OPINION_LABELS = [
  "Pendapat 1 · Mengetahui berat bola basket",
  "Pendapat 2 · Makna himpunan penyelesaian {6}",
  "Pendapat 3 · Mengetahui berat satu benda",
];

const TABLE_SUFFIX: Record<string, string> = {
  _f: "Kalimat matematika",
  _v: "Variabel",
  _t: "Contoh bernilai benar",
  _fc: "Contoh bernilai salah",
};

const REPRESENTATION_SUFFIX: Record<string, string> = {
  _int: "Notasi interval",
  _set: "Pembentuk himpunan",
};

function buildLks1Labels(): Record<string, string> {
  const map: Record<string, string> = {
    lks1_intro: "Pendapat awal (Pengantar)",
  };
  for (const r of LKS1_CONTENT.recallItems) {
    map[r.id] = `${r.label} — ${r.expression}`;
  }
  for (const s of LKS1_CONTENT.agreementGroup1) {
    map[s.id] = `Setuju? ${s.text}`;
  }
  for (const row of LKS1_CONTENT.openSentenceTable) {
    for (const [suffix, label] of Object.entries(TABLE_SUFFIX)) {
      map[`${row.id}${suffix}`] = `${row.statement} — ${label}`;
    }
  }
  for (const s of LKS1_CONTENT.agreementGroup2) {
    map[s.id] = `Setuju? ${s.text}`;
  }
  for (const i of LKS1_CONTENT.plsvClassifyItems) {
    map[i.id] = `Termasuk PLSV atau bukan? ${i.expression}`;
  }
  for (const s of LKS1_CONTENT.definitionStatements) {
    map[s.id] = `Benar/salah? ${s.text}`;
  }
  for (const s of LKS1_CONTENT.solutionStatements) {
    map[s.id] = `Setuju? ${s.text}`;
  }
  OPINION_KEYS.forEach((k, idx) => {
    map[k] = OPINION_LABELS[idx] ?? k;
  });
  for (const c of LKS1_CONTENT.analysisCases) {
    map[`${c.id}_v`] = `${c.no} Putusan (benar/salah)`;
    map[`${c.id}_r`] = `${c.no} Alasan`;
  }
  for (const s of LKS1_CONTENT.equivalenceProperties) {
    map[s.id] = `Setuju? ${s.text}`;
  }
  map.lks1_kesimpulan = "Kesimpulan LKS 1";
  map.lks1_pertanyaan = "Pertanyaan siswa";
  return map;
}

function buildLks2Labels(): Record<string, string> {
  const map: Record<string, string> = {
    lks2_intro: "Pendapat (Pengantar)",
    l2_err_recall_v: "Putusan audit langkah (benar/salah)",
    l2_err_recall_r: "Alasan audit langkah",
    lks2_jjg_x: "Nilai x (jajargenjang)",
    lks2_jjg_work: "Persamaan PLSV jajargenjang",
    lks2_sampah_k: "Banyak keluarga (bank sampah)",
    lks2_sampah_work: "Persamaan PLSV bank sampah",
    lks2_arctic: "PtLSV es abadi Kutub Utara",
    lks2_tri: "PtLSV segitiga",
    lks2_perim: "PtLSV keliling bangun",
    lks2_kesimpulan: "Kesimpulan LKS 2",
    lks2_pertanyaan: "Pertanyaan siswa",
    lks2_observe_diff:
      "Perbedaan persamaan & pertidaksamaan linear satu variabel",
    lks2_hp_diff:
      "Perbedaan himpunan penyelesaian PLSV & PtLSV",
    lks2_interval_diff: "Perbedaan tabel 3 cara penyajian HP",
    lks2_ptlsv_example: "Satu contoh PtLSV beserta himpunan penyelesaiannya",
  };
  for (const s of LKS2_CONTENT.observe.statements) {
    map[s.id] = `Setuju? ${s.text}`;
  }
  for (const i of LKS2_CONTENT.recallClassify) {
    map[i.id] = `Termasuk PLSV atau bukan? ${i.expression}`;
    map[`${i.id}_alasan`] = `Alasan: ${i.expression}`;
  }
  for (const sp of LKS2_CONTENT.solvePractice) {
    map[sp.id] = `Nilai variabel: ${sp.equation}`;
    map[`${sp.id}_tahapan`] = `Tahapan penyelesaian: ${sp.equation}`;
    map[`${sp.id}_bukti`] = `Bukti / uji substitusi: ${sp.equation}`;
  }
  for (const c of LKS2_CONTENT.errorAuditCases) {
    map[`${c.id}_v`] = `${c.title} — Putusan (benar/salah)`;
    map[`${c.id}_r`] = `${c.title} — Alasan`;
  }
  for (const row of LKS2_CONTENT.alifMatching) {
    map[row.id] = `Simbol PtLSV: ${row.sentence}`;
    map[`${row.id}_hp`] = `Himpunan Penyelesaian: ${row.sentence}`;
  }
  for (const s of LKS2_CONTENT.inequalitySignChecks) {
    map[s.id] = `Setuju? ${s.text}`;
  }
  for (const rep of LKS2_CONTENT.representationPractice) {
    map[`${rep.id}_hp`] = `${rep.inequality} — Himpunan Penyelesaian`;
    map[`${rep.id}_int`] = `${rep.inequality} — Notasi interval`;
    map[`${rep.id}_set`] = `${rep.inequality} — Pembentuk himpunan`;
    map[`${rep.id}_nb_dot`] = `${rep.inequality} — Garis bilangan: jenis titik`;
    map[`${rep.id}_nb_dir`] = `${rep.inequality} — Garis bilangan: arah daerah`;
  }
  return map;
}

function buildLks3Labels(): Record<string, string> {
  const map: Record<string, string> = {
    lks3_intro: "Pendapat (Pengantar)",
    lks3_recall: "PtLSV & 3 cara penyajian HP",
    lks3_eggs: "PtLSV timbangan telur Ana",
    lks3_limbah_a: "1a — Bentuk PtLSV limbah cair",
    lks3_limbah_b: "1b — Himpunan penyelesaian 3 cara (limbah)",
    lks3_limbah_jam: "1b — Maksimal jam operasi per hari",
    lks3_limbah_c: "1c — 8 jam/hari, berpotensi buruk?",
    lks3_pabrik_a: "2a — Kemungkinan panjang pabrik (luas ≥ 640 m²)",
    lks3_pabrik_b: "2b — Alasan & luas terbesar pabrik baru",
    lks3_pabrik_luas: "2b — Luas terbesar (angka)",
    lks3_kesimpulan: "Kesimpulan LKS 3",
    lks3_pertanyaan: "Pertanyaan siswa",
  };
  LKS3_CONTENT.observationPatterns.forEach((_, i) => {
    map[`lks3_obs${i + 1}`] = `Informasi yang Diperoleh (baris ${i + 1})`;
  });
  for (const s of LKS3_CONTENT.inequalityProperties) {
    map[s.id] = `Setuju? ${s.text.split("\\n")[0]}`;
  }
  return map;
}

export const LKS_KEY_LABELS: Record<LksNumber, Record<string, string>> = {
  1: buildLks1Labels(),
  2: buildLks2Labels(),
  3: buildLks3Labels(),
};

/** Label pertanyaan untuk sebuah kunci isian (fallback ke kunci aslinya). */
export function keyLabel(lks: LksNumber, key: string): string {
  return LKS_KEY_LABELS[lks][key] ?? key;
}
