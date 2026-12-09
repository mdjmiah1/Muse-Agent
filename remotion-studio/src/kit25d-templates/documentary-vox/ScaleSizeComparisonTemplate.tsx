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
import {CinemaGrade, prog, StudioBackdrop, toBanglaNum, useBanglaFont, useSvgId} from '../../kit25d';

export interface ScaleComparisonObject {
  name: string;
  location: string;
  heightMeters: number;
  factNote: string;
  accent: string;
  kind: 'minar' | 'tower' | 'skyscraper' | 'mountain';
}

export interface ScaleSizeComparisonProps {
  kicker?: string;
  title?: string;
  items?: ScaleComparisonObject[];
  takeawayText?: string;
  enableSfx?: boolean;
}

const DEFAULT_SCALE_ITEMS: ScaleComparisonObject[] = [
  {
    accent: '#F59E0B',
    factNote: 'কলকাতার ঐতিহাসিক স্থাপত্য স্মারক (উচ্চতা ৪৮ মিটার)',
    heightMeters: 48,
    kind: 'minar',
    location: 'কলকাতা',
    name: 'শহীদ মিনার',
  },
  {
    accent: '#FB7185',
    factNote: 'বিশ্বের উচ্চতম ইটের মিনার — শহীদ মিনারের দেড় গুণ',
    heightMeters: 73,
    kind: 'minar',
    location: 'দিল্লি',
    name: 'কুতুব মিনার',
  },
  {
    accent: '#38BDF8',
    factNote: 'কুতুব মিনারের ৪.৫ গুণ উঁচু লৌহ স্থাপত্য (৩৩০ মিটার)',
    heightMeters: 330,
    kind: 'tower',
    location: 'প্যারিস',
    name: 'আইফেল টাওয়ার',
  },
  {
    accent: '#A78BFA',
    factNote: 'মানুষের তৈরি বিশ্বের উচ্চতম অট্টালিকা (৮২৮ মিটার)',
    heightMeters: 828,
    kind: 'skyscraper',
    location: 'দুবাই',
    name: 'বুর্জ খলিফা',
  },
  {
    accent: '#34D399',
    factNote: 'পৃথিবীর সর্বোচ্চ শৃঙ্গ — বুর্জ খলিফার চেয়েও ১০.৭ গুণ উঁচু!',
    heightMeters: 8849,
    kind: 'mountain',
    location: 'হিমালয় পর্বতমালা',
    name: 'মাউন্ট এভারেস্ট',
  },
];

const RULER_STEPS = [25, 50, 75, 100, 200, 300, 500, 800, 1000, 2500, 5000, 7500, 8849];

/**
 * Kurzgesagt / Corridor Crew True-Proportion Exponential Zoom-Out Height & Scale Comparison Template (13s).
 * - Draws every monument and Mount Everest in 100% true mathematical height ratio (`heightPx = (heightMeters / viewMaxMeters) * 720`)
 * - As the camera exponentially zooms out (`105m -> 410m -> 980m -> 9,600m`), earlier giant towers physically shrink next to Everest!
 */
