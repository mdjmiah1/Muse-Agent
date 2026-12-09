import React from 'react';
import {SvgLit, useSvgId} from '../lighting';

/** Multi-puff volumetric 2.5D cloud with sunlit top and cool shadow base. */
export const VolumetricCloud: React.FC<{darkness?: number; scale?: number; opacity?: number}> = ({
  darkness = 0,
  scale = 1,
  opacity = 1,
}) => {
  const id = useSvgId('cloud');
  const top = darkness > 0.45 ? '#D2E1E8' : '#FFFFFF';
  const mid = darkness > 0.45 ? '#96AFBD' : '#E0EEF5';
  const belly = darkness > 0.45 ? '#587182' : '#A6C2D4';
  return (
    <svg height={210 * scale} style={{opacity, overflow: 'visible'}} viewBox="0 0 460 210" width={460 * scale}>
      <defs>
        <SvgLit base={top} id={`${id}-t`} strength={0.75} />
        <SvgLit base={mid} id={`${id}-m`} strength={0.85} />
        <linearGradient id={`${id}-b`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mid} />
          <stop offset="1" stopColor={belly} />
        </linearGradient>
      </defs>
      <ellipse cx="230" cy="158" fill={`url(#${id}-b)`} rx="190" ry="34" />
      <ellipse cx="120" cy="138" fill={`url(#${id}-m)`} rx="86" ry="44" />
      <ellipse cx="342" cy="140" fill={`url(#${id}-m)`} rx="80" ry="42" />
      <ellipse cx="164" cy="108" fill={`url(#${id}-t)`} rx="80" ry="52" />
      <ellipse cx="246" cy="88" fill={`url(#${id}-t)`} rx="100" ry="68" />
      <ellipse cx="322" cy="112" fill={`url(#${id}-t)`} rx="68" ry="46" />
      <path d="M108 102 Q168 54 246 36 Q290 32 320 58" fill="none" opacity={0.7 - darkness * 0.3} stroke="#FFFFFF" strokeLinecap="round" strokeWidth="5.5" />
    </svg>
  );
};

/** Realistic broadleaf tree with tapered bark trunk, boughs & 3-tier sunlit canopy. */
export const RealisticTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  swayDeg?: number;
  flip?: boolean;
}> = ({x, y, scale = 1, swayDeg = 0, flip = false}) => {
  const id = useSvgId('tree');
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <defs>
        <linearGradient id={`${id}-bark`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7C5A43" />
          <stop offset="0.45" stopColor="#5C3E2B" />
          <stop offset="1" stopColor="#3B2619" />
        </linearGradient>
        <SvgLit base="#469952" id={`${id}-mid`} strength={0.9} />
        <SvgLit base="#6EC268" id={`${id}-lit`} strength={0.85} />
      </defs>
      <ellipse cx="0" cy="4" fill="#183823" opacity="0.34" rx="76" ry="15" />
      <path
        d="M-32 6 C-22 -35 -18 -120 -16 -225 L-66 -305 L-54 -314 L-12 -255 L-6 -335 L8 -335 L12 -248 L62 -298 L72 -286 L18 -218 C20 -118 24 -35 36 6 Z"
        fill={`url(#${id}-bark)`}
      />
      <g transform={`rotate(${swayDeg} 0 -240)`}>
        <ellipse cx="-68" cy="-315" fill="#235C38" rx="68" ry="58" />
        <ellipse cx="72" cy="-308" fill="#205534" rx="72" ry="60" />
        <ellipse cx="4" cy="-370" fill="#25623B" rx="88" ry="72" />
        <ellipse cx="0" cy="-288" fill="#1F5232" rx="108" ry="52" />
        <ellipse cx="-56" cy="-326" fill={`url(#${id}-mid)`} rx="58" ry="50" />
        <ellipse cx="52" cy="-322" fill={`url(#${id}-mid)`} rx="62" ry="52" />
        <ellipse cx="-4" cy="-386" fill={`url(#${id}-mid)`} rx="76" ry="62" />
        <ellipse cx="32" cy="-404" fill={`url(#${id}-lit)`} rx="54" ry="42" />
        <ellipse cx="74" cy="-346" fill={`url(#${id}-lit)`} rx="44" ry="34" />
        <ellipse cx="-26" cy="-368" fill={`url(#${id}-lit)`} opacity="0.88" rx="46" ry="36" />
      </g>
    </g>
  );
};

/** Multi-tiered evergreen pine tree for foothills and mountain landscapes. */
export const PineTree: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect fill="#473428" height="22" width="7" x="-3.5" y="-12" />
    <polygon fill="#2E7855" points="0,-105 -22,-58 22,-58" />
    <polygon fill="#1C5440" opacity="0.55" points="0,-105 0,-58 22,-58" />
    <polygon fill="#2E7855" points="0,-78 -30,-30 30,-30" />
    <polygon fill="#1C5440" opacity="0.58" points="0,-78 0,-30 30,-30" />
    <polygon fill="#2E7855" points="0,-52 -38,-6 38,-6" />
    <polygon fill="#1C5440" opacity="0.62" points="0,-52 0,-6 38,-6" />
  </g>
);

/** Glossy red apple with leaf — ideal for orchard & kids math stories. */
export const Apple: React.FC<{x: number; y: number; scale?: number; opacity?: number}> = ({x, y, scale = 1, opacity = 1}) => {
  if (opacity <= 0.01) return null;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -18 C-18 -24 -26 -4 -20 14 C-14 26 -4 26 0 22 C4 26 14 26 20 14 C26 -4 18 -24 0 -18 Z" fill="#E63E3E" stroke="#961D1D" strokeWidth="2.5" />
      <ellipse cx="-8" cy="-6" fill="#FF9E9E" opacity="0.6" rx="5" ry="9" transform="rotate(-18 -8 -6)" />
      <path d="M0 -18 Q2 -28 8 -32" fill="none" stroke="#6B4423" strokeLinecap="round" strokeWidth="3.5" />
      <path d="M2 -24 Q16 -34 22 -22 Q12 -16 2 -24 Z" fill="#4EB857" stroke="#256E32" strokeWidth="1.8" />
    </g>
  );
};

/** Small silhouette birds gliding smoothly across an outdoor sky. */
export const GlidingBirds: React.FC<{frame: number; startX?: number; y?: number; count?: number; speed?: number}> = ({
  frame,
  startX = -960,
  y = -320,
  count = 3,
  speed = 1.5,
}) => (
  <>
    {Array.from({length: count}, (_, b) => {
      const bx = startX + b * 54 + frame * speed;
      const by = y + b * 24 + Math.sin((frame + b * 14) / 14) * 8;
      const wing = Math.sin((frame + b * 8) / 5) * 6;
      return (
        <path
          d={`M${bx - 12} ${by + wing} Q${bx - 6} ${by - 6} ${bx} ${by} Q${bx + 6} ${by - 6} ${bx + 12} ${by + wing}`}
          fill="none"
          key={b}
          opacity="0.65"
          stroke="#1E3F5A"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      );
    })}
  </>
);
