import { describe, expect, it } from "vitest";
import {
  LKS1_CONTENT,
  LKS2_CONTENT,
  LKS3_CONTENT,
  isAcceptedMathAnswer,
} from "../src/lib/content/lkpd-user-content";
import {
  USER_EVALUATION_PROBLEMS,
  evaluateCreativeSubmission,
} from "../src/lib/content/evaluasi-user-content";

describe("User-approved 3-LKS LKPD content & confirmed typo fixes", () => {
  it("preserves album rosie price verbatim (Rp4.000.000 / Rp500.000) per user choice", () => {
    expect(LKS1_CONTENT.introContext.story).toContain("Rp4.000.000");
    expect(LKS1_CONTENT.introContext.story).toContain("Rp500.000");
  });

  it("applies all 5 confirmed mathematical typo corrections across LKS 1-3", () => {
    // 1. Consistent variable x in LKS 1 open sentence example
    expect(LKS1_CONTENT.openSentenceExample.statement).toContain("bilangan x");
    expect(LKS1_CONTENT.openSentenceExample.formula).toContain("x");

    // 2. Corrected basketball balance solution x = 6 (not 3)
    expect(LKS1_CONTENT.basketballWorkedExample.solutionValue).toBe(6);
    expect(LKS1_CONTENT.basketballWorkedExample.conclusion).toContain("x = 6");
    expect(LKS1_CONTENT.basketballWorkedExample.conclusion).toContain("{6}");

    // 3. Clarified Alif sentence 4 as "kurang dari 80" for x < 80
    const alif4 = LKS2_CONTENT.alifMatching.find((a) => a.id === "alif4");
    expect(alif4?.sentence).toContain("kurang dari 80");
    expect(alif4?.expectedSymbol).toBe("x < 80");

    // 4. Pernyataan tanda baris 4: USER memilih verbatim dokumen — teks memakai
    //    ">" dengan kalimat "kurang dari" dan kunci "tidak" (bukan koreksi "<")
    const sign4 = LKS2_CONTENT.inequalitySignChecks.find(
      (s) => s.id === "isc4"
    );
    expect(sign4?.text).toContain("tanda >");
    expect(sign4?.text).toContain("kurang dari");
    expect(sign4?.expected).toBe("tidak");

    // 5. Consistent variable z in LKS 3 positive division pattern
    const divPos = LKS3_CONTENT.observationPatterns.find((p) =>
      p.left.includes("3z < 18")
    );
    expect(divPos?.left).toContain("z < 6");
    expect(divPos?.right).toContain("z > 6");
  });

  it("matches student math input tolerating whitespace and unicode minus", () => {
    expect(isAcceptedMathAnswer(" 4x − 9 ", ["4x-9"])).toBe(true);
    expect(isAcceptedMathAnswer("6y - 12", ["6y-12"])).toBe(true);
    expect(isAcceptedMathAnswer("-3", ["-3", "p=-3"])).toBe(true);
    expect(isAcceptedMathAnswer("", ["15"])).toBe(false);
  });
});

describe("User-approved 4-Question Creative Evaluation & Multi-Alternative Feedback", () => {
  it("contains all 4 problems with full multi-alternative answer keys and zero scoring rubric", () => {
    expect(USER_EVALUATION_PROBLEMS).toHaveLength(4);
    expect(USER_EVALUATION_PROBLEMS[0].alternatives).toHaveLength(5);
    expect(USER_EVALUATION_PROBLEMS[1].alternatives).toHaveLength(4);
    expect(USER_EVALUATION_PROBLEMS[2].alternatives).toHaveLength(2);
    expect(USER_EVALUATION_PROBLEMS[3].alternatives).toHaveLength(3);
    expect(USER_EVALUATION_PROBLEMS[3].numberLineSummary?.op).toBe("<=");

    const serialized = JSON.stringify(USER_EVALUATION_PROBLEMS).toLowerCase();
    expect(serialized).not.toContain("pedoman penskoran");
    expect(serialized).not.toContain("skor 4");
    expect(serialized).not.toContain("skor 3");
  });

  it("evaluates quick-checks and counts answered problems accurately", () => {
    const res = evaluateCreativeSubmission(
      {
        q1_work: "Tidak benar, 50.000x = 1.500.000 maka x = 30 pcs",
        q2a: "56 = 14x; 28 = 7x; 28 = 4 * 0.5 * (x/2) * 7",
        q2b: "x = 4 cm",
        q3a: "8x >= 112 maka x >= 14, pilihan 14, 15, 20 m",
        q4a: "5 + 3x <= 30 maka x <= 8.3 jam",
      },
      {
        qc1: "30 pcs",
        qc2: "4 cm",
        qc3: "20 m",
        qc4: "23 kg",
      }
    );

    expect(res.answeredProblems).toBe(4);
    expect(res.matchedQuickChecks).toBe(4);
    expect(res.quickCheckMatches.eval1).toBe(true);
    expect(res.quickCheckMatches.eval2).toBe(true);
    expect(res.quickCheckMatches.eval3).toBe(true);
    expect(res.quickCheckMatches.eval4).toBe(true);
  });
});

