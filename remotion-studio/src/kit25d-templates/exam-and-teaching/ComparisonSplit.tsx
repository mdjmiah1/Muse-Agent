import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  GlassCard,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type ComparisonSide = {
  /** পাশের শিরোনাম, যেমন "মৌলিক অধিকার" */
  heading: string;
  /** তুলনার পয়েন্ট (দুই পাশে সমান সংখ্যক রাখো) */
  points: string[];
};

export type ComparisonSplitProps = {
  kicker?: string;
  /** উপরের শিরোনাম (ঐচ্ছিক) */
  title?: string;
  left?: ComparisonSide;
  right?: ComparisonSide;
  /** এক সারি থেকে পরের সারির বিরতি (ফ্রেম) */
  staggerFrames?: number;
  startDelay?: number;
  exitFrames?: number;
  theme?: BackdropTheme;
  colors?: {
    title?: string;
    text?: string;
    muted?: string;
    leftAccent?: string;
    rightAccent?: string;
  };
};

const DEFAULT_COLORS = {
  leftAccent: '#F6C94E',
  muted: '#9AB4CE',
  rightAccent: '#34D399',
  text: '#F5F9FF',
  title: '#FFFFFF',
};

const DEFAULT_LEFT: ComparisonSide = {
  heading: 'মৌলিক অধিকার',
  points: [
    'তৃতীয় অংশ (অনুচ্ছেদ ১২–৩৫)',
    'আদালতে বলবৎ করা যায়',
    'নাগরিকের অধিকার',
    'রাজনৈতিক গণতন্ত্র প্রতিষ্ঠা',
  ],
};

const DEFAULT_RIGHT: ComparisonSide = {
  heading: 'নির্দেশমূলক নীতি',
  points: [
    'চতুর্থ অংশ (অনুচ্ছেদ ৩৬–৫১)',
    'আদালতে বলবৎ করা যায় না',
    'সরকারের জন্য নির্দেশনা',
    'সামাজিক ও অর্থনৈতিক গণতন্ত্র',
  ],
};

