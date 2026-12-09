import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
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

export type ChartStatItem = {
  label: string;
  value: number;
  unit?: string;
  accent: string;
  note: string;
};

export type AnimatedChartStatProps = {
  kicker?: string;
  title?: string;
  centerLabel?: string;
  centerValue?: string;
  items?: ChartStatItem[];
  summaryNote?: string;
  theme?: BackdropTheme;
  enableSfx?: boolean;
};

const DEFAULT_ITEMS: ChartStatItem[] = [
  {accent: '#38BDF8', label: 'নাইট্রোজেন (N₂)', note: 'উদ্ভিদের প্রোটিন তৈরির মূল উপাদান', unit: '%', value: 78},
  {accent: '#34D399', label: 'অক্সিজেন (O₂)', note: 'প্রাণীর শ্বসন ও দহনের জন্য অপরিহার্য', unit: '%', value: 21},
  {accent: '#A78BFA', label: 'আর্গন ও নিষ্ক্রিয় গ্যাস', note: 'বায়ুমণ্ডলের স্থিতিশীল নিষ্ক্রিয় গ্যাস', unit: '%', value: 0.9},
  {accent: '#F6C94E', label: 'কার্বন ডাই-অক্সাইড', note: 'সালোকসংশ্লেষণ ও তাপমাত্রা নিয়ন্ত্রণে সহায়ক', unit: '%', value: 0.1},
];

const CUES = {bars: 0.5, donut: 1.6, summary: 7.4, end: 11.8};

/**
 * Starter Template: Animated Bar + Donut Chart & Statistics (1920×1080, 30 fps, 12s).
 * Includes built-in frame-synced royalty-free SFX (enableSfx=true), live Bengali counters,
 * animated glowing bars, SVG ring chart, and floating-notch insight card.
 */
