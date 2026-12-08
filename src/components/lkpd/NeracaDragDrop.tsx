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
    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--ochre-ink)] font-mono text-[11px] font-bold text-white shadow-xs">
      x
    </span>
  ) : (
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ochre-border)] shadow-xs ring-2 ring-[var(--ochre-ink)]/30">
      <span className="h-2 w-2 rounded-full bg-[var(--ochre-ink)]/45" />
    </span>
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
      {/* Neraca + dua piringan sebagai area letak */}
      <div className="relative mx-auto w-full max-w-[340px]">
        <Image
          src="/images/neraca-kosong.png"
          alt="Neraca kosong: seret kotak dan bandul ke piringan kiri dan kanan"
          width={187}
          height={138}
          draggable={false}
          className="pointer-events-none h-auto w-full select-none"
        />
        <div
          ref={leftRef}
          className={`absolute flex items-end justify-center gap-1 rounded-xl transition ${
            drag ? "bg-[var(--cobalt-soft)]/50" : ""
          }`}
          style={{ left: "1%", top: "58%", width: "46%", height: "32%" }}
        >
          {left.map(pieceButton)}
        </div>
        <div
          ref={rightRef}
          className={`absolute flex items-end justify-center gap-1 rounded-xl transition ${
            drag ? "bg-[var(--cobalt-soft)]/50" : ""
          }`}
          style={{ right: "1%", top: "58%", width: "46%", height: "32%" }}
        >
          {right.map(pieceButton)}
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
