import type { IneqRelation } from "@/lib/math/ineq-engine";

export interface InequalityMission {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly difficulty: "Dasar" | "Menengah" | "Lanjut";
  readonly description: string;
  readonly leftX: number;
  readonly leftC: number;
  readonly rightX: number;
  readonly rightC: number;
  readonly relation: IneqRelation;
  /** Relasi yang benar setelah x diisolasi (x ⋚ …) */
  readonly expectedRelation: IneqRelation;
  /** Konstanta batas yang benar setelah x diisolasi */
  readonly expectedConstant: number;
}

export const PTLSV_MISSIONS: readonly InequalityMission[] = [
  {
    id: "p1",
    number: 1,
    title: "Melangkah Pertama",
    difficulty: "Dasar",
    description: "Tambah/kurangi bilangan yang sama di kedua ruas — tanda relasi tetap.",
    leftX: 1,
    leftC: 3,
    rightX: 0,
    rightC: 7,
    relation: ">",
    expectedRelation: ">",
    expectedConstant: 4,
  },
  {
    id: "p2",
    number: 2,
    title: "Tidak Lebih Dari",
    difficulty: "Dasar",
    description: "Selesaikan dengan koefisien 2 — akhiri dengan membagi kedua ruas.",
    leftX: 2,
    leftC: -1,
    rightX: 0,
    rightC: 7,
    relation: "<=",
    expectedRelation: "<=",
    expectedConstant: 4,
  },
  {
    id: "p3",
    number: 3,
    title: "Naik Turun Tapi Tanda Tetap",
    difficulty: "Dasar",
    description: "Hapus konstanta dulu, lalu bagi positif — tanda tidak berubah.",
    leftX: 3,
    leftC: 5,
    rightX: 0,
    rightC: 11,
    relation: "<=",
    expectedRelation: "<=",
    expectedConstant: 2,
  },
  {
    id: "p4",
    number: 4,
    title: "Variabel di Kedua Ruas",
    difficulty: "Menengah",
    description: "Kumpulkan x ke satu ruas dulu — tanda tetap.",
    leftX: 3,
    leftC: 0,
    rightX: 1,
    rightC: 8,
    relation: ">=",
    expectedRelation: ">=",
    expectedConstant: 4,
  },
  {
    id: "p5",
    number: 5,
    title: "Bagi dengan Bilangan Negatif",
    difficulty: "Menengah",
    description:
      "Awas! Di langkah terakhir kamu harus membagi dengan −2, dan tandanya BERBALIK.",
    leftX: -2,
    leftC: 4,
    rightX: 0,
    rightC: 10,
    relation: "<",
    expectedRelation: ">",
    expectedConstant: -3,
  },
  {
    id: "p6",
    number: 6,
    title: "x Berada di Ruas Kiri Negatif",
    difficulty: "Menengah",
    description: "Perhatikan koefisien x yang bernilai −1.",
    leftX: -1,
    leftC: 5,
    rightX: 0,
    rightC: 2,
    relation: "<",
    expectedRelation: ">",
    expectedConstant: 3,
  },
  {
    id: "p7",
    number: 7,
    title: "Dua Variabel, Satu Ruas",
    difficulty: "Menengah",
    description: "Pindah ruas x, netralkan konstanta, lalu bagi — perhatikan tandanya.",
    leftX: 4,
    leftC: 2,
    rightX: 2,
    rightC: 10,
    relation: ">",
    expectedRelation: ">",
    expectedConstant: 4,
  },
  {
    id: "p8",
    number: 8,
    title: "Misi Berbalik Total",
    difficulty: "Lanjut",
    description:
      "Gabungan pengurangan dan pembagian negatif — tanda dijamin berbalik di akhir.",
    leftX: -3,
    leftC: -6,
    rightX: 0,
    rightC: 9,
    relation: "<=",
    expectedRelation: ">=",
    expectedConstant: -5,
  },
] as const;
