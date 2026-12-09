import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {CinemaGrade, StepProgressBar, TitleBadge, useBanglaFont} from '../../kit25d';

/**
 * Starter Template: Manim + Remotion Hybrid (1920×1080, 30 fps).
 *
 * Key built-in safeguard:
 * - Offsets the Manim <OffthreadVideo> slightly upward (`translateY(-24px)`)
 *   so Manim's lower axis labels never collide with Remotion's bottom StepProgressBar.
 * - Pair with `assets/templates/manim/hybrid_starter_scene.py`.
 */
export const ManimHybridTemplate: React.FC<{
  videoPath?: string;
  kicker?: string;
  title?: string;
  steps?: string[];
}> = ({
  videoPath = 'manim/JogAnkoCarryDemo.mp4',
  kicker = 'MANIM + REMOTION HYBRID TEMPLATE',
  title = 'উচ্চতর গণিত — হাইব্রিড টেমপ্লেট',
  steps = ['১. ধারণা', '২. রূপান্তর', '৩. প্রমাণ', '৪. উত্তর'],
}) => {
  const frame = useCurrentFrame();
  const font = useBanglaFont();
  const activeIndex = Math.min(steps.length - 1, Math.floor(frame / 90));

  return (
    <AbsoluteFill style={{backgroundColor: '#081626'}}>
      {/* Slight upward offset guarantees clean separation above StepProgressBar */}
      <div style={{inset: 0, position: 'absolute', transform: 'translateY(-24px)'}}>
        <OffthreadVideo src={staticFile(videoPath)} />
      </div>

      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />
      <StepProgressBar activeIndex={activeIndex} fontFamily={font} frame={frame} steps={steps} />
      <CinemaGrade grain={0.03} vignette={0.26} warmBloom={0.06} />
    </AbsoluteFill>
  );
};
