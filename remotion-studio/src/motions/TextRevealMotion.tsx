import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type TextRevealMotionProps = {text: string; durationInFrames?: number};

/** Reveal text with a left-to-right clipping mask. */
export const TextRevealMotion: React.FC<TextRevealMotionProps> = ({text, durationInFrames = 48}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{alignItems: 'center', display: 'flex', justifyContent: 'center'}}>
    <div style={{color: '#FFFFFF', fontSize: 76, fontWeight: 800, clipPath: `inset(0 ${100 - progress}% 0 0)`, whiteSpace: 'nowrap'}}>{text}</div>
  </AbsoluteFill>;
};
