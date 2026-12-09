import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type MorphTransitionProps = {
  durationInFrames: number;
  fromWidth?: number;
  toWidth?: number;
  height?: number;
  fromRadius?: number;
  toRadius?: number;
  color?: string;
};

/** Morph one shared shape; use only when both scenes share the same visual object. */
export const MorphTransition: React.FC<MorphTransitionProps> = ({
  durationInFrames,
  fromWidth = 150,
  toWidth = 230,
  height = 150,
  fromRadius = 75,
  toRadius = 16,
  color = '#FD9E01',
}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(1, Math.floor(durationInFrames) - 1);
  const width = interpolate(frame, [0, endFrame], [fromWidth, toWidth], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const borderRadius = interpolate(frame, [0, endFrame], [fromRadius, toRadius], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        background: 'linear-gradient(135deg, #010B63, #004CD5)',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        aria-label="Shared diagram shape morph"
        style={{
          backgroundColor: color,
          borderRadius,
          boxShadow: '0 0 36px #FD9E0155',
          height,
          width,
        }}
      />
    </AbsoluteFill>
  );
};