describe("Panel Guru — tinjauan LKPD lengkap (buildLkpdReview)", () => {
  it("mencakup SEMUA kunci jawaban di LKPD_GROUPS untuk LKS 1–3", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    for (const lksNum of [1, 2, 3] as const) {
      const groups = buildLkpdReview(lksNum, {});
      const reviewed = new Set(groups.flatMap((g) => g.items.map((i) => i.key)));
      for (const g of LKPD_GROUPS[lksNum]) {
        for (const key of g.keys) {
          expect(reviewed.has(key), `LKS ${lksNum} key ${key}`).toBe(true);
        }
      }
    }
  });

  it("memberi status benar/salah yang tepat untuk jawaban objektif & kosong", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(1, { r1a: "15", r1b: "999" });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "r1a")?.status).toBe("correct");
    expect(items.find((i) => i.key === "r1b")?.status).toBe("wrong");
    expect(items.find((i) => i.key === "r2a")?.status).toBe("empty");
    expect(items.find((i) => i.key === "r1a")?.pembahasan).toContain("15");
    expect(items.find((i) => i.key === "lks1_intro")?.status).toBe("empty");
  });

  it("menandai esai refleksi sebagai tinjau manual dengan pembahasan referensi", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(3, { lks3_eggs: "sekitar 255 gram" });
    const eggs = groups
      .flatMap((g) => g.items)
      .find((i) => i.key === "lks3_eggs");
    expect(eggs?.status).toBe("review");
    expect(eggs?.pembahasan).toContain("250 < T < 260");
    const kesimpulan = buildLkpdReview(3, { lks3_kesimpulan: "kesimpulan saya" })
      .flatMap((g) => g.items)
      .find((i) => i.key === "lks3_kesimpulan");
    expect(kesimpulan?.status).toBe("review");
  });
});

describe("LKS 2 — kelengkapan LKPD_GROUPS & review (full PDF)", () => {
  it("registry LKS 2 memuat grup observe, intervaldiff, geometry (1 Simpan Jawaban), alif HP", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const ids = LKPD_GROUPS[2].map((g) => g.id);
    expect(ids).toContain("observe");
    expect(ids).toContain("intervaldiff");
    expect(ids).not.toContain("example");
    expect(ids).toContain("geometry");
    expect(ids).toContain("alif");
    const alif = LKPD_GROUPS[2].find((g) => g.id === "alif")!;
    expect(alif.keys).toEqual(
      expect.arrayContaining(["alif1", "alif2", "alif3", "alif4", "alif1_hp", "alif2_hp", "alif3_hp", "alif4_hp"]),
    );
    expect(
      LKPD_GROUPS[2].find((g) => g.id === "geometry")!.keys,
    ).toEqual(["lks2_ptlsv_example", "lks2_arctic", "lks2_tri", "lks2_perim"]);
  });

  it("review LKS 2 memberi status benar/salah/tinjau yang tepat", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(2, {
      observe_plsv: "ya",
      observe_ptlsv: "tidak",
      l2s1: "p=-3",
      alif1_hp: "{81, 82, ...}",
      lks2_ptlsv_example: "x ≤ 75",
      lks2_observe_diff: "persamaan pakai =, pertidaksamaan pakai tanda lain",
    });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "observe_plsv")?.status).toBe("correct");
    expect(items.find((i) => i.key === "observe_ptlsv")?.status).toBe("wrong");
    expect(items.find((i) => i.key === "l2s1")?.status).toBe("correct");
    expect(items.find((i) => i.key === "alif1_hp")?.status).toBe("review");
    expect(items.find((i) => i.key === "lks2_ptlsv_example")?.status).toBe("review");
    expect(items.find((i) => i.key === "lks2_observe_diff")?.status).toBe("review");
  });
});

