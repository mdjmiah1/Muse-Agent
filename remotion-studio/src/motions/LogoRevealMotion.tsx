import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type LogoRevealMotionProps = {label?: string};

/** Pop a simple editable text mark into view with a soft glow. */
export const LogoRevealMotion: React.FC<LogoRevealMotionProps> = ({label = 'MUSE'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - 4, fps, config: {damping: 12, mass: 0.7, stiffness: 100}});
  const glow = interpolate(frame, [8, 32], [0, 28], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  return <AbsoluteFill style={{alignItems: 'center', display: 'flex', justifyContent: 'center'}}>
    <div style={{color: '#FFFFFF', fontSize: 112, fontWeight: 900, letterSpacing: 12, opacity: pop, transform: `scale(${0.65 + pop * 0.35})`, textShadow: `0 0 ${glow}px #FD9E01`}}>{label}</div>
  </AbsoluteFill>;
};