const Row: React.FC<{
  index: number;
  text: string;
  appearAt: number;
  isActive: boolean;
  isDone: boolean;
  accent: string;
  fromX: number;
  colors: typeof DEFAULT_COLORS;
}> = ({accent, appearAt, colors, fromX, index, isActive, isDone, text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const p = spring({
    config: {damping: 18, stiffness: 130},
    durationInFrames: 22,
    fps,
    frame: frame - appearAt,
  });
  const clampedP = interpolate(p, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sheenP = prog(frame, appearAt + 6, 28);

  return (
    <div
      style={{
        alignItems: 'center',
        background: isActive ? `${accent}1E` : 'rgba(255,255,255,0.03)',
        border: `1.5px solid ${isActive ? `${accent}AA` : 'rgba(255,255,255,0.08)'}`,
        borderLeft: `6px solid ${isActive ? accent : isDone ? `${accent}66` : 'transparent'}`,
        borderRadius: 18,
        boxShadow: isActive ? `0 0 26px ${accent}28` : 'none',
        display: 'flex',
        gap: 20,
        minHeight: 112,
        opacity: clampedP * (isActive ? 1 : isDone ? 0.76 : 0.9),
        overflow: 'hidden',
        padding: '14px 24px',
        position: 'relative',
        transform: `translateX(${interpolate(clampedP, [0, 1], [fromX, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px) scale(${isActive ? 1.015 : 1})`,
      }}
    >
      {/* Subtle Light Sheen on Row Entrance */}
      {sheenP > 0.02 && sheenP < 0.98 ? (
        <div
          style={{
            background: 'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.10) 50%, transparent 80%)',
            inset: 0,
            pointerEvents: 'none',
            position: 'absolute',
            transform: `translateX(${interpolate(sheenP, [0, 1], [-120, 160], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}%)`,
          }}
        />
      ) : null}

      <div
        style={{
          alignItems: 'center',
          background: isActive ? accent : `${accent}24`,
          border: `1px solid ${accent}88`,
          borderRadius: '50%',
          color: isActive ? '#071424' : accent,
          display: 'flex',
          flexShrink: 0,
          fontSize: 23,
          height: 44,
          justifyContent: 'center',
          width: 44,
        }}
      >
        {toBanglaNum(index + 1)}
      </div>
      <div
        style={{
          color: isActive ? colors.text : colors.muted,
          flex: 1,
          fontSize: 31,
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Panel: React.FC<{
  side: ComparisonSide;
  x: number;
  accent: string;
  fromX: number;
  activeIndex: number;
  startDelay: number;
  stagger: number;
  colors: typeof DEFAULT_COLORS;
}> = ({accent, activeIndex, colors, fromX, side, stagger, startDelay, x}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const panelP = spring({config: {damping: 20, stiffness: 120}, durationInFrames: 28, fps, frame});
  const headP = spring({config: {damping: 20, stiffness: 130}, fps, frame: frame - 12});
  const clampedPanel = interpolate(panelP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const clampedHead = interpolate(headP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <GlassCard
      accent={accent}
      borderRadius={30}
      focused
      padding="32px 34px 28px"
      style={{
        bottom: 112,
        left: x,
        opacity: clampedPanel,
        position: 'absolute',
        top: 170,
        transform: `translateX(${interpolate(clampedPanel, [0, 1], [fromX, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
        width: 790,
      }}
    >
      {/* Panel Header */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          marginBottom: 24,
          opacity: clampedHead,
        }}
      >
        <div
          style={{
            color: accent,
            fontSize: 46,
            lineHeight: 1.25,
            textAlign: 'center',
          }}
        >
          {side.heading}
        </div>
        <div
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            borderRadius: 99,
            height: 3,
            marginTop: 12,
            width: 240,
          }}
        />
      </div>

      {/* Comparison Rows */}
      <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        {side.points.map((t, i) => (
          <Row
            accent={accent}
            appearAt={startDelay + i * stagger}
            colors={colors}
            fromX={fromX > 0 ? 36 : -36}
            index={i}
            isActive={i === activeIndex}
            isDone={i < activeIndex}
            key={i}
            text={t}
          />
        ))}
      </div>
    </GlassCard>
  );
};

/**
 * Starter Template: Dual-Panel Comparison Split with Bengali "বনাম" Badge (1920×1080, 30 fps).
 * Highlights matching rows across two frosted <GlassCard /> panels with staggered entrance
 * and glowing center "বনাম" medallion.
 */
export const ComparisonSplit: React.FC<ComparisonSplitProps> = ({
  colors: colorsProp,
  exitFrames = 18,
  kicker = 'MUSE COMPARISON · পার্থক্য ও তুলনা',
  left = DEFAULT_LEFT,
  right = DEFAULT_RIGHT,
  staggerFrames = 44,
  startDelay = 42,
  theme = 'cosmos',
  title = 'মৌলিক অধিকার বনাম নির্দেশমূলক নীতি',
}) => {
  const colors = {...DEFAULT_COLORS, ...colorsProp};
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const font = useBanglaFont();

  const rows = Math.max(left.points.length, right.points.length, 1);
  const activeIndex = Math.min(
    rows - 1,
    Math.max(0, Math.floor((frame - startDelay) / staggerFrames)),
  );

  const vsP = spring({
    config: {damping: 12, stiffness: 140},
    fps,
    frame: frame - 24,
  });

  const exit = interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{fontFamily: font, opacity: exit}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      <Panel
        accent={colors.leftAccent}
        activeIndex={activeIndex}
        colors={colors}
        fromX={-90}
        side={left}
        stagger={staggerFrames}
        startDelay={startDelay}
        x={105}
      />
      <Panel
        accent={colors.rightAccent}
        activeIndex={activeIndex}
        colors={colors}
        fromX={90}
        side={right}
        stagger={staggerFrames}
        startDelay={startDelay}
        x={1025}
      />

      {/* Glowing Center "বনাম" Medallion */}
      <div
        style={{
          alignItems: 'center',
          background: 'linear-gradient(145deg, #16365A 0%, #091A30 100%)',
          border: '4px solid rgba(255,255,255,0.85)',
          borderRadius: '50%',
          boxShadow: '0 0 0 10px rgba(8, 22, 40, 0.72), 0 0 36px rgba(246, 201, 78, 0.42)',
          color: colors.title,
          display: 'flex',
          fontSize: 36,
          height: 112,
          justifyContent: 'center',
          left: 960 - 56,
          position: 'absolute',
          top: 525,
          transform: `scale(${interpolate(vsP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
          width: 112,
          zIndex: 5,
        }}
      >
        বনাম
      </div>

      <StepProgressBar
        activeIndex={activeIndex}
        fontFamily={font}
        frame={frame}
        steps={Array.from({length: rows}, (_, idx) => `তুলনা ${toBanglaNum(idx + 1)}`)}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
