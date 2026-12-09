import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type DiagramBuildMotionProps = {durationInFrames?: number};

/** Build a three-node process diagram in order, then connect the nodes. */
export const DiagramBuildMotion: React.FC<DiagramBuildMotionProps> = ({durationInFrames = 75}) => {
  const frame = useCurrentFrame();
  const interval = durationInFrames / 4;
  const nodeOpacity = (index: number) => interpolate(frame, [index * interval, index * interval + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineProgress = (index: number) => interpolate(frame, [(index + 1) * interval, (index + 1) * interval + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', background: 'linear-gradient(135deg, #010B63, #004CD5)', display: 'flex', justifyContent: 'center'}}>
      <svg width="1000" height="300" viewBox="0 0 1000 300" role="img" aria-label="Three-step process diagram">
        <path d="M275 150 H395" fill="none" pathLength={1} stroke="#FD9E01" strokeDasharray={1} strokeDashoffset={1 - lineProgress(0)} strokeWidth={8} />
        <path d="M605 150 H725" fill="none" pathLength={1} stroke="#FD9E01" strokeDasharray={1} strokeDashoffset={1 - lineProgress(1)} strokeWidth={8} />
        {[0, 1, 2].map((index) => {
          const x = 170 + index * 330;
          const label = ['শুরু', 'প্রক্রিয়া', 'ফলাফল'][index];
          const opacity = nodeOpacity(index);
          return (
            <g key={label} opacity={opacity}>
              <rect x={x - 105} y="95" width="210" height="110" rx="20" fill="#FFFFFF" />
              <text x={x} y="160" fill="#010B63" fontSize="30" fontFamily="sans-serif" textAnchor="middle">{label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
