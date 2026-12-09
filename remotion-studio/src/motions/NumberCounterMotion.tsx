import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

export type NumberCounterMotionProps = {from?: number; to?: number; suffix?: string; durationInFrames?: number};

/** Count smoothly between two values for stats and educational callouts. */
export const NumberCounterMotion: React.FC<NumberCounterMotionProps> = ({from = 0, to = 100, suffix = '%', durationInFrames = 60}) => {
  const frame = useCurrentFrame();
  const value = Math.round(interpolate(frame, [0, Math.max(1, durationInFrames)], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  return <AbsoluteFill style={{alignItems: 'center', display: 'flex', justifyContent: 'center'}}>
    <div style={{color: '#FFFFFF', fontSize: 128, fontWeight: 800, fontVariantNumeric: 'tabular-nums'}}>{value}{suffix}</div>
  </AbsoluteFill>;
};
