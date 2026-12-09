import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type StepRevealMotionProps = {durationInFrames?: number};

/** Reveal a worked solution one readable line at a time. */
export const StepRevealMotion: React.FC<StepRevealMotionProps> = ({durationInFrames = 72}) => {
  const frame = useCurrentFrame();
  const steps = ['২ + ৩ = ৫', '৫ + ৪ = ৯', 'উত্তর: ৯'];
  const interval = durationInFrames / steps.length;

  return (
    <AbsoluteFill style={{alignItems: 'flex-start', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 160}}>
      {steps.map((step, index) => {
        const start = Math.floor(index * interval);
        const opacity = interpolate(frame, [start, start + 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const x = interpolate(frame, [start, start + 8], [24, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div key={step} style={{color: index === steps.length - 1 ? '#004CD5' : '#010B63', fontSize: 60, fontWeight: index === steps.length - 1 ? 700 : 500, margin: '12px 0', opacity, transform: `translateX(${x}px)`}}>
            {step}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
