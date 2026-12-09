import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type ShapeMorphMotionProps = {durationInFrames?: number};

/** Morph a rounded square into a circle and back using an animated radius. */
export const ShapeMorphMotion: React.FC<ShapeMorphMotionProps> = ({durationInFrames = 72}) => {
  const frame = useCurrentFrame();
  const radius = interpolate(frame, [0, durationInFrames / 2, durationInFrames], [18, 50, 18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rotate = interpolate(frame, [0, durationInFrames], [0, 180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{alignItems: 'center', display: 'flex', justifyContent: 'center'}}>
    <div style={{width: 240, height: 240, borderRadius: `${radius}%`, background: 'linear-gradient(135deg, #FD9E01, #FFCA62)', transform: `rotate(${rotate}deg)`}} />
  </AbsoluteFill>;
};