export const AnimatedChartStatTemplate: React.FC<AnimatedChartStatProps> = ({
  centerLabel = 'মোট বায়ুমণ্ডল',
  centerValue = '১০০%',
  enableSfx = true,
  items = DEFAULT_ITEMS,
  kicker = 'MUSE DATA & STATS · পরিসংখ্যান ও গ্রাফ',
  summaryNote = 'পৃথিবীর বায়ুমণ্ডলের প্রায় ৯৯% গঠিত মাত্র দুটি গ্যাস — নাইট্রোজেন (৭৮%) ও অক্সিজেন (২১%) দিয়ে।',
  theme = 'biology',
  title = 'পৃথিবীর বায়ুমণ্ডলে গ্যাসের শতকরা হার',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const safeItems = items.slice(0, 5);
  const maxVal = Math.max(1, ...safeItems.map((it) => it.value));
  const totalVal = Math.max(1, safeItems.reduce((acc, it) => acc + it.value, 0));

  const barStep = 34;
  const activeIdx = Math.min(
    safeItems.length - 1,
    Math.max(0, Math.floor((frame - cue('bars')) / barStep)),
  );
  const summaryP = prog(frame, cue('summary'), 18);

  // Donut ring geometry
  const radius = 152;
  const circumference = 2 * Math.PI * radius;
  const donutP = interpolate(frame, [cue('donut'), cue('summary') - 10], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let cumulativeFrac = 0;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {enableSfx ? (
        <>
          {safeItems.map((it, idx) => (
            <Sequence durationInFrames={12} from={cue('bars') + idx * barStep + 2} key={`sfx-bar-${it.label}`}>
              <Audio playbackRate={0.95 + idx * 0.08} src={staticFile('sfx/bar_rise.wav')} volume={0.34} />
            </Sequence>
          ))}
          <Sequence durationInFrames={24} from={cue('summary') + 4}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.3} />
          </Sequence>
        </>
      ) : null}

      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Left Card: Animated Glowing Horizontal Bar Chart */}
      <GlassCard
        accent="#38BDF8"
        borderRadius={28}
        focused
        padding="32px 38px"
        style={{
          border: '1.5px solid rgba(56, 189, 248, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          height: 520,
          justifyContent: 'center',
          left: 110,
          position: 'absolute',
          top: 176,
          width: 1020,
        }}
      >
        {safeItems.map((it, idx) => {
          const startF = cue('bars') + idx * barStep;
          const p = interpolate(frame, [startF, startF + 28], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          // Visual bar width (minimum 8% so tiny gases like 0.1% remain clearly visible!)
          const pct = Math.max(8, (it.value / maxVal) * 100) * p;
          const displayNum = it.value < 1 ? Math.round(it.value * p * 10) / 10 : Math.round(it.value * p);
          const isCurrent = idx === activeIdx && frame < cue('summary');

          return (
            <div key={it.label} style={{opacity: Math.max(0.18, p)}}>
              <div style={{alignItems: 'baseline', display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
                <div>
                  <span style={{color: '#FFFFFF', fontSize: 28}}>{it.label}</span>
                  <span style={{color: '#9AB4CE', fontSize: 20, marginLeft: 14}}>· {it.note}</span>
                </div>
                <span style={{color: it.accent, fontSize: 32}}>
                  {toBanglaNum(displayNum)}
                  {it.unit ?? '%'}
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.09)',
                  borderRadius: 99,
                  height: 22,
                  overflow: 'hidden',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    background: `linear-gradient(90deg, ${it.accent}AA 0%, ${it.accent} 100%)`,
                    borderRadius: 99,
                    boxShadow: isCurrent ? `0 0 22px ${it.accent}99` : `0 0 12px ${it.accent}44`,
                    height: '100%',
                    width: `${pct}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </GlassCard>

      {/* Right Card: Animated SVG Donut Chart */}
      <GlassCard
        accent="#34D399"
        borderRadius={28}
        focused
        padding="28px"
        style={{
          alignItems: 'center',
          border: '1.5px solid rgba(52, 211, 153, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          height: 520,
          justifyContent: 'center',
          position: 'absolute',
          right: 110,
          top: 176,
          width: 640,
        }}
      >
        <div style={{height: 380, position: 'relative', width: 380}}>
          <svg height={380} viewBox="0 0 380 380" width={380}>
            <circle cx={190} cy={190} fill="none" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth={34} />
            {safeItems.map((it) => {
              const frac = Math.max(0.02, it.value / totalVal);
              const segLen = frac * circumference * donutP;
              const offset = -cumulativeFrac * circumference * donutP;
              cumulativeFrac += frac;
              return (
                <circle
                  cx={190}
                  cy={190}
                  fill="none"
                  key={it.label}
                  r={radius}
                  stroke={it.accent}
                  strokeDasharray={`${Math.max(0, segLen - 4)} ${circumference}`}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  strokeWidth={34}
                  transform="rotate(-90 190 190)"
                />
              );
            })}
          </svg>
          {/* Center Hero Label */}
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              flexDirection: 'column',
              inset: 0,
              justifyContent: 'center',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            <div style={{color: '#FFFFFF', fontSize: 54, lineHeight: 1.1}}>{centerValue}</div>
            <div style={{color: '#9AB4CE', fontSize: 22, marginTop: 6}}>{centerLabel}</div>
          </div>
        </div>
      </GlassCard>

      {/* Bottom Floating-Notch Key Insight Card */}
      <div
        style={{
          bottom: 108,
          left: 110,
          opacity: summaryP,
          position: 'absolute',
          right: 110,
          top: 734,
          transform: `translateY(${(1 - summaryP) * 20}px)`,
        }}
      >
        <div
          style={{
            background: '#F6C94E',
            border: '3px solid #091B33',
            borderRadius: 99,
            boxShadow: '0 0 24px rgba(246, 201, 78, 0.45)',
            color: '#071424',
            fontSize: 22,
            left: 34,
            padding: '6px 24px',
            position: 'absolute',
            top: -21,
            zIndex: 6,
          }}
        >
          ✦ মূল বিশ্লেষণ (Key Insight)
        </div>
        <GlassCard
          accent="#F6C94E"
          borderRadius={22}
          focused
          padding="34px 38px 24px"
          style={{alignItems: 'center', border: '1.5px solid rgba(246, 201, 78, 0.65)', display: 'flex', height: '100%'}}
        >
          <div style={{color: '#FEF9C3', fontSize: 31, lineHeight: 1.42}}>{summaryNote}</div>
        </GlassCard>
      </div>

      <StepProgressBar
        activeIndex={frame < cue('summary') ? 0 : 1}
        fontFamily={font}
        frame={frame}
        steps={['ডেটা ও গ্রাফ', 'মূল বিশ্লেষণ']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
