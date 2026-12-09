import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type ParticleBurstMotionProps = {count?: number; durationInFrames?: number};

/** Emit lightweight deterministic particles from the center of the frame. */
export const ParticleBurstMotion: React.FC<ParticleBurstMotionProps> = ({count = 32, durationInFrames = 60}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{overflow: 'hidden'}}>
    {Array.from({length: count}, (_, i) => {
      const angle = (i * 137.5 * Math.PI) / 180;
      const distance = 30 + (i % 7) * 12;
      const x = 640 + Math.cos(angle) * distance * t * 4;
      const y = 360 + Math.sin(angle) * distance * t * 4;
      const size = 7 + (i % 5) * 2;
      const opacity = interpolate(t, [0, 0.15, 1], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', backgroundColor: i % 3 === 0 ? '#FD9E01' : '#FFFFFF', opacity, transform: 'translate(-50%, -50%)'}} />;
    })}
  </AbsoluteFill>;
};
