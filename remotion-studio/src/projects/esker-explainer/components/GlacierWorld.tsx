import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";

type GlacierWorldProps = {
  /** 0 = full glacier, 1 = fully melted/retreated */
  meltProgress?: number;
  /** Shows winding sediment ridge emerging underneath retreating ice */
  revealEsker?: boolean;
  /** Low-angle closer perspective */
  lowAngle?: boolean;
};

export const GlacierWorld: React.FC<GlacierWorldProps> = ({
  meltProgress = 0,
  revealEsker = false,
  lowAngle = false,
}) => {
  const frame = useCurrentFrame();
  const mistDrift = (frame * 0.65) % 1920;
  const glacierShiftX = interpolate(meltProgress, [0, 1], [0, -1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glacierScaleY = interpolate(meltProgress, [0, 1], [1, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id="esk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d3557" />
          <stop offset="38%" stopColor="#457b9d" />
          <stop offset="72%" stopColor="#a8dadc" />
          <stop offset="100%" stopColor="#e8f4f8" />
        </linearGradient>
        <linearGradient id="esk-mtn-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fa1b8" />
          <stop offset="100%" stopColor="#46637a" />
        </linearGradient>
        <linearGradient id="esk-mtn-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#526a7d" />
          <stop offset="100%" stopColor="#2b3d4f" />
        </linearGradient>
        <linearGradient id="esk-ice-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#d8f3ff" />
          <stop offset="100%" stopColor="#89c2d9" />
        </linearGradient>
        <linearGradient id="esk-ice-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#90e0ef" />
          <stop offset="55%" stopColor="#0077b6" />
          <stop offset="100%" stopColor="#023e8a" />
        </linearGradient>
        <linearGradient id="esk-valley" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a6354" />
          <stop offset="50%" stopColor="#6b6150" />
          <stop offset="100%" stopColor="#423b32" />
        </linearGradient>
        <linearGradient id="esk-ridge-reveal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a678" />
          <stop offset="100%" stopColor="#6e563a" />
        </linearGradient>
        <filter id="esk-ice-tex" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.04" numOctaves="4" seed="7" result="n" />
          <feDiffuseLighting in="n" lightingColor="#e0f7ff" surfaceScale="2.2" result="l">
            <feDistantLight azimuth="45" elevation="60" />
          </feDiffuseLighting>
          <feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.15" k2="0.1" k3="0" k4="0" />
        </filter>
      </defs>

      {/* Cold Arctic Sky */}
      <rect width="1920" height="1080" fill="url(#esk-sky)" />

      {/* Cold Daylight Sun Halo */}
      <circle cx="1520" cy="190" r="240" fill="rgba(255, 252, 240, 0.22)" />
      <circle cx="1520" cy="190" r="95" fill="rgba(255, 255, 255, 0.48)" />

      {/* Far Alpine Mountain Range */}
      <path
        d="M0,560 L190,310 L360,445 L580,220 L780,415 L1030,185 L1270,390 L1520,245 L1760,420 L1920,310 L1920,760 L0,760 Z"
        fill="url(#esk-mtn-far)"
      />
      {/* Snow caps on far peaks */}
      <path
        d="M580,220 L650,295 L605,285 L580,310 L540,285 L505,300 Z M1030,185 L1115,275 L1065,260 L1030,295 L985,260 L945,278 Z M1520,245 L1595,325 L1545,310 L1520,335 L1478,312 L1445,325 Z"
        fill="#f0f9ff"
        opacity="0.88"
      />

      {/* Mid Rugged Mountain Slopes */}
      <path
        d="M0,620 L240,420 L510,565 L820,385 L1180,580 L1490,410 L1920,570 L1920,840 L0,840 Z"
        fill="url(#esk-mtn-mid)"
      />

      {/* Rocky Glacial Valley Floor */}
      <path
        d={
          lowAngle
            ? "M0,620 Q600,560 1200,610 T1920,590 L1920,1080 L0,1080 Z"
            : "M0,670 Q640,610 1280,665 T1920,645 L1920,1080 L0,1080 Z"
        }
        fill="url(#esk-valley)"
      />

      {/* Emerging Winding Esker Ridge (visible as ice melts & retreats) */}
      {revealEsker && (
        <g opacity={interpolate(meltProgress, [0.05, 0.35], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          {/* Shadow beneath ridge */}
          <path
            d="M360,845 Q620,740 880,825 T1420,785 T1840,860"
            fill="none"
            stroke="rgba(22, 18, 12, 0.48)"
            strokeWidth="78"
            strokeLinecap="round"
          />
          {/* Main Winding Ridge */}
          <path
            d="M360,835 Q620,730 880,815 T1420,775 T1840,850"
            fill="none"
            stroke="url(#esk-ridge-reveal)"
            strokeWidth="58"
            strokeLinecap="round"
          />
          {/* Sunlit Crest */}
          <path
            d="M360,823 Q620,718 880,803 T1420,763 T1840,838"
            fill="none"
            stroke="#e3cca0"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
      )}

      {/* Meltwater Runoff Streams (when melting) */}
      {meltProgress > 0.02 && (
        <g opacity={interpolate(meltProgress, [0, 0.2], [0, 0.85], { extrapolateRight: "clamp" })}>
          <path
            d={`M${1320 + glacierShiftX},785 Q${1480 + glacierShiftX * 0.5},835 1680,910 T1920,980`}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="16"
            strokeDasharray="28 16"
            strokeDashoffset={-frame * 4}
            opacity="0.75"
          />
          <path
            d={`M${1220 + glacierShiftX},815 Q${1360 + glacierShiftX * 0.5},890 1560,990`}
            fill="none"
            stroke="#bae6fd"
            strokeWidth="10"
            strokeDasharray="18 14"
            strokeDashoffset={-frame * 5}
            opacity="0.65"
          />
        </g>
      )}

      {/* MASSIVE GLACIER BODY (with retreat transform) */}
      <g
        transform={`translate(${glacierShiftX}, ${(1 - glacierScaleY) * 260}) scale(1, ${glacierScaleY})`}
      >
        {/* Glacier Top Ice Sheet */}
        <path
          d="M-80,530 Q260,445 640,490 T1240,545 Q1390,565 1470,635 L1420,760 Q980,795 520,775 L-80,790 Z"
          fill="url(#esk-ice-top)"
          filter="url(#esk-ice-tex)"
        />
        {/* Glacier Vertical Ice Cliff Front */}
        <path
          d="M-80,695 Q320,665 760,685 T1468,635 L1435,778 Q990,820 510,795 L-80,815 Z"
          fill="url(#esk-ice-face)"
        />
        {/* Ice Crevasses & Blue Fractures */}
        {[
          "M190,535 L265,610 L320,580",
          "M480,515 L555,595 L635,565",
          "M810,545 L895,625 L960,595",
          "M1120,575 L1195,645 L1265,615",
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#0077b6" strokeWidth="5" opacity="0.48" strokeLinecap="round" />
        ))}
        {/* Subglacial Portal Arch at Glacier Terminus */}
        <path
          d="M1240,782 Q1300,705 1360,780 Z"
          fill="#061a2e"
          stroke="#90e0ef"
          strokeWidth="4"
        />
        {/* Flowing Meltwater emerging from Portal */}
        <path
          d="M1265,780 Q1310,750 1350,780 Q1450,825 1620,885"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M1275,780 Q1315,755 1350,780 Q1450,825 1620,885"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="7"
          strokeDasharray="24 18"
          strokeDashoffset={-frame * 5}
          strokeLinecap="round"
        />
      </g>

      {/* Subtle Drifting Snow / Cold Mist Particles */}
      {Array.from({ length: 28 }).map((_, i) => {
        const px = (random(`snx${i}`) * 1920 + frame * (1.8 + (i % 3))) % 1920;
        const py = (random(`sny${i}`) * 840 + frame * 0.7) % 840;
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={1.8 + (i % 3) * 1.2}
            fill="#ffffff"
            opacity={0.35 + (i % 4) * 0.12}
          />
        );
      })}

      {/* Atmospheric Horizon Haze */}
      <rect
        x={-mistDrift * 0.25}
        y="480"
        width="2400"
        height="220"
        fill="rgba(224, 242, 254, 0.16)"
      />
    </svg>
  );
};
