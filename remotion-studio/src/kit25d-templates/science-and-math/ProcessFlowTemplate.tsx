import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  enterStyle,
  FlowCurve,
  FlowDots,
  GlassCard,
  makeCues,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export type ProcessStep = {
  title: string;
  subtitle: string;
  detail: string;
  accent: string;
  badge: string;
};

/**
 * Starter Template: Step-by-Step Process / Flowchart Explainer (1920×1080, 30 fps, 12s).
 * Ideal for Science cycles, Biology processes (digestion, circulation), Geography,
 * Civics workflows, and Computer Science algorithms.
 */
const CUES = {intro: 0.2, step1: 1.0, step2: 3.6, step3: 6.2, step4: 8.8, end: 11.8};

const DEFAULT_STEPS: ProcessStep[] = [
  {
    accent: '#38BDF8',
    badge: '১',
    detail: 'খাবার মুখগহ্বরে দাঁত দিয়ে চর্বণ ও লালারসের অ্যামাইলেজ এনজাইম দ্বারা শ্বেতসার ভাঙতে শুরু করে।',
    subtitle: 'চর্বণ ও লালারস',
    title: 'মুখগহ্বর',
  },
  {
    accent: '#F59E0B',
    badge: '২',
    detail: 'পাকস্থলীতে হাইড্রোক্লোরিক অ্যাসিড জীবাণু ধ্বংস করে এবং পেপসিন এনজাইম আমিষ পরিপাক শুরু করে।',
    subtitle: 'অ্যাসিড ও পেপসিন',
    title: 'পাকস্থলী',
  },
  {
    accent: '#34D399',
    badge: '৩',
    detail: 'ক্ষুদ্রান্ত্রে পিত্তরস ও অগ্ন্যাশয় রসের সাহায্যে সম্পূর্ণ পরিপাক হয় এবং ভিলাই দিয়ে পুষ্টি শোষিত হয়।',
    subtitle: 'সম্পূর্ণ শোষণ',
    title: 'ক্ষুদ্রান্ত্র',
  },
  {
    accent: '#A78BFA',
    badge: '৪',
    detail: 'বৃহদান্ত্রে অতিরিক্ত পানি ও খনিজ লবণ শোষিত হয় এবং অপাচ্য অংশ শরীর থেকে নিষ্কাশিত হয়।',
    subtitle: 'পানি শোষণ',
    title: 'বৃহদান্ত্র',
  },
];

