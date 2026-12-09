import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  GlassCard,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type TimelineEvent = {
  /** সাল বা তারিখ, যেমন "১৯৪৯" */
  year: string;
  /** ঘটনার সংক্ষিপ্ত বিবরণ */
  label: string;
};

export type TimelineSlideProps = {
  kicker?: string;
  title?: string;
  /** ৩ থেকে ৫টি ঘটনা সবচেয়ে ভালো দেখায় */
  events?: TimelineEvent[];
  /** এক ঘটনা থেকে পরের ঘটনার মধ্যে বিরতি (ফ্রেম) */
  staggerFrames?: number;
  startDelay?: number;
  exitFrames?: number;
  theme?: BackdropTheme;
  colors?: {
    title?: string;
    text?: string;
    muted?: string;
    accent?: string;
    track?: string;
  };
};

const DEFAULT_COLORS = {
  accent: '#F6C94E',
  muted: '#9AB4CE',
  text: '#F4F8FF',
  title: '#FFFFFF',
  track: 'rgba(148, 210, 255, 0.22)',
};

const DEFAULT_EVENTS: TimelineEvent[] = [
  {label: 'গণপরিষদের প্রথম অধিবেশন', year: '১৯৪৬'},
  {label: 'খসড়া কমিটি গঠিত হয়', year: '১৯৪৭'},
  {label: 'সংবিধান গৃহীত হয়', year: '১৯৪৯'},
  {label: 'সংবিধান কার্যকর হয়', year: '১৯৫০'},
];

const LEFT = 110;
const WIDTH = 1700;
const LINE_Y = 505;

