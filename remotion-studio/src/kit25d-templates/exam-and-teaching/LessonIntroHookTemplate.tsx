import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  FlowCurve,
  FlowDots,
  GlassCard,
  makeCues,
  prog,
  StepProgressBar,
  StudioBackdrop,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type LessonObjective = {
  title: string;
  subtitle: string;
  accent: string;
};

export type LessonIntroHookProps = {
  /** শ্রেণি, বিষয় ও অধ্যায়ের ব্যাজ */
  subjectBadge?: string;
  /** প্রথম ৩ সেকেন্ডের কৌতূহল-জাগানো প্রশ্ন (Hook) */
  hookQuestion?: string;
  /** মূল অধ্যায়ের শিরোনাম */
  chapterTitle?: string;
  /** ইংরেজি বা উপ-শিরোনাম */
  chapterSubtitle?: string;
  /** আজকের ভিডিওতে যা শেখানো হবে (৩টি লক্ষ্য সবচেয়ে ভালো দেখায়) */
  objectives?: LessonObjective[];
  theme?: BackdropTheme;
  exitFrames?: number;
  /** মাল্টি-সিন কম্পোজিশনে Sequence-এর নিজস্ব ফ্রেম দৈর্ঘ্য */
  sceneDurationInFrames?: number;
  /** ভয়েসওভারের সাথে নিখুঁত সিঙ্কের জন্য কাস্টম সেকেন্ড কিউ */
  cues?: Partial<typeof CUES>;
};

const DEFAULT_OBJECTIVES: LessonObjective[] = [
  {
    accent: '#38BDF8',
    subtitle: 'কেন ছোট তরঙ্গদৈর্ঘ্যের আলো বেশি ছড়ায়',
    title: 'র‍্যালে বিক্ষেপণ নীতি',
  },
  {
    accent: '#F6C94E',
    subtitle: 'দুপুরে নীল আকাশ বনাম সন্ধ্যায় লাল সূর্য',
    title: 'আকাশের রঙের রহস্য',
  },
  {
    accent: '#34D399',
    subtitle: 'বোর্ড পরীক্ষার গুরুত্বপূর্ণ ২টি প্রশ্ন সমাধান',
    title: 'পরীক্ষার প্রস্তুতি',
  },
];

const CUES = {badge: 0.2, hook: 0.5, title: 2.9, roadmap: 5.1, end: 9.8};

/**
 * Starter Template: Cinematic Lesson Intro & Curiosity Hook (1920×1080, 30 fps, 10s).
 * 3-act opening sequence:
 * 1) Subject badge + word-by-word curiosity hook question (0–2.9s)
 * 2) Hero chapter title reveal inside a glowing GlassCard (2.9–5.1s)
 * 3) "আজ আমরা যা শিখব" 3-card learning roadmap (5.1–9.8s)
 */
