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
  cameraAt,
  CinemaGrade,
  HighlighterSweep,
  Layer,
  ScreenLayer,
  Stage,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export interface HeadlineClippingItem {
  masthead: string;
  dateTag: string;
  before: string;
  highlight: string;
  after?: string;
  subnote: string;
  highlightColor?: string;
  x: number;
  y: number;
  rotateDeg: number;
}

export interface MultiHeadlineMontageProps {
  clippings?: HeadlineClippingItem[];
  finaleKicker?: string;
  finaleQuestion?: string;
  finaleAccent?: string;
  enableSfx?: boolean;
}

const DEFAULT_CLIPPINGS: HeadlineClippingItem[] = [
  {
    after: ' সফলভাবে সম্পন্ন',
    before: 'শ্রীহরিকোটা থেকে LVM3 রকেটে চন্দ্রযান-৩ এর ',
    dateTag: '১৪ জুলাই ২০২৩',
    highlight: 'ঐতিহাসিক উৎক্ষেপণ',
    highlightColor: 'rgba(253, 224, 71, 0.78)',
    masthead: 'মহাকাশ বিজ্ঞান বার্তা',
    rotateDeg: -4.2,
    subnote: 'অন্ধ্রপ্রদেশ · সতীশ ধাওয়ান মহাকাশ কেন্দ্র',
    x: -320,
    y: -170,
  },
  {
    after: ' — বিশ্বের সবচেয়ে সাশ্রয়ী চন্দ্রাভিযান',
    before: 'গোটা অভিযানের ব্যয় ',
    dateTag: 'আগস্ট ২০২৩',
    highlight: 'মাত্র ৬১৫ কোটি টাকা',
    highlightColor: 'rgba(56, 189, 248, 0.42)',
    masthead: 'অর্থনীতি ও বিজ্ঞান সমীক্ষা',
    rotateDeg: 3.4,
    subnote: 'বাজেট বিশ্লেষণ · ISRO মহাকাশ গবেষণা',
    x: 295,
    y: -135,
  },
  {
    after: ' বিক্রম ল্যান্ডারের সফল অবতরণ!',
    before: 'বিশ্বের প্রথম দেশ হিসেবে ',
    dateTag: '২৩ আগস্ট ২০২৩',
    highlight: 'চাঁদের দক্ষিণ মেরুতে',
    highlightColor: 'rgba(253, 224, 71, 0.82)',
    masthead: 'আন্তর্জাতিক বিশেষ বুলেটিন',
    rotateDeg: -2.6,
    subnote: 'ঐতিহাসিক মুহূর্ত · সন্ধ্যা ৬টা ০৪ মিনিট',
    x: -245,
    y: 165,
  },
  {
    after: ' উপস্থিতির প্রত্যক্ষ প্রমাণ',
    before: 'প্রজ্ঞান রোভারের পরীক্ষায় চাঁদের মাটিতে ',
    dateTag: 'বিজ্ঞান প্রতিবেদন',
    highlight: 'সালফার ও খনিজের',
    highlightColor: 'rgba(52, 211, 153, 0.46)',
    masthead: 'গবেষণা আর্কাইভ জার্নাল',
    rotateDeg: 2.2,
    subnote: 'LIBS স্পেকট্রোমিটার · ইন-সিটু বিশ্লেষণ',
    x: 280,
    y: 175,
  },
];

/**
 * Vox / Documentary Cold-Open Multi-Headline Newspaper Cutout Montage Hook Template (10s).
 * - 4 torn archival newspaper headline clippings slam onto a dark editorial table every ~1.7s
 * - Camera punches toward each clipping while marker highlighter sweeps across the key fact
 * - Culminates in a dimmed background + bold centered curiosity hook question!
 */
