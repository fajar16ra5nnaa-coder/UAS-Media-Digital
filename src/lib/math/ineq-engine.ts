/**
 * Mesin PtLSV (Pertidaksamaan Linear Satu Variabel) — RuasSetara.
 *
 * Aturan matematis yang WAJIB dipatuhi (dipakai seluruh UI):
 *  1. Kedua ruas ditambah / dikurangi bilangan yang SAMA → tanda relasi TETAP.
 *  2. Kedua ruas dikalikan / dibagi bilangan POSITIF → tanda relasi TETAP.
 *  3. Kedua ruas dikalikan / dibagi bilangan NEGATIF → tanda relasi BERBALIK
 *     (< ↔ >, ≤ ↔ ≥). Secara garis bilangan, ini refleksi terhadap 0.
 *  4. Kali 0 → ekspresi menjadi 0 (k ≠ 0 hilang) — ditolak.
 *  5. Bagi 0 → tidak terdefinisi — ditolak.
 */

import {
  Rational,
  addRat,
  compareRat,
  divRat,
  eqRat,
  formatRat,
  isIntegerRat,
  mulRat,
  rat,
  subRat,
} from "./rational";
import {
  type BothSidesOp,
  type LinearSide,
  formatSide,
} from "./plsv-engine";

export type IneqRelation = "<" | "<=" | ">" | ">=";

export interface IneqStep {
  readonly expression: string;
  readonly operationLabel: string;
  /** true bila langkah ini membalik tanda relasi */
  readonly flipped: boolean;
  readonly relation: IneqRelation;
}

export interface InequalityState {
  readonly initialLeft: LinearSide;
  readonly initialRight: LinearSide;
  /** Relasi relasi awal — dipakai "Uji Nilai" agar tidak ikut terbalik saat langkah operasi berlangsung */
  readonly initialRelation: IneqRelation;
  readonly left: LinearSide;
  readonly right: LinearSide;
  readonly relation: IneqRelation;
  /**
   * false bila pernah ada operasi satu ruas — pertidaksamaan tidak lagi
   * ekuivalen dengan soal awal sehingga tidak boleh menandai misi selesai.
   */
  readonly equivalent: boolean;
  readonly history: readonly IneqStep[];
}

export type IneqErrorCode =
  | "DIVIDE_BY_ZERO"
  | "MULTIPLY_BY_ZERO"
  | "ZERO_AMOUNT";

export type IneqApplyResult =
  | {
      ok: true;
      state: InequalityState;
      warningCode?: "PRODUCES_FRACTION";
      flipped: boolean;
    }
  | {
      ok: false;
      errorCode: IneqErrorCode;
      message: string;
    };

export function relationSymbol(relation: IneqRelation): string {
  switch (relation) {
    case "<":
      return "<";
    case ">":
      return ">";
    case "<=":
      return "≤";
    case ">=":
      return "≥";
  }
}

export function flipRelation(relation: IneqRelation): IneqRelation {
  switch (relation) {
    case "<":
      return ">";
    case ">":
      return "<";
    case "<=":
      return ">=";
    case ">=":
      return "<=";
  }
}

export function inequalityHolds(
  left: Rational,
  right: Rational,
  relation: IneqRelation
): boolean {
  const cmp = compareRat(left, right);
  switch (relation) {
    case "<":
      return cmp < 0;
    case "<=":
      return cmp <= 0;
    case ">":
      return cmp > 0;
    case ">=":
      return cmp >= 0;
  }
}

export function formatInequality(
  left: LinearSide,
  right: LinearSide,
  relation: IneqRelation
): string {
  return `${formatSide(left)} ${relationSymbol(relation)} ${formatSide(right)}`;
}

export function createInequality(
  leftX: number,
  leftC: number,
  rightX: number,
  rightC: number,
  relation: IneqRelation
): InequalityState {
  const left: LinearSide = { x: rat(leftX), c: rat(leftC) };
  const right: LinearSide = { x: rat(rightX), c: rat(rightC) };
  const netX = subRat(left.x, right.x);
  if (netX.num === 0) {
    throw new Error(
      "Pertidaksamaan linear satu variabel harus memiliki koefisien x yang berbeda di kedua ruas."
    );
  }

  return {
    initialLeft: left,
    initialRight: right,
    initialRelation: relation,
    left,
    right,
    relation,
    equivalent: true,
    history: [
      {
        expression: formatInequality(left, right, relation),
        operationLabel: "Pertidaksamaan awal",
        flipped: false,
        relation,
      },
    ],
  };
}

