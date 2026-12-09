import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";

type EskerLandscapeProps = {
  /** 0 = freshly exposed sediment deposit, 1 = fully sculpted vegetated esker ridge */
  morphProgress?: number;
  /** Camera perspective mode */
  view?: "topdown" | "aerial" | "tracking";
  /** Optional subtle highlight glow along the winding crest */
  highlightRidge?: boolean;
};

export const EskerLandscape: React.FC<EskerLandscapeProps> = ({
  morphProgress = 1,
  view = "aerial",
  highlightRidge = false,
}) => {
  const frame = useCurrentFrame();
  const m = Math.max(0, Math.min(1, morphProgress));

  // Sinuous, naturally winding esker ridge path (NEVER straight!)
  const ridgePath =
    view === "topdown"
      ? "M-60,880 C240,780 340,560 620,610 C900,660 980,360 1290,410 C1560,455 1680,220 1980,190"
      : view === "tracking"
      ? "M240,1140 C420,910 720,860 880,680 C1040,500 840,390 1090,260 C1310,145 1540,120 1760,-40"
      : "M-60,920 C260,820 420,640 740,680 C1040,720 1120,480 1440,510 C1680,535 1780,340 1980,290";

  const ridgeWidth = interpolate(m, [0, 1], [110, 74]);
  const crestWidth = interpolate(m, [0, 1], [26, 18]);

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id="ek-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3c4f3d" />
          <stop offset="45%" stopColor="#4f6349" />
          <stop offset="100%" stopColor="#2f3d30" />
        </linearGradient>
        <linearGradient id="ek-sky-strip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="65%" stopColor="#6b9ac4" />
          <stop offset="100%" stopColor="#d8e9f0" />
        </linearGradient>
        <linearGradient id="ek-ridge-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b09164" />
          <stop offset="55%" stopColor="#7d6442" />
          <stop offset="100%" stopColor="#52422b" />
        </linearGradient>
        <linearGradient id="ek-lake" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>

      {/* Lowland Post-Glacial Tundra / Valley */}
      <rect width="1920" height="1080" fill="url(#ek-land)" />

      {/* Distant Horizon Sky & Mountains for Aerial Wide View */}
      {view === "aerial" && (
        <g>
          <rect width="1920" height="270" fill="url(#ek-sky-strip)" />
          <path
            d="M0,275 L220,175 L460,235 L760,150 L1060,225 L1390,165 L1710,235 L1920,185 L1920,310 L0,310 Z"
            fill="#4a6375"
            opacity="0.88"
          />
          <rect y="245" width="1920" height="90" fill="rgba(216,233,240,0.22)" />
        </g>
      )}

      {/* Subtle Topographic Contour Lines across Valley */}
      {[160, 320, 500, 690, 880].map((cy, i) => (
        <path
          key={cy}
          d={`M0,${cy} Q480,${cy - 45 + (i % 2) * 70} 960,${cy + 25} T1920,${cy - 30}`}
          fill="none"
          stroke="#7a9170"
          strokeWidth="2.5"
          opacity="0.22"
        />
      ))}

      {/* Glacial Kettle Lakes (Authentic Post-Glacial Context!) */}
      <ellipse cx={view === "tracking" ? 390 : 340} cy={view === "tracking" ? 420 : 410} rx="145" ry="72" fill="url(#ek-lake)" opacity="0.78" stroke="#bae6fd" strokeWidth="3" />
      <ellipse cx={view === "tracking" ? 1520 : 1490} cy={view === "tracking" ? 760 : 830} rx="185" ry="86" fill="url(#ek-lake)" opacity="0.75" stroke="#bae6fd" strokeWidth="3" />

      {/* Small Winding Meltwater Stream Alongside Esker */}
      <path
        d="M-40,990 Q420,900 840,940 T1620,860 T1960,790"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="12"
        opacity="0.58"
      />
      <path
        d="M-40,990 Q420,900 840,940 T1620,860 T1960,790"
        fill="none"
        stroke="#e0f2fe"
        strokeWidth="3.5"
        strokeDasharray="28 22"
        strokeDashoffset={-frame * 3.5}
        opacity="0.7"
      />

      {/* === ELEVATED WINDING ESKER RIDGE (3D Shaded) === */}
      {/* Cast Shadow to Southeast */}
      <path
        d={ridgePath}
        fill="none"
        stroke="rgba(12, 18, 12, 0.56)"
        strokeWidth={ridgeWidth + 32}
        strokeLinecap="round"
        transform="translate(22, 28)"
      />
      {/* Broad Gravelly Base Slope */}
      <path
        d={ridgePath}
        fill="none"
        stroke="#5c4c34"
        strokeWidth={ridgeWidth + 14}
        strokeLinecap="round"
      />
      {/* Main Sculpted Esker Body */}
      <path
        d={ridgePath}
        fill="none"
        stroke="url(#ek-ridge-body)"
        strokeWidth={ridgeWidth}
        strokeLinecap="round"
      />
      {/* Vegetation / Moss Blending on Ridge Flanks as Morph Completes */}
      <path
        d={ridgePath}
        fill="none"
        stroke="#6c7d52"
        strokeWidth={ridgeWidth * 0.72}
        strokeLinecap="round"
        opacity={m * 0.35}
      />
      {/* Sunlit Narrow Winding Crest */}
      <path
        d={ridgePath}
        fill="none"
        stroke="#e5cfa6"
        strokeWidth={crestWidth}
        strokeLinecap="round"
        transform="translate(-6, -8)"
        opacity="0.88"
      />
      {/* Optional Documentary Highlight Pulse along Crest */}
      {highlightRidge && (
        <path
          d={ridgePath}
          fill="none"
          stroke="#fef08a"
          strokeWidth="6"
          strokeDasharray="160 120"
          strokeDashoffset={-frame * 14}
          strokeLinecap="round"
          transform="translate(-6, -8)"
          opacity="0.78"
        />
      )}

      {/* Scattered Pine/Tundra Clusters across Lowland */}
      {Array.from({ length: 34 }).map((_, i) => {
        const tx = 70 + random(`etx${i}`) * 1780;
        const ty = (view === "aerial" ? 310 : 80) + random(`ety${i}`) * (view === "aerial" ? 720 : 940);
        return (
          <circle
            key={i}
            cx={tx}
            cy={ty}
            r={7 + (i % 4) * 3.5}
            fill={i % 2 === 0 ? "#2b3d28" : "#3a5235"}
            opacity="0.65"
          />
        );
      })}
    </svg>
  );
};