export const MultiHeadlineMontageTemplate: React.FC<MultiHeadlineMontageProps> = ({
  clippings = DEFAULT_CLIPPINGS,
  enableSfx = true,
  finaleAccent = '#F6C94E',
  finaleKicker = 'স্পেস ডকুমেন্টারি · বিশেষ অনুসন্ধান',
  finaleQuestion = 'কীভাবে অসম্ভবকে সম্ভব করল ভারতের বিজ্ঞানীরা?',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const paperGradId = useSvgId('montageClipGrad');

  const f = (sec: number) => Math.round(sec * fps);
  const t0 = f(0.25);
  const t1 = f(1.95);
  const t2 = f(3.65);
  const t3 = f(5.35);
  const tFinale = f(7.2);
  const tEnd = f(10.0);

  const starts = [t0, t1, t2, t3];
  const items = clippings.slice(0, 4);

  const c0 = items[0] ?? DEFAULT_CLIPPINGS[0];
  const c1 = items[1] ?? DEFAULT_CLIPPINGS[1];
  const c2 = items[2] ?? DEFAULT_CLIPPINGS[2];
  const c3 = items[3] ?? DEFAULT_CLIPPINGS[3];

  // Dynamic punch-in camera tracking each headline slam, then pulling back for the finale hook
  const cam = cameraAt(frame, [
    {cam: {dolly: 25, roll: -1.0, x: c0.x * 0.48, y: c0.y * 0.48, zoom: 1.15}, frame: 0},
    {cam: {dolly: 32, roll: -0.8, x: c0.x * 0.48, y: c0.y * 0.48, zoom: 1.18}, frame: t1 - 4},
    {cam: {dolly: 32, roll: 0.9, x: c1.x * 0.48, y: c1.y * 0.48, zoom: 1.18}, frame: t1 + f(0.45)},
    {cam: {dolly: 34, roll: 0.9, x: c1.x * 0.48, y: c1.y * 0.48, zoom: 1.19}, frame: t2 - 4},
    {cam: {dolly: 34, roll: -0.7, x: c2.x * 0.48, y: c2.y * 0.48, zoom: 1.19}, frame: t2 + f(0.45)},
    {cam: {dolly: 35, roll: -0.7, x: c2.x * 0.48, y: c2.y * 0.48, zoom: 1.2}, frame: t3 - 4},
    {cam: {dolly: 35, roll: 0.7, x: c3.x * 0.48, y: c3.y * 0.48, zoom: 1.2}, frame: t3 + f(0.45)},
    {cam: {dolly: 35, roll: 0.7, x: c3.x * 0.48, y: c3.y * 0.48, zoom: 1.2}, frame: tFinale - 6},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 0.96}, frame: tFinale + f(0.7)},
    {cam: {dolly: 8, roll: 0, x: 0, y: 0, zoom: 0.99}, frame: tEnd},
  ]);

  const scrimOp = interpolate(frame, [tFinale - 4, tFinale + f(0.55)], [0, 0.78], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const finaleSp = spring({config: {damping: 15, stiffness: 145}, fps, frame: frame - (tFinale + 4)});
  const finaleC = interpolate(finaleSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#050912', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced Montage SFX */}
      {enableSfx ? (
        <>
          {starts.map((st, idx) => (
            <React.Fragment key={idx}>
              <Sequence durationInFrames={16} from={st}>
                <Audio src={staticFile(idx % 2 === 0 ? 'sfx/card_reveal.wav' : 'sfx/whoosh_cam.wav')} volume={0.22} />
              </Sequence>
              <Sequence durationInFrames={18} from={st + f(0.35)}>
                <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.19} />
              </Sequence>
            </React.Fragment>
          ))}
          <Sequence durationInFrames={24} from={tFinale}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Dark Editorial Light-Table Backdrop */}
        <Layer z={700}>
          <div
            style={{
              background: 'radial-gradient(ellipse at 50% 45%, #182338 0%, #0A101D 58%, #04070E 100%)',
              height: 2400,
              left: -1920,
              position: 'absolute',
              top: -1200,
              width: 3840,
            }}
          >
            <div
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
                inset: 0,
                position: 'absolute',
              }}
            />
          </div>
        </Layer>

        {/* Stacked Torn Newspaper Clippings Layer */}
        <Layer z={0}>
          {/* Shared Gradient Def */}
          <svg height={0} width={0}>
            <defs>
              <linearGradient id={paperGradId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#FCF7EA" />
                <stop offset="100%" stopColor="#EADCC1" />
              </linearGradient>
            </defs>
          </svg>

          {items.map((clip, idx) => {
            const st = starts[idx] ?? 0;
            const sp = spring({config: {damping: 14, stiffness: 165}, fps, frame: frame - st});
            const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            if (c <= 0.005) return null;

            const slamScale = interpolate(c, [0, 1], [1.26, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const CARD_W = 860;

            return (
              <div
                key={idx}
                style={{
                  filter: 'drop-shadow(0 28px 46px rgba(0, 0, 0, 0.72))',
                  left: clip.x - CARD_W / 2,
                  opacity: c,
                  padding: '32px 48px 34px',
                  position: 'absolute',
                  top: clip.y - 145,
                  transform: `scale(${slamScale}) rotate(${clip.rotateDeg}deg)`,
                  width: CARD_W,
                  zIndex: 10 + idx,
                }}
              >
                {/* Jagged Torn-Paper Clipping Silhouette */}
                <svg
                  preserveAspectRatio="none"
                  style={{height: '100%', inset: 0, position: 'absolute', width: '100%', zIndex: 0}}
                  viewBox="0 0 860 280"
                >
                  <path
                    d="M12,12 L78,6 L154,14 L232,7 L318,14 L404,6 L496,15 L588,7 L676,14 L764,8 L846,14
                       L854,68 L845,134 L855,202 L846,266
                       L772,272 L684,263 L592,273 L498,264 L406,272 L312,263 L218,273 L126,264 L48,272 L12,265
                       L6,204 L14,140 L7,74 Z"
                    fill={`url(#${paperGradId})`}
                    stroke="#C7B592"
                    strokeWidth={2.5}
                  />
                </svg>

                <div style={{position: 'relative', zIndex: 1}}>
                  {/* Newspaper Masthead Strip */}
                  <div
                    style={{
                      alignItems: 'center',
                      borderBottom: '2.5px double #2C241B',
                      color: '#4A3F32',
                      display: 'flex',
                      fontSize: 21,
                      justifyContent: 'space-between',
                      marginBottom: 14,
                      paddingBottom: 7,
                    }}
                  >
                    <span>{clip.masthead}</span>
                    <span>{clip.dateTag}</span>
                  </div>

                  {/* Bold Headline with Marker Sweep */}
                  <div style={{color: '#17130F', fontSize: 38, lineHeight: 1.36}}>
                    <span>{clip.before}</span>
                    <HighlighterSweep
                      color={clip.highlightColor ?? 'rgba(253, 224, 71, 0.78)'}
                      durationInFrames={f(0.8)}
                      frame={frame}
                      startFrame={st + f(0.32)}
                      variant="marker"
                    >
                      {clip.highlight}
                    </HighlighterSweep>
                    <span>{clip.after ?? ''}</span>
                  </div>

                  {/* Archival Subnote */}
                  <div
                    style={{
                      borderTop: '1px solid rgba(44, 36, 27, 0.22)',
                      color: '#5C4F3E',
                      fontSize: 20,
                      marginTop: 14,
                      paddingTop: 8,
                    }}
                  >
                    {clip.subnote}
                  </div>
                </div>
              </div>
            );
          })}
        </Layer>

        {/* Screen-Space Finale Hook Overlay */}
        <ScreenLayer>
          {scrimOp > 0.005 ? (
            <AbsoluteFill
              style={{
                background:
                  'radial-gradient(ellipse at 50% 50%, rgba(5, 11, 24, 0.76) 0%, rgba(3, 7, 16, 0.92) 100%)',
                opacity: scrimOp,
                pointerEvents: 'none',
              }}
            />
          ) : null}

          {finaleC > 0.005 ? (
            <AbsoluteFill
              style={{
                alignItems: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                opacity: finaleC,
                padding: '0 140px',
                transform: `translateY(${(1 - finaleC) * 28}px) scale(${0.92 + finaleC * 0.08})`,
              }}
            >
              <div
                style={{
                  backdropFilter: 'blur(12px)',
                  background: 'rgba(8, 18, 36, 0.94)',
                  border: `2px solid ${finaleAccent}`,
                  borderRadius: 999,
                  boxShadow: `0 12px 32px rgba(0,0,0,0.65), 0 0 28px ${finaleAccent}44`,
                  color: finaleAccent,
                  fontSize: 26,
                  letterSpacing: 1,
                  marginBottom: 26,
                  padding: '9px 30px',
                }}
              >
                {finaleKicker}
              </div>

              <div
                style={{
                  color: '#FFFFFF',
                  fontSize: 70,
                  lineHeight: 1.26,
                  maxWidth: 1460,
                  textAlign: 'center',
                  textShadow: '0 14px 44px rgba(0, 0, 0, 0.92)',
                }}
              >
                {finaleQuestion}
              </div>

              <div
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${finaleAccent} 50%, transparent 100%)`,
                  borderRadius: 99,
                  height: 5,
                  marginTop: 32,
                  width: 460 * finaleC,
                }}
              />
            </AbsoluteFill>
          ) : null}

          <CinemaGrade grain={0.048} vignette={0.34} warmBloom={0.14} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