export function applyIneqBothSides(
  state: InequalityState,
  op: BothSidesOp
): IneqApplyResult {
  if (op.amount === 0) {
    if (op.kind === "div_const") {
      return {
        ok: false,
        errorCode: "DIVIDE_BY_ZERO",
        message:
          "Tidak boleh membagi kedua ruas dengan 0 karena pembagian dengan nol tidak terdefinisi.",
      };
    }
    if (op.kind === "mul_const") {
      return {
        ok: false,
        errorCode: "MULTIPLY_BY_ZERO",
        message:
          "Mengalikan kedua ruas dengan 0 membuat variabel x hilang (menjadi 0 yang pasti tidak/ selalu benar), bukan pertidaksamaan ekuivalen.",
      };
    }
    return {
      ok: false,
      errorCode: "ZERO_AMOUNT",
      message:
        "Masukkan bilangan selain 0 agar operasi memberi perubahan pada pertidaksamaan.",
    };
  }

  const amt = rat(op.amount);
  // Operasi skalar negatif → tanda BERBALIK (hanya untuk × dan ÷).
  const isScaling = op.kind === "mul_const" || op.kind === "div_const";
  const flipped = isScaling && op.amount < 0;
  const nextRelation = flipped ? flipRelation(state.relation) : state.relation;

  let nextLeft: LinearSide;
  let nextRight: LinearSide;
  let baseLabel = "";

  switch (op.kind) {
    case "add_const":
      nextLeft = { x: state.left.x, c: addRat(state.left.c, amt) };
      nextRight = { x: state.right.x, c: addRat(state.right.c, amt) };
      baseLabel =
        op.amount > 0
          ? `Tambah ${op.amount} pada kedua ruas`
          : `Kurangi ${Math.abs(op.amount)} pada kedua ruas`;
      break;
    case "sub_const":
      nextLeft = { x: state.left.x, c: subRat(state.left.c, amt) };
      nextRight = { x: state.right.x, c: subRat(state.right.c, amt) };
      baseLabel =
        op.amount > 0
          ? `Kurangi ${op.amount} pada kedua ruas`
          : `Tambah ${Math.abs(op.amount)} pada kedua ruas`;
      break;
    case "add_x":
      nextLeft = { x: addRat(state.left.x, amt), c: state.left.c };
      nextRight = { x: addRat(state.right.x, amt), c: state.right.c };
      baseLabel =
        op.amount === 1
          ? "Tambah x pada kedua ruas"
          : op.amount === -1
            ? "Kurangi x pada kedua ruas"
            : op.amount > 0
              ? `Tambah ${op.amount}x pada kedua ruas`
              : `Kurangi ${Math.abs(op.amount)}x pada kedua ruas`;
      break;
    case "sub_x":
      nextLeft = { x: subRat(state.left.x, amt), c: state.left.c };
      nextRight = { x: subRat(state.right.x, amt), c: state.right.c };
      baseLabel =
        op.amount === 1
          ? "Kurangi x pada kedua ruas"
          : op.amount === -1
            ? "Tambah x pada kedua ruas"
            : op.amount > 0
              ? `Kurangi ${op.amount}x pada kedua ruas`
              : `Tambah ${Math.abs(op.amount)}x pada kedua ruas`;
      break;
    case "mul_const":
      nextLeft = { x: mulRat(state.left.x, amt), c: mulRat(state.left.c, amt) };
      nextRight = {
        x: mulRat(state.right.x, amt),
        c: mulRat(state.right.c, amt),
      };
      baseLabel = `Kalikan kedua ruas dengan ${op.amount}`;
      break;
    case "div_const":
      nextLeft = { x: divRat(state.left.x, amt), c: divRat(state.left.c, amt) };
      nextRight = {
        x: divRat(state.right.x, amt),
        c: divRat(state.right.c, amt),
      };
      baseLabel = `Bagi kedua ruas dengan ${op.amount}`;
      break;
  }

  const producesFraction =
    !isIntegerRat(nextLeft.x) ||
    !isIntegerRat(nextLeft.c) ||
    !isIntegerRat(nextRight.x) ||
    !isIntegerRat(nextRight.c);

  const operationLabel = flipped
    ? `${baseLabel} — tanda BERBALIK (${relationSymbol(state.relation)} → ${relationSymbol(
        nextRelation
      )})`
    : `${baseLabel} (tanda tetap)`;

  const nextState: InequalityState = {
    ...state,
    left: nextLeft,
    right: nextRight,
    relation: nextRelation,
    history: [
      ...state.history,
      {
        expression: formatInequality(nextLeft, nextRight, nextRelation),
        operationLabel,
        flipped,
        relation: nextRelation,
      },
    ],
  };

  return {
    ok: true,
    state: nextState,
    warningCode:
      producesFraction && op.kind === "div_const" ? "PRODUCES_FRACTION" : undefined,
    flipped,
  };
}

