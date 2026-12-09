import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

/** Draw and pulse an editable SVG bulb, used where an emoji video decoder fails. */
export const LightBulbSvgMotion: React.FC<{size?: number}> = ({size = 88}) => {
  const frame = useCurrentFrame() % 48;
  const glow = interpolate(frame, [0, 24, 47], [0.3, 0.95, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rayOpacity = interpolate(frame, [0, 24, 47], [0.6, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <svg width={size} height={size} viewBox="0 0 128 128" role="img" aria-label="Pulsing light bulb">
      <circle cx="64" cy="59" r="53" fill="#FFC94D" opacity={glow * 0.2} />
      <g stroke="#FFB21A" strokeLinecap="round" strokeWidth="7" opacity={rayOpacity}>
        <path d="M64 5v9M23 22l7 7M105 22l-7 7M10 62h10M108 62h10" />
      </g>
      <path d="M64 20c-20 0-35 15-35 35 0 14 7 23 17 33 5 5 7 10 7 16h22c0-6 2-11 7-16 10-10 17-19 17-33 0-20-15-35-35-35Z" fill="#FFD85A" stroke="#F2A900" strokeWidth="5" strokeLinejoin="round" />
      <path d="M52 104h24M54 112h20M58 120h12" stroke="#65738A" strokeWidth="6" strokeLinecap="round" />
      <path d="M51 65c3 6 7 9 13 9s10-3 13-9" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
};
