import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {CinemaGrade, enterStyle, prog, useBanglaFont} from '../kit25d';

/**
 * Hybrid Workflow Demo: Manim Community (1080p math engine) + Remotion (Bangla HUD & CinemaGrade).
 * Demonstrates the recommended Class 9–12 math pipeline in CLAUDE.md:
 * - Complex calculus Riemann-sum morph rendered natively in Manim (public/manim/CalculusRiemannDemo.mp4)
 * - Crisp Bangla title, 4-stage live progress bar, and CinemaGrade composited in Remotion.
 */
export const ManimHybridMathDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const font = useBanglaFont();

  // Synced to the 12-second (360-frame) Manim scene beats
  const activeStage = frame < 105 ? 0 : frame < 175 ? 1 : frame < 290 ? 2 : 3;

  return (
    <AbsoluteFill style={{backgroundColor: '#081626'}}>
      <OffthreadVideo src={staticFile('manim/CalculusRiemannDemo.mp4')} />

      {/* Crisp Bangla HUD composited cleanly over the Manim 1080p math engine */}
      <div
        style={{
          backdropFilter: 'blur(10px)',
          background: 'rgba(8, 22, 38, 0.78)',
          border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: 18,
          left: 48,
          padding: '12px 24px',
          position: 'absolute',
          top: 32,
          ...enterStyle(frame, 4),
        }}
      >
        <div style={{color: '#F6C94E', fontFamily: font, fontSize: 20, letterSpacing: 0.8}}>MANIM + REMOTION HYBRID · উচ্চতর গণিত</div>
        <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 42, lineHeight: 1.2, marginTop: 2}}>ইন্টিগ্রেশন — বক্ররেখার নিচের ক্ষেত্রফল</div>
      </div>

      {/* Single-line 4-stage live Bengali progress bar */}
      <div
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(10px)',
          background: 'rgba(8, 22, 38, 0.86)',
          border: `1.5px solid ${activeStage === 3 ? '#3BE39A' : 'rgba(255,255,255,0.22)'}`,
          borderRadius: 999,
          bottom: 28,
          display: 'flex',
          gap: 12,
          left: '50%',
          opacity: prog(frame, 8, 18),
          padding: '8px 24px',
          position: 'absolute',
          transform: 'translateX(-50%)',
        }}
      >
        {['১. ফাংশন গ্রাফ', '২. রিম্যান আয়তক্ষেত্র', '৩. dx → 0 সূক্ষ্ম ভাগ', '৪. নির্দিষ্ট সমাকলন = ৬.৭৫'].map((step, idx) => {
          const isActive = idx === activeStage;
          return (
            <React.Fragment key={step}>
              <span style={{background: isActive ? 'rgba(59, 227, 154, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(215, 232, 245, 0.56)', fontFamily: font, fontSize: 23, padding: '4px 14px', whiteSpace: 'nowrap'}}>
                {step}
              </span>
              {idx < 3 ? <span style={{color: '#F6C94E', fontSize: 20, opacity: 0.78}}>→</span> : null}
            </React.Fragment>
          );
        })}
      </div>

      <CinemaGrade grain={0.03} vignette={0.28} warmBloom={0.06} />
    </AbsoluteFill>
  );
};
