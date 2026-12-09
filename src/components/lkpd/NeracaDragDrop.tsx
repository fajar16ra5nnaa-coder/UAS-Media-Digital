"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";

type PieceType = "box" | "weight";
type PieceLoc = "tray" | "left" | "right";
type Piece = { id: string; type: PieceType; loc: PieceLoc };

// 3 kotak (x) dan 7 bandul: tepat cukup untuk menggambarkan 2x + 3 = 4 + x
function createPieces(): Piece[] {
  return [
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `box-${i}`,
      type: "box" as const,
      loc: "tray" as const,
    })),
    ...Array.from({ length: 7 }, (_, i) => ({
      id: `weight-${i}`,
      type: "weight" as const,
      loc: "tray" as const,
    })),
  ];
}

function PieceVisual({ type }: { type: PieceType }) {
  return type === "box" ? (
    <Image
      src="/images/kotak.png"
      alt=""
      width={190}
      height={172}
      draggable={false}
      className="h-auto w-8 select-none"
    />
  ) : (
    <Image
      src="/images/bandul.png"
      alt=""
      width={110}
      height={140}
      draggable={false}
      className="h-auto w-5 select-none"
    />
  );
}

// Susunan bandul seperti piramida: baris bawah paling lebar, ke atas menyempit
function pyramidRows(n: number): number[] {
  const rows: number[] = [];
  let remaining = n;
  let width = n <= 3 ? Math.min(2, n) : 3;
  while (remaining > 0) {
    const take = Math.min(width, remaining);
    rows.push(take);
    remaining -= take;
    width = Math.max(1, take - 1);
  }
  return rows;
}

function WeightPyramid({
  weights,
  renderPiece,
}: {
  weights: Piece[];
  renderPiece: (piece: Piece) => React.ReactNode;
}) {
  const rowsBottomFirst = pyramidRows(weights.length);
  let idx = 0;
  const rows = rowsBottomFirst.map((count) => {
    const items = weights.slice(idx, idx + count);
    idx += count;
    return items;
  });
  // render dari baris teratas agar tumpukan terlihat bertingkat
  const ordered = rows.slice().reverse();
  return (
    <div className="flex flex-col items-center">
      {ordered.map((items, ri) => (
        <div
          key={ri}
          className={`flex items-end justify-center gap-0.5 ${
            ri === 0 ? "" : "-mt-1.5"
          }`}
        >
          {items.map(renderPiece)}
        </div>
      ))}
    </div>
  );
}