describe("LKS 2 — Ayo Mengingat Kembali (sesuai dokumen hal. 170)", () => {
  it("grup recall memuat kunci alasan per butir (a/b/c)", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const recall = LKPD_GROUPS[2].find((g) => g.id === "recall")!;
    for (const k of [
      "l2r1",
      "l2r2",
      "l2r3",
      "l2r1_alasan",
      "l2r2_alasan",
      "l2r3_alasan",
      "l2_err_recall_v",
      "l2_err_recall_r",
    ]) {
      expect(recall.keys).toContain(k);
    }
  });

  it("review LKS 2 mencakup alasan sebagai tinjau manual dengan referensi", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(2, { l2r1: "plsv", l2r1_alasan: "karena ada satu variabel pangkat 1 dan tanda =" });
    const items = groups.flatMap((g) => g.items);
    const alasan = items.find((i) => i.key === "l2r1_alasan");
    expect(alasan?.status).toBe("review");
    expect(alasan?.pembahasan).toContain("Referensi alasan");
    expect(items.find((i) => i.key === "l2r1")?.status).toBe("correct");
  });
});

describe("LKS 2 — Pernyataan tanda hubung (dokumen hal. 173)", () => {
  it("kunci isc1–isc3 = Ya, isc4 = Tidak (verbatim dokumen: > dengan kalimat kurang dari)", async () => {
    const { LKS2_CONTENT } = await import(
      "../src/lib/content/lkpd-user-content"
    );
    expect(LKS2_CONTENT.inequalitySignChecks.map((s) => s.expected)).toEqual([
      "ya",
      "ya",
      "ya",
      "tidak",
    ]);
    expect(LKS2_CONTENT.inequalitySignChecks[3].text).toContain(
      "kalimat kurang dari",
    );
  });

  it("panel pernyataan menyatu di grup alif (satu Simpan Jawaban) & review Panel Guru ikut", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    expect(LKPD_GROUPS[2].some((g) => g.id === "signs")).toBe(false);
    const alif = LKPD_GROUPS[2].find((g) => g.id === "alif")!;
    for (const k of ["isc1", "isc2", "isc3", "isc4"]) {
      expect(alif.keys).toContain(k);
    }
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(2, { isc4: "ya", isc1: "ya" });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "isc4")?.status).toBe("wrong");
    expect(items.find((i) => i.key === "isc1")?.status).toBe("correct");
    const alifGroup = groups.find((g) => g.id === "alif")!;
    expect(alifGroup.items.some((i) => i.key === "isc4")).toBe(true);
  });
});

describe("LKS 2 — Ayo Berdiskusi soal 2 & 3 (dokumen hal. 172)", () => {
  it("grup diskusi memuat lks2_sampah_work untuk langkah penyelesaian bank sampah", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const diskusi = LKPD_GROUPS[2].find((g) => g.id === "diskusi")!;
    for (const k of [
      "lks2_jjg_x",
      "lks2_jjg_work",
      "lks2_sampah_k",
      "lks2_sampah_work",
    ]) {
      expect(diskusi.keys).toContain(k);
    }
    const { LKS_KEY_LABELS } = await import("../src/lib/content/lkpd-groups");
    expect(LKS_KEY_LABELS[2]?.lks2_sampah_work).toBeTruthy();
  });

  it("review LKS 2 mencakup lks2_sampah_work sebagai tinjau manual, x & k tetap objektif", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(2, {
      lks2_jjg_x: "6",
      lks2_jjg_work: "16 × 2x = 192",
      lks2_sampah_k: "44",
      lks2_sampah_work: "5k + 110 = 330",
    });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "lks2_jjg_x")?.status).toBe("correct");
    expect(items.find((i) => i.key === "lks2_sampah_k")?.status).toBe("correct");
    const work = items.find((i) => i.key === "lks2_sampah_work");
    expect(work?.status).toBe("review");
    expect(work?.correctAnswer).toContain("330");
  });
});