const EventColumn: React.FC<{
  event: TimelineEvent;
  index: number;
  colW: number;
  appearAt: number;
  isActive: boolean;
  isDone: boolean;
  fontSize: number;
  colors: typeof DEFAULT_COLORS;
}> = ({appearAt, colW, colors, event, fontSize, index, isActive, isDone}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const p = spring({
    config: {damping: 18, stiffness: 130},
    durationInFrames: 24,
    fps,
    frame: frame - appearAt,
  });

  const clampedP = interpolate(p, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sheenP = prog(frame, appearAt + 6, 30);
  const pulse = isActive ? 1 + Math.sin(frame / 10) * 0.06 : 1;

  const x = LEFT + index * colW;
  const centerX = x + colW / 2;

  return (
    <>
      {/* Year Hero Pill Above the Track */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          left: x + 18,
          opacity: clampedP,
          position: 'absolute',
          top: LINE_Y - 175,
          transform: `translateY(${interpolate(clampedP, [0, 1], [24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px) scale(${isActive ? 1.06 : 1})`,
          width: colW - 36,
        }}
      >
        <div
          style={{
            background: isActive ? `${colors.accent}24` : 'rgba(255,255,255,0.06)',
            border: `1.5px solid ${isActive ? colors.accent : isDone ? '#34D39988' : 'rgba(255,255,255,0.18)'}`,
            borderRadius: 18,
            boxShadow: isActive ? `0 0 32px ${colors.accent}44` : 'none',
            color: isActive ? colors.accent : isDone ? '#A7F3D0' : colors.text,
            fontSize: 56,
            lineHeight: 1.15,
            padding: '12px 30px',
          }}
        >
          {event.year}
        </div>
        {/* Vertical Connector Stem (Year → Node) */}
        <div
          style={{
            background: isActive ? colors.accent : isDone ? '#34D399' : 'rgba(255,255,255,0.2)',
            height: 52,
            width: 3,
          }}
        />
      </div>

      {/* Glowing Milestone Node on the Track */}
      <div
        style={{
          alignItems: 'center',
          background: isActive ? colors.accent : isDone ? '#34D399' : '#0B1E36',
          border: `4px solid ${isActive ? '#FFF7D6' : isDone ? '#A7F3D0' : colors.accent}`,
          borderRadius: '50%',
          boxShadow: isActive
            ? `0 0 0 10px ${colors.accent}2A, 0 0 28px ${colors.accent}AA`
            : isDone
              ? '0 0 18px rgba(52, 211, 153, 0.5)'
              : '0 6px 16px rgba(0,0,0,0.45)',
          color: '#071424',
          display: 'flex',
          fontSize: 22,
          height: 44,
          justifyContent: 'center',
          left: centerX - 22,
          position: 'absolute',
          top: LINE_Y - 18,
          transform: `scale(${interpolate(clampedP, [0, 1], [0, pulse], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
          width: 44,
          zIndex: 3,
        }}
      >
        {isDone ? '✓' : ''}
      </div>

      {/* Vertical Connector Stem (Node → Card) */}
      <div
        style={{
          background: isActive ? colors.accent : isDone ? '#34D39988' : 'rgba(255,255,255,0.18)',
          height: 42,
          left: centerX - 1.5,
          opacity: clampedP,
          position: 'absolute',
          top: LINE_Y + 26,
          width: 3,
        }}
      />

      {/* Event Description GlassCard Below the Track */}
      <GlassCard
        accent={isActive ? colors.accent : isDone ? '#34D399' : '#60A5FA'}
        borderRadius={22}
        focused={isActive}
        padding="24px 24px"
        sheenProgress={sheenP}
        style={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
          left: x + 18,
          minHeight: 168,
          opacity: clampedP * (isActive ? 1 : isDone ? 0.78 : 0.85),
          position: 'absolute',
          textAlign: 'center',
          top: LINE_Y + 68,
          transform: `translateY(${interpolate(clampedP, [0, 1], [-18, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px) scale(${isActive ? 1.03 : 1})`,
          width: colW - 36,
        }}
      >
        <div
          style={{
            color: isActive ? colors.text : colors.muted,
            fontSize,
            lineHeight: 1.45,
          }}
        >
          {event.label}
        </div>
      </GlassCard>
    </>
  );
};

/**
 * Starter Template: Full-Overview Horizontal Timeline Slide (1920×1080, 30 fps).
 * Shows all 3–5 historical milestones on a single glowing track with segment-by-segment
 * eased progress, year hero pills, and layered <GlassCard /> event cards.
 */
export const TimelineSlide: React.FC<TimelineSlideProps> = ({
  colors: colorsProp,
  events = DEFAULT_EVENTS,
  exitFrames = 18,
  kicker = 'MUSE TIMELINE SLIDE · ঐতিহাসিক সময়রেখা',
  staggerFrames = 48,
  startDelay = 24,
  theme = 'cosmos',
  title = 'সংবিধান তৈরির সময়রেখা',
}) => {
  const colors = {...DEFAULT_COLORS, ...colorsProp};
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const font = useBanglaFont();

  const safeEvents = events.length > 0 ? events : DEFAULT_EVENTS;
  const n = safeEvents.length;
  const colW = WIDTH / n;
  const fontSize = n <= 4 ? 30 : 25;
  const appearAt = (i: number) => startDelay + i * staggerFrames;

  const activeIndex = Math.min(
    n - 1,
    Math.max(0, Math.floor((frame - startDelay) / staggerFrames)),
  );

  // Smooth segment-by-segment golden progress beam between milestone nodes
  let progressSegments = 0;
  for (let i = 1; i < n; i++) {
    progressSegments += interpolate(frame, [appearAt(i) - 20, appearAt(i)], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  const trackStart = LEFT + colW / 2;
  const trackLength = colW * Math.max(0, n - 1);

  const exit = interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{fontFamily: font, opacity: exit}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Background Track */}
      <div
        style={{
          background: colors.track,
          borderRadius: 99,
          height: 8,
          left: trackStart,
          position: 'absolute',
          top: LINE_Y,
          width: trackLength,
          zIndex: 1,
        }}
      />

      {/* Glowing Animated Progress Beam */}
      <div
        style={{
          background: `linear-gradient(90deg, #34D399 0%, ${colors.accent} 100%)`,
          borderRadius: 99,
          boxShadow: `0 0 22px ${colors.accent}88`,
          height: 8,
          left: trackStart,
          position: 'absolute',
          top: LINE_Y,
          width: colW * progressSegments,
          zIndex: 2,
        }}
      />

      {safeEvents.map((ev, i) => (
        <EventColumn
          appearAt={appearAt(i)}
          colW={colW}
          colors={colors}
          event={ev}
          fontSize={fontSize}
          index={i}
          isActive={i === activeIndex}
          isDone={i < activeIndex}
          key={i}
        />
      ))}

      <StepProgressBar
        activeIndex={activeIndex}
        fontFamily={font}
        frame={frame}
        steps={safeEvents.map((e) => e.year)}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
