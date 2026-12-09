import React, {type ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type WhiteboardClearTransitionProps = {
  from: ReactNode;
  to: ReactNode;
  durationInFrames: number;
  boardColor?: string;
};

/** Erase the old board, pause on clean board, then reveal the next scene. */
export const WhiteboardClearTransition: React.FC<WhiteboardClearTransitionProps> = ({
  from,
  to,
  durationInFrames,
  boardColor = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(2, Math.floor(durationInFrames) - 1);
  const eraseEnd = Math.max(1, Math.floor(endFrame * 0.4));
  const writeStart = Math.min(endFrame - 1, Math.floor(endFrame * 0.55));
  const eraseProgress = interpolate(frame, [0, eraseEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const writeProgress = interpolate(frame, [writeStart, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: boardColor, overflow: 'hidden'}}>
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${eraseProgress * 100}%)`}}>
        {from}
      </AbsoluteFill>
      <AbsoluteFill
        style={{clipPath: `inset(0 ${(1 - writeProgress) * 100}% 0 0)`}}
      >
        {to}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