describe("LKS 2 — Ayo Mencari Tahu (tabel hal. 170)", () => {
  it("grup practice memuat tahapan, penyelesaian, bukti per soal", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const practice = LKPD_GROUPS[2].find((g) => g.id === "practice")!;
    for (const k of ["l2s1", "l2s1_tahapan", "l2s1_bukti", "l2s2", "l2s2_tahapan", "l2s2_bukti"]) {
      expect(practice.keys).toContain(k);
    }
  });

  it("review LKS 2 mencakup tahapan/bukti sebagai tinjau manual + penyelesaian objektif", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(2, { l2s1: "-3", l2s1_tahapan: "4p=-12", l2s1_bukti: "3(-3)+15=6" });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "l2s1")?.status).toBe("correct");
    expect(items.find((i) => i.key === "l2s1_tahapan")?.status).toBe("review");
    expect(items.find((i) => i.key === "l2s1_bukti")?.status).toBe("review");
  });
});

describe("LKS 2 — Latihan 3 Cara Penyajian (dokumen hal. 174)", () => {
  it("grup kirim 'representations' memuat kunci HP, interval, pembentuk himpunan & garis bilangan", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const rep = LKPD_GROUPS[2].find((g) => g.id === "representations")!;
    for (const r of ["rep1", "rep2", "rep3", "rep4"]) {
      for (const suffix of ["_hp", "_int", "_set", "_nb_dot", "_nb_dir"]) {
        expect(rep.keys).toContain(`${r}${suffix}`);
      }
    }
  });

  it("Panel Guru menilai HP (tinjau), garis bilangan (objektif) & label kunci ada", async () => {
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const { keyLabel } = await import("../src/lib/content/lkpd-groups");
    const groups = buildLkpdReview(2, {
      rep1_hp: "{8, 9, 10, ...}",
      rep1_nb_dot: "filled",
      rep1_nb_dir: "right",
      rep2_nb_dot: "filled", // salah: x > −1 → titik kosong
      rep2_nb_dir: "right",
    });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "rep1_hp")?.status).toBe("review");
    expect(items.find((i) => i.key === "rep1_nb_dot")?.status).toBe("correct");
    expect(items.find((i) => i.key === "rep1_nb_dir")?.status).toBe("correct");
    expect(items.find((i) => i.key === "rep2_nb_dot")?.status).toBe("wrong");
    expect(keyLabel(2, "rep3_nb_dir")).toContain("x ≤ −15");
  });
});

describe("LKS 3 — dokumen full PDF (hal. 177–181)", () => {
  it("grup observe = 6 informasi baris + 6 pernyataan sifat; diskusi = 7 kunci (satu Simpan Jawaban)", async () => {
    const { LKPD_GROUPS } = await import("../src/lib/content/lkpd-groups");
    const ids = LKPD_GROUPS[3].map((g) => g.id);
    expect(ids).not.toContain("properties");
    expect(ids).not.toContain("limbah");
    expect(ids).not.toContain("pabrik");
    const observe = LKPD_GROUPS[3].find((g) => g.id === "observe")!;
    for (const k of ["lks3_obs1", "lks3_obs2", "lks3_obs3", "lks3_obs4", "lks3_obs5", "lks3_obs6"]) {
      expect(observe.keys).toContain(k);
    }
    for (const k of ["ip1", "ip2", "ip3", "ip4", "ip5", "ip6"]) {
      expect(observe.keys).toContain(k);
    }
    const diskusi = LKPD_GROUPS[3].find((g) => g.id === "diskusi")!;
    expect(diskusi.keys).toEqual([
      "lks3_limbah_a",
      "lks3_limbah_b",
      "lks3_limbah_jam",
      "lks3_limbah_c",
      "lks3_pabrik_a",
      "lks3_pabrik_b",
      "lks3_pabrik_luas",
    ]);
  });

  it("pernyataan sifat verbatim dokumen (6 baris, semua Ya) & Panel Guru menilainya objektif", async () => {
    const { LKS3_CONTENT } = await import(
      "../src/lib/content/lkpd-user-content"
    );
    expect(LKS3_CONTENT.inequalityProperties).toHaveLength(6);
    expect(
      LKS3_CONTENT.inequalityProperties.every((p) => p.expected === "ya"),
    ).toBe(true);
    const { buildLkpdReview } = await import("../src/lib/content/lkpd-review");
    const groups = buildLkpdReview(3, { ip5: "ya", ip6: "tidak", lks3_obs1: "tanda tetap" });
    const items = groups.flatMap((g) => g.items);
    expect(items.find((i) => i.key === "ip5")?.status).toBe("correct");
    expect(items.find((i) => i.key === "ip6")?.status).toBe("wrong");
    expect(items.find((i) => i.key === "lks3_obs1")?.status).toBe("review");
  });
});
