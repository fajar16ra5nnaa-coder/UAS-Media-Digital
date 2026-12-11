"use client";

import React from "react";

export function NumberLineSvg({
  boundaryLabel,
  op,
}: {
  boundaryLabel: string;
  op: ">=" | ">" | "<=" | "<";
}) {
  const isRight = op === ">=" || op === ">";
  const isClosed = op === ">=" || op === "<=";

  return (
    <svg
      viewBox="0 0 280 56"
      className="h-14 w-full max-w-[280px]"
      role="img"
      aria-label={`Garis bilangan batas ${boundaryLabel} arah ${isRight ? "kanan" : "kiri"}`}
    >
      <line x1="16" y1="26" x2="264" y2="26" stroke="#98A6B8" strokeWidth="2" />
      <polygon points="12,26 20,21 20,31" fill="#98A6B8" />
      <polygon points="268,26 260,21 260,31" fill="#98A6B8" />

      {[56, 100, 140, 180, 224].map((x) => (
        <line
          key={x}
          x1={x}
          y1="21"
          x2={x}
          y2="31"
          stroke="#98A6B8"
          strokeWidth="1.5"
        />
      ))}

      {isRight ? (
        <>
          <line
            x1="140"
            y1="26"
            x2="252"
            y2="26"
            stroke="#1D4ED8"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <polygon points="262,26 248,19 248,33" fill="#1D4ED8" />
        </>
      ) : (
        <>
          <line
            x1="140"
            y1="26"
            x2="28"
            y2="26"
            stroke="#1D4ED8"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <polygon points="18,26 32,19 32,33" fill="#1D4ED8" />
        </>
      )}

      <circle
        cx="140"
        cy="26"
        r="6"
        fill={isClosed ? "#1D4ED8" : "#FFFFFF"}
        stroke="#1D4ED8"
        strokeWidth="2.5"
      />
      <text
        x="140"
        y="48"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="#101828"
        fontFamily="monospace"
      >
        {boundaryLabel}
      </text>
    </svg>
  );
}

export function NeracaIllustration({
  leftBoxes,
  leftWeights,
  rightBoxes,
  rightWeights,
  boxLabel = "x",
  caption,
}: {
  leftBoxes: number;
  leftWeights: number;
  rightBoxes: number;
  rightWeights: number;
  boxLabel?: string;
  caption?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 p-3">
      <svg viewBox="0 0 260 116" className="h-28 w-full max-w-[260px]">
        <line x1="130" y1="22" x2="130" y2="96" stroke="#101828" strokeWidth="4" />
        <rect x="92" y="94" width="76" height="8" rx="4" fill="#101828" />
        <line
          x1="42"
          y1="30"
          x2="218"
          y2="30"
          stroke="#101828"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="130" cy="30" r="5" fill="#1D4ED8" />

        {/* Left Pan */}
        <line x1="56" y1="30" x2="36" y2="68" stroke="#475467" strokeWidth="1.5" />
        <line x1="56" y1="30" x2="76" y2="68" stroke="#475467" strokeWidth="1.5" />
        <path d="M22 68 Q56 80 90 68 Z" fill="#101828" />

        {/* Right Pan */}
        <line x1="204" y1="30" x2="184" y2="68" stroke="#475467" strokeWidth="1.5" />
        <line x1="204" y1="30" x2="224" y2="68" stroke="#475467" strokeWidth="1.5" />
        <path d="M170 68 Q204 80 238 68 Z" fill="#101828" />

        {/* Left items */}
        {Array.from({ length: leftBoxes }).map((_, i) => (
          <g key={`lb-${i}`} transform={`translate(${26 + i * 22}, 48)`}>
            <rect width="19" height="18" rx="3" fill="#1D4ED8" />
            <text
              x="9.5"
              y="13"
              textAnchor="middle"
              fill="#FFF"
              fontSize="10"
              fontWeight="700"
              fontFamily="monospace"
            >
              {boxLabel}
            </text>
          </g>
        ))}
        {Array.from({ length: leftWeights }).map((_, i) => (
          <g
            key={`lw-${i}`}
            transform={`translate(${26 + leftBoxes * 21 + (i % 3) * 12}, ${
              56 - Math.floor(i / 3) * 11
            })`}
          >
            <rect width="10" height="10" rx="2" fill="#0D7A5F" />
            <text x="5" y="8" textAnchor="middle" fill="#FFF" fontSize="7" fontWeight="700">
              1
            </text>
          </g>
        ))}

        {/* Right items */}
        {Array.from({ length: rightBoxes }).map((_, i) => (
          <g key={`rb-${i}`} transform={`translate(${174 + i * 22}, 48)`}>
            <rect width="19" height="18" rx="3" fill="#1D4ED8" />
            <text
              x="9.5"
              y="13"
              textAnchor="middle"
              fill="#FFF"
              fontSize="10"
              fontWeight="700"
              fontFamily="monospace"
            >
              {boxLabel}
            </text>
          </g>
        ))}
        {Array.from({ length: rightWeights }).map((_, i) => (
          <g
            key={`rw-${i}`}
            transform={`translate(${174 + rightBoxes * 21 + (i % 3) * 12}, ${
              56 - Math.floor(i / 3) * 11
            })`}
          >
            <rect width="10" height="10" rx="2" fill="#0D7A5F" />
            <text x="5" y="8" textAnchor="middle" fill="#FFF" fontSize="7" fontWeight="700">
              1
            </text>
          </g>
        ))}
      </svg>
      {caption && (
        <span className="mt-1 font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
          {caption}
        </span>
      )}
    </div>
  );
}

