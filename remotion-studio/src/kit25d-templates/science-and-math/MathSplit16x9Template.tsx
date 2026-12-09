import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {
  cameraAt,
  CinemaGrade,
  Layer,
  makeCues,
  MathFormula,
  prog,
  ScreenLayer,
  Stage,
  StepProgressBar,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';

/**
 * Starter Template: Class 9–12 Math Split-Screen (Left 2.5D Visual + Right Digital Whiteboard).
 * Copy into `src/projects/<slug>/` to build board-exam step-by-step math lessons quickly.
 */
const CUES = {step1: 1.2, step2: 3.5, step3: 5.8, answer: 7.8, end: 9.8};

export const MathSplit16x9Template: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 10, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('end'), cam: {x: 15, y: 5, dolly: 40}},
  ]);

  const s1 = prog(frame, cue('step1'), 18);
  const s2 = prog(frame, cue('step2'), 18);
  const s3 = prog(frame, cue('step3'), 18);
  const ans = prog(frame, cue('answer'), 20);
  const activeStage = frame < cue('step2') ? 0 : frame < cue('answer') ? 1 : 2;

  return (
    <Stage background="radial-gradient(ellipse at 45% 45%, #112A46 0%, #071424 72%)" camera={camera}>
      {/* Left 2.5D geometric / visual diagram area */}
      <Layer z={0}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <rect fill="rgba(56,206,245,0.12)" height="380" rx="26" stroke="#38CEF5" strokeDasharray="10 8" strokeWidth="3.5" width="540" x="-780" y="-175" />
          <text fill="#9EE6FF" fontFamily={font} fontSize="32" textAnchor="middle" x="-510" y="20">বাঁ পাশে 2.5D জ্যামিতিক চিত্র</text>
        </svg>
      </Layer>

      {/* Right Digital Whiteboard Card */}
      <ScreenLayer>
        <CinemaGrade grain={0.03} vignette={0.28} warmBloom={0.08} />
        <TitleBadge fontFamily={font} frame={frame} kicker="MUSE MATH TEMPLATE · CLASS 9–12" title="গণিত স্প্লিট-স্ক্রিন সমাধান টেমপ্লেট" />

        <div
          style={{
            backdropFilter: 'blur(14px)',
            background: 'rgba(8, 22, 38, 0.88)',
            border: '1.5px solid rgba(120, 200, 245, 0.35)',
            borderRadius: 24,
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            padding: '28px 32px',
            position: 'absolute',
            right: 52,
            top: 160,
            width: 820,
          }}
        >
          <div style={{fontFamily: font, fontSize: 25, opacity: s1}}>
            <span style={{color: '#4CD9FF'}}>ধাপ ১:</span> প্রদত্ত তথ্য ও সূত্র লিখুন
          </div>
          <div style={{alignItems: 'center', display: 'flex', fontFamily: font, fontSize: 26, opacity: s2}}>
            <span style={{color: '#4CD9FF', marginRight: 14}}>ধাপ ২:</span>
            <MathFormula color="#FFFFFF" fontSize={32} tex="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />
          </div>
          <div style={{alignItems: 'center', display: 'flex', fontFamily: font, fontSize: 25, opacity: s3}}>
            <span style={{color: '#4CD9FF', marginRight: 14}}>ধাপ ৩:</span>
            <MathFormula color="#FFE08A" fontSize={30} tex="\int_1^4 (0.25x^2 + 0.5)\,dx = 6.75" />
          </div>
          <div style={{background: 'rgba(59, 227, 154, 0.18)', border: '2px solid #3BE39A', borderRadius: 14, fontFamily: font, fontSize: 28, opacity: ans, padding: '14px 20px', textAlign: 'center'}}>
            <span style={{color: '#3BE39A'}}>উত্তর:</span> চূড়ান্ত ফলাফল এখানে
          </div>
        </div>

        <StepProgressBar activeIndex={activeStage} fontFamily={font} frame={frame} highlightAll={ans > 0.5} steps={['১. চিত্র ও সূত্র', '২. ধাপে ধাপে সমাধান', '৩. চূড়ান্ত উত্তর']} />
      </ScreenLayer>
    </Stage>
  );
};
