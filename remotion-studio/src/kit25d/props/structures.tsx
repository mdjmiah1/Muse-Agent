import React from 'react';

/** Cozy 2.5D village/town house for architectural scale & outdoor scenes. */
export const SmallHouse: React.FC<{x: number; y: number; scale?: number; roofColor?: string}> = ({
  x,
  y,
  scale = 1,
  roofColor = '#C45A42',
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="4" fill="#1B4226" opacity="0.32" rx="58" ry="10" />
    <rect fill="#F2ECE1" height="58" rx="3" stroke="#8F8272" strokeWidth="2" width="88" x="-44" y="-58" />
    <rect fill="#D6CEC2" height="58" width="26" x="18" y="-58" />
    <polygon fill={roofColor} points="-54,-56 0,-94 54,-56" stroke="#7A3222" strokeWidth="2" />
    <rect fill="#6E4A32" height="28" rx="2" width="16" x="-26" y="-28" />
    <rect fill="#3B6E8C" height="18" rx="2" stroke="#FFFFFF" strokeWidth="1.5" width="18" x="4" y="-42" />
  </g>
);

/** Sawtooth-roof 2.5D factory with chimney and wind-drifting animated smoke puffs. */
export const SmallFactory: React.FC<{x: number; y: number; scale?: number; frame: number}> = ({x, y, scale = 1, frame}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="4" fill="#1B4226" opacity="0.32" rx="95" ry="12" />
    {[0, 1, 2, 3].map((p) => {
      const t = ((frame / 75) + p * 0.25) % 1;
      return <circle cx={56 + t * 88} cy={-132 - t * 68} fill="#E8F1F5" key={p} opacity={(1 - t) * 0.55} r={8 + t * 18} />;
    })}
    <rect fill="#8C5343" height="72" rx="2" stroke="#593227" strokeWidth="2" width="16" x="48" y="-128" />
    <rect fill="#D9D2C7" height="8" width="16" x="48" y="-116" />
    <path d="M-78 0 L-78 -62 L-38 -84 L-38 -62 L2 -84 L2 -62 L42 -84 L42 -62 L78 -62 L78 0 Z" fill="#C9D2D9" stroke="#627380" strokeWidth="2.5" />
    <path d="M42 -62 L78 -62 L78 0 L42 0 Z" fill="#9AA9B5" />
    {[-62, -32, -2, 28].map((wx) => (
      <rect fill="#3B5D75" height="20" key={wx} rx="2" width="18" x={wx} y="-42" />
    ))}
  </g>
);