export function JajargenjangDiagram() {
  return (
    <svg
      viewBox="0 0 260 140"
      className="h-36 w-full max-w-[260px]"
      role="img"
      aria-label="Persegi panjang 16 cm dipotong menjadi jajargenjang luas 96 cm persegi"
    >
      <rect x="30" y="26" width="180" height="96" fill="#FFFFFF" stroke="#101828" strokeWidth="2" />
      <polygon points="30,26 210,74 210,122 30,74" fill="#EBF2FE" stroke="#1D4ED8" strokeWidth="2" />
      <line x1="25" y1="50" x2="35" y2="50" stroke="#101828" strokeWidth="2" />
      <line x1="25" y1="98" x2="35" y2="98" stroke="#101828" strokeWidth="2" />
      <line x1="205" y1="50" x2="215" y2="50" stroke="#101828" strokeWidth="2" />
      <line x1="205" y1="98" x2="215" y2="98" stroke="#101828" strokeWidth="2" />
      <text x="120" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101828" fontFamily="monospace">
        16 cm
      </text>
      <text x="224" y="54" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
        x
      </text>
      <text x="224" y="102" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
        x
      </text>
      <text x="120" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
        L = 96 cm²
      </text>
    </svg>
  );
}

export function SegitigaPtLsvDiagram() {
  return (
    <svg
      viewBox="0 0 220 120"
      className="h-28 w-full max-w-[220px]"
      role="img"
      aria-label="Segitiga alas 10 cm dan tinggi x"
    >
      <polygon points="30,96 190,96 120,22" fill="#FEF7E6" stroke="#9A4A06" strokeWidth="2" />
      <line x1="120" y1="22" x2="120" y2="96" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="108" y="84" width="12" height="12" fill="none" stroke="#0D7A5F" strokeWidth="1.5" />
      <text x="132" y="64" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
        x
      </text>
      <text x="110" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101828" fontFamily="monospace">
        10 cm
      </text>
    </svg>
  );
}

