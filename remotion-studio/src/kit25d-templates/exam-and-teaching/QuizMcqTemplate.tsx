import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinemaGrade, enterStyle, makeCues, prog, StepProgressBar, StudioBackdrop, TitleBadge, useBanglaFont} from '../../kit25d';

/**
 * Starter Template: Interactive MCQ / Knowledge Check (1920×1080, 30 fps, 10s).
 * Built-in 3-second Thinking Pause countdown bar before revealing the correct
 * answer + explanation, following CLAUDE.md & muse-student-engagement rules.
 */
const CUES = {question: 0.3, options: 1.4, thinkStart: 2.8, reveal: 6.2, explain: 7.2, end: 9.8};

export const QuizMcqTemplate: React.FC<{
  kicker?: string;
  title?: string;
  question?: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
}> = ({
  kicker = 'MUSE QUIZ TEMPLATE · একটু ভেবে বলো',
  title = 'জ্ঞান যাচাই (Knowledge Check)',
  question = 'সালোকসংশ্লেষণে শর্করা তৈরির কার্বন মূলত কোন উৎস থেকে আসে?',
  options = ['মাটি থেকে', 'পানি থেকে', 'বাতাসের কার্বন ডাই-অক্সাইড (CO₂)', 'সূর্যের আলো থেকে'],
  correctIndex = 2,
  explanation = 'সঠিক উত্তর: CO₂-এর কার্বন দিয়ে শর্করার কাঠামো তৈরি হয়। মাটি পানি ও খনিজ জোগায়।',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const thinkP = interpolate(frame, [cue('thinkStart'), cue('reveal')], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const revealP = prog(frame, cue('reveal'), 18);
  const expP = prog(frame, cue('explain'), 18);
  const activeStage = frame < cue('thinkStart') ? 0 : frame < cue('reveal') ? 1 : 2;
  const labels = ['ক', 'খ', 'গ', 'ঘ'];

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="quiz" />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Main Quiz Frosted Card */}
      <div
        style={{
          backdropFilter: 'blur(14px)',
          background: 'rgba(10, 26, 44, 0.88)',
          border: '1.5px solid rgba(120, 200, 245, 0.32)',
          borderRadius: 28,
          boxShadow: '0 26px 64px rgba(2, 10, 22, 0.52)',
          left: 160,
          padding: '34px 46px',
          position: 'absolute',
          right: 160,
          top: 165,
          ...enterStyle(frame, cue('question')),
        }}
      >
        {/* Question */}
        <div style={{color: '#FFFFFF', fontSize: 38, lineHeight: 1.35, textAlign: 'center'}}>{question}</div>

        {/* 3-Second Thinking Pause Progress Bar */}
        <div style={{alignItems: 'center', display: 'flex', gap: 16, justifyContent: 'center', marginTop: 22}}>
          <span style={{color: '#F6C94E', fontSize: 22}}>{revealP > 0.1 ? 'উত্তর প্রকাশ!' : 'একটু ভাবো...'}</span>
          <div style={{background: 'rgba(255,255,255,0.14)', borderRadius: 99, height: 10, overflow: 'hidden', width: 340}}>
            <div style={{background: revealP > 0.1 ? '#3BE39A' : '#F6C94E', height: '100%', width: `${thinkP * 100}%`}} />
          </div>
        </div>

        {/* 2×2 Option Grid */}
        <div style={{display: 'grid', gap: 22, gridTemplateColumns: '1fr 1fr', marginTop: 30}}>
          {options.map((opt, idx) => {
            const p = prog(frame, cue('options') + idx * 7, 16);
            const isCorrect = idx === correctIndex;
            const bg = isCorrect && revealP > 0.2 ? 'rgba(59, 227, 154, 0.24)' : 'rgba(255, 255, 255, 0.06)';
            const border = isCorrect && revealP > 0.2 ? '#3BE39A' : 'rgba(255, 255, 255, 0.2)';
            const dim = !isCorrect && revealP > 0.2 ? 1 - revealP * 0.5 : 1;
            return (
              <div
                key={opt}
                style={{
                  alignItems: 'center',
                  background: bg,
                  border: `2px solid ${border}`,
                  borderRadius: 18,
                  color: '#FFFFFF',
                  display: 'flex',
                  fontSize: 28,
                  gap: 16,
                  opacity: p * dim,
                  padding: '22px 26px',
                  transform: `translateY(${(1 - p) * 18}px) scale(${isCorrect ? 1 + revealP * 0.03 : 1})`,
                }}
              >
                <span
                  style={{
                    alignItems: 'center',
                    background: isCorrect && revealP > 0.2 ? '#3BE39A' : 'rgba(246, 201, 78, 0.22)',
                    borderRadius: '50%',
                    color: isCorrect && revealP > 0.2 ? '#07241A' : '#F6C94E',
                    display: 'flex',
                    flexShrink: 0,
                    fontSize: 24,
                    height: 44,
                    justifyContent: 'center',
                    width: 44,
                  }}
                >
                  {labels[idx] ?? idx + 1}
                </span>
                <span style={{flex: 1}}>{opt}</span>
                {isCorrect && revealP > 0.4 ? <span style={{color: '#3BE39A', fontSize: 30}}>✓</span> : null}
              </div>
            );
          })}
        </div>

        {/* Explanation Banner */}
        <div
          style={{
            background: 'rgba(59, 227, 154, 0.16)',
            border: '1.5px solid #3BE39A',
            borderRadius: 16,
            color: '#E6FFF2',
            fontSize: 25,
            marginTop: 28,
            opacity: expP,
            padding: '16px 26px',
            textAlign: 'center',
            transform: `translateY(${(1 - expP) * 14}px)`,
          }}
        >
          {explanation}
        </div>
      </div>

      <StepProgressBar activeIndex={activeStage} fontFamily={font} frame={frame} highlightAll={revealP > 0.5} steps={['১. প্রশ্ন', '২. ভাবার সময় (৩ সে.)', '৩. সঠিক উত্তর ও ব্যাখ্যা']} />
      <CinemaGrade grain={0.03} vignette={0.3} warmBloom={0.08} />
    </AbsoluteFill>
  );
};
