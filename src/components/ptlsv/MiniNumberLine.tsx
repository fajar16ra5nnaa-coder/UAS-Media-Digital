"use client";

import React, { useId } from "react";
import type { IneqRelation } from "@/lib/math/ineq-engine";

interface MiniNumberLineProps {
  relation: IneqRelation;
  boundary: number;
  /** Rentang sumbu yang ditampilkan */
  min?: number;
  max?: number;
  width?: number;
  height?: number;
  /** Tampilkan label angka (nonaktif untuk opsi kuis yang sangat kecil) */
  showLabels?: boolean;
  /** Interval label (setiap kelipatan sekian) */
  labelStep?: number;
  /** Warna utama garis dan penanda batas */
  color?: string;
  title?: string;
  /** Jadikan angka pada sumbu dapat diklik untuk menguji nilai */
  interactive?: boolean;
  /** Nilai titik uji yang ditandai (integer) */
  testValue?: number | null;
  /** Apakah titik uji memenuhi pertidaksamaan awal */
  testHolds?: boolean | null;
  /** Callback ketika peserta mengklik sebuah angka di sumbu */
  onPick?: (v: number) => void;
}

/**
 * Garis bilangan reusable: sumbu berpanah dua arah, tanda tick,
 * arsiran himpunan penyelesaian (gradien) + panah arah, dan
 * titik batas terbuka (<, >) / tertutup (≤, ≥).
 */
export function MiniNumberLine({
  relation,
  boundary,
  min = -10,
  max = 10,
  width = 640,
  height = 150,
  showLabels = true,
  labelStep = 2,
  color = "#1D4ED8",
  title,
  interactive = false,
  testValue = null,
  testHolds = null,
  onPick,
}: MiniNumberLineProps) {
  const uid = useId().replace(/[:]/g, "");
  const pad = Math.max(26, width * 0.055);
  const axisY = Math.round(height * 0.58);
  const xPos = (v: number) =>
    pad + ((v - min) / (max - min)) * (width - 2 * pad);

  const strictlyLess = relation === "<" || relation === "<=";
  const rayStart = xPos(boundary);
  const rayEnd = strictlyLess ? pad : width - pad;
  const closed = relation === "<=" || relation === ">=";
  const r = Math.max(6, Math.min(9, height * 0.075));
  const small = width < 260;
  const arrowSize = small ? 7 : 11;
  const rayArrowX = strictlyLess ? rayEnd + 2 : rayEnd - 2;

  // Ticks
  const ticks: number[] = [];
  for (let v = min; v <= max; v++) ticks.push(v);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={
        title ??
        `Garis bilangan: x ${relation} ${boundary}, daerah yang diarsir menandakan himpunan penyelesaian`
      }
    >
      <defs>
        <linearGradient id={`ray-${uid}`} x1="0" y1="0" x2={strictlyLess ? "0" : "1"} y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.85" />
          <stop offset="100%" stopColor={color} stopOpacity="0.08" />
        </linearGradient>
        <marker
          id={`axis-arrow-${uid}`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth={small ? 7 : 9}
          markerHeight={small ? 7 : 9}
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#33415C" />
        </marker>
      </defs>

      {/* Arsiran himpunan penyelesaian */}
      <path
        d={
          strictlyLess
            ? `M ${rayStart} ${axisY - 7} L ${rayEnd} ${axisY - 7} L ${rayEnd} ${axisY + 7} L ${rayStart} ${axisY + 7} Z`
            : `M ${rayStart} ${axisY - 7} L ${rayEnd} ${axisY - 7} L ${rayEnd} ${axisY + 7} L ${rayStart} ${axisY + 7} Z`
        }
        fill={`url(#ray-${uid})`}
      />
      {/* Panah arah di ujung arsiran */}
      <path
        d={
          strictlyLess
            ? `M ${rayArrowX} ${axisY} L ${rayArrowX + arrowSize} ${axisY - arrowSize * 0.72} L ${rayArrowX + arrowSize} ${axisY + arrowSize * 0.72} Z`
            : `M ${rayArrowX} ${axisY} L ${rayArrowX - arrowSize} ${axisY - arrowSize * 0.72} L ${rayArrowX - arrowSize} ${axisY + arrowSize * 0.72} Z`
        }
        fill={color}
        opacity="0.9"
      />

      {/* Sumbu utama */}
      <line
        x1={pad - 10}
        y1={axisY}
        x2={width - pad + 10}
        y2={axisY}
        stroke="#33415C"
        strokeWidth={small ? 2 : 2.5}
        markerStart={`url(#axis-arrow-${uid})`}
        markerEnd={`url(#axis-arrow-${uid})`}
      />

      {/* Ticks & label */}
      {ticks.map((v) => {
        const x = xPos(v);
        const major = v % labelStep === 0;
        const len = v === 0 ? (major ? 14 : 12) : major ? 10 : 5;
        return (
          <g key={v}>
            <line
              x1={x}
              y1={axisY - len / 2}
              x2={x}
              y2={axisY + len / 2}
              stroke="#33415C"
              strokeWidth={major ? 2 : 1.2}
            />
            {showLabels && major && (
              <text
                x={x}
                y={axisY + (small ? 15 : 22)}
                textAnchor="middle"
                fontSize={small ? 9 : 12}
                fill="#33415C"
                fontFamily="var(--font-ibm-plex-sans), system-ui, sans-serif"
                fontWeight={600}
              >
                {v}
              </text>
            )}
          </g>
        );
      })}

      {/* Titik batas: terbuka (<, >) atau tertutup (<=, >=) */}
      <circle
        cx={rayStart}
        cy={axisY}
        r={r}
        fill={closed ? color : "#FFFFFF"}
        stroke={color}
        strokeWidth={closed ? 2 : 3.5}
      />

      {/* Titik uji peserta */}
      {testValue !== null && testValue !== undefined && (
        <g>
          <line
            x1={xPos(testValue)}
            y1={axisY}
            x2={xPos(testValue)}
            y2={axisY - Math.max(30, height * 0.28)}
            stroke={testHolds ? "#059669" : "#DC2626"}
            strokeWidth={2}
            strokeDasharray="4 4"
          />
          <circle
            cx={xPos(testValue)}
            cy={axisY - Math.max(34, height * 0.32)}
            r={small ? 10 : 13}
            fill={testHolds ? "#059669" : "#DC2626"}
          />
          <text
            x={xPos(testValue)}
            y={axisY - Math.max(34, height * 0.32) + (small ? 3.5 : 4.5)}
            textAnchor="middle"
            fontSize={small ? 10 : 13}
            fontWeight={800}
            fill="#FFFFFF"
          >
            {testHolds ? "✓" : "✗"}
          </text>
        </g>
      )}

      {/* Lapisan klik untuk mode interaktif */}
      {interactive &&
        ticks.map((v) => {
          const x = xPos(v);
          const step = (width - 2 * pad) / (max - min);
          return (
            <rect
              key={`pick-${v}`}
              x={x - step / 2}
              y={0}
              width={step}
              height={height}
              fill="transparent"
              style={{ cursor: "pointer" }}
              onClick={() => onPick?.(v)}
            >
              <title>Uji x = {v}</title>
            </rect>
          );
        })}

      {title && (
        <text
          x={width / 2}
          y={16}
          textAnchor="middle"
          fontSize={small ? 11 : 15}
          fontWeight={800}
          fill="#0B1B33"
          fontFamily="var(--font-bricolage), system-ui, sans-serif"
        >
          {title}
        </text>
      )}
    </svg>
  );
}