export const LessonIntroHookTemplate: React.FC<LessonIntroHookProps> = ({
  chapterSubtitle = 'Dispersion & Scattering of Light',
  chapterTitle = 'আলোর বিচ্ছুরণ ও বিক্ষেপণ',
  cues,
  exitFrames = 16,
  hookQuestion = 'আকাশের রঙ নীল কেন, আর সূর্যাস্তে লাল হয় কেন?',
  objectives = DEFAULT_OBJECTIVES,
  sceneDurationInFrames,
  subjectBadge = 'শ্রেণি ১০ · পদার্থবিজ্ঞান · অধ্যায় ৫',
  theme = 'physics',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: compDuration, fps} = useVideoConfig();
  const durationInFrames = sceneDurationInFrames ?? compDuration;
  const font = useBanglaFont();
  const {cue} = makeCues({...CUES, ...cues}, fps);

  const badgeP = spring({config: {damping: 20, stiffness: 130}, fps, frame: frame - cue('badge')});
  const titleP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - cue('title')});
  const roadmapP = spring({config: {damping: 20, stiffness: 120}, fps, frame: frame - cue('roadmap')});

  const clampedBadge = interpolate(badgeP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const clampedTitle = interpolate(titleP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const clampedRoadmap = interpolate(roadmapP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Smoothly lift the Hook Question well above the Chapter Title card (zero overlap)
  const hookLiftY = interpolate(frame, [cue('title') - 6, cue('title') + 18], [0, -252], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hookScale = interpolate(frame, [cue('title') - 6, cue('title') + 18], [1, 0.54], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hookOpacityShift = interpolate(frame, [cue('title') - 6, cue('title') + 18], [1, 0.88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gently lift Chapter Title card into the upper-middle zone when Roadmap enters
  const titleLiftY = interpolate(frame, [cue('roadmap') - 6, cue('roadmap') + 18], [0, -135], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleScale = interpolate(frame, [cue('roadmap') - 6, cue('roadmap') + 18], [1, 0.88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const branchP = prog(frame, cue('roadmap') - 4, 24);
  const titleSheen = prog(frame, cue('title') + 10, 34);
  const exit = interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeStage = frame < cue('title') ? 0 : frame < cue('roadmap') ? 1 : 2;
  const hookWords = hookQuestion.split(' ');

  // Dynamically adapt grid columns, card density & branch endpoints for 1–6 objectives
  const visibleObjectives = objectives.slice(0, 6);
  const count = Math.max(1, visibleObjectives.length);
  const isTwoRow = count >= 5;
  const cols = isTwoRow ? 3 : count;
  const sideMargin = 115;
  const gridGap = isTwoRow ? 20 : count === 4 ? 22 : 28;
  const gridWidth = 1920 - sideMargin * 2;
  const colWidth = (gridWidth - gridGap * (cols - 1)) / cols;
  const topRowCount = Math.min(cols, count);

  const branchTargets = Array.from({length: topRowCount}, (_, i) => {
    const toX = sideMargin + i * (colWidth + gridGap) + colWidth / 2;
    const fromSpread = topRowCount === 1 ? 0 : ((i / (topRowCount - 1)) - 0.5) * 420;
    const fromX = 960 + fromSpread;
    return {
      color: visibleObjectives[i]?.accent ?? '#38BDF8',
      ctrl: {x: (fromX + toX) / 2, y: isTwoRow ? 515 : 532},
      from: {x: fromX, y: 454},
      to: {x: toX, y: isTwoRow ? 580 : 618},
    };
  });

  return (
    <AbsoluteFill style={{fontFamily: font, opacity: exit}}>
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme={theme} />

      {/* Subtle Rotating Geometric Orbital Rings in Background */}
      <svg
        height={1080}
        style={{inset: 0, opacity: 0.22, pointerEvents: 'none', position: 'absolute'}}
        viewBox="0 0 1920 1080"
        width={1920}
      >
        <g transform={`translate(960 470) rotate(${frame * 0.18})`}>
          <circle cx={0} cy={0} fill="none" r={330} stroke="#38BDF8" strokeDasharray="10 14" strokeWidth={1.5} />
          <circle cx={330} cy={0} fill="#F6C94E" r={5} />
        </g>
        <g transform={`translate(960 470) rotate(${-frame * 0.12})`}>
          <circle cx={0} cy={0} fill="none" r={455} stroke="#93C5FD" strokeDasharray="4 18" strokeWidth={1.2} />
          <circle cx={-455} cy={0} fill="#34D399" r={4.5} />
        </g>
      </svg>

      {/* Top Subject & Chapter Pill */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          left: 0,
          opacity: clampedBadge,
          position: 'absolute',
          right: 0,
          top: 56,
          transform: `translateY(${interpolate(clampedBadge, [0, 1], [-24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
        }}
      >
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(12px)',
            background: 'rgba(12, 30, 54, 0.85)',
            border: '1.5px solid rgba(246, 201, 78, 0.5)',
            borderRadius: 99,
            boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
            color: '#F6C94E',
            display: 'inline-flex',
            fontSize: 25,
            gap: 14,
            padding: '10px 30px',
          }}
        >
          <span style={{background: '#F6C94E', borderRadius: '50%', boxShadow: '0 0 12px #F6C94E', height: 10, width: 10}} />
          <span>{subjectBadge}</span>
        </div>
      </div>

      {/* Act 1: Curiosity Hook Question (lifts smoothly into a top eyebrow pill in Act 2) */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          left: 160,
          opacity: hookOpacityShift,
          position: 'absolute',
          right: 160,
          textAlign: 'center',
          top: 375,
          transform: `translateY(${hookLiftY}px) scale(${hookScale})`,
        }}
      >
        <div style={{color: '#7DD3FC', fontSize: 28, marginBottom: 16}}>আজকের কৌতূহল</div>
        <div style={{color: '#FFFFFF', fontSize: 64, lineHeight: 1.38}}>
          {hookWords.map((w, i) => {
            const p = interpolate(frame, [cue('hook') + i * 4, cue('hook') + i * 4 + 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  marginRight: 16,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </div>

      {/* Act 2: Hero Chapter Title GlassCard */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          left: 180,
          opacity: clampedTitle,
          position: 'absolute',
          right: 180,
          top: 380,
          transform: `translateY(${titleLiftY + interpolate(clampedTitle, [0, 1], [36, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px) scale(${titleScale * interpolate(clampedTitle, [0, 1], [0.92, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
        }}
      >
        <GlassCard
          accent="#38BDF8"
          borderRadius={30}
          focused
          padding="32px 68px"
          sheenProgress={titleSheen}
          style={{minWidth: 960, textAlign: 'center'}}
        >
          <div style={{color: '#FFFFFF', fontSize: 64, lineHeight: 1.25}}>{chapterTitle}</div>
          <div
            style={{
              background: 'linear-gradient(90deg, transparent, #38BDF8, #F6C94E, transparent)',
              borderRadius: 99,
              height: 4,
              margin: '16px auto 14px',
              width: interpolate(clampedTitle, [0, 1], [0, 420], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            }}
          />
          {chapterSubtitle ? <div style={{color: '#A7CBEB', fontSize: 27}}>{chapterSubtitle}</div> : null}
        </GlassCard>
      </div>

      {/* Dynamic Multi-Branch Glowing Connectors (Title Card → Top Row of Roadmap Cards) */}
      {branchP > 0.01 ? (
        <svg
          height={1080}
          style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}
          viewBox="0 0 1920 1080"
          width={1920}
        >
          {branchTargets.map((b, i) => (
            <g key={i}>
              <FlowCurve color={b.color} ctrl={b.ctrl} from={b.from} progress={branchP} to={b.to} width={4} />
              {branchP > 0.4 ? (
                <FlowDots
                  active={branchP}
                  count={2}
                  ctrl={b.ctrl}
                  fps={fps}
                  frame={frame}
                  from={b.from}
                  render={() => <circle fill={b.color} r={5} />}
                  to={b.to}
                  travelSeconds={1.5}
                />
              ) : null}
            </g>
          ))}
        </svg>
      ) : null}

      {/* Centered "আজকের পর্বে আমরা যা শিখব" Pill bridging Title & Roadmap */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          left: 0,
          opacity: clampedRoadmap,
          position: 'absolute',
          right: 0,
          top: isTwoRow ? 492 : 512,
          transform: `scale(${interpolate(clampedRoadmap, [0, 1], [0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
          zIndex: 2,
        }}
      >
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'rgba(8, 22, 40, 0.92)',
            border: '1.5px solid rgba(246, 201, 78, 0.55)',
            borderRadius: 99,
            boxShadow: '0 8px 26px rgba(0,0,0,0.45)',
            color: '#F6C94E',
            fontSize: 24,
            padding: '7px 28px',
          }}
        >
          আজকের পর্বে আমরা যা শিখব
        </div>
      </div>

      {/* Act 3: Auto-Responsive Roadmap (1–4 cards single row, 5–6 cards 2 rows) */}
      <div
        style={{
          left: sideMargin,
          opacity: clampedRoadmap,
          position: 'absolute',
          right: sideMargin,
          top: isTwoRow ? 580 : 618,
        }}
      >
        <div style={{display: 'grid', gap: gridGap, gridTemplateColumns: `repeat(${cols}, 1fr)`}}>
          {visibleObjectives.map((obj, idx) => {
            const cardP = spring({
              config: {damping: 18, stiffness: 125},
              fps,
              frame: frame - (cue('roadmap') + idx * 8),
            });
            const c = interpolate(cardP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const sheen = prog(frame, cue('roadmap') + idx * 8 + 8, 30);

            return (
              <GlassCard
                accent={obj.accent}
                borderRadius={isTwoRow ? 22 : 26}
                focused
                key={`${obj.title}-${idx}`}
                padding={isTwoRow ? '18px 22px' : count === 4 ? '24px 24px' : '30px 32px'}
                sheenProgress={sheen}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: isTwoRow ? 172 : 268,
                  opacity: c,
                  transform: `translateY(${interpolate(c, [0, 1], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
                }}
              >
                <div>
                  <div style={{alignItems: 'center', display: 'flex', gap: isTwoRow ? 12 : 16, marginBottom: isTwoRow ? 10 : 18}}>
                    <div
                      style={{
                        alignItems: 'center',
                        background: obj.accent,
                        borderRadius: '50%',
                        boxShadow: `0 0 20px ${obj.accent}77`,
                        color: '#071424',
                        display: 'flex',
                        flexShrink: 0,
                        fontSize: isTwoRow ? 22 : 26,
                        height: isTwoRow ? 40 : 50,
                        justifyContent: 'center',
                        width: isTwoRow ? 40 : 50,
                      }}
                    >
                      {toBanglaNum(idx + 1)}
                    </div>
                    <div style={{color: '#FFFFFF', fontSize: isTwoRow ? 26 : count === 4 ? 28 : 33, lineHeight: 1.25}}>
                      {obj.title}
                    </div>
                  </div>
                  <div style={{color: '#CFE5FA', fontSize: isTwoRow ? 20 : count === 4 ? 22 : 25, lineHeight: 1.45}}>
                    {obj.subtitle}
                  </div>
                </div>

                {/* Bottom Accent Progress Bar inside Card */}
                <div
                  style={{
                    background: `linear-gradient(90deg, ${obj.accent} 0%, transparent 100%)`,
                    borderRadius: 99,
                    height: 3.5,
                    marginTop: isTwoRow ? 12 : 22,
                    opacity: 0.75,
                    width: '65%',
                  }}
                />
              </GlassCard>
            );
          })}
        </div>
      </div>

      <StepProgressBar
        activeIndex={activeStage}
        fontFamily={font}
        frame={frame}
        steps={['কৌতূহল প্রশ্ন', 'অধ্যায়ের শিরোনাম', 'আজকের লক্ষ্য']}
      />
      <CinemaGrade vignette={0.3} />
    </AbsoluteFill>
  );
};
