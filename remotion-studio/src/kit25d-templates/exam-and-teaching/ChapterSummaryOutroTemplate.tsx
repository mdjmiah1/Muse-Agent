import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  GlassCard,
  makeCues,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type RecapPoint = {
  title: string;
  detail: string;
  accent: string;
};

export type ChapterSummaryOutroProps = {
  kicker?: string;
  title?: string;
  takeaways?: RecapPoint[];
  challengeBadge?: string;
  challengeQuestion?: string;
  challengeHint?: string;
  nextEpisodeBadge?: string;
  nextEpisodeTitle?: string;
  nextEpisodeSubtitle?: string;
  theme?: BackdropTheme;
  cues?: Partial<typeof CUES>;
};

const DEFAULT_TAKEAWAYS: RecapPoint[] = [
  {
    accent: '#38BDF8',
    detail: 'নীল আলোর তরঙ্গদৈর্ঘ্য ছোট হওয়ায় বায়ুমণ্ডলে বেশি বিক্ষিপ্ত হয়।',
    title: 'র‍্যালে বিক্ষেপণ',
  },
  {
    accent: '#F6C94E',
    detail: 'সূর্যাস্তে আলো বেশি পথ পাড়ি দেয়, তাই লাল রঙ আমাদের চোখে পৌঁছায়।',
    title: 'সূর্যাস্তের লাল রঙ',
  },
  {
    accent: '#34D399',
    detail: 'কম বিক্ষেপণের কারণে দূর থেকেও স্পষ্ট দেখাতে বিপদ সংকেত লাল হয়।',
    title: 'বাস্তব প্রয়োগ',
  },
];

const CUES = {recap: 0.4, challenge: 3.8, nextEp: 6.8, end: 10.8};

/**
 * Starter Template: Chapter Summary & Homework Challenge Outro (1920×1080, 30 fps, 11s).
 * Designed to boost student retention & YouTube comments:
 * 1) 3-Card "আজ যা শিখলাম" Recap strip
 * 2) Left Homework / Comment Challenge GlassCard
 * 3) Right Next Episode Preview GlassCard
 */
