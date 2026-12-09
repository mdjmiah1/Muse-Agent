import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type KineticTypographyMotionProps = {text: string; durationInFrames?: number};

/** Reveal Bengali/English words in a calm, staggered sequence. */
export const KineticTypographyMotion: React.FC<KineticTypographyMotionProps> = ({
  text,
  durationInFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(/\s+/).filter(Boolean);
  const stagger = Math.max(1, (durationInFrames - 12) / Math.max(1, words.length));

  return (
    <AbsoluteFill style={{alignItems: 'center', display: 'flex', justifyContent: 'center', padding: 48}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center'}}>
        {words.map((word, index) => {
          const start = Math.floor(index * stagger);
          const opacity = interpolate(frame, [start, start + 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = interpolate(frame, [start, start + 10], [24, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <span key={`${word}-${index}`} style={{color: 'white', fontSize: 72, fontWeight: 700, opacity, transform: `translateY(${y}px)`}}>
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
