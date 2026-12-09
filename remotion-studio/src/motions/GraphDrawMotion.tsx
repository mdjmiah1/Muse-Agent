import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type GraphDrawMotionProps = {durationInFrames?: number};

/** Draw axes first, then reveal a straight-line graph. */
export const GraphDrawMotion: React.FC<GraphDrawMotionProps> = ({durationInFrames = 75}) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(1, durationInFrames - 1);
  const progress = interpolate(frame, [0, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const axisProgress = Math.min(1, progress * 2.5);
  const graphProgress = Math.max(0, Math.min(1, (progress - 0.25) / 0.75));

  return (
    <AbsoluteFill style={{alignItems: 'center', backgroundColor: '#FFFFFF', display: 'flex', justifyContent: 'center'}}>
      <svg width="800" height="500" viewBox="0 0 800 500" role="img" aria-label="Graph axes and rising line">
        <path d="M120 420 H700" fill="none" pathLength={1} stroke="#004CD5" strokeDasharray={1} strokeDashoffset={1 - axisProgress} strokeWidth={6} />
        <path d="M160 450 V60" fill="none" pathLength={1} stroke="#004CD5" strokeDasharray={1} strokeDashoffset={1 - axisProgress} strokeWidth={6} />
        <path d="M160 410 L620 100" fill="none" pathLength={1} stroke="#FD9E01" strokeDasharray={1} strokeDashoffset={1 - graphProgress} strokeLinecap="round" strokeWidth={9} />
        <text x="675" y="455" fill="#010B63" fontSize="32">x</text>
        <text x="125" y="85" fill="#010B63" fontSize="32">y</text>
      </svg>
    </AbsoluteFill>
  );
};
