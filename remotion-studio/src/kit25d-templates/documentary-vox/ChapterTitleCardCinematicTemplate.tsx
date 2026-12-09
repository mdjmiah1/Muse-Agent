import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CinemaGrade, toBanglaNum, useBanglaFont} from '../../kit25d';

export interface ChapterTitleCardCinematicProps {
  /** Backdrop image inside `remotion-studio/public/` */
  imagePath?: string;
  /** 1-based chapter index (e.g., 2 -> displays giant "০২" and highlights dot 2) */
  chapterIndex?: number;
  totalChapters?: number;
  seriesLabel?: string;
  chapterTitle?: string;
  chapterSubtitle?: string;
  topicsPill?: string;
  accentColor?: string;
  letterbox?: boolean;
  enableSfx?: boolean;
}

/**
 * Netflix / National Geographic / Vox Broadcast Act & Chapter Divider Card (6s = 180f @ 30fps).
 * - Resets viewer retention between sections of a long-form educational documentary or lecture
 * - Features full-bleed Ken Burns backdrop, giant translucent Bangla numeral, expanding golden horizon rule,
 *   clip-mask headline reveal, and active chapter progress indicator!
 */
export const ChapterTitleCardCinematicTemplate: React.FC<ChapterTitleCardCinematicProps> = ({
  accentColor = '#F6C94E',
  chapterIndex = 2,
  chapterSubtitle = 'হরিদ্বার থেকে প্রয়াগরাজ — মধ্যগঙ্গা সমভূমি ও প্রধান উপনদীসমূহ',
  chapterTitle = 'হিমালয় পেরিয়ে বিশাল সমভূমিতে প্রবেশ',
  enableSfx = true,
  imagePath = 'templates/documentary-vox/indo_gangetic_plains_dawn.jpg',
  letterbox = true,
  seriesLabel = 'ভারতের ভূগোল · গঙ্গা নদী ডকুমেন্টারি',
  topicsPill = 'আলোচ্য বিষয়: সমভূমি প্রবাহ · যমুনা সঙ্গম · পলিগঠন',
  totalChapters = 4,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tNum = f(0.2);
  const tRule = f(0.55);
  const tTitle = f(0.85);
  const tSub = f(1.45);
  const tProgress = f(2.1);
  const tEnd = f(6.0);

  const bgScale = interpolate(frame, [0, tEnd], [1.05, 1.17], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const numSp = spring({config: {damping: 17, stiffness: 110}, fps, frame: frame - tNum});
  const numC = interpolate(numSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const ruleW = interpolate(frame, [tRule, tRule + f(0.85)], [0, 620], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titlePct = interpolate(frame, [tTitle, tTitle + f(0.95)], [0, 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subPct = interpolate(frame, [tSub, tSub + f(0.9)], [0, 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const progSp = spring({config: {damping: 16, stiffness: 140}, fps, frame: frame - tProgress});
  const progC = interpolate(progSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const paddedChapter =
    chapterIndex < 10 ? `০${toBanglaNum(chapterIndex)}` : toBanglaNum(chapterIndex);
  const barH = letterbox ? 44 : 0;

  return (
    <AbsoluteFill style={{background: '#040812', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={4}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tTitle}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tProgress}>
            <Audio src={staticFile('sfx/tick_light.wav')} volume={0.2} />
          </Sequence>
        </>
      ) : null}

      {/* Atmospheric Blurred & Graded Backdrop Image */}
      <AbsoluteFill>
        <Img
          src={staticFile(imagePath)}
          style={{
            filter: 'blur(5px) brightness(0.38) contrast(1.12) saturate(0.92)',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            width: '100%',
          }}
        />
      </AbsoluteFill>

      {/* Deep Vignette Scrim */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(5, 12, 26, 0.36) 0%, rgba(3, 7, 16, 0.90) 100%)',
        }}
      />

      {/* Giant Translucent Backdrop Chapter Numeral */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
          opacity: numC,
          pointerEvents: 'none',
          transform: `translateY(${(1 - numC) * 32 - 36}px) scale(${0.92 + numC * 0.08})`,
        }}
      >
        <div
          style={{
            WebkitTextStroke: `3px ${accentColor}77`,
            color: 'rgba(255, 255, 255, 0.07)',
            fontSize: 310,
            letterSpacing: 6,
            lineHeight: 1,
            textShadow: `0 0 90px ${accentColor}2A`,
          }}
        >
          {paddedChapter}
        </div>
      </AbsoluteFill>

      {/* Foreground Centered Editorial Chapter Typography */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 140px',
        }}
      >
        {/* Series / Chapter Kicker */}
        <div
          style={{
            alignItems: 'center',
            color: accentColor,
            display: 'flex',
            fontSize: 26,
            gap: 14,
            letterSpacing: 1.2,
            marginBottom: 18,
            opacity: numC,
          }}
        >
          <span>অধ্যায় {paddedChapter}</span>
          <span style={{opacity: 0.5}}>•</span>
          <span style={{color: '#E2E8F0'}}>{seriesLabel}</span>
        </div>

        {/* Expanding Golden Horizon Rule */}
        <div
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
            borderRadius: 99,
            boxShadow: `0 0 24px ${accentColor}AA`,
            height: 4,
            marginBottom: 26,
            width: ruleW,
          }}
        />

        {/* Main Chapter Title */}
        <div
          style={{
            clipPath: `inset(-14px ${50 - titlePct / 2}% -18px ${50 - titlePct / 2}%)`,
            color: '#FFFFFF',
            fontSize: 68,
            lineHeight: 1.24,
            maxWidth: 1500,
            textAlign: 'center',
            textShadow: '0 14px 44px rgba(0,0,0,0.92)',
          }}
        >
          {chapterTitle}
        </div>

        {/* Chapter Subtitle */}
        <div
          style={{
            clipPath: `inset(-10px ${50 - subPct / 2}% -14px ${50 - subPct / 2}%)`,
            color: '#CBD5E1',
            fontSize: 32,
            lineHeight: 1.38,
            marginTop: 16,
            maxWidth: 1280,
            textAlign: 'center',
            textShadow: '0 6px 22px rgba(0,0,0,0.85)',
          }}
        >
          {chapterSubtitle}
        </div>

        {/* Topics Pill + Chapter Progress Indicator */}
        <div
          style={{
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            marginTop: 44,
            opacity: progC,
            transform: `translateY(${(1 - progC) * 20}px)`,
          }}
        >
          <div
            style={{
              backdropFilter: 'blur(10px)',
              background: 'rgba(10, 22, 42, 0.78)',
              border: '1.5px solid rgba(255,255,255,0.2)',
              borderRadius: 999,
              color: '#F1F5F9',
              fontSize: 23,
              padding: '8px 28px',
            }}
          >
            {topicsPill}
          </div>

          {/* Chapter Progress Track */}
          <div style={{alignItems: 'center', display: 'flex', gap: 12}}>
            {Array.from({length: Math.max(1, totalChapters)}).map((_, idx) => {
              const num = idx + 1;
              const isCurrent = num === chapterIndex;
              const isPast = num < chapterIndex;
              return (
                <div
                  key={num}
                  style={{
                    background: isCurrent
                      ? accentColor
                      : isPast
                        ? 'rgba(246, 201, 78, 0.48)'
                        : 'rgba(255, 255, 255, 0.2)',
                    borderRadius: 999,
                    boxShadow: isCurrent ? `0 0 18px ${accentColor}` : 'none',
                    height: 10,
                    width: isCurrent ? 56 : 20,
                  }}
                />
              );
            })}
          </div>
        </div>
      </AbsoluteFill>

      {/* Cinema Letterbox Bars */}
      {letterbox ? (
        <>
          <div style={{background: '#020409', height: barH, left: 0, position: 'absolute', right: 0, top: 0}} />
          <div style={{background: '#020409', bottom: 0, height: barH, left: 0, position: 'absolute', right: 0}} />
        </>
      ) : null}

      <CinemaGrade grain={0.048} vignette={0.34} warmBloom={0.14} />
    </AbsoluteFill>
  );
};
