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

export type BulletPointsSlideProps = {
  kicker?: string;
  title?: string;
  bullets?: string[];
  /** প্রতিটি পয়েন্ট আসার মধ্যে কত ফ্রেম বিরতি */
  staggerFrames?: number;
  /** প্রথম পয়েন্ট কত ফ্রেমে শুরু হবে */
  startDelay?: number;
  /** সক্রিয় (সদ্য আসা) পয়েন্ট হাইলাইট করবে কি না */
  highlightActive?: boolean;
  /** স্টুডিও ব্যাকড্রপ থিম */
  theme?: BackdropTheme;
  colors?: {
    title?: string;
    text?: string;
    dimText?: string;
    accent?: string;
  };
};

const DEFAULT_COLORS = {
  accent: '#F6C94E',
  dimText: '#9AB4CE',
  text: '#F8FBFF',
  title: '#FFFFFF',
};

const DEFAULT_BULLETS = [
  'সংবিধান ভারতের সর্বোচ্চ আইন',
  '২৬ নভেম্বর ১৯৪৯-এ গণপরিষদে গৃহীত হয়',
  'কার্যকর হয় ২৬ জানুয়ারি ১৯৫০ (প্রজাতন্ত্র দিবস)',
  'প্রস্তাবনায় ন্যায়, স্বাধীনতা, সাম্য ও ভ্রাতৃত্বের অঙ্গীকার আছে',
];

const BulletItem: React.FC<{
  index: number;
  text: string;
  appearAt: number;
  isActive: boolean;
  isDone: boolean;
  accent: string;
  textColor: string;
  dimColor: string;
}> = ({accent, appearAt, dimColor, index, isActive, isDone, text, textColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enterP = spring({
    config: {damping: 18, stiffness: 130},
    durationInFrames: 24,
    fps,
    frame: frame - appearAt,
  });

  const translateX = interpolate(enterP, [0, 1], [-54, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(enterP, [0, 1], [0, isActive ? 1 : isDone ? 0.72 : 0.9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeScale = interpolate(enterP, [0, 1], [0.5, isActive ? 1.08 : 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sheenP = prog(frame, appearAt + 6, 30);

  return (
    <div
      style={{
        alignItems: 'center',
        display: 'flex',
        gap: 28,
        opacity,
        position: 'relative',
        transform: `translateX(${translateX}px) scale(${isActive ? 1.015 : 1})`,
      }}
    >
      {/* Numbered Bengali Milestone Badge on Vertical Rail */}
      <div
        style={{
          alignItems: 'center',
          background: isActive ? accent : isDone ? 'rgba(52, 211, 153, 0.24)' : 'rgba(255,255,255,0.10)',
          border: `2px solid ${isActive ? accent : isDone ? '#34D399' : 'rgba(255,255,255,0.28)'}`,
          borderRadius: '50%',
          boxShadow: isActive ? `0 0 28px ${accent}77` : '0 8px 20px rgba(0,0,0,0.35)',
          color: isActive ? '#071424' : isDone ? '#6EE7B7' : '#FFFFFF',
          display: 'flex',
          flexShrink: 0,
          fontSize: 28,
          height: 58,
          justifyContent: 'center',
          transform: `scale(${badgeScale})`,
          width: 58,
          zIndex: 2,
        }}
      >
        {isDone ? '✓' : toBanglaNum(index + 1)}
      </div>

      {/* Studio Glass Card for Bullet Text */}
      <GlassCard
        accent={isActive ? accent : isDone ? '#34D399' : '#60A5FA'}
        borderRadius={22}
        focused={isActive}
        padding="22px 34px"
        sheenProgress={sheenP}
        style={{
          alignItems: 'center',
          display: 'flex',
          flex: 1,
          gap: 18,
          justifyContent: 'space-between',
        }}
      >
        {/* Left Accent Indicator Pill */}
        <div
          style={{
            background: isActive ? accent : isDone ? '#34D399' : 'rgba(255,255,255,0.18)',
            borderRadius: 99,
            flexShrink: 0,
            height: 44,
            width: 6,
          }}
        />
        <div
          style={{
            color: isActive ? textColor : dimColor,
            flex: 1,
            fontSize: 34,
            lineHeight: 1.4,
          }}
        >
          {text}
        </div>
        {isActive ? (
          <span
            style={{
              background: `${accent}24`,
              border: `1px solid ${accent}88`,
              borderRadius: 99,
              color: accent,
              flexShrink: 0,
              fontSize: 20,
              padding: '5px 16px',
            }}
          >
            মূল পয়েন্ট
          </span>
        ) : null}
      </GlassCard>
    </div>
  );
};

/**
 * Starter Template: High-Effort Key Points / Bullet Slide (1920×1080, 30 fps).
 * Features a glowing vertical progress rail, numbered Bengali milestone badges,
 * layered <GlassCard /> focus spotlights with light-sheen sweep, and <StudioBackdrop />.
 */
export const BulletPointsSlide: React.FC<BulletPointsSlideProps> = ({
  bullets = DEFAULT_BULLETS,
  colors: colorsProp,
  highlightActive = true,
  kicker = 'MUSE KEY POINTS · মূল ধারণাসমূহ',
  staggerFrames = 55,
  startDelay = 20,
  theme = 'cosmos',
  title = 'ভারতের সংবিধান: মূল কথা',
}) => {
  const colors = {...DEFAULT_COLORS, ...colorsProp};
  const frame = useCurrentFrame();
  const font = useBanglaFont();

  const activeIndex = Math.min(
    bullets.length - 1,
    Math.max(0, Math.floor((frame - startDelay) / staggerFrames)),
  );

  // Vertical rail fill progress smoothly tracks active bullet
  const railFill = interpolate(
    frame,
    [startDelay, startDelay + Math.max(1, bullets.length - 1) * staggerFrames],
    [0, 100],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Main Bullet Stack with Glowing Vertical Progress Rail */}
      <div
        style={{
          left: 150,
          position: 'absolute',
          right: 150,
          top: 195,
        }}
      >
        {/* Background Rail */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.12)',
            borderRadius: 99,
            bottom: 42,
            left: 27,
            position: 'absolute',
            top: 42,
            width: 4,
            zIndex: 1,
          }}
        >
          {/* Animated Glowing Progress Fill */}
          <div
            style={{
              background: `linear-gradient(180deg, #34D399 0%, ${colors.accent} 100%)`,
              borderRadius: 99,
              boxShadow: `0 0 18px ${colors.accent}88`,
              height: `${railFill}%`,
              width: '100%',
            }}
          />
        </div>

        {/* Bullet Items */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
          {bullets.map((text, i) => (
            <BulletItem
              accent={colors.accent}
              appearAt={startDelay + i * staggerFrames}
              dimColor={colors.dimText}
              index={i}
              isActive={highlightActive ? i === activeIndex : true}
              isDone={highlightActive ? i < activeIndex : false}
              key={i}
              text={text}
              textColor={colors.text}
            />
          ))}
        </div>
      </div>

      <StepProgressBar
        activeIndex={activeIndex}
        fontFamily={font}
        frame={frame}
        steps={bullets.map((_, idx) => `পয়েন্ট ${toBanglaNum(idx + 1)}`)}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
