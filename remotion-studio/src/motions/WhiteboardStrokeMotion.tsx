import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type WhiteboardStrokeMotionProps = {
  pathD: string;
  durationInFrames?: number;
  stroke?: string;
  strokeWidth?: number;
};

/** Draw an SVG stroke progressively, suitable for a formula underline or diagram edge. */
export const WhiteboardStrokeMotion: React.FC<WhiteboardStrokeMotionProps> = ({
  pathD,
  durationInFrames = 45,
  stroke = '#004CD5',
  strokeWidth = 8,
}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(1, durationInFrames - 1);
  const progress = interpolate(frame, [0, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', backgroundColor: '#FFFFFF', display: 'flex', justifyContent: 'center'}}>
      <svg width="800" height="400" viewBox="0 0 800 400" role="img" aria-label="Animated whiteboard stroke">
        <path d={pathD} fill="none" pathLength={1} stroke={stroke} strokeDasharray={1} strokeDashoffset={1 - progress} strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
      </svg>
    </AbsoluteFill>
  );
};