/**
 * Operasi SATU RUAS — mode eksperimen (bukan transformasi ekuivalen).
 * Hanya salah satu ruas yang diubah; tanda relasi tetap, tetapi himpunan
 * penyelesaian BERUBAH sehingga `equivalent` ditandai false.
 */
export function applyIneqSingleSide(
  state: InequalityState,
  side: "left" | "right",
  deltaX: number,
  deltaC: number
): InequalityState {
  const dx = rat(deltaX);
  const dc = rat(deltaC);

  const nextLeft: LinearSide =
    side === "left"
      ? { x: addRat(state.left.x, dx), c: addRat(state.left.c, dc) }
      : state.left;

  const nextRight: LinearSide =
    side === "right"
      ? { x: addRat(state.right.x, dx), c: addRat(state.right.c, dc) }
      : state.right;

  const sideLabel = side === "left" ? "ruas kiri saja" : "ruas kanan saja";
  const parts: string[] = [];
  if (deltaX !== 0) parts.push(deltaX > 0 ? `+${deltaX}x` : `${deltaX}x`);
  if (deltaC !== 0) parts.push(deltaC > 0 ? `+${deltaC}` : `${deltaC}`);

  return {
    ...state,
    left: nextLeft,
    right: nextRight,
    equivalent: false,
    history: [
      ...state.history,
      {
        expression: formatInequality(nextLeft, nextRight, state.relation),
        operationLabel: `Eksperimen ${parts.join(" ")} di ${sideLabel} — tidak ekuivalen`,
        flipped: false,
        relation: state.relation,
      },
    ],
  };
}

export interface CheckIsolatedResult {
  readonly solved: boolean;
  readonly relation: IneqRelation;
  /** Konstanta batas bila terisolasi (x ⋚ konstanta) */
  readonly boundary: Rational | null;
}

export function checkIsolated(state: InequalityState): CheckIsolatedResult {
  // Pernah operasi satu ruas → tidak ekuivalen dengan soal awal,
  // walau x sudah terisolasi hasilnya bukan solusi soal awal.
  if (!state.equivalent) {
    return { solved: false, relation: state.relation, boundary: null };
  }
  const leftIsX =
    eqRat(state.left.x, rat(1)) &&
    state.left.c.num === 0 &&
    state.right.x.num === 0;
  if (leftIsX) {
    return { solved: true, relation: state.relation, boundary: state.right.c };
  }
  const rightIsX =
    eqRat(state.right.x, rat(1)) &&
    state.right.c.num === 0 &&
    state.left.x.num === 0;
  if (rightIsX) {
    return {
      solved: true,
      // Kalau x di kanan (a ⋚ x), urutan dibalik agar dibaca "x ... a"
      relation: flipRelation(state.relation),
      boundary: state.left.c,
    };
  }
  return { solved: false, relation: state.relation, boundary: null };
}

export interface VerifyResult {
  readonly leftVal: Rational;
  readonly rightVal: Rational;
  /** true bila nilai kandidat MEMENUHI pertidaksamaan AWAL */
  readonly holds: boolean;
  readonly relation: IneqRelation;
}

export function verifyIneqValue(
  state: InequalityState,
  candidateX: Rational
): VerifyResult {
  const leftVal = addRat(
    mulRat(state.initialLeft.x, candidateX),
    state.initialLeft.c
  );
  const rightVal = addRat(
    mulRat(state.initialRight.x, candidateX),
    state.initialRight.c
  );
  return {
    leftVal,
    rightVal,
    holds: inequalityHolds(leftVal, rightVal, state.initialRelation),
    relation: state.initialRelation,
  };
}

/** Notasi interval untuk solusi x ⋚ batas (dengan ∞, tanda kurung terbuka/tertutup sesuai relasi) */
export function intervalNotation(
  relation: IneqRelation,
  boundary: Rational
): string {
  const b = formatRat(boundary);
  switch (relation) {
    case ">":
      return `(${b}, ∞)`;
    case ">=":
      return `[${b}, ∞)`;
    case "<":
      return `(−∞, ${b})`;
    case "<=":
      return `(−∞, ${b}]`;
  }
}