export const ProcessFlowTemplate: React.FC<{
  kicker?: string;
  title?: string;
  steps?: ProcessStep[];
}> = ({
  kicker = 'MUSE PROCESS TEMPLATE · ধাপে ধাপে প্রক্রিয়া',
  title = 'মানবদেহে খাদ্য পরিপাক প্রক্রিয়া',
  steps = DEFAULT_STEPS,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const stepFrames = [cue('step1'), cue('step2'), cue('step3'), cue('step4')];
  const activeIdx =
    frame < stepFrames[1] ? 0 : frame < stepFrames[2] ? 1 : frame < stepFrames[3] ? 2 : 3;

  // Node center coordinates in 1920×1080 space
  const nodeXs = [270, 730, 1190, 1650];
  const nodeY = 470;
  const activeStep = steps[activeIdx] ?? steps[0];
  const detailP = prog(frame, stepFrames[activeIdx] + 6, 16);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="biology" />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Connecting Animated Flow Arrows between nodes */}
      <svg height={1080} style={{left: 0, pointerEvents: 'none', position: 'absolute', top: 0}} width={1920}>
        {[0, 1, 2].map((i) => {
          const fromX = nodeXs[i] + 150;
          const toX = nodeXs[i + 1] - 150;
          const midX = (fromX + toX) / 2;
          const arrowP = prog(frame, stepFrames[i + 1] - 14, 22);
          const color = steps[i + 1]?.accent ?? '#38BDF8';
          return (
            <g key={i}>
              <FlowCurve
                color={color}
                ctrl={{x: midX, y: nodeY - 26}}
                from={{x: fromX, y: nodeY}}
                progress={arrowP}
                to={{x: toX, y: nodeY}}
                width={5}
              />
              {arrowP > 0.45 ? (
                <FlowDots
                  active={arrowP}
                  count={3}
                  ctrl={{x: midX, y: nodeY - 26}}
                  fps={fps}
                  frame={frame}
                  from={{x: fromX, y: nodeY}}
                  render={() => <circle fill={color} r={5} />}
                  to={{x: toX, y: nodeY}}
                  travelSeconds={1.6}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Process Nodes */}
      {steps.slice(0, 4).map((s, idx) => {
        const appear = prog(frame, stepFrames[idx] - 6, 18);
        const isActive = idx === activeIdx;
        const isDone = idx < activeIdx;
        const glow = isActive ? `0 0 42px ${s.accent}55, 0 22px 48px rgba(0,0,0,0.45)` : '0 14px 32px rgba(0,0,0,0.35)';
        const scale = interpolate(appear, [0, 1], [0.88, isActive ? 1.06 : 0.96], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={s.title}
            style={{
              alignItems: 'center',
              backdropFilter: 'blur(12px)',
              background: isActive ? 'rgba(15, 38, 64, 0.94)' : 'rgba(10, 26, 44, 0.76)',
              border: `2px solid ${isActive ? s.accent : isDone ? `${s.accent}88` : 'rgba(255,255,255,0.16)'}`,
              borderRadius: 24,
              boxShadow: glow,
              display: 'flex',
              flexDirection: 'column',
              height: 230,
              justifyContent: 'center',
              left: nodeXs[idx] - 145,
              opacity: Math.max(0.22, appear),
              padding: '20px 22px',
              position: 'absolute',
              textAlign: 'center',
              top: nodeY - 115,
              transform: `scale(${scale})`,
              width: 290,
            }}
          >
            <div
              style={{
                alignItems: 'center',
                background: isActive || isDone ? s.accent : 'rgba(255,255,255,0.12)',
                borderRadius: '50%',
                color: isActive || isDone ? '#071424' : '#FFFFFF',
                display: 'flex',
                fontSize: 28,
                height: 56,
                justifyContent: 'center',
                marginBottom: 14,
                width: 56,
              }}
            >
              {s.badge || toBanglaNum(idx + 1)}
            </div>
            <div style={{color: '#FFFFFF', fontSize: 32, lineHeight: 1.2}}>{s.title}</div>
            <div style={{color: s.accent, fontSize: 21, marginTop: 8}}>{s.subtitle}</div>
          </div>
        );
      })}

      {/* Active Step Frosted Explanation Card */}
      <GlassCard
        accent={activeStep.accent}
        borderRadius={24}
        focused
        padding="26px 40px"
        sheenProgress={detailP}
        style={{
          bottom: 112,
          left: 220,
          opacity: detailP,
          position: 'absolute',
          right: 220,
          transform: `translateY(${(1 - detailP) * 18}px)`,
        }}
      >
        <div style={{alignItems: 'center', display: 'flex', gap: 16}}>
          <span
            style={{
              background: activeStep.accent,
              borderRadius: 12,
              color: '#071424',
              fontSize: 22,
              padding: '6px 16px',
            }}
          >
            ধাপ {toBanglaNum(activeIdx + 1)} · {activeStep.title}
          </span>
          <span style={{color: '#CFE6FA', fontSize: 23}}>{activeStep.subtitle}</span>
        </div>
        <div style={{color: '#FFFFFF', fontSize: 30, lineHeight: 1.4, marginTop: 14, ...enterStyle(frame, stepFrames[activeIdx])}}>
          {activeStep.detail}
        </div>
      </GlassCard>

      <StepProgressBar activeIndex={activeIdx} fontFamily={font} frame={frame} steps={steps.slice(0, 4).map((s) => s.title)} />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
