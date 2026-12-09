import React, {type ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type CameraMoveTransitionProps = {
  from: ReactNode;
  to: ReactNode;
  durationInFrames: number;
  scale?: number;
  panX?: number;
  panY?: number;
};

/** Gentle push and pan to shift focus between related board views. */
export const CameraMoveTransition: React.FC<CameraMoveTransitionProps> = ({
  from,
  to,
  durationInFrames,
  scale = 1.1,
  panX = 3,
  panY = 2,
}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(1, Math.floor(durationInFrames) - 1);
  const progress = interpolate(frame, [0, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outgoingScale = interpolate(progress, [0, 1], [1, scale]);
  const incomingScale = interpolate(progress, [0, 1], [scale, 1]);
  const outgoingOpacity = 1 - progress;
  const incomingOpacity = progress;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          opacity: outgoingOpacity,
          transform: `translate(${-panX * progress}%, ${-panY * progress}%) scale(${outgoingScale})`,
        }}
      >
        {from}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: incomingOpacity,
          transform: `translate(${panX * (1 - progress)}%, ${panY * (1 - progress)}%) scale(${incomingScale})`,
        }}
      >
        {to}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
