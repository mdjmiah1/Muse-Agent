import React, {type ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type DiagramToDiagramTransitionProps = {
  from: ReactNode;
  to: ReactNode;
  durationInFrames: number;
};

/** Move between related diagrams with a clean left-to-right reveal. */
export const DiagramToDiagramTransition: React.FC<DiagramToDiagramTransitionProps> = ({
  from,
  to,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(1, Math.floor(durationInFrames) - 1);
  const progress = interpolate(frame, [0, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outgoingOpacity = interpolate(progress, [0, 0.35, 1], [1, 0, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reveal = interpolate(progress, [0.25, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#010B63', overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: outgoingOpacity}}>{from}</AbsoluteFill>
      <AbsoluteFill
        style={{clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`}}
      >
        {to}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
