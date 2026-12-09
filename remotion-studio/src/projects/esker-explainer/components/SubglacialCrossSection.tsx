import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";

type SubglacialCrossSectionProps = {
  /** 0 = empty water tunnel, 1 = heavily filled layered sediment deposit */
  depositionProgress?: number;
  /** Emphasize sediment particle stream */
  particleDensity?: number;
  /** Show geological strata labels / subtle grid */
  showStrataDetail?: boolean;
};

export const SubglacialCrossSection: React.FC<SubglacialCrossSectionProps> = ({
  depositionProgress = 0,
  particleDensity = 42,
  showStrataDetail = false,
}) => {
  const frame = useCurrentFrame();
  const dep = Math.max(0, Math.min(1, depositionProgress));

  // Height of accumulating sediment mound inside the tunnel (y=755 is tunnel floor, builds up to y=555)
  const depositHeight = interpolate(dep, [0, 1], [0, 195]);
  const waterTopY = 470 - depositHeight * 0.12;
  const waterFloorY = 755 - depositHeight;

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id="cs-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f7ff" />
          <stop offset="32%" stopColor="#90e0ef" />
          <stop offset="72%" stopColor="#0077b6" />
          <stop offset="100%" stopColor="#023e8a" />
        </linearGradient>
        <linearGradient id="cs-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#0369a1" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="cs-bedrock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="40%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="cs-sed-gravel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a7b56" />
          <stop offset="100%" stopColor="#6b5134" />
        </linearGradient>
        <linearGradient id="cs-sed-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4b483" />
          <stop offset="100%" stopColor="#a68658" />
        </linearGradient>
        <linearGradient id="cs-sed-silt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b09a78" />
          <stop offset="100%" stopColor="#7c684c" />
        </linearGradient>
        <clipPath id="tunnelClip">
          <path d="M0,455 Q360,395 760,445 T1520,420 T1920,450 L1920,765 L0,765 Z" />
        </clipPath>
      </defs>

      {/* Deep Glacier Ice Body (Top Half) */}
      <rect width="1920" height="780" fill="url(#cs-ice)" />

      {/* Stratified Ice Bands & Internal Fractures */}
      {[120, 225, 330].map((iy, idx) => (
        <path
          key={iy}
          d={`M0,${iy} Q480,${iy - 22 + idx * 8} 960,${iy + 12} T1920,${iy - 10}`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={idx === 0 ? 5 : 3}
          opacity={0.28 - idx * 0.05}
        />
      ))}
      {[
        "M260,0 L310,165 L285,310",
        "M740,0 L705,190 L765,360",
        "M1280,0 L1325,180 L1275,355",
        "M1640,0 L1595,210 L1650,380",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#bae6fd" strokeWidth="3.5" opacity="0.34" />
      ))}

      {/* Dark Subglacial Tunnel Cavity */}
      <path
        d="M0,455 Q360,395 760,445 T1520,420 T1920,450 L1920,765 L0,765 Z"
        fill="#07192b"
      />

      {/* Inside Tunnel: Water Stream + Sediment Particles + Layered Deposition */}
      <g clipPath="url(#tunnelClip)">
        {/* Flowing Subglacial Meltwater */}
        <path
          d={`M0,${waterTopY + Math.sin(frame / 8) * 6} Q480,${waterTopY - 14 + Math.cos(frame / 9) * 8} 960,${waterTopY + 8} T1920,${waterTopY - 6} L1920,780 L0,780 Z`}
          fill="url(#cs-water)"
        />

        {/* Animated Water Flow Streamlines & Shimmer */}
        {Array.from({ length: 10 }).map((_, i) => {
          const ly = waterTopY + 26 + i * ((waterFloorY - waterTopY) / 11);
          const speed = 10 + (i % 4) * 3.5;
          return (
            <path
              key={i}
              d={`M-120,${ly} Q480,${ly - 12 + Math.sin(frame / 10 + i) * 7} 960,${ly + 6} T2040,${ly - 8}`}
              fill="none"
              stroke="#bae6fd"
              strokeWidth={i % 3 === 0 ? 4 : 2.2}
              strokeDasharray="65 45"
              strokeDashoffset={-frame * speed}
              opacity={0.42 - (i % 3) * 0.1}
            />
          );
        })}

        {/* Moving Sediment Particles (Sand, Gravel, Pebbles, Small Stones) */}
        {Array.from({ length: particleDensity }).map((_, i) => {
          const rType = i % 3; // 0 = sand, 1 = gravel, 2 = pebble/stone
          const speed = rType === 0 ? 15 : rType === 1 ? 10.5 : 6.8;
          const x = (random(`px${i}`) * 2040 + frame * speed) % 2040 - 60;
          const baseBand =
            rType === 0
              ? waterTopY + 35 + random(`py${i}`) * Math.max(40, waterFloorY - waterTopY - 55)
              : rType === 1
              ? waterFloorY - 20 - random(`py${i}`) * 75
              : waterFloorY - 8 - Math.abs(Math.sin(frame / 7 + i)) * 28;
          const radius = rType === 0 ? 3.5 : rType === 1 ? 7.5 : 13.5;
          const color = rType === 0 ? "#e6cca0" : rType === 1 ? "#b08d63" : "#78716c";

          return (
            <ellipse
              key={i}
              cx={x}
              cy={baseBand}
              rx={radius * 1.25}
              ry={radius * 0.85}
              fill={color}
              stroke={rType === 2 ? "#44403c" : "none"}
              strokeWidth="2"
              opacity={rType === 0 ? 0.85 : 0.95}
            />
          );
        })}

        {/* Progressive Layered Sediment Deposition Mound */}
        {depositHeight > 2 && (
          <g>
            {/* Layer 1: Coarse Gravel & Cobbles Base */}
            <path
              d={`M-40,765 L-40,${765 - depositHeight * 0.92} Q480,${765 - depositHeight * 1.15} 960,${765 - depositHeight * 0.96} T1960,${765 - depositHeight * 0.88} L1960,765 Z`}
              fill="url(#cs-sed-gravel)"
            />
            {/* Layer 2: Cross-bedded Sand Strata */}
            <path
              d={`M-40,765 L-40,${765 - depositHeight * 0.62} Q520,${765 - depositHeight * 0.78} 1020,${765 - depositHeight * 0.64} T1960,${765 - depositHeight * 0.58} L1960,765 Z`}
              fill="url(#cs-sed-sand)"
              opacity="0.92"
            />
            {/* Layer 3: Fine Silt & Stratified Bedding Lines */}
            <path
              d={`M-40,765 L-40,${765 - depositHeight * 0.34} Q480,${765 - depositHeight * 0.42} 960,${765 - depositHeight * 0.32} T1960,${765 - depositHeight * 0.3} L1960,765 Z`}
              fill="url(#cs-sed-silt)"
              opacity="0.9"
            />
            {/* Embedded Settled Stones inside the Deposit */}
            {Array.from({ length: showStrataDetail ? 34 : 20 }).map((_, i) => {
              const sx = 60 + random(`stx${i}`) * 1800;
              const sy = 752 - random(`sty${i}`) * (depositHeight * 0.82);
              return (
                <ellipse
                  key={i}
                  cx={sx}
                  cy={sy}
                  rx={8 + (i % 4) * 4}
                  ry={5 + (i % 3) * 3}
                  fill={i % 2 === 0 ? "#57534e" : "#8c6d46"}
                  stroke="#3b352f"
                  strokeWidth="1.8"
                  opacity="0.88"
                />
              );
            })}
          </g>
        )}
      </g>

      {/* Irregular Ice Tunnel Ceiling Rim Highlight */}
      <path
        d="M0,455 Q360,395 760,445 T1520,420 T1920,450"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="6"
        opacity="0.72"
      />

      {/* Rocky Bedrock & Subsoil Ground Below Tunnel */}
      <path
        d="M0,758 Q480,748 960,762 T1920,752 L1920,1080 L0,1080 Z"
        fill="url(#cs-bedrock)"
      />
      {/* Geological Bedrock Strata Lines */}
      {[825, 905, 985].map((by, i) => (
        <path
          key={by}
          d={`M0,${by} Q520,${by + 16 - i * 8} 1040,${by - 12} T1920,${by + 10}`}
          fill="none"
          stroke="#64748b"
          strokeWidth="3"
          opacity="0.38"
        />
      ))}
    </svg>
  );
};