export function NeracaDragDrop() {
  const [pieces, setPieces] = useState<Piece[]>(createPieces);
  const [drag, setDrag] = useState<{
    id: string;
    type: PieceType;
    x: number;
    y: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const left = pieces.filter((p) => p.loc === "left");
  const right = pieces.filter((p) => p.loc === "right");
  const tray = pieces.filter((p) => p.loc === "tray");

  const leftBoxes = left.filter((p) => p.type === "box").length;
  const leftWeights = left.filter((p) => p.type === "weight").length;
  const rightBoxes = right.filter((p) => p.type === "box").length;
  const rightWeights = right.filter((p) => p.type === "weight").length;

  // 2x + 3 = 4 + x  →  kiri: 2 kotak + 3 bandul, kanan: 1 kotak + 4 bandul
  const solved =
    (leftBoxes === 2 &&
      leftWeights === 3 &&
      rightBoxes === 1 &&
      rightWeights === 4) ||
    (leftBoxes === 1 &&
      leftWeights === 4 &&
      rightBoxes === 2 &&
      rightWeights === 3);

  const anyMoved = pieces.some((p) => p.loc !== "tray");

  // Timbangan miring jika jumlah potongan kedua piringan berbeda
  // (sisi dengan lebih banyak potongan dianggap lebih berat).
  const diff = left.length - right.length;
  const angle = diff === 0 ? 0 : Math.max(-8, Math.min(8, -diff * 2.5));

  function moveTo(id: string, loc: PieceLoc) {
    setPieces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, loc } : p))
    );
  }

  function handleDown(piece: Piece, e: React.PointerEvent) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({
      id: piece.id,
      type: piece.type,
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    });
  }

  function handleMove(e: React.PointerEvent) {
    setDrag((prev) =>
      prev
        ? {
            ...prev,
            x: e.clientX,
            y: e.clientY,
            moved:
              prev.moved ||
              Math.abs(e.clientX - prev.startX) > 4 ||
              Math.abs(e.clientY - prev.startY) > 4,
          }
        : prev
    );
  }

  function handleUp(e: React.PointerEvent) {
    if (!drag) return;
    if (drag.moved) {
      const zones: [PieceLoc, React.RefObject<HTMLDivElement | null>][] = [
        ["left", leftRef],
        ["right", rightRef],
      ];
      let target: PieceLoc = "tray";
      for (const [loc, ref] of zones) {
        const r = ref.current?.getBoundingClientRect();
        if (
          r &&
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom
        ) {
          target = loc;
          break;
        }
      }
      moveTo(drag.id, target);
    }
    setDrag(null);
  }

  const pieceButton = (piece: Piece) => {
    const dimmed = drag?.id === piece.id;
    return (
      <button
        key={piece.id}
        type="button"
        aria-label={
          piece.type === "box" ? "Kotak x" : "Bandul 1"
        }
        onPointerDown={(e) => handleDown(piece, e)}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={() => setDrag(null)}
        className={`touch-none cursor-grab select-none active:cursor-grabbing ${
          dimmed ? "opacity-30" : ""
        }`}
      >
        <PieceVisual type={piece.type} />
      </button>
    );
  };

  return (
    <div className="space-y-3">
      {/* Neraca: tiang & alas diam, lengan + piringan ikut miring */}
      <div
        className="relative mx-auto w-full max-w-[340px]"
        style={{ aspectRatio: "187 / 138" }}
      >
        <svg
          viewBox="0 0 187 138"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <g fill="#101828">
            <path d="M87 40 L99 40 L98 76 Q102 88 98 100 L100 108 L86 108 L88 100 Q84 88 88 76 Z" />
            <path d="M93 6 L97 16 Q100 21 97 25 L89 25 Q86 21 89 16 Z" />
            <circle cx="93" cy="29" r="6" />
            <path d="M70 112 Q70 108 76 108 L110 108 Q116 108 116 112 L116 122 L70 122 Z" />
            <path d="M60 122 L126 122 Q132 122 132 128 L132 131 L54 131 L54 128 Q54 122 60 122 Z" />
          </g>
        </svg>

        <div
          className="absolute inset-0 transition-transform duration-500 ease-out"
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: "49.7% 23.9%",
          }}
        >
          <svg
            viewBox="0 0 187 138"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <g fill="#101828" stroke="#101828">
              <path
                d="M36 42 Q93 27 150 42"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="36" cy="42" r="4" />
              <circle cx="150" cy="42" r="4" />
              <path d="M37 42 L18 104 M37 42 L73 104" fill="none" strokeWidth="2.5" />
              <path
                d="M149 42 L113 104 M149 42 L168 104"
                fill="none"
                strokeWidth="2.5"
              />
              <path d="M12 104 A32 16 0 0 0 76 104 Z" />
              <path d="M110 104 A32 16 0 0 0 174 104 Z" />
            </g>
          </svg>

          <div
            ref={leftRef}
            className="absolute flex items-end justify-center gap-1.5"
            style={{ left: "6%", top: "45%", width: "35%", height: "30%" }}
          >
            {left.filter((p) => p.type === "box").length > 0 && (
              <div className="flex items-end gap-1">
                {left
                  .filter((p) => p.type === "box")
                  .map(pieceButton)}
              </div>
            )}
            {left.filter((p) => p.type === "weight").length > 0 && (
              <WeightPyramid
                weights={left.filter((p) => p.type === "weight")}
                renderPiece={pieceButton}
              />
            )}
          </div>

          <div
            ref={rightRef}
            className="absolute flex items-end justify-center gap-1.5"
            style={{ right: "6%", top: "45%", width: "35%", height: "30%" }}
          >
            {right.filter((p) => p.type === "box").length > 0 && (
              <div className="flex items-end gap-1">
                {right
                  .filter((p) => p.type === "box")
                  .map(pieceButton)}
              </div>
            )}
            {right.filter((p) => p.type === "weight").length > 0 && (
              <WeightPyramid
                weights={right.filter((p) => p.type === "weight")}
                renderPiece={pieceButton}
              />
            )}
          </div>
        </div>
      </div>

      {/* Petunjuk singkat + tombol ulang */}
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
          Seret kotak (x) dan bandul dari kotak di bawah ke piringan neraca,
          sesuai persamaan 2x + 3 = 4 + x.
        </p>
        {anyMoved && (
          <button
            type="button"
            onClick={() => setPieces(createPieces())}
            className="shrink-0 rounded-lg border border-[var(--border)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink-muted)] transition hover:bg-[var(--surface-muted)]"
          >
            Ulangi
          </button>
        )}
      </div>

      {/* Wadah potongan */}
      <div className="rounded-lg border border-dashed border-[var(--border)] bg-white p-2.5">
        <div className="flex min-h-[2.5rem] flex-wrap items-center gap-1.5">
          {tray.length > 0 ? (
            tray.map(pieceButton)
          ) : (
            <span className="text-xs italic text-[var(--ink-subtle)]">
              Semua kotak dan bandul sudah diletakkan di piringan.
            </span>
          )}
        </div>
      </div>

      {/* Umpan balik */}
      {solved ? (
        <div className="rounded-md bg-[var(--emerald-soft)] px-3 py-2 text-xs font-medium text-[var(--emerald)]">
          Setimbang! Neraca di atas menggambarkan persamaan 2x + 3 = 4 + x.
        </div>
      ) : (
        anyMoved && (
          <p className="text-xs text-[var(--ink-muted)]">
            Belum menggambarkan 2x + 3 = 4 + x. Piringan kiri dan kanan harus
            menunjukkan jumlah kotak dan bandul yang sesuai.
          </p>
        )
      )}

      {/* Bayangan potongan saat diseret */}
      {drag && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50"
          style={{ left: drag.x - 12, top: drag.y - 12 }}
        >
          <PieceVisual type={drag.type} />
        </div>
      )}
    </div>
  );
}
