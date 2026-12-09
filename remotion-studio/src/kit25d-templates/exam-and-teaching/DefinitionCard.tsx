import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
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

export type DefinitionCardProps = {
  kicker?: string;
  /** মূল শব্দ বা পরিভাষা */
  term?: string;
  /** ইংরেজি বা বিকল্প নাম (ঐচ্ছিক) */
  termAlt?: string;
  /** সংজ্ঞা বা অর্থ */
  definition?: string;
  /** উদাহরণ (ঐচ্ছিক) */
  example?: string;
  /** সূত্র, যেমন "অনুচ্ছেদ ১২–৩৫" (ঐচ্ছিক) */
  source?: string;
  /** সংজ্ঞার প্রতিটি শব্দ আসার মধ্যে বিরতি (ফ্রেম) */
  wordStagger?: number;
  exitFrames?: number;
  theme?: BackdropTheme;
  colors?: {
    term?: string;
    text?: string;
    muted?: string;
    accent?: string;
  };
};

const DEFAULT_COLORS = {
  accent: '#F6C94E',
  muted: '#9AB4CE',
  text: '#F3F8FF',
  term: '#FFFFFF',
};

/**
 * Starter Template: Studio-Grade Term & Definition Card (1920×1080, 30 fps).
 * Left hero GlassCard spotlights the key term + English equivalent; right side
 * reveals the Bengali definition word-by-word, followed by an example & source badge.
 */
