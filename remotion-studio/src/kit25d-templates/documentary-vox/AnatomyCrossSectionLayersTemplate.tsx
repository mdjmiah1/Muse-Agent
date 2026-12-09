import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CinemaGrade, TitleBadge, toBanglaNum, useBanglaFont} from '../../kit25d';

export interface CrossSectionLayerItem {
  name: string;
  englishTag: string;
  rangeLabel: string;
  depthM: number;
  tempC: number;
  pressureBar: number;
  description: string;
  topColor: string;
  bottomColor: string;
  accent: string;
}

export interface AnatomyCrossSectionLayersProps {
  kicker?: string;
  title?: string;
  layers?: CrossSectionLayerItem[];
  enableSfx?: boolean;
}

const DEFAULT_LAYERS: CrossSectionLayerItem[] = [
  {
    accent: '#38BDF8',
    bottomColor: '#0369A1',
    depthM: 120,
    description: 'সূর্যের আলো সরাসরি পৌঁছায়; সামুদ্রিক উদ্ভিদ, প্রবাল ও বেশিরভাগ মাছ এই স্তরে বাস করে।',
    englishTag: 'Epipelagic · Sunlight Zone',
    name: '১ · সূর্যালোক অঞ্চল',
    pressureBar: 12,
    rangeLabel: '০ – ২০০ মিটার',
    tempC: 20,
    topColor: '#0EA5E9',
  },
  {
    accent: '#60A5FA',
    bottomColor: '#1E3A8A',
    depthM: 650,
    description: 'সূর্যালোক ক্ষীণ হয়ে আসে; স্কুইড ও বায়োলুমিনেসেন্ট (নিজস্ব আলোযুক্ত) জীবের দেখা মেলে।',
    englishTag: 'Mesopelagic · Twilight Zone',
    name: '২ · গোধূলি অঞ্চল',
    pressureBar: 65,
    rangeLabel: '২০০ – ১,০০০ মিটার',
    tempC: 9,
    topColor: '#0369A1',
  },
  {
    accent: '#818CF8',
    bottomColor: '#0F172A',
    depthM: 2600,
    description: 'সম্পূর্ণ অন্ধকার ও হিমশীতল স্তর; কেবল সামুদ্রিক তুষার কণা (Marine Snow) ও অ্যাংলার ফিশ।',
    englishTag: 'Bathypelagic · Midnight Zone',
    name: '৩ · মধ্যরাত্রি অঞ্চল',
    pressureBar: 260,
    rangeLabel: '১,০০০ – ৪,০০০ মিটার',
    tempC: 4,
    topColor: '#1E3A8A',
  },
  {
    accent: '#F59E0B',
    bottomColor: '#070D1C',
    depthM: 5200,
    description: 'গভীর সমুদ্রতলের পলি ও হাইড্রোথার্মাল ভেন্টের উষ্ণ খনিজ ধারাকে ঘিরে বিরল বাস্তুতন্ত্র।',
    englishTag: 'Abyssalplain · Abyssal Zone',
    name: '৪ · অ্যাবিসাল সমতল',
    pressureBar: 520,
    rangeLabel: '৪,০০০ – ৬,০০০ মিটার',
    tempC: 2,
    topColor: '#0F172A',
  },
  {
    accent: '#34D399',
    bottomColor: '#02050B',
    depthM: 10994,
    description: 'পৃথিবীর গভীরতম মারিয়ানা ট্রেঞ্চ (চ্যালেঞ্জার ডিপ) — প্রতি বর্গসেমিতে ১ টনের বেশি জলের চাপ!',
    englishTag: 'Hadalpelagic · Mariana Trench',
    name: '৫ · হ্যাডাল খাত (মারিয়ানা ট্রেঞ্চ)',
    pressureBar: 1086,
    rangeLabel: '৬,০০০ – ১০,৯৯৪ মিটার',
    tempC: 1,
    topColor: '#070D1C',
  },
];

