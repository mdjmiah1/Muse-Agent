import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinemaGrade, GlassCard, makeCues, prog, StepProgressBar, StudioBackdrop, TitleBadge, useBanglaFont} from '../../kit25d';

/**
 * Starter Template: Bengali / English Grammar & Word Breakdown (1920×1080, 30 fps, 10s).
 * Animates two morpheme/word tiles sliding together into a combined result, followed by
 * the grammar rule badge and a highlighted example sentence.
 */
const CUES = {parts: 0.4, merge: 2.8, rule: 4.8, example: 6.8, end: 9.8};

export const BengaliGrammarVocabTemplate: React.FC<{
  kicker?: string;
  title?: string;
  partA?: string;
  partB?: string;
  combined?: string;
  ruleBadge?: string;
  ruleText?: string;
  examplePrefix?: string;
  exampleHighlight?: string;
  exampleSuffix?: string;
}> = ({
  kicker = 'MUSE GRAMMAR TEMPLATE · বাংলা ব্যাকরণ ও সন্ধি',
  title = 'স্বরসন্ধি: দুটি স্বরধ্বনির মিলন',
  partA = 'বিদ্যা',
  partB = 'আলয়',
  combined = 'বিদ্যালয়',
  ruleBadge = 'আ + আ = আ',
  ruleText = 'পূর্বপদের শেষে ‘আ’ এবং পরপদের শুরুতে ‘আ’ থাকলে উভয়ে মিলে একটি ‘আ’ (া) হয়।',
  examplePrefix = 'প্রতিদিন সকালে আমি আমার ',
  exampleHighlight = 'বিদ্যালয়ে',
  exampleSuffix = ' যাই।',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const partsP = prog(frame, cue('parts'), 20);
  const mergeP = prog(frame, cue('merge'), 24);
  const ruleP = prog(frame, cue('rule'), 18);
  const exampleP = prog(frame, cue('example'), 18);

  const activeStage = frame < cue('merge') ? 0 : frame < cue('rule') ? 1 : frame < cue('example') ? 2 : 3;

  // Slide tiles gently inward while keeping generous breathing room around '+'
  const slideOffset = interpolate(mergeP, [0, 1], [0, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="literature" />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Animated Word-Building Stage */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          gap: 28,
          justifyContent: 'center',
          left: 100,
          position: 'absolute',
          right: 100,
          top: 230,
        }}
      >
        {/* Part A Tile */}
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'rgba(56, 189, 248, 0.16)',
            border: '2px solid #38BDF8',
            borderRadius: 24,
            boxShadow: '0 18px 40px rgba(0,0,0,0.35)',
            color: '#FFFFFF',
            fontSize: 54,
            opacity: partsP,
            padding: '26px 46px',
            transform: `translateX(${slideOffset}px) translateY(${(1 - partsP) * 24}px)`,
          }}
        >
          {partA}
        </div>

        <span style={{color: '#F6C94E', fontSize: 52, opacity: partsP}}>+</span>

        {/* Part B Tile */}
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'rgba(167, 139, 250, 0.18)',
            border: '2px solid #A78BFA',
            borderRadius: 24,
            boxShadow: '0 18px 40px rgba(0,0,0,0.35)',
            color: '#FFFFFF',
            fontSize: 54,
            opacity: partsP,
            padding: '26px 46px',
            transform: `translateX(${-slideOffset}px) translateY(${(1 - partsP) * 24}px)`,
          }}
        >
          {partB}
        </div>

        <span style={{color: '#34D399', fontSize: 52, opacity: mergeP}}>=</span>

        {/* Combined Result Tile */}
        <div
          style={{
            backdropFilter: 'blur(14px)',
            background: 'rgba(52, 211, 153, 0.22)',
            border: '2.5px solid #34D399',
            borderRadius: 28,
            boxShadow: '0 0 46px rgba(52, 211, 153, 0.35), 0 22px 48px rgba(0,0,0,0.45)',
            color: '#FFFFFF',
            fontSize: 60,
            opacity: mergeP,
            padding: '28px 54px',
            transform: `scale(${0.86 + mergeP * 0.14})`,
          }}
        >
          {combined}
        </div>
      </div>

      {/* Grammar Rule Card */}
      <GlassCard
        accent="#F6C94E"
        borderRadius={24}
        focused={activeStage === 2}
        padding="26px 38px"
        sheenProgress={ruleP}
        style={{
          alignItems: 'center',
          display: 'flex',
          gap: 28,
          left: 200,
          opacity: ruleP,
          position: 'absolute',
          right: 200,
          top: 470,
          transform: `translateY(${(1 - ruleP) * 20}px)`,
        }}
      >
        <div
          style={{
            background: '#F6C94E',
            borderRadius: 16,
            color: '#0A1526',
            flexShrink: 0,
            fontSize: 32,
            padding: '12px 26px',
          }}
        >
          {ruleBadge}
        </div>
        <div style={{color: '#E8F2FF', fontSize: 30, lineHeight: 1.4}}>{ruleText}</div>
      </GlassCard>

      {/* Highlighted Example Sentence Card */}
      <GlassCard
        accent="#34D399"
        borderRadius={24}
        focused={activeStage === 3}
        padding="26px 40px"
        sheenProgress={exampleP}
        style={{
          bottom: 128,
          left: 200,
          opacity: exampleP,
          position: 'absolute',
          right: 200,
          textAlign: 'center',
          transform: `translateY(${(1 - exampleP) * 20}px)`,
        }}
      >
        <div style={{color: '#93C5FD', fontSize: 22, marginBottom: 10}}>বাক্যে প্রয়োগ (Example)</div>
        <div style={{color: '#FFFFFF', fontSize: 38, lineHeight: 1.4}}>
          {examplePrefix}
          <span
            style={{
              background: 'rgba(52, 211, 153, 0.24)',
              borderBottom: '3px solid #34D399',
              borderRadius: 10,
              color: '#6EE7B7',
              padding: '2px 14px',
            }}
          >
            {exampleHighlight}
          </span>
          {exampleSuffix}
        </div>
      </GlassCard>

      <StepProgressBar activeIndex={activeStage} fontFamily={font} frame={frame} steps={['শব্দাংশ', 'সন্ধিবদ্ধ পদ', 'ব্যাকরণ সূত্র', 'বাক্যে প্রয়োগ']} />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