export function KelilingBangunDiagram() {
  return (
    <svg
      viewBox="0 0 220 120"
      className="h-28 w-full max-w-[220px]"
      role="img"
      aria-label="Bangun segi enam dengan dua sisi 8 cm dan empat sisi sama panjang w"
    >
      <polygon
        points="110,104 56,50 83,23 110,50 137,23 164,50"
        fill="#FDEEEB"
        stroke="#C83E2B"
        strokeWidth="2"
      />
      <line x1="66" y1="32" x2="74" y2="40" stroke="#101828" strokeWidth="1.8" />
      <line x1="93" y1="40" x2="101" y2="32" stroke="#101828" strokeWidth="1.8" />
      <line x1="119" y1="32" x2="127" y2="40" stroke="#101828" strokeWidth="1.8" />
      <line x1="146" y1="40" x2="154" y2="32" stroke="#101828" strokeWidth="1.8" />
      <text x="64" y="92" fontSize="11" fontWeight="700" fill="#101828" fontFamily="monospace">
        8 cm
      </text>
      <text x="134" y="92" fontSize="11" fontWeight="700" fill="#101828" fontFamily="monospace">
        8 cm
      </text>
      <text x="166" y="34" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
        w
      </text>
    </svg>
  );
}

export function TimbanganTelurDiagram() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex flex-col items-center rounded-lg border border-[var(--border-subtle)] bg-white p-3">
        <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[220px]">
          <g transform="rotate(8 110 72)">
            <line x1="34" y1="68" x2="186" y2="68" stroke="#101828" strokeWidth="4" strokeLinecap="round" />
            <rect x="24" y="42" width="48" height="24" rx="4" fill="#0D7A5F" />
            <text x="48" y="58" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700" fontFamily="monospace">
              250 g
            </text>
            <rect x="144" y="40" width="54" height="26" rx="10" fill="#FEF7E6" stroke="#9A4A06" strokeWidth="2" />
            <text x="171" y="57" textAnchor="middle" fill="#9A4A06" fontSize="10" fontWeight="700" fontFamily="monospace">
              5 Telur
            </text>
          </g>
          <polygon points="110,72 94,102 126,102" fill="#101828" />
        </svg>
        <span className="font-mono text-xs font-bold text-[var(--cobalt)]">
          250 g &lt; 5 telur (telur lebih berat)
        </span>
      </div>

      <div className="flex flex-col items-center rounded-lg border border-[var(--border-subtle)] bg-white p-3">
        <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[220px]">
          <g transform="rotate(-8 110 72)">
            <line x1="34" y1="68" x2="186" y2="68" stroke="#101828" strokeWidth="4" strokeLinecap="round" />
            <rect x="24" y="42" width="48" height="24" rx="4" fill="#0D7A5F" />
            <text x="48" y="58" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700" fontFamily="monospace">
              260 g
            </text>
            <rect x="144" y="40" width="54" height="26" rx="10" fill="#FEF7E6" stroke="#9A4A06" strokeWidth="2" />
            <text x="171" y="57" textAnchor="middle" fill="#9A4A06" fontSize="10" fontWeight="700" fontFamily="monospace">
              5 Telur
            </text>
          </g>
          <polygon points="110,72 94,102 126,102" fill="#101828" />
        </svg>
        <span className="font-mono text-xs font-bold text-[var(--vermilion)]">
          260 g &gt; 5 telur (bandul lebih berat)
        </span>
      </div>
    </div>
  );
}