export const ChapterSummaryOutroTemplate: React.FC<ChapterSummaryOutroProps> = ({
  challengeBadge = 'তোমার পালা · কমেন্টে উত্তর দাও!',
  challengeHint = 'ইঙ্গিত: চাঁদে কি কোনো বায়ুমণ্ডল আছে? নিচে কমেন্টে তোমার উত্তর লেখো!',
  challengeQuestion = 'চাঁদের আকাশে দাঁড়িয়ে দেখলে আকাশের রঙ কেমন দেখাবে — নীল নাকি কালো? কেন?',
  cues,
  kicker = 'MUSE CHAPTER RECAP · অধ্যায়ের সারাংশ',
  nextEpisodeBadge = 'পরবর্তী পর্ব',
  nextEpisodeSubtitle = 'লেন্সের সূত্র, বিবর্ধন ও বোর্ড পরীক্ষার গাণিতিক সমস্যা সমাধান',
  nextEpisodeTitle = 'অধ্যায় ৬: উত্তল ও অবতল লেন্স',
  takeaways = DEFAULT_TAKEAWAYS,
  theme = 'cosmos',
  title = 'একনজরে আজ যা শিখলাম',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues({...CUES, ...cues}, fps);

  const challengeP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - cue('challenge')});
  const nextP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - cue('nextEp')});
  const cChallenge = interpolate(challengeP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cNext = interpolate(nextP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const challengeSheen = prog(frame, cue('challenge') + 10, 34);
  const nextSheen = prog(frame, cue('nextEp') + 10, 34);
  const arrowNudge = Math.sin(frame / 10) * 6;

  const activeStage = frame < cue('challenge') ? 0 : frame < cue('nextEp') ? 1 : 2;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Top Row: 3 Key Takeaway Cards */}
      <div
        style={{
          display: 'grid',
          gap: 26,
          gridTemplateColumns: 'repeat(3, 1fr)',
          left: 115,
          position: 'absolute',
          right: 115,
          top: 174,
        }}
      >
        {takeaways.slice(0, 3).map((item, idx) => {
          const cardP = spring({
            config: {damping: 18, stiffness: 125},
            fps,
            frame: frame - (cue('recap') + idx * 14),
          });
          const c = interpolate(cardP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const sheen = prog(frame, cue('recap') + idx * 14 + 8, 30);

          return (
            <GlassCard
              accent={item.accent}
              borderRadius={24}
              focused={activeStage === 0}
              key={`${item.title}-${idx}`}
              padding="26px 28px"
              sheenProgress={sheen}
              style={{
                minHeight: 256,
                opacity: c,
                transform: `translateY(${interpolate(c, [0, 1], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
              }}
            >
              <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
                <div style={{alignItems: 'center', display: 'flex', gap: 14}}>
                  <div
                    style={{
                      alignItems: 'center',
                      background: item.accent,
                      borderRadius: '50%',
                      boxShadow: `0 0 18px ${item.accent}66`,
                      color: '#071424',
                      display: 'flex',
                      flexShrink: 0,
                      fontSize: 24,
                      height: 44,
                      justifyContent: 'center',
                      width: 44,
                    }}
                  >
                    {toBanglaNum(idx + 1)}
                  </div>
                  <div style={{color: '#FFFFFF', fontSize: 30, lineHeight: 1.25}}>{item.title}</div>
                </div>
                <span style={{color: '#34D399', fontSize: 28}}>✓</span>
              </div>
              <div style={{color: '#CFE5FA', fontSize: 24, lineHeight: 1.48}}>{item.detail}</div>
            </GlassCard>
          );
        })}
      </div>

      {/* Bottom Split: Left Comment Challenge (60%) + Right Next Episode (40%) */}
      <div
        style={{
          bottom: 112,
          display: 'grid',
          gap: 28,
          gridTemplateColumns: '1.45fr 1fr',
          left: 115,
          position: 'absolute',
          right: 115,
          top: 472,
        }}
      >
        {/* Left: Homework / Comment Challenge Card */}
        <GlassCard
          accent="#F6C94E"
          borderRadius={28}
          focused={activeStage >= 1}
          padding="32px 38px"
          sheenProgress={challengeSheen}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: cChallenge,
            transform: `translateX(${interpolate(cChallenge, [0, 1], [-46, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
          }}
        >
          <div>
            <div style={{alignItems: 'center', display: 'flex', gap: 12, marginBottom: 20}}>
              <span
                style={{
                  background: '#F6C94E',
                  borderRadius: 99,
                  color: '#071424',
                  fontSize: 22,
                  padding: '6px 22px',
                }}
              >
                ★ {challengeBadge}
              </span>
            </div>
            <div style={{color: '#FFFFFF', fontSize: 36, lineHeight: 1.42}}>{challengeQuestion}</div>
          </div>

          <div
            style={{
              background: 'rgba(246, 201, 78, 0.12)',
              border: '1px solid rgba(246, 201, 78, 0.36)',
              borderRadius: 16,
              color: '#FDE68A',
              fontSize: 23,
              lineHeight: 1.4,
              padding: '14px 22px',
            }}
          >
            {challengeHint}
          </div>
        </GlassCard>

        {/* Right: Next Episode Preview Card */}
        <GlassCard
          accent="#38BDF8"
          borderRadius={28}
          focused={activeStage === 2}
          padding="32px 34px"
          sheenProgress={nextSheen}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: cNext,
            transform: `translateX(${interpolate(cNext, [0, 1], [46, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
          }}
        >
          <div>
            <span
              style={{
                background: 'rgba(56, 189, 248, 0.22)',
                border: '1px solid rgba(56, 189, 248, 0.65)',
                borderRadius: 99,
                color: '#7DD3FC',
                display: 'inline-block',
                fontSize: 22,
                marginBottom: 18,
                padding: '6px 20px',
              }}
            >
              {nextEpisodeBadge}
            </span>
            <div style={{color: '#FFFFFF', fontSize: 34, lineHeight: 1.32, marginBottom: 14}}>{nextEpisodeTitle}</div>
            <div style={{color: '#C7E0F6', fontSize: 24, lineHeight: 1.45}}>{nextEpisodeSubtitle}</div>
          </div>

          <div
            style={{
              alignItems: 'center',
              background: 'linear-gradient(90deg, rgba(56, 189, 248, 0.28) 0%, rgba(52, 211, 153, 0.22) 100%)',
              border: '1.5px solid rgba(56, 189, 248, 0.55)',
              borderRadius: 16,
              color: '#FFFFFF',
              display: 'flex',
              fontSize: 24,
              justifyContent: 'space-between',
              padding: '14px 22px',
            }}
          >
            <span>পরের ক্লাসে দেখা হচ্ছে</span>
            <span style={{color: '#38BDF8', fontSize: 28, transform: `translateX(${arrowNudge}px)`}}>→</span>
          </div>
        </GlassCard>
      </div>

      <StepProgressBar
        activeIndex={activeStage}
        fontFamily={font}
        frame={frame}
        steps={['আজকের সারাংশ', 'কমেন্ট চ্যালেঞ্জ', 'পরবর্তী পর্ব']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
