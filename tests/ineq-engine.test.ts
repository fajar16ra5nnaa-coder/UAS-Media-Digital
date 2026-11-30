import { describe, expect, it } from "vitest";
import {
  applyIneqBothSides,
  checkIsolated,
  createInequality,
  flipRelation,
  formatInequality,
  inequalityHolds,
  intervalNotation,
  relationSymbol,
  verifyIneqValue,
} from "@/lib/math/ineq-engine";
import { PTLSV_MISSIONS } from "@/lib/content/ptlsv-missions";
import { formatRat, rat } from "@/lib/math/rational";

describe("ineq-engine · flipRelation & simbol", () => {
  it("membalik semua relasi dengan benar", () => {
    expect(flipRelation("<")).toBe(">");
    expect(flipRelation(">")).toBe("<");
    expect(flipRelation("<=")).toBe(">=");
    expect(flipRelation(">=")).toBe("<=");
  });

  it("format simbol ≤ dan ≥", () => {
    expect(relationSymbol("<=")).toBe("≤");
    expect(relationSymbol(">=")).toBe("≥");
    expect(relationSymbol("<")).toBe("<");
    expect(relationSymbol(">")).toBe(">");
  });

  it("inequalityHolds menghormati relasi strict & non-strict", () => {
    expect(inequalityHolds(rat(2), rat(3), "<")).toBe(true);
    expect(inequalityHolds(rat(3), rat(3), "<")).toBe(false);
    expect(inequalityHolds(rat(3), rat(3), "<=")).toBe(true);
    expect(inequalityHolds(rat(4), rat(3), ">")).toBe(true);
    expect(inequalityHolds(rat(3), rat(3), ">")).toBe(false);
    expect(inequalityHolds(rat(3), rat(3), ">=")).toBe(true);
  });
});

describe("ineq-engine · createInequality", () => {
  it("membuat pertidaksamaan awal dan histori", () => {
    const s = createInequality(2, -1, 0, 7, "<=");
    expect(formatInequality(s.left, s.right, s.relation)).toBe("2x - 1 ≤ 7");
    expect(s.history).toHaveLength(1);
    expect(s.history[0].operationLabel).toBe("Pertidaksamaan awal");
  });

  it("menolak koefisien x yang sama di kedua ruas", () => {
    expect(() => createInequality(2, 1, 2, 3, ">")).toThrow();
  });
});

describe("ineq-engine · aturan tanda", () => {
  it("tambah/kurang: tanda TETAP", () => {
    const s = createInequality(2, -1, 0, 7, "<=");
    const r = applyIneqBothSides(s, { kind: "add_const", amount: 1 });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.state.relation).toBe("<=");
      expect(r.flipped).toBe(false);
      expect(formatInequality(r.state.left, r.state.right, r.state.relation)).toBe(
        "2x ≤ 8"
      );
    }
  });

  it("kali/bagi POSITIF: tanda TETAP", () => {
    const s = createInequality(2, -1, 0, 7, "<=");
    const step1 = applyIneqBothSides(s, { kind: "add_const", amount: 1 });
    if (!step1.ok) throw new Error("step1 gagal");
    const step2 = applyIneqBothSides(step1.state, { kind: "div_const", amount: 2 });
    expect(step2.ok).toBe(true);
    if (step2.ok) {
      expect(step2.state.relation).toBe("<=");
      expect(step2.flipped).toBe(false);
      expect(formatInequality(step2.state.left, step2.state.right, step2.state.relation)).toBe(
        "x ≤ 4"
      );
    }
  });

  it("kali/bagi NEGATIF: tanda BERBALIK", () => {
    // -2x + 4 < 10 → -2x < 6 → x > -3
    const s = createInequality(-2, 4, 0, 10, "<");
    const step1 = applyIneqBothSides(s, { kind: "sub_const", amount: 4 });
    if (!step1.ok) throw new Error("step1 gagal");
    expect(step1.state.relation).toBe("<");
    const step2 = applyIneqBothSides(step1.state, { kind: "div_const", amount: -2 });
    expect(step2.ok).toBe(true);
    if (step2.ok) {
      expect(step2.state.relation).toBe(">");
      expect(step2.flipped).toBe(true);
      expect(formatInequality(step2.state.left, step2.state.right, step2.state.relation)).toBe(
        "x > -3"
      );
      expect(step2.state.history.at(-1)?.operationLabel).toContain("BERBALIK");
    }
  });

  it("kali/bagi NEGATIF juga membalik <= menjadi >=", () => {
    const s = createInequality(-3, -6, 0, 9, "<=");
    const step1 = applyIneqBothSides(s, { kind: "add_const", amount: 6 });
    if (!step1.ok) throw new Error("step1 gagal");
    const step2 = applyIneqBothSides(step1.state, { kind: "div_const", amount: -3 });
    if (!step2.ok) throw new Error("step2 gagal");
    expect(step2.state.relation).toBe(">=");
    // -3x <= 15 -> x >= -5
    expect(formatInequality(step2.state.left, step2.state.right, step2.state.relation)).toBe(
      "x ≥ -5"
    );
  });

  it("kali 0 dan bagi 0 ditolak", () => {
    const s = createInequality(1, 3, 0, 7, ">");
    const mul = applyIneqBothSides(s, { kind: "mul_const", amount: 0 });
    expect(mul.ok).toBe(false);
    if (!mul.ok) expect(mul.errorCode).toBe("MULTIPLY_BY_ZERO");
    const div = applyIneqBothSides(s, { kind: "div_const", amount: 0 });
    expect(div.ok).toBe(false);
    if (!div.ok) expect(div.errorCode).toBe("DIVIDE_BY_ZERO");
    const zero = applyIneqBothSides(s, { kind: "add_const", amount: 0 });
    expect(zero.ok).toBe(false);
    if (!zero.ok) expect(zero.errorCode).toBe("ZERO_AMOUNT");
  });
});