export function BelahKetupatDiagram({
  variant = "main",
}: {
  variant?: "main" | "alt1" | "alt2" | "alt3" | "alt4";
}) {
  return (
    <svg
      viewBox="0 0 280 148"
      className="h-36 w-full max-w-[280px]"
      role="img"
      aria-label="Persegi panjang 14 cm kali x dipotong pola belah ketupat di bagian tengah"
    >
      <rect
        x="30"
        y="28"
        width="196"
        height="96"
        fill={variant === "alt4" ? "#EBF2FE" : variant === "alt2" ? "#FFFFFF" : "#D6E6FD"}
        stroke="#101828"
        strokeWidth="2"
      />

      {variant === "alt2" ? (
        <>
          <rect x="128" y="28" width="98" height="96" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="128" y1="28" x2="226" y2="76" stroke="#1D4ED8" strokeWidth="1.5" />
          <line x1="128" y1="124" x2="226" y2="76" stroke="#1D4ED8" strokeWidth="1.5" />
          <polygon
            points="128,28 226,76 128,124 30,76"
            fill="none"
            stroke="#475467"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text x="177" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
            7 cm (gabungan 4Δ)
          </text>
        </>
      ) : (
        <polygon
          points="128,28 226,76 128,124 30,76"
          fill={variant === "alt3" ? "#E6F6F1" : "#FFFFFF"}
          stroke={variant === "alt3" ? "#0D7A5F" : "#1D4ED8"}
          strokeWidth="2"
        />
      )}

      {variant === "alt1" && (
        <>
          <text x="48" y="46" fontSize="10" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">L1</text>
          <text x="198" y="46" fontSize="10" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">L2</text>
          <text x="198" y="114" fontSize="10" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">L3</text>
          <text x="48" y="114" fontSize="10" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">L4</text>
        </>
      )}

      {variant === "alt3" && (
        <>
          <line x1="30" y1="76" x2="226" y2="76" stroke="#0D7A5F" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="128" y1="28" x2="128" y2="124" stroke="#0D7A5F" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="128" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0D7A5F" fontFamily="monospace">
            d₂ = 14, d₁ = x
          </text>
        </>
      )}

      <text x="128" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101828" fontFamily="monospace">
        14 cm
      </text>
      <text x="242" y="80" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily="monospace">
        x
      </text>
    </svg>
  );
}