export const ScaleSizeComparisonTemplate: React.FC<ScaleSizeComparisonProps> = ({
  enableSfx = true,
  items = DEFAULT_SCALE_ITEMS,
  kicker = 'ভিজ্যুয়াল উচ্চতা ও স্কেল তুলনা · ভূগোল ও সাধারণ জ্ঞান',
  takeawayText = 'মানুষের তৈরি উচ্চতম বুর্জ খলিফাও (৮২৮ মি.) হিমালয়ের মাউন্ট এভারেস্টের (৮,৮৪৯ মি.) কাছে ১০ ভাগের ১ ভাগ মাত্র!',
  title = 'মানবনির্মিত স্থাপত্য বনাম মাউন্ট এভারেস্ট: আসল উচ্চতার তুলনা',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const mtnLitId = useSvgId('everestLit');
  const mtnShadeId = useSvgId('everestShade');

  const list = items.slice(0, 5);
  const f = (sec: number) => Math.round(sec * fps);

  const tStage1 = f(2.2); // Zoom out to Eiffel (330m)
  const tStage2 = f(4.9); // Zoom out to Burj Khalifa (828m)
  const tStage3 = f(7.6); // Epic pull-back to Mount Everest (8,849m)
  const tTakeaway = f(10.0);

  // Piecewise exponential `viewMaxMeters` so every zoom-out feels smooth and dramatic
  let viewMaxMeters = 105;
  let activeIdx = frame < f(1.1) ? 0 : 1;

  if (frame < tStage1) {
    viewMaxMeters = 105;
    activeIdx = frame < f(1.1) ? 0 : 1;
  } else if (frame < tStage2) {
    const p = interpolate(frame, [tStage1, tStage1 + f(1.1)], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    viewMaxMeters = interpolate(p, [0, 1], [105, 410]);
    activeIdx = 2;
  } else if (frame < tStage3) {
    const p = interpolate(frame, [tStage2, tStage2 + f(1.1)], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    viewMaxMeters = interpolate(p, [0, 1], [410, 980]);
    activeIdx = 3;
  } else {
    const p = interpolate(frame, [tStage3, tStage3 + f(1.5)], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    // Exponential interpolation so 980m -> 10800m leaves generous headroom below top-right spotlight card
    viewMaxMeters = 980 * Math.pow(10800 / 980, p);
    activeIdx = 4;
  }

  const GROUND_Y = 885;
  const ARENA_H = 710;
  const pxPerMeter = ARENA_H / viewMaxMeters;

  const activeObj = list[activeIdx] ?? DEFAULT_SCALE_ITEMS[0];
  const itemRevealFrames = [f(0.15), f(1.0), tStage1 + f(0.35), tStage2 + f(0.35), tStage3 + f(0.45)];
  const xCenters = [190, 355, 560, 800, 1390];

  const takeawaySp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tTakeaway});
  const takeawayC = interpolate(takeawaySp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="physics" />

      {/* Impact-Synced Zoom-Out SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={16} from={f(0.15)}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={16} from={f(1.0)}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tStage1}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tStage2}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={20} from={tStage3}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.25} />
          </Sequence>
          <Sequence durationInFrames={24} from={tTakeaway}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* Top Header + Active Spotlight Readout */}
      <div style={{left: 72, position: 'absolute', top: 36, zIndex: 20}}>
        <div style={{color: '#F6C94E', fontSize: 21, letterSpacing: 0.8}}>{kicker}</div>
        <div style={{color: '#FFFFFF', fontSize: 42, lineHeight: 1.22, marginTop: 2}}>{title}</div>
      </div>

      {/* Top-Right Active Structure Spotlight Card */}
      <div
        style={{
          backdropFilter: 'blur(14px)',
          background: 'rgba(7, 18, 36, 0.88)',
          border: `1.5px solid ${activeObj.accent}99`,
          borderLeft: `6px solid ${activeObj.accent}`,
          borderRadius: 16,
          boxShadow: '0 18px 44px rgba(0,0,0,0.58)',
          padding: '14px 26px',
          position: 'absolute',
          right: 68,
          top: 32,
          width: 615,
          zIndex: 22,
        }}
      >
        <div style={{alignItems: 'baseline', display: 'flex', gap: 16, justifyContent: 'space-between'}}>
          <span style={{color: '#FFFFFF', fontSize: 32, whiteSpace: 'nowrap'}}>
            {activeObj.name} <span style={{color: '#94A3B8', fontSize: 21}}>({activeObj.location})</span>
          </span>
          <span style={{color: activeObj.accent, flexShrink: 0, fontSize: 36, whiteSpace: 'nowrap'}}>
            {toBanglaNum(activeObj.heightMeters)} মি.
          </span>
        </div>
        <div style={{color: '#CBD5E1', fontSize: 21, marginTop: 5}}>{activeObj.factNote}</div>
      </div>

      {/* True-Proportion Scale Canvas */}
      <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
        <defs>
          <linearGradient id={mtnLitId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="32%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id={mtnShadeId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Dynamic Horizontal Altitude Gridlines (Auto-Filtered by Spacing so Never Cluttered!) */}
        {RULER_STEPS.map((m) => {
          const y = GROUND_Y - m * pxPerMeter;
          if (y < 145 || y > GROUND_Y - 38) return null;
          // Fade out dense lower lines once zoomed way out
          const minSpacingM = viewMaxMeters / 9;
          if (m < minSpacingM && m !== 8849) return null;

          return (
            <g key={m}>
              <line
                stroke="rgba(148, 163, 184, 0.24)"
                strokeDasharray="6 6"
                strokeWidth={1.4}
                x1={72}
                x2={1850}
                y1={y}
                y2={y}
              />
              <text fill="rgba(226, 232, 240, 0.72)" fontFamily={font} fontSize={20} x={76} y={y - 7}>
                {toBanglaNum(m)} মি.
              </text>
            </g>
          );
        })}

        {/* Ground Baseline */}
        <line stroke="#38BDF8" strokeOpacity={0.75} strokeWidth={3} x1={64} x2={1856} y1={GROUND_Y} y2={GROUND_Y} />

        {/* True-Scale Architectural & Mountain Silhouettes */}
        {list.map((obj, idx) => {
          const st = itemRevealFrames[idx] ?? 0;
          const enterP = prog(frame, st, f(0.65));
          if (enterP <= 0.005) return null;

          const hPx = Math.max(4, obj.heightMeters * pxPerMeter * enterP);
          const cx = xCenters[idx] ?? 200 + idx * 300;
          const topY = GROUND_Y - hPx;
          const isFocused = idx === activeIdx;

          return (
            <g key={idx}>
              {obj.kind === 'minar' ? (
                <g>
                  {/* Tapered Fluted Tower + Balcony Rings + Cupola */}
                  <polygon
                    fill={obj.accent}
                    fillOpacity={0.88}
                    points={`${cx - Math.max(4, hPx * 0.09)},${GROUND_Y} ${cx - Math.max(2.5, hPx * 0.045)},${topY + hPx * 0.1} ${cx + Math.max(2.5, hPx * 0.045)},${topY + hPx * 0.1} ${cx + Math.max(4, hPx * 0.09)},${GROUND_Y}`}
                    stroke="#FFFFFF"
                    strokeOpacity={isFocused ? 0.9 : 0.4}
                    strokeWidth={1.5}
                  />
                  <circle cx={cx} cy={topY + hPx * 0.06} fill={obj.accent} r={Math.max(2, hPx * 0.045)} />
                </g>
              ) : obj.kind === 'tower' ? (
                /* Eiffel Tower A-Frame Lattice Silhouette */
                <g>
                  <path
                    d={`M ${cx - Math.max(6, hPx * 0.22)} ${GROUND_Y}
                        Q ${cx - Math.max(3, hPx * 0.06)} ${GROUND_Y - hPx * 0.45} ${cx - Math.max(1.8, hPx * 0.018)} ${topY}
                        L ${cx + Math.max(1.8, hPx * 0.018)} ${topY}
                        Q ${cx + Math.max(3, hPx * 0.06)} ${GROUND_Y - hPx * 0.45} ${cx + Math.max(6, hPx * 0.22)} ${GROUND_Y}
                        L ${cx + Math.max(4, hPx * 0.11)} ${GROUND_Y}
                        A ${Math.max(3, hPx * 0.11)} ${Math.max(3, hPx * 0.12)} 0 0 0 ${cx - Math.max(4, hPx * 0.11)} ${GROUND_Y} Z`}
                    fill={obj.accent}
                    fillOpacity={0.9}
                    stroke="#FFFFFF"
                    strokeOpacity={isFocused ? 0.9 : 0.45}
                    strokeWidth={1.5}
                  />
                </g>
              ) : obj.kind === 'skyscraper' ? (
                /* Stepped Needle Skyscraper (Burj Khalifa) */
                <g>
                  <polygon
                    fill={obj.accent}
                    fillOpacity={0.92}
                    points={`
                      ${cx - Math.max(5, hPx * 0.085)},${GROUND_Y}
                      ${cx - Math.max(4, hPx * 0.06)},${GROUND_Y - hPx * 0.28}
                      ${cx - Math.max(3, hPx * 0.038)},${GROUND_Y - hPx * 0.56}
                      ${cx - Math.max(1.8, hPx * 0.016)},${GROUND_Y - hPx * 0.82}
                      ${cx},${topY}
                      ${cx + Math.max(1.8, hPx * 0.016)},${GROUND_Y - hPx * 0.82}
                      ${cx + Math.max(3, hPx * 0.038)},${GROUND_Y - hPx * 0.56}
                      ${cx + Math.max(4, hPx * 0.06)},${GROUND_Y - hPx * 0.28}
                      ${cx + Math.max(5, hPx * 0.085)},${GROUND_Y}
                    `}
                    stroke="#FFFFFF"
                    strokeOpacity={isFocused ? 0.95 : 0.5}
                    strokeWidth={1.5}
                  />
                </g>
              ) : (
                /* Jagged Multi-Faceted Key-Lit Himalayan Everest Massif */
                <g>
                  {/* Left Lit Face */}
                  <polygon
                    fill={`url(#${mtnLitId})`}
                    points={`${cx - 430},${GROUND_Y} ${cx - 260},${GROUND_Y - hPx * 0.48} ${cx - 145},${GROUND_Y - hPx * 0.74} ${cx},${topY} ${cx - 35},${GROUND_Y - hPx * 0.52} ${cx - 90},${GROUND_Y}`}
                    stroke="#E2E8F0"
                    strokeOpacity={0.7}
                    strokeWidth={1.8}
                  />
                  {/* Right Shaded Face */}
                  <polygon
                    fill={`url(#${mtnShadeId})`}
                    points={`${cx},${topY} ${cx + 155},${GROUND_Y - hPx * 0.68} ${cx + 295},${GROUND_Y - hPx * 0.42} ${cx + 440},${GROUND_Y} ${cx - 90},${GROUND_Y} ${cx - 35},${GROUND_Y - hPx * 0.52}`}
                    stroke="#94A3B8"
                    strokeOpacity={0.45}
                    strokeWidth={1.5}
                  />
                  {/* Crisp Snowcap Crown */}
                  <polygon
                    fill="#FFFFFF"
                    fillOpacity={0.92}
                    points={`${cx},${topY} ${cx - 115},${GROUND_Y - hPx * 0.78} ${cx - 55},${GROUND_Y - hPx * 0.72} ${cx - 12},${GROUND_Y - hPx * 0.80} ${cx + 58},${GROUND_Y - hPx * 0.74} ${cx + 118},${GROUND_Y - hPx * 0.77}`}
                  />
                </g>
              )}

              {/* Height Floating Tag Above Structure (Clamped cleanly above tiny shrunk structures) */}
              {hPx >= 26 || idx >= 2 ? (
                <g transform={`translate(${cx} ${Math.max(152, topY - 14)})`}>
                  <text
                    fill={isFocused ? '#FFFFFF' : '#CBD5E1'}
                    fontFamily={font}
                    fontSize={isFocused ? 24 : 19}
                    textAnchor="middle"
                  >
                    {toBanglaNum(obj.heightMeters)} মি.
                  </text>
                </g>
              ) : null}

              {/* Structure Name Below Baseline */}
              <text
                fill={isFocused ? obj.accent : '#CBD5E1'}
                fontFamily={font}
                fontSize={23}
                textAnchor="middle"
                x={cx}
                y={GROUND_Y + 36}
              >
                {obj.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Bottom Takeaway Pill */}
      {takeawayC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(14px)',
            background: 'rgba(6, 17, 34, 0.94)',
            border: '1.5px solid rgba(52, 211, 153, 0.55)',
            borderRadius: 999,
            bottom: 30,
            boxShadow: '0 16px 42px rgba(0,0,0,0.72)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 25,
            gap: 14,
            left: '50%',
            opacity: takeawayC,
            padding: '12px 34px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - takeawayC) * 24}px)`,
            whiteSpace: 'nowrap',
            zIndex: 25,
          }}
        >
          <span
            style={{
              background: '#34D399',
              borderRadius: '50%',
              boxShadow: '0 0 12px #34D399',
              display: 'inline-block',
              height: 11,
              width: 11,
            }}
          />
          <span>{takeawayText}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.036} vignette={0.28} warmBloom={0.08} />
    </AbsoluteFill>
  );
};
