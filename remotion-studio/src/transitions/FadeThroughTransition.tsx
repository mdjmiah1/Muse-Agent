import React, {type ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type FadeThroughTransitionProps = {
  from: ReactNode;
  to: ReactNode;
  durationInFrames: number;
  color?: string;
};

/** Fade out through a solid board color, then fade the next scene in. */
export const FadeThroughTransition: React.FC<FadeThroughTransitionProps> = ({
  from,
  to,
  durationInFrames,
  color = '#010B63',
}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(1, Math.floor(durationInFrames) - 1);
  const midpoint = endFrame / 2;
  const outgoingOpacity = interpolate(frame, [0, midpoint], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const incomingOpacity = interpolate(frame, [midpoint, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: color, overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: outgoingOpacity}}>{from}</AbsoluteFill>
      <AbsoluteFill style={{opacity: incomingOpacity}}>{to}</AbsoluteFill>
    </AbsoluteFill>
  );
};