export function KebunKolamDiagram() {
  return (
    <svg
      viewBox="0 0 420 268"
      className="h-auto w-full max-w-[360px]"
      role="img"
      aria-label="Ilustrasi kebun Pak Edi berbentuk persegi 20 meter kali 20 meter, dengan kolam persegi panjang di tengahnya; panjang kolam x meter dan lebar kolam 8 meter"
    >
      <defs>
        <radialGradient id="kebunLawn" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#D2F3DE" />
          <stop offset="60%" stopColor="#A8E2BD" />
          <stop offset="100%" stopColor="#7FCF9E" />
        </radialGradient>
        <linearGradient id="kolamWater" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93E4F3" />
          <stop offset="45%" stopColor="#3FB4D7" />
          <stop offset="100%" stopColor="#1B7CA6" />
        </linearGradient>
        <linearGradient id="kebunTrunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A5A2E" />
          <stop offset="100%" stopColor="#5F3C1E" />
        </linearGradient>
        <linearGradient id="kebunLeafA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#46A866" />
          <stop offset="100%" stopColor="#256B44" />
        </linearGradient>
        <linearGradient id="kebunLeafB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67C184" />
          <stop offset="100%" stopColor="#2E7E52" />
        </linearGradient>
        <linearGradient id="kebunSand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5E6C6" />
          <stop offset="100%" stopColor="#D5BC8E" />
        </linearGradient>
        <linearGradient id="kebunRail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D3AC77" />
          <stop offset="100%" stopColor="#A87F4E" />
        </linearGradient>
        <linearGradient id="kebunPost" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#96682F" />
          <stop offset="100%" stopColor="#6B4520" />
        </linearGradient>
      </defs>

      {/* Kanvas kebun (tampak atas) */}
      <rect x="0" y="0" width="420" height="268" rx="14" fill="url(#kebunLawn)" />
      <rect x="1" y="1" width="418" height="266" rx="13" fill="none" stroke="#166A44" strokeOpacity="0.45" strokeWidth="2" />

      {/* Garis ukuran lebar kebun (20 m) */}
      <line x1="46" y1="17" x2="186" y2="17" stroke="#123F2B" strokeWidth="2" />
      <line x1="234" y1="17" x2="374" y2="17" stroke="#123F2B" strokeWidth="2" />
      <line x1="46" y1="9.5" x2="46" y2="24.5" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <line x1="374" y1="9.5" x2="374" y2="24.5" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <text x="210" y="21" textAnchor="middle" fontSize="12" fontWeight="800" fill="#103B28" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round">20 m</text>

      {/* Garis ukuran tinggi kebun (20 m) */}
      <line x1="17" y1="46" x2="17" y2="126" stroke="#123F2B" strokeWidth="2" />
      <line x1="17" y1="160" x2="17" y2="240" stroke="#123F2B" strokeWidth="2" />
      <line x1="9.5" y1="46" x2="24.5" y2="46" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <line x1="9.5" y1="240" x2="24.5" y2="240" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <text x="17" y="143" textAnchor="middle" fontSize="12" fontWeight="800" fill="#103B28" transform="rotate(-90 17 143)" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round">20 m</text>

      {/* Pagar kayu di sisi atas kebun */}
      <rect x="46" y="36" width="328" height="5.5" rx="2.75" fill="url(#kebunRail)" />
      <rect x="46" y="46" width="328" height="4.5" rx="2.25" fill="url(#kebunRail)" opacity="0.9" />
      {[46, 101, 156, 211, 266, 321, 368].map((x) => (
        <g key={x}>
          <rect x={x} y="30" width="9" height="22" rx="2" fill="url(#kebunPost)" stroke="#573617" strokeWidth="0.75" />
          <circle cx={x + 4.5} cy="30" r="3.4" fill="#573617" />
        </g>
      ))}

      {/* Pohon pisang di kiri atas */}
      <g transform="translate(76 78)">
        <rect x="-6" y="-4" width="12" height="34" rx="5" fill="url(#kebunTrunk)" />
        <ellipse rx="27" ry="8" transform="rotate(-38) translate(24 0)" fill="url(#kebunLeafA)" />
        <ellipse rx="29" ry="8.5" transform="rotate(-15) translate(26 0)" fill="url(#kebunLeafB)" />
        <ellipse rx="28" ry="8" transform="rotate(8) translate(25 0)" fill="url(#kebunLeafA)" />
        <ellipse rx="26" ry="7.5" transform="rotate(32) translate(23 0)" fill="url(#kebunLeafB)" />
        <ellipse rx="24" ry="7" transform="rotate(-62) translate(21 0)" fill="url(#kebunLeafB)" />
      </g>

      {/* Semak berbunga di kanan atas */}
      <g>
        <circle cx="336" cy="64" r="14" fill="#3E8F5A" />
        <circle cx="358" cy="68" r="12" fill="#57AC74" />
        <circle cx="349" cy="51" r="10.5" fill="#2F7E52" />
        <circle cx="333" cy="61" r="2.1" fill="#F9A8D4" />
        <circle cx="343" cy="72" r="2.1" fill="#FDE68A" />
        <circle cx="360" cy="63" r="2.1" fill="#F9A8D4" />
        <circle cx="351" cy="49" r="2" fill="#FDE68A" />
      </g>

      {/* Kerikil pijakan menuju kolam */}
      <ellipse cx="52" cy="238" rx="13" ry="6.5" fill="url(#kebunSand)" stroke="#B7A073" strokeWidth="1" />
      <ellipse cx="77" cy="226" rx="11" ry="6" fill="url(#kebunSand)" stroke="#B7A073" strokeWidth="1" />
      <ellipse cx="99" cy="214" rx="9.5" ry="5.4" fill="url(#kebunSand)" stroke="#B7A073" strokeWidth="1" />
      <ellipse cx="120" cy="203" rx="8" ry="5" fill="url(#kebunSand)" stroke="#B7A073" strokeWidth="1" />

      {/* Rumput & bunga dekoratif */}
      <g stroke="#2C6E47" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85">
        <path d="M62 168 q2 -9 6 -12" fill="none" />
        <path d="M70 170 q3 -8 8 -10" fill="none" />
        <path d="M320 226 q2 -9 6 -12" fill="none" />
        <path d="M368 150 q2 -9 6 -12" fill="none" />
        <path d="M96 132 q2 -9 6 -12" fill="none" />
      </g>
      <g>
        <circle cx="336" cy="216" r="3" fill="#F472B6" />
        <circle cx="336" cy="216" r="1.1" fill="#FFF7ED" />
        <circle cx="366" cy="196" r="3" fill="#FBBF24" />
        <circle cx="366" cy="196" r="1.1" fill="#FFF7ED" />
        <circle cx="298" cy="240" r="3" fill="#FFFFFF" />
        <circle cx="298" cy="240" r="1.1" fill="#FBBF24" />
      </g>

      {/* Kolam persegi panjang */}
      <rect x="136" y="88" width="190" height="100" rx="12" fill="url(#kolamWater)" stroke="#0E5E7E" strokeWidth="2.5" />
      <rect x="142.5" y="94.5" width="177" height="87" rx="8" fill="none" stroke="#D9F6FD" strokeOpacity="0.85" strokeWidth="1.6" />
      <ellipse cx="200" cy="170" rx="26" ry="5.5" fill="none" stroke="#EAFBFF" strokeOpacity="0.6" strokeWidth="1.6" />
      <ellipse cx="272" cy="101" rx="16" ry="4" fill="none" stroke="#EAFBFF" strokeOpacity="0.55" strokeWidth="1.4" />
      {/* Teratai */}
      <g transform="translate(168 140)">
        <circle r="9" fill="#3F9E63" />
        <path d="M0 0 L9 -3 L9 3 Z" fill="#2E7E52" />
        <circle cy="-2" r="2.4" fill="#F9A8D4" />
      </g>
      <g transform="translate(297 122) scale(0.75)">
        <circle r="9" fill="#57AC74" />
        <path d="M0 0 L9 -3 L9 3 Z" fill="#2E7E52" />
      </g>
      {/* Ikan koi */}
      <g transform="translate(222 152) rotate(-12)">
        <path d="M0 0 C10 -7.5 23 -7.5 32 0 C23 7.5 10 7.5 0 0 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.4" />
        <path d="M0 0 L-11 -6.5 L-8 0 L-11 6.5 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M12 -4.5 C17 -4.5 22 -3 26 0" fill="none" stroke="#FFF7ED" strokeWidth="2.6" strokeOpacity="0.9" strokeLinecap="round" />
        <circle cx="27.5" cy="-1.4" r="1.15" fill="#3B0764" />
      </g>
      <g transform="translate(284 162) rotate(160) scale(0.8)">
        <path d="M0 0 C10 -7.5 23 -7.5 32 0 C23 7.5 10 7.5 0 0 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.4" />
        <path d="M0 0 L-11 -6.5 L-8 0 L-11 6.5 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="27.5" cy="-1.4" r="1.15" fill="#3B0764" />
      </g>
      <text x="231" y="111" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF" paintOrder="stroke" stroke="#0B3B53" strokeWidth="3.5" strokeLinejoin="round">Kolam</text>
      <text x="231" y="126" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#EAFBFF" paintOrder="stroke" stroke="#0B3B53" strokeWidth="3" strokeLinejoin="round">luas ≥ 112 m²</text>

      {/* Garis ukuran panjang kolam (x) */}
      <line x1="136" y1="209" x2="194" y2="209" stroke="#123F2B" strokeWidth="2" />
      <line x1="268" y1="209" x2="326" y2="209" stroke="#123F2B" strokeWidth="2" />
      <line x1="136" y1="201.5" x2="136" y2="216.5" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <line x1="326" y1="201.5" x2="326" y2="216.5" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <text x="231" y="213.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#103B28" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round">panjang x</text>

      {/* Garis ukuran lebar kolam (8 m) */}
      <line x1="352" y1="88" x2="352" y2="128" stroke="#123F2B" strokeWidth="2" />
      <line x1="352" y1="150" x2="352" y2="188" stroke="#123F2B" strokeWidth="2" />
      <line x1="344.5" y1="88" x2="359.5" y2="88" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <line x1="344.5" y1="188" x2="359.5" y2="188" stroke="#123F2B" strokeWidth="2" strokeLinecap="round" />
      <text x="352" y="139" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#103B28" transform="rotate(-90 352 139)" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round">8 m</text>
    </svg>
  );
}
