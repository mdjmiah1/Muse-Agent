import React from 'react';

export type BunnyPose = 'idle' | 'hop' | 'wave' | 'point' | 'celebrate';

/**
 * Articulated 2.5D Rigged Story Character ("Tuktuk" Bunny).
 * Independent joints: hop squash/stretch, head nod, left/right floppy ears,
 * eye blink, left/right arms (`idle | hop | wave | point | celebrate`), legs & tail.
 */
export const RiggedBunny: React.FC<{
  x: number;
  y: number;
  frame: number;
  pose?: BunnyPose;
  scale?: number;
  overallColor?: string;
}> = ({x, y, frame, pose = 'idle', scale = 1, overallColor = '#3B8AD9'}) => {
  const isHop = pose === 'hop';
  const isCelebrate = pose === 'celebrate';
  const hopCycle = isHop ? Math.abs(Math.sin(frame / 4.5)) : isCelebrate ? Math.abs(Math.sin(frame / 5.5)) : 0;
  const jumpY = isHop ? -hopCycle * 34 : isCelebrate ? -hopCycle * 48 : 0;
  const scaleY = isHop || isCelebrate ? 1 + hopCycle * 0.07 - (1 - hopCycle) * 0.04 : 1 + Math.sin(frame / 18) * 0.015;
  const scaleX = 1 / Math.sqrt(scaleY);

  const earL = -14 + Math.sin(frame / 8) * (isCelebrate ? 14 : 6) - hopCycle * 10;
  const earR = 14 - Math.sin(frame / 8 + 0.6) * (isCelebrate ? 14 : 6) + hopCycle * 10;
  const blink = frame % 92 < 4;
  const headTilt = pose === 'point' ? -6 + Math.sin(frame / 10) * 3 : isCelebrate ? Math.sin(frame / 6) * 7 : Math.sin(frame / 20) * 2;
  const armLRot = pose === 'wave' ? -125 + Math.sin(frame / 3.5) * 24 : isCelebrate ? -145 + Math.sin(frame / 5) * 14 : -18;
  const armRRot = pose === 'point' ? -72 + Math.sin(frame / 8) * 6 : isCelebrate ? -145 - Math.sin(frame / 5) * 14 : 18;

  return (
    <g transform={`translate(${x}, ${y + jumpY}) scale(${scale * scaleX}, ${scale * scaleY})`}>
      <circle cx="-48" cy="-58" fill="#FFFFFF" r="20" stroke="#C5D1DB" strokeWidth="2.5" />
      <ellipse cx="-22" cy="-14" fill="#EBF1F5" rx="22" ry="13" stroke="#9FB2C2" strokeWidth="2.5" />
      <ellipse cx="24" cy="-14" fill="#FFFFFF" rx="24" ry="13" stroke="#9FB2C2" strokeWidth="2.5" />
      <g transform={`translate(-34, -92) rotate(${armLRot})`}>
        <rect fill="#F2F6FA" height="54" rx="12" stroke="#9FB2C2" strokeWidth="2.5" width="22" x="-11" y="-6" />
      </g>
      <ellipse cx="0" cy="-76" fill="#FFFFFF" rx="46" ry="56" stroke="#9FB2C2" strokeWidth="3" />
      <path d="M-38 -74 L38 -74 L42 -30 Q0 -14 -42 -30 Z" fill={overallColor} stroke="#225B94" strokeWidth="2.5" />
      <rect fill={overallColor} height="32" rx="5" width="12" x="-26" y="-102" />
      <rect fill={overallColor} height="32" rx="5" width="12" x="14" y="-102" />
      <circle cx="-20" cy="-74" fill="#F6C94E" r="5" />
      <circle cx="20" cy="-74" fill="#F6C94E" r="5" />
      <g transform={`translate(34, -92) rotate(${armRRot})`}>
        <rect fill="#FFFFFF" height="56" rx="12" stroke="#9FB2C2" strokeWidth="2.5" width="22" x="-11" y="-6" />
      </g>
      <g transform={`translate(0, -148) rotate(${headTilt})`}>
        <g transform={`translate(-22, -34) rotate(${earL})`}>
          <ellipse cx="0" cy="-42" fill="#FFFFFF" rx="17" ry="48" stroke="#9FB2C2" strokeWidth="3" />
          <ellipse cx="0" cy="-40" fill="#FFB8C6" rx="9" ry="34" />
        </g>
        <g transform={`translate(22, -34) rotate(${earR})`}>
          <ellipse cx="0" cy="-42" fill="#FFFFFF" rx="17" ry="48" stroke="#9FB2C2" strokeWidth="3" />
          <ellipse cx="0" cy="-40" fill="#FFB8C6" rx="9" ry="34" />
        </g>
        <ellipse cx="0" cy="0" fill="#FFFFFF" rx="52" ry="46" stroke="#9FB2C2" strokeWidth="3" />
        <ellipse cx="-28" cy="10" fill="#FF9EB2" opacity="0.55" rx="11" ry="7" />
        <ellipse cx="28" cy="10" fill="#FF9EB2" opacity="0.55" rx="11" ry="7" />
        {blink ? (
          <>
            <path d="M-24 -6 Q-16 -12 -8 -6" fill="none" stroke="#1E2D3D" strokeLinecap="round" strokeWidth="3.5" />
            <path d="M8 -6 Q16 -12 24 -6" fill="none" stroke="#1E2D3D" strokeLinecap="round" strokeWidth="3.5" />
          </>
        ) : (
          <>
            <circle cx="-16" cy="-6" fill="#1E2D3D" r="7.5" />
            <circle cx="-18" cy="-9" fill="#FFFFFF" r="2.6" />
            <circle cx="16" cy="-6" fill="#1E2D3D" r="7.5" />
            <circle cx="14" cy="-9" fill="#FFFFFF" r="2.6" />
          </>
        )}
        <ellipse cx="0" cy="5" fill="#FF7B96" rx="6" ry="4.5" />
        <path
          d={isCelebrate ? 'M-14 14 Q0 28 14 14 Z' : 'M-12 14 Q0 24 12 14'}
          fill={isCelebrate ? '#FF7B96' : 'none'}
          stroke="#1E2D3D"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </g>
    </g>
  );
};
