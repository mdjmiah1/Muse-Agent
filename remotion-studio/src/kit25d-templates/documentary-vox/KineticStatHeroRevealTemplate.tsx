import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CinemaGrade,
  GlassCard,
  prog,
  StudioBackdrop,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export interface KineticStatHeroRevealProps {
  kicker?: string;
  title?: string;
  /** Primary share out of 100 (e.g., 71 for 71%) */
  primaryPercent?: number;
  unitSuffix?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  /** Optional surprising sub-slice inside the primary share (e.g., 3 out of 71) */
  subHighlightCount?: number;
  subFactBadge?: string;
  subFactText?: string;
  takeawayText?: string;
  primaryAccent?: string;
  secondaryAccent?: string;
  subAccent?: string;
  theme?: BackdropTheme;
  enableSfx?: boolean;
}

/**
 * Vox / Kurzgesagt Big-Number Visual Scale & 100-Cell (10x10) Illuminated Waffle Pictogram Grid Template.
 * - Left: Giant kinetic live Bangla counter + primary/secondary legend + surprising sub-slice spotlight card
 * - Right: 100 rounded unit blocks lighting up sequentially so students visually feel proportions & rarity!
 */
export const KineticStatHeroRevealTemplate: React.FC<KineticStatHeroRevealProps> = ({
  enableSfx = true,
  kicker = 'ভিজ্যুয়াল স্কেল ও অনুপাত · ভূগোল ও পরিবেশ',
  primaryAccent = '#38BDF8',
  primaryLabel = 'মহাসাগর ও জলভাগ',
  primaryPercent = 71,
  secondaryAccent = '#F6C94E',
  secondaryLabel = 'মহাদেশ ও স্থলভাগ',
  subAccent = '#34D399',
  subFactBadge = 'চমকে দেওয়া তথ্য · মাত্র ৩ ভাগ!',
  subFactText = 'মোট জলের মধ্যে পানযোগ্য ও মিষ্টি জল মাত্র ৩% (যার বেশিরভাগই আবার হিমবাহে জমাটবদ্ধ)!',
  subHighlightCount = 3,
  takeawayText = 'পৃথিবীর ১০০ ভাগের ৭১ ভাগ জল হলেও মানুষের ব্যবহারযোগ্য মিষ্টি জল অতি সামান্য — তাই জল সংরক্ষণ জরুরি।',
  theme = 'cosmos',
  title = 'পৃথিবীর পৃষ্ঠে জল বনাম স্থলভাগের প্রকৃত অনুপাত',
  unitSuffix = '%',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const clampedPrimary = Math.max(0, Math.min(100, Math.round(primaryPercent)));
  const clampedSub = Math.max(0, Math.min(clampedPrimary, Math.round(subHighlightCount)));
  const secondaryPct = 100 - clampedPrimary;

  const f = (sec: number) => Math.round(sec * fps);
  const tCountStart = f(1.4);
  const tCountEnd = f(4.9);
  const tSecondary = f(5.1);
  const tSubFact = f(6.4);
  const tTakeaway = f(8.9);

  // Live animated counter progress (0 -> 1)
  const countP = interpolate(frame, [tCountStart, tCountEnd], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const livePrimaryVal = Math.round(countP * clampedPrimary);
  const litPrimaryCells = Math.round(countP * clampedPrimary);

  const headerP = prog(frame, f(0.15), f(0.6));
  const secondaryP = prog(frame, tSecondary, f(0.65));

  const subFactSp = spring({config: {damping: 15, stiffness: 145}, fps, frame: frame - tSubFact});
  const subFactC = interpolate(subFactSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const takeawaySp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tTakeaway});
  const takeawayC = interpolate(takeawaySp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const subPulse = 1 + Math.sin(Math.max(0, frame - tSubFact) / 6) * 0.06 * subFactC;

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />

      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={16} from={f(0.2)}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={36} from={tCountStart}>
            <Audio src={staticFile('sfx/bar_rise.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tSecondary}>
            <Audio src={staticFile('sfx/tick_light.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tSubFact}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={24} from={tTakeaway}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* Top Header Strip */}
      <div
        style={{
          left: 84,
          opacity: headerP,
          position: 'absolute',
          top: 44,
          transform: `translateY(${(1 - headerP) * -16}px)`,
        }}
      >
        <div style={{color: secondaryAccent, fontSize: 22, letterSpacing: 0.8}}>{kicker}</div>
        <div style={{color: '#FFFFFF', fontSize: 48, lineHeight: 1.22, marginTop: 4}}>{title}</div>
      </div>

      {/* Left Column: Giant Kinetic Counter + Legend + Sub-Fact Spotlight */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          left: 84,
          position: 'absolute',
          top: 176,
          width: 790,
        }}
      >
        {/* Giant Glowing Numeral */}
        <div style={{alignItems: 'baseline', display: 'flex', gap: 18}}>
          <div
            style={{
              color: primaryAccent,
              fontSize: 168,
              lineHeight: 1.02,
              textShadow: `0 0 56px ${primaryAccent}66, 0 14px 36px rgba(0,0,0,0.65)`,
            }}
          >
            {toBanglaNum(livePrimaryVal)}
            {unitSuffix}
          </div>
          <div style={{color: '#E2E8F0', fontSize: 36}}>{primaryLabel}</div>
        </div>

        {/* Dual Legend Comparison Pills */}
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 22}}>
          <div
            style={{
              alignItems: 'center',
              background: `${primaryAccent}1E`,
              border: `1.5px solid ${primaryAccent}88`,
              borderRadius: 999,
              color: '#FFFFFF',
              display: 'flex',
              fontSize: 25,
              gap: 10,
              padding: '8px 22px',
            }}
          >
            <span style={{background: primaryAccent, borderRadius: 4, height: 14, width: 14}} />
            <span>
              {primaryLabel}: {toBanglaNum(clampedPrimary)} ভাগ
            </span>
          </div>

          <div
            style={{
              alignItems: 'center',
              background: `${secondaryAccent}1C`,
              border: `1.5px solid ${secondaryAccent}88`,
              borderRadius: 999,
              color: '#FFFFFF',
              display: 'flex',
              fontSize: 25,
              gap: 10,
              opacity: secondaryP,
              padding: '8px 22px',
              transform: `translateX(${(1 - secondaryP) * 16}px)`,
            }}
          >
            <span style={{background: secondaryAccent, borderRadius: 4, height: 14, width: 14}} />
            <span>
              {secondaryLabel}: {toBanglaNum(secondaryPct)} ভাগ
            </span>
          </div>
        </div>

        {/* Surprising Sub-Slice Spotlight Card */}
        {clampedSub > 0 && subFactC > 0.005 ? (
          <div
            style={{
              marginTop: 36,
              opacity: subFactC,
              transform: `translateY(${(1 - subFactC) * 26}px)`,
            }}
          >
            <GlassCard accent={subAccent} focused sheenProgress={subFactC} style={{padding: '24px 30px'}}>
              <div
                style={{
                  alignItems: 'center',
                  color: subAccent,
                  display: 'flex',
                  fontSize: 24,
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    background: subAccent,
                    borderRadius: '50%',
                    boxShadow: `0 0 12px ${subAccent}`,
                    display: 'inline-block',
                    height: 11,
                    width: 11,
                  }}
                />
                <span>{subFactBadge}</span>
              </div>
              <div style={{color: '#F1F5F9', fontSize: 28, lineHeight: 1.44}}>{subFactText}</div>
            </GlassCard>
          </div>
        ) : null}
      </div>

      {/* Right Column: 10x10 (100-Unit) Illuminated Waffle / Pictogram Grid */}
      <div
        style={{
          position: 'absolute',
          right: 84,
          top: 168,
          width: 820,
        }}
      >
        <GlassCard accent={primaryAccent} style={{padding: '28px 34px 30px'}}>
          <div
            style={{
              alignItems: 'center',
              color: '#CBD5E1',
              display: 'flex',
              fontSize: 23,
              justifyContent: 'space-between',
              marginBottom: 18,
            }}
          >
            <span>১০০ ভাগের ভিজ্যুয়াল গ্রিড (প্রতি ঘর = ১%)</span>
            <span style={{color: primaryAccent}}>
              {toBanglaNum(litPrimaryCells)} / {toBanglaNum(100)} ঘর
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gap: 10,
              gridTemplateColumns: 'repeat(10, 1fr)',
            }}
          >
            {Array.from({length: 100}).map((_, idx) => {
              const cellEnter = prog(frame, f(0.35) + (idx % 10) * 1.4 + Math.floor(idx / 10) * 1.4, 14);
              const isPrimary = idx < litPrimaryCells;
              const isSecondary = idx >= clampedPrimary && secondaryP > 0.05;
              const isSubSpotlight = idx < clampedSub && subFactC > 0.05;

              let bg = 'rgba(255, 255, 255, 0.07)';
              let border = '1.5px solid rgba(255, 255, 255, 0.12)';
              let shadow = 'none';
              let scale = cellEnter;

              if (isSubSpotlight) {
                bg = `linear-gradient(135deg, ${subAccent} 0%, #A7F3D0 100%)`;
                border = '2px solid #FFFFFF';
                shadow = `0 0 20px ${subAccent}CC`;
                scale = cellEnter * subPulse;
              } else if (isPrimary) {
                bg = `linear-gradient(145deg, ${primaryAccent} 0%, #0284C7 100%)`;
                border = `1.5px solid ${primaryAccent}`;
                shadow = `0 0 14px ${primaryAccent}55`;
              } else if (isSecondary) {
                bg = `rgba(246, 201, 78, ${0.28 * secondaryP})`;
                border = `1.5px solid rgba(246, 201, 78, ${0.55 * secondaryP})`;
              }

              return (
                <div
                  key={idx}
                  style={{
                    alignItems: 'center',
                    background: bg,
                    border,
                    borderRadius: 10,
                    boxShadow: shadow,
                    color: isSubSpotlight ? '#06281E' : 'rgba(255,255,255,0.82)',
                    display: 'flex',
                    fontSize: 18,
                    height: 52,
                    justifyContent: 'center',
                    opacity: cellEnter,
                    transform: `scale(${scale})`,
                  }}
                >
                  {isSubSpotlight ? '★' : ''}
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Bottom Takeaway Insight Bar */}
      {takeawayC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(12px)',
            background: 'rgba(8, 19, 36, 0.92)',
            border: '1.5px solid rgba(56, 189, 248, 0.48)',
            borderRadius: 999,
            bottom: 34,
            boxShadow: '0 16px 42px rgba(0,0,0,0.62)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 26,
            gap: 14,
            left: '50%',
            opacity: takeawayC,
            padding: '13px 36px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - takeawayC) * 24}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              background: subAccent,
              borderRadius: '50%',
              boxShadow: `0 0 12px ${subAccent}`,
              display: 'inline-block',
              height: 11,
              width: 11,
            }}
          />
          <span>{takeawayText}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.038} vignette={0.28} warmBloom={0.1} />
    </AbsoluteFill>
  );
};