/**
 * BBC Earth / NatGeo Full-Width Vertical Cutaway Elevator Depth-Dive Template (14s = 420f @ 30fps).
 * - Full-bleed 5-layer cross-section column scrolls smoothly upward like a descending deep-sea probe
 * - Right HUD shows live rolling Depth (`০ -> ১০,৯৯৪ মিটার`), Temperature (`২০°C -> ১°C`), Pressure (`১২ -> ১,০৮৬ বার`),
 *   and an active vertical elevator rail!
 */
export const AnatomyCrossSectionLayersTemplate: React.FC<AnatomyCrossSectionLayersProps> = ({
  enableSfx = true,
  kicker = 'কাট-অ্যাওয়ে স্তর বিশ্লেষণ · সমুদ্রবিজ্ঞান ও ভূগোল',
  layers = DEFAULT_LAYERS,
  title = 'মহাসাগরের ৫টি গভীরতা স্তর: পৃষ্ঠতল থেকে মারিয়ানা ট্রেঞ্চ',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const items = layers.slice(0, 5);
  const count = items.length;
  const BAND_H = 740;
  const WORLD_H = count * BAND_H;

  const f = (sec: number) => Math.round(sec * fps);

  // Piecewise elevator descent with readable holds on each of the 5 layers
  const stops = [
    {holdEnd: f(2.1), idx: 0, reach: 0},
    {holdEnd: f(4.8), idx: 1, reach: f(3.1)},
    {holdEnd: f(7.5), idx: 2, reach: f(5.8)},
    {holdEnd: f(10.2), idx: 3, reach: f(8.5)},
    {holdEnd: f(14.0), idx: 4, reach: f(11.3)},
  ];

  let continuousIdx = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    const cur = stops[i];
    const nxt = stops[i + 1];
    if (frame <= cur.holdEnd) {
      continuousIdx = cur.idx;
      break;
    }
    if (frame <= nxt.reach) {
      const p = interpolate(frame, [cur.holdEnd, nxt.reach], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      continuousIdx = cur.idx + p;
      break;
    }
    continuousIdx = nxt.idx;
  }

  const activeIdx = Math.min(count - 1, Math.max(0, Math.round(continuousIdx)));
  const activeLayer = items[activeIdx] ?? DEFAULT_LAYERS[0];

  // Center the active band vertically at y = 540
  const targetCenterY = continuousIdx * BAND_H + BAND_H / 2;
  const maxScroll = Math.max(0, WORLD_H - 1080);
  const scrollY = Math.max(0, Math.min(maxScroll, targetCenterY - 540));

  // Interpolate live telemetry smoothly between adjacent layers
  const lowIdx = Math.min(count - 1, Math.floor(continuousIdx));
  const highIdx = Math.min(count - 1, Math.ceil(continuousIdx));
  const frac = continuousIdx - lowIdx;
  const lA = items[lowIdx] ?? DEFAULT_LAYERS[0];
  const lB = items[highIdx] ?? lA;

  const liveDepth = Math.round(interpolate(frac, [0, 1], [lA.depthM, lB.depthM]));
  const liveTemp = Math.round(interpolate(frac, [0, 1], [lA.tempC, lB.tempC]));
  const liveBar = Math.round(interpolate(frac, [0, 1], [lA.pressureBar, lB.pressureBar]));

  return (
    <AbsoluteFill style={{background: '#02050B', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced Descent SFX */}
      {enableSfx ? (
        <>
          {stops.map((st, idx) => (
            <Sequence durationInFrames={18} from={Math.max(2, st.reach)} key={idx}>
              <Audio
                src={staticFile(idx === count - 1 ? 'sfx/success_chime.wav' : idx === 0 ? 'sfx/card_reveal.wav' : 'sfx/whoosh_cam.wav')}
                volume={0.21}
              />
            </Sequence>
          ))}
        </>
      ) : null}

      {/* Full-Width Scrolling Cutaway Column */}
      <div
        style={{
          height: WORLD_H,
          left: 0,
          position: 'absolute',
          top: 0,
          transform: `translateY(${-scrollY}px)`,
          width: 1920,
        }}
      >
        {items.map((layer, idx) => {
          const bandTop = idx * BAND_H;
          const dist = Math.abs(continuousIdx - idx);
          const focusOp = interpolate(dist, [0, 0.75], [1, 0.35], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={idx}
              style={{
                background: `linear-gradient(180deg, ${layer.topColor} 0%, ${layer.bottomColor} 100%)`,
                borderBottom: '2px dashed rgba(255, 255, 255, 0.24)',
                height: BAND_H,
                left: 0,
                overflow: 'hidden',
                position: 'absolute',
                top: bandTop,
                width: 1920,
              }}
            >
              {/* Layer-Specific Environmental Visuals */}
              {idx === 0 ? (
                /* Sunlight Beams & Surface Shimmer */
                <svg height={BAND_H} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 740" width={1920}>
                  <polygon fill="rgba(255,255,255,0.12)" points="240,0 460,0 720,740 380,740" />
                  <polygon fill="rgba(255,255,255,0.09)" points="680,0 920,0 1240,740 860,740" />
                  <polygon fill="rgba(255,255,255,0.07)" points="1180,0 1360,0 1620,740 1340,740" />
                </svg>
              ) : null}

              {idx === 1 || idx === 2 ? (
                /* Bioluminescent Marine Snow & Deep Orbs */
                <svg height={BAND_H} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 740" width={1920}>
                  {Array.from({length: 18}).map((_, pIdx) => {
                    const px = ((pIdx * 173 + 90) % 1350) + 80;
                    const py = ((pIdx * 119 + frame * 0.7) % 660) + 40;
                    return (
                      <circle
                        cx={px}
                        cy={py}
                        fill={idx === 1 ? '#7DD3FC' : '#A5B4FC'}
                        fillOpacity={0.42}
                        key={pIdx}
                        r={(pIdx % 3) + 2.5}
                      />
                    );
                  })}
                </svg>
              ) : null}

              {idx === 3 ? (
                /* Abyssal Hydrothermal Vent Warm Glow */
                <div
                  style={{
                    background:
                      'radial-gradient(ellipse at 52% 95%, rgba(245, 158, 11, 0.28) 0%, transparent 55%)',
                    inset: 0,
                    position: 'absolute',
                  }}
                />
              ) : null}

              {idx === 4 ? (
                /* Steep Mariana Trench Rock Walls on Left & Right */
                <svg height={BAND_H} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 740" width={1920}>
                  <polygon fill="#09111E" points="0,0 240,0 520,740 0,740" stroke="rgba(52,211,153,0.25)" strokeWidth={2} />
                  <polygon fill="#09111E" points="1920,0 1640,0 1360,740 1920,740" stroke="rgba(52,211,153,0.25)" strokeWidth={2} />
                  <line stroke="#34D399" strokeDasharray="8 6" strokeWidth={2} x1={520} x2={1360} y1={704} y2={704} />
                </svg>
              ) : null}

              {/* Zone Boundary Depth Tag on Left Margin */}
              <div
                style={{
                  background: 'rgba(4, 12, 26, 0.74)',
                  border: `1px solid ${layer.accent}77`,
                  borderRadius: 999,
                  color: layer.accent,
                  fontSize: 21,
                  left: 84,
                  padding: '5px 18px',
                  position: 'absolute',
                  top: 26,
                }}
              >
                স্তর সীমানা · {layer.rangeLabel}
              </div>

              {/* Zone Explanation Card */}
              <div
                style={{
                  backdropFilter: 'blur(14px)',
                  background: 'linear-gradient(150deg, rgba(6, 16, 32, 0.88) 0%, rgba(4, 11, 24, 0.80) 100%)',
                  border: `1.5px solid ${layer.accent}99`,
                  borderLeft: `7px solid ${layer.accent}`,
                  borderRadius: 20,
                  boxShadow: '0 24px 56px rgba(0,0,0,0.68)',
                  left: 84,
                  opacity: focusOp,
                  padding: '28px 36px',
                  position: 'absolute',
                  top: BAND_H / 2 - 125,
                  transform: `scale(${0.95 + focusOp * 0.05})`,
                  width: 940,
                }}
              >
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between'}}>
                  <span style={{color: layer.accent, fontSize: 22, letterSpacing: 0.6}}>{layer.englishTag}</span>
                  <span
                    style={{
                      background: `${layer.accent}24`,
                      border: `1px solid ${layer.accent}88`,
                      borderRadius: 999,
                      color: '#FFFFFF',
                      fontSize: 21,
                      padding: '3px 16px',
                    }}
                  >
                    {layer.rangeLabel}
                  </span>
                </div>
                <div style={{color: '#FFFFFF', fontSize: 46, lineHeight: 1.24, marginTop: 8}}>{layer.name}</div>
                <div style={{color: '#E2E8F0', fontSize: 27, lineHeight: 1.46, marginTop: 12}}>
                  {layer.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top TitleBadge (Auto-Fades Out After 3.2s so Dive Canvas Stays Clean) */}
      <TitleBadge
        accent="#38BDF8"
        fontFamily={font}
        frame={frame}
        hideAfterFrames={f(3.2)}
        kicker={kicker}
        title={title}
      />

      {/* Right-Side Live Telemetry Readout + Vertical Elevator Depth Rail */}
      <div
        style={{
          backdropFilter: 'blur(14px)',
          background: 'rgba(5, 14, 28, 0.90)',
          border: `1.5px solid ${activeLayer.accent}88`,
          borderRadius: 20,
          boxShadow: '0 22px 52px rgba(0,0,0,0.72)',
          padding: '24px 28px',
          position: 'absolute',
          right: 128,
          top: 132,
          width: 390,
          zIndex: 25,
        }}
      >
        <div style={{color: activeLayer.accent, fontSize: 20, letterSpacing: 0.8}}>● লাইভ ডেপথ টেলিমেট্রি</div>

        <div style={{marginTop: 14}}>
          <div style={{color: '#94A3B8', fontSize: 20}}>বর্তমান গভীরতা</div>
          <div style={{color: '#FFFFFF', fontSize: 54, lineHeight: 1.15}}>
            {toBanglaNum(liveDepth)} <span style={{color: activeLayer.accent, fontSize: 28}}>মিটার</span>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.14)',
            display: 'grid',
            gap: 16,
            gridTemplateColumns: '1fr 1fr',
            marginTop: 18,
            paddingTop: 16,
          }}
        >
          <div>
            <div style={{color: '#94A3B8', fontSize: 19}}>তাপমাত্রা</div>
            <div style={{color: '#FDE68A', fontSize: 34}}>{toBanglaNum(liveTemp)}°C</div>
          </div>
          <div>
            <div style={{color: '#94A3B8', fontSize: 19}}>জলের চাপ</div>
            <div style={{color: '#34D399', fontSize: 34}}>{toBanglaNum(liveBar)} বার</div>
          </div>
        </div>
      </div>

      {/* Right Vertical Elevator Depth Track */}
      <div
        style={{
          background: 'rgba(255,255,255,0.14)',
          borderRadius: 99,
          bottom: 96,
          position: 'absolute',
          right: 64,
          top: 96,
          width: 8,
          zIndex: 26,
        }}
      >
        {/* Active Filled Depth Progress */}
        <div
          style={{
            background: `linear-gradient(180deg, #38BDF8 0%, ${activeLayer.accent} 100%)`,
            borderRadius: 99,
            boxShadow: `0 0 18px ${activeLayer.accent}`,
            height: `${(continuousIdx / Math.max(1, count - 1)) * 100}%`,
            width: '100%',
          }}
        />

        {/* 5 Station Dots */}
        {items.map((layer, idx) => {
          const pct = (idx / Math.max(1, count - 1)) * 100;
          const reached = continuousIdx >= idx - 0.1;
          return (
            <div
              key={idx}
              style={{
                background: reached ? layer.accent : '#1E293B',
                border: '2.5px solid #FFFFFF',
                borderRadius: '50%',
                boxShadow: reached ? `0 0 14px ${layer.accent}` : 'none',
                height: 18,
                left: '50%',
                position: 'absolute',
                top: `${pct}%`,
                transform: 'translate(-50%, -50%)',
                width: 18,
              }}
            />
          );
        })}
      </div>

      <CinemaGrade grain={0.04} vignette={0.32} warmBloom={0.08} />
    </AbsoluteFill>
  );
};
