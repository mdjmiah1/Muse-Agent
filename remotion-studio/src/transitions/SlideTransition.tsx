import React, {type ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type TransitionProps = {
  from: ReactNode;
  to: ReactNode;
  durationInFrames: number;
};

/** Push the outgoing scene left while bringing the next scene in from the right. */
export const SlideTransition: React.FC<TransitionProps> = ({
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
  const outgoingX = -100 * progress;
  const incomingX = 100 * (1 - progress);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${outgoingX}%)`}}>
        {from}
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${incomingX}%)`}}>
        {to}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