describe("ineq-engine · checkIsolated & notasi interval", () => {
  it("mendeteksi bentuk x ⋚ konstanta", () => {
    const s = createInequality(2, -1, 0, 7, "<=");
    const step1 = applyIneqBothSides(s, { kind: "add_const", amount: 1 });
    if (!step1.ok) throw new Error("step1");
    const step2 = applyIneqBothSides(step1.state, { kind: "div_const", amount: 2 });
    if (!step2.ok) throw new Error("step2");
    const { solved, relation, boundary } = checkIsolated(step2.state);
    expect(solved).toBe(true);
    expect(relation).toBe("<=");
    expect(boundary ? formatRat(boundary) : null).toBe("4");
    expect(intervalNotation("<=", rat(4))).toBe("(−∞, 4]");
    expect(intervalNotation(">", rat(4))).toBe("(4, ∞)");
    expect(intervalNotation(">=", rat(-3))).toBe("[-3, ∞)");
    expect(intervalNotation("<", rat(2))).toBe("(−∞, 2)");
  });

  it("belum terisolasi → solved = false", () => {
    const s = createInequality(2, -1, 0, 7, "<=");
    expect(checkIsolated(s).solved).toBe(false);
  });
});

describe("ineq-engine · verifyIneqValue (uji nilai)", () => {
  const s = createInequality(2, -1, 0, 7, "<="); // 2x - 1 ≤ 7
  it("nilai yang memenuhi terdeteksi benar", () => {
    const r = verifyIneqValue(s, rat(4)); // 7 ≤ 7 → memenuhi (batas termasuk)
    expect(r.holds).toBe(true);
  });
  it("nilai yang tidak memenuhi terdeteksi benar", () => {
    const r = verifyIneqValue(s, rat(5)); // 9 ≤ 7 → false
    expect(r.holds).toBe(false);
  });
});

describe("ineq-engine · semua misi PtLSV bisa diselesaikan sesuai kunci", () => {
  // Urutan operasi baku per misi (divalidasi satu per satu).
  const SOLUTIONS: Record<string, Parameters<typeof applyIneqBothSides>[1][]> = {
    p1: [{ kind: "sub_const", amount: 3 }],
    p2: [
      { kind: "add_const", amount: 1 },
      { kind: "div_const", amount: 2 },
    ],
    p3: [
      { kind: "sub_const", amount: 5 },
      { kind: "div_const", amount: 3 },
    ],
    p4: [
      { kind: "sub_x", amount: 1 },
      { kind: "div_const", amount: 2 },
    ],
    p5: [
      { kind: "sub_const", amount: 4 },
      { kind: "div_const", amount: -2 },
    ],
    p6: [
      { kind: "sub_const", amount: 5 },
      { kind: "mul_const", amount: -1 },
    ],
    p7: [
      { kind: "sub_x", amount: 2 },
      { kind: "sub_const", amount: 2 },
      { kind: "div_const", amount: 2 },
    ],
    p8: [
      { kind: "add_const", amount: 6 },
      { kind: "div_const", amount: -3 },
    ],
  };

  for (const mission of PTLSV_MISSIONS) {
    it(`misi ${mission.number} (${mission.title}) → x ${mission.expectedRelation} ${mission.expectedConstant}`, () => {
      let state = createInequality(
        mission.leftX,
        mission.leftC,
        mission.rightX,
        mission.rightC,
        mission.relation
      );
      for (const op of SOLUTIONS[mission.id]) {
        const result = applyIneqBothSides(state, op);
        expect(result.ok).toBe(true);
        if (result.ok) state = result.state;
      }
      const { solved, relation, boundary } = checkIsolated(state);
      expect(solved).toBe(true);
      expect(relation).toBe(mission.expectedRelation);
      expect(boundary ? Number(formatRat(boundary)) : NaN).toBe(
        mission.expectedConstant
      );
    });
  }
});
