import React, {type ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type TransitionProps = {
  from: ReactNode;
  to: ReactNode;
  durationInFrames: number;
};

/** Cross-dissolve two full-frame scenes over the requested number of frames. */
export const CrossfadeTransition: React.FC<TransitionProps> = ({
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

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010B63'}}>
      <AbsoluteFill>{from}</AbsoluteFill>
      <AbsoluteFill style={{opacity: progress}}>{to}</AbsoluteFill>
    </AbsoluteFill>
  );
};
