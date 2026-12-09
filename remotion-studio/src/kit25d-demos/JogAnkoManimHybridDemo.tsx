import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {CinemaGrade, enterStyle, prog, useBanglaFont} from '../kit25d';

/**
 * Hybrid Workflow Demo: Manim Community (1080p place-value & carry engine) + Remotion (Bangla HUD & CinemaGrade).
 * Solves 27 + 15 = 42 visually: 10 unit cubes fuse into 1 emerald Ten-Rod (হাতে ১ দশক).
 */
export const JogAnkoManimHybridDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const font = useBanglaFont();

  // Synced to the ~12-second (360-frame) Manim scene beats
  const activeStage = frame < 105 ? 0 : frame < 195 ? 1 : frame < 285 ? 2 : 3;

  return (
    <AbsoluteFill style={{backgroundColor: '#081626'}}>
      <OffthreadVideo src={staticFile('manim/JogAnkoCarryDemo.mp4')} />

      {/* Top-left Frosted Bangla Title */}
      <div
        style={{
          backdropFilter: 'blur(10px)',
          background: 'rgba(8, 22, 38, 0.78)',
          border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: 18,
          left: 48,
          padding: '12px 24px',
          position: 'absolute',
          top: 28,
          ...enterStyle(frame, 4),
        }}
      >
        <div style={{color: '#F6C94E', fontFamily: font, fontSize: 20, letterSpacing: 0.8}}>MANIM + REMOTION HYBRID · প্রাথমিক গণিত</div>
        <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 42, lineHeight: 1.2, marginTop: 2}}>হাতে রেখে যোগ — ২৭ + ১৫ = ৪২</div>
      </div>

      {/* Single-line 4-stage live Bengali progress bar */}
      <div
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(10px)',
          background: 'rgba(8, 22, 38, 0.86)',
          border: `1.5px solid ${activeStage === 3 ? '#3BE39A' : 'rgba(255,255,255,0.22)'}`,
          borderRadius: 999,
          bottom: 26,
          display: 'flex',
          gap: 12,
          left: '50%',
          opacity: prog(frame, 8, 18),
          padding: '8px 24px',
          position: 'absolute',
          transform: 'translateX(-50%)',
        }}
      >
        {['১. দশক ও একক সাজাই', '২. এককের যোগ (৭+৫=১২)', '৩. হাতে ১ দশক', '৪. উত্তর: ৪২'].map((step, idx) => {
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

      <CinemaGrade grain={0.03} vignette={0.26} warmBloom={0.06} />
    </AbsoluteFill>
  );
};