export const DefinitionCard: React.FC<DefinitionCardProps> = ({
  colors: colorsProp,
  definition = 'সংবিধানের তৃতীয় অংশে বর্ণিত সেই অধিকারগুলো, যা নাগরিকের স্বাধীনতা ও মর্যাদা রক্ষা করে এবং আদালতের মাধ্যমে বলবৎ করা যায়।',
  example = 'উদাহরণ: আইনের চোখে সমতার অধিকার (অনুচ্ছেদ ১৪)',
  exitFrames = 16,
  kicker = 'MUSE GLOSSARY · গুরুত্বপূর্ণ পরিভাষা',
  source = 'অনুচ্ছেদ ১২–৩৫ (ভারতীয় সংবিধান)',
  term = 'মৌলিক অধিকার',
  termAlt = 'Fundamental Rights',
  theme = 'literature',
  wordStagger = 4,
}) => {
  const colors = {...DEFAULT_COLORS, ...colorsProp};
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const font = useBanglaFont();

  const defWords = definition.split(' ');
  const defStart = 36;
  const defEnd = defStart + defWords.length * wordStagger + 14;

  const panelP = spring({config: {damping: 20, stiffness: 120}, durationInFrames: 28, fps, frame});
  const termP = spring({config: {damping: 20, stiffness: 130}, fps, frame: frame - 10});
  const lineP = spring({config: {damping: 22, stiffness: 120}, fps, frame: frame - 20});
  const altP = spring({config: {damping: 22, stiffness: 120}, fps, frame: frame - 26});
  const labelP = spring({config: {damping: 22, stiffness: 120}, fps, frame: frame - 28});
  const exP = spring({config: {damping: 20, stiffness: 120}, fps, frame: frame - (defEnd + 4)});
  const srcP = spring({config: {damping: 20, stiffness: 120}, fps, frame: frame - (defEnd + 16)});

  const panelSheen = prog(frame, 14, 34);
  const exSheen = prog(frame, defEnd + 10, 32);

  const exit = interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeStage = frame < defStart ? 0 : frame < defEnd ? 1 : frame < defEnd + 16 ? 2 : 3;

  return (
    <AbsoluteFill style={{fontFamily: font, opacity: exit}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title="পরিভাষা ও সংজ্ঞা" />

      {/* Left Hero Panel: Key Term */}
      <GlassCard
        accent={colors.accent}
        borderRadius={30}
        focused
        padding="48px 42px"
        sheenProgress={panelSheen}
        style={{
          alignItems: 'center',
          bottom: 122,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          left: 110,
          opacity: interpolate(panelP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          position: 'absolute',
          textAlign: 'center',
          top: 168,
          transform: `translateX(${interpolate(panelP, [0, 1], [-70, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
          width: 580,
        }}
      >
        {/* Decorative Concept Pill */}
        <div
          style={{
            background: `${colors.accent}22`,
            border: `1px solid ${colors.accent}88`,
            borderRadius: 99,
            color: colors.accent,
            fontSize: 22,
            marginBottom: 26,
            padding: '6px 22px',
          }}
        >
          মূল পরিভাষা
        </div>

        {/* Main Term */}
        <div
          style={{
            color: colors.term,
            fontSize: 72,
            lineHeight: 1.3,
            opacity: interpolate(termP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            transform: `scale(${interpolate(termP, [0, 1], [0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
          }}
        >
          {term}
        </div>

        {/* Glowing Divider */}
        <div
          style={{
            background: `linear-gradient(90deg, transparent, ${colors.accent}, transparent)`,
            borderRadius: 99,
            boxShadow: `0 0 18px ${colors.accent}88`,
            height: 5,
            margin: '26px 0 24px',
            width: interpolate(lineP, [0, 1], [0, 240], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        />

        {/* Optional English / Alt Term */}
        {termAlt ? (
          <div
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: 14,
              color: colors.muted,
              fontSize: 30,
              opacity: interpolate(altP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              padding: '10px 24px',
            }}
          >
            {termAlt}
          </div>
        ) : null}
      </GlassCard>

      {/* Right Column: Definition, Example, Source */}
      <div
        style={{
          bottom: 122,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
          justifyContent: 'center',
          left: 740,
          position: 'absolute',
          right: 110,
          top: 168,
        }}
      >
        {/* Definition Glass Card */}
        <GlassCard
          accent="#60A5FA"
          borderRadius={26}
          focused={activeStage === 1}
          padding="34px 40px"
          style={{
            opacity: interpolate(labelP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          <div style={{alignItems: 'center', display: 'flex', gap: 14, marginBottom: 18}}>
            <span
              style={{
                background: `${colors.accent}24`,
                border: `1px solid ${colors.accent}88`,
                borderRadius: 10,
                color: colors.accent,
                fontSize: 22,
                padding: '4px 16px',
              }}
            >
              সংজ্ঞা
            </span>
            <span style={{color: colors.muted, fontSize: 21}}>সহজ ভাষায় অর্থ</span>
          </div>

          <div style={{color: colors.text, fontSize: 38, lineHeight: 1.55}}>
            {defWords.map((w, i) => {
              const p = interpolate(
                frame,
                [defStart + i * wordStagger, defStart + i * wordStagger + 10],
                [0, 1],
                {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
              );
              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    marginRight: 11,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 10}px)`,
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
        </GlassCard>

        {/* Example Highlight Card */}
        {example ? (
          <GlassCard
            accent="#34D399"
            borderRadius={22}
            focused={activeStage >= 2}
            padding="22px 32px"
            sheenProgress={exSheen}
            style={{
              alignItems: 'center',
              display: 'flex',
              gap: 18,
              opacity: interpolate(exP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              transform: `translateY(${interpolate(exP, [0, 1], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
            }}
          >
            <div style={{background: '#34D399', borderRadius: 99, flexShrink: 0, height: 42, width: 6}} />
            <div style={{color: '#E6FFF4', fontSize: 29, lineHeight: 1.45}}>{example}</div>
          </GlassCard>
        ) : null}

        {/* Source Citation Pill */}
        {source ? (
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              gap: 12,
              opacity: interpolate(srcP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              paddingLeft: 8,
            }}
          >
            <span style={{color: colors.accent, fontSize: 24}}>✦</span>
            <span style={{color: colors.muted, fontSize: 24}}>সূত্র: {source}</span>
          </div>
        ) : null}
      </div>

      <StepProgressBar
        activeIndex={activeStage}
        fontFamily={font}
        frame={frame}
        steps={['মূল শব্দ', 'সংজ্ঞা', 'উদাহরণ', 'সূত্র']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
