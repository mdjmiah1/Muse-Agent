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
  DocumentaryLowerThird,
  HighlighterSweep,
  idle,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StampSlam,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export type DocumentPaperStyle = 'newspaper' | 'manuscript' | 'textbook';

export interface DocumentParagraph {
  before: string;
  highlight?: string;
  after?: string;
}

export interface DocumentHighlightCutoutProps {
  paperStyle?: DocumentPaperStyle;
  masthead?: string;
  editionTag?: string;
  dateLine?: string;
  issueCode?: string;
  headline?: string;
  subhead?: string;
  paragraphs?: DocumentParagraph[];
  sidebarTitle?: string;
  sidebarCaption?: string;
  cutoutKicker?: string;
  cutoutBefore?: string;
  cutoutHighlight?: string;
  cutoutAfter?: string;
  stampLabel?: string;
  stampColor?: string;
  sourceEyebrow?: string;
  sourceTitle?: string;
  sourceHighlight?: string;
  highlightColor?: string;
  accentColor?: string;
  enableSfx?: boolean;
}

const DEFAULT_PARAGRAPHS: DocumentParagraph[] = [
  {
    after: ' — সেই সিদ্ধান্ত ঘিরে বাংলা জুড়ে তীব্র প্রতিবাদের ঝড় ওঠে এবং সাধারণ মানুষ রাস্তায় নেমে আসেন।',
    before: '১৯০৫ সালের জুলাই মাসে লর্ড কার্জন বাংলা প্রদেশকে প্রশাসনিক অজুহাতে দুই ভাগে বিভক্ত করার আনুষ্ঠানিক ঘোষণা করেন',
  },
  {
    after: ' বঙ্গভঙ্গ কার্যকর হওয়ার দিনেই বাংলাজুড়ে অরন্ধন, রাখীবন্ধন ও বিদেশি পণ্য বর্জনের মাধ্যমে স্বদেশী আন্দোলনের সূচনা হয়।',
    before: 'এই ঘোষণার প্রতিবাদে ',
    highlight: '১৬ অক্টোবর ১৯০৫ তারিখে',
  },
  {
    before:
      'কবিগুরু রবীন্দ্রনাথ ঠাকুরের আহ্বানে বাঙালির ঐক্যের প্রতীক হিসেবে রাখীবন্ধন পালিত হয় এবং স্বদেশী শিল্প ও জাতীয় শিক্ষার নতুন অধ্যায় শুরু হয়।',
  },
];

const PAPER_THEMES: Record<
  DocumentPaperStyle,
  {
    deskBg: string;
    paperBg: string;
    paperBorder: string;
    ink: string;
    subInk: string;
    rule: string;
    cutoutTop: string;
    cutoutBottom: string;
    cutoutBorder: string;
    sidebarBg: string;
  }
> = {
  manuscript: {
    cutoutBorder: '#C7A974',
    cutoutBottom: '#E9D6AF',
    cutoutTop: '#FAF0DA',
    deskBg: 'radial-gradient(ellipse at 32% 24%, #2B1F16 0%, #150F0B 56%, #090605 100%)',
    ink: '#24190E',
    paperBg: 'linear-gradient(158deg, #F5E6C4 0%, #E7D0A0 56%, #D8BA80 100%)',
    paperBorder: '#B9975B',
    rule: '#5A3E1B',
    sidebarBg: 'rgba(90, 62, 27, 0.09)',
    subInk: '#594228',
  },
  newspaper: {
    cutoutBorder: '#C9B896',
    cutoutBottom: '#ECE0C6',
    cutoutTop: '#FCF8EC',
    deskBg: 'radial-gradient(ellipse at 32% 24%, #1B2434 0%, #0E1522 54%, #060A12 100%)',
    ink: '#1A1612',
    paperBg: 'linear-gradient(160deg, #F7EEDB 0%, #ECE0C4 56%, #DFCEAA 100%)',
    paperBorder: '#C2B08B',
    rule: '#2C241B',
    sidebarBg: 'rgba(44, 36, 27, 0.06)',
    subInk: '#4D4234',
  },
  textbook: {
    cutoutBorder: '#CBD5E1',
    cutoutBottom: '#F1F5F9',
    cutoutTop: '#FFFFFF',
    deskBg: 'radial-gradient(ellipse at 30% 24%, #132542 0%, #0B1629 56%, #050B16 100%)',
    ink: '#0F172A',
    paperBg: 'linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 58%, #EEF2F7 100%)',
    paperBorder: '#CBD5E1',
    rule: '#1E3A8A',
    sidebarBg: 'rgba(30, 58, 138, 0.06)',
    subInk: '#334155',
  },
};

const DUST_MOTES = [
  {r: 5, seed: 1.1, x: -720, y: -320},
  {r: 7, seed: 2.3, x: -340, y: -410},
  {r: 4, seed: 3.7, x: 180, y: -350},
  {r: 6, seed: 4.9, x: 640, y: -260},
  {r: 5, seed: 6.2, x: -580, y: 240},
  {r: 7, seed: 7.4, x: 420, y: 310},
  {r: 4, seed: 8.8, x: 760, y: 120},
];

/**
 * Vox / Documentary-style archival Newspaper / Manuscript / Textbook Highlight & Torn-Paper Cutout Template.
 * - Beat 1 (0–2.4s): Document settles on dark studio desk with warm top-left lamp light
 * - Beat 2 (2.4–5.4s): Smooth 2.5D camera dolly-in + yellow/cyan marker highlighter sweep on target line
 * - Beat 3 (5.4–8.6s): Background dims while jagged SVG Torn-Paper Cutout lifts forward in 2.5D depth + second highlight sweep
 * - Beat 4 (8.6–12.0s): Tilted Archival StampSlam + DocumentaryLowerThird citation & clean final hold
 */
export const DocumentHighlightCutoutTemplate: React.FC<DocumentHighlightCutoutProps> = ({
  accentColor = '#F6C94E',
  cutoutAfter = ' পালিত হয় এবং সমগ্র বাংলা জুড়ে স্বদেশী আন্দোলনের নতুন অধ্যায় শুরু হয়।”',
  cutoutBefore = '“১৬ অক্টোবর ১৯০৫ বঙ্গভঙ্গের দিনেই কবিগুরুর আহ্বানে ',
  cutoutHighlight = 'বাঙালির ঐক্যের প্রতীক রাখীবন্ধন',
  cutoutKicker = 'মূল নথি থেকে উদ্ধৃতি · ১৬ অক্টোবর ১৯০৫',
  dateLine = 'কলকাতা · ১৬ অক্টোবর, ১৯০৫',
  editionTag = 'বিশেষ ঐতিহাসিক সংস্করণ',
  enableSfx = true,
  headline = 'বঙ্গভঙ্গের বিরুদ্ধে বাংলাজুড়ে স্বদেশী আন্দোলন',
  highlightColor = 'rgba(253, 224, 71, 0.72)',
  issueCode = 'নথি নং: ১৯০৫-খ',
  masthead = 'বঙ্গদর্শন ঐতিহাসিক গেজেট',
  paperStyle = 'newspaper',
  paragraphs = DEFAULT_PARAGRAPHS,
  sidebarCaption = 'বঙ্গীয় জাতীয় সংরক্ষণাগার · ১৯০৫',
  sidebarTitle = 'আর্কাইভ সিলমোহর',
  sourceEyebrow = 'ইতিহাস আর্কাইভ · অধ্যায় ৪',
  sourceHighlight = 'বঙ্গভঙ্গ ও স্বদেশী (১৯০৫)',
  sourceTitle = 'ঐতিহাসিক দলিল:',
  stampColor = '#DC2626',
  stampLabel = '★ ঐতিহাসিক দলিল',
  subhead = 'অরন্ধন, রাখীবন্ধন ও বিদেশি পণ্য বর্জনের ঐতিহাসিক ডাক',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const tornGradId = useSvgId('tornCutoutGrad');
  const sealGradId = useSvgId('archiveSealGrad');

  const theme = PAPER_THEMES[paperStyle];

  // Dynamic time cues derived strictly from `fps`
  const f = (sec: number) => Math.round(sec * fps);
  const tDollyStart = f(2.2);
  const tDollyEnd = f(3.6);
  const tDocHighlight = f(3.4);
  const tCutoutEnter = f(5.4);
  const tCutoutHighlight = f(6.4);
  const tStampSlam = f(8.2);
  const tLowerThird = f(8.8);
  const tEnd = f(12.0);

  // 2.5D camera choreography (establishing -> dolly-in on target line -> pull-back spotlight for torn cutout)
  const cam = cameraAt(frame, [
    {cam: {dolly: -16, roll: -0.7, x: 0, y: 24, zoom: 0.95}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: f(1.0)},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: tDollyStart},
    {cam: {dolly: 56, roll: 0.7, x: -70, y: 82, zoom: 1.24}, frame: tDollyEnd},
    {cam: {dolly: 56, roll: 0.7, x: -70, y: 82, zoom: 1.24}, frame: tCutoutEnter - f(0.2)},
    {cam: {dolly: 18, roll: 0, x: 0, y: 8, zoom: 1.06}, frame: tCutoutEnter + f(0.9)},
    {cam: {dolly: 24, roll: 0, x: 0, y: 4, zoom: 1.08}, frame: tEnd},
  ]);

  // Document entrance settling onto the desk
  const docEnterSp = spring({config: {damping: 17, stiffness: 115}, fps, frame: frame - f(0.15)});
  const docEnter = interpolate(docEnterSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const docYOffset = interpolate(docEnter, [0, 1], [56, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const docRotate = interpolate(docEnter, [0, 1], [-3.2, -1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Background dim scrim when Torn-Paper Cutout lifts up
  const scrimOpacity = interpolate(frame, [tCutoutEnter - 6, tCutoutEnter + 20], [0, 0.66], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Torn-Paper Cutout spring lift
  const cutoutSp = spring({config: {damping: 15, stiffness: 135}, fps, frame: frame - tCutoutEnter});
  const cutoutC = interpolate(cutoutSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cutoutScale = interpolate(cutoutC, [0, 1], [0.84, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cutoutY = interpolate(cutoutC, [0, 1], [52, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cutoutFloat = idle(frame, 2.7, 0.85).y;

  // Warm overhead lamp flicker/glow pulse
  const lampPulse = 0.88 + Math.sin(frame / 28) * 0.06;

  return (
    <AbsoluteFill style={{background: '#060A12', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={f(0.2)}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.18} />
          </Sequence>
          <Sequence durationInFrames={18} from={tDollyStart}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={22} from={tDocHighlight}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tCutoutEnter}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={22} from={tCutoutHighlight}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tStampSlam}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.26} />
          </Sequence>
          <Sequence durationInFrames={24} from={tLowerThird}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.2} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Far Desk Backdrop Layer */}
        <Layer z={900}>
          <div
            style={{
              background: theme.deskBg,
              height: 2200,
              left: -1920,
              position: 'absolute',
              top: -1100,
              width: 3840,
            }}
          >
            {/* Subtle Archival Desk Grid */}
            <div
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
                inset: 0,
                position: 'absolute',
              }}
            />
            {/* Warm Overhead Editorial Desk Lamp Cone */}
            <div
              style={{
                background:
                  'radial-gradient(ellipse at 34% 26%, rgba(251, 191, 36, 0.16) 0%, rgba(251, 191, 36, 0.04) 42%, transparent 72%)',
                inset: 0,
                opacity: lampPulse,
                position: 'absolute',
              }}
            />
          </div>
        </Layer>

        {/* Hero Archival Document Sheet */}
        <Layer z={0}>
          <div
            style={{
              background: theme.paperBg,
              border: `2px solid ${theme.paperBorder}`,
              borderRadius: paperStyle === 'textbook' ? 14 : 6,
              boxShadow:
                '0 42px 96px rgba(0, 0, 0, 0.78), 0 12px 28px rgba(0,0,0,0.45), inset 0 0 70px rgba(120, 82, 32, 0.18)',
              color: theme.ink,
              display: 'flex',
              flexDirection: 'column',
              height: 850,
              left: -710,
              opacity: docEnter,
              overflow: 'hidden',
              padding: '34px 56px 38px',
              position: 'absolute',
              top: -425,
              transform: `translateY(${docYOffset}px) rotate(${docRotate}deg)`,
              width: 1420,
            }}
          >
            {/* Subtle Paper Fiber Rules & Fold Shadow */}
            <div
              style={{
                background:
                  'linear-gradient(90deg, transparent 49.4%, rgba(60, 40, 15, 0.08) 50%, rgba(255,255,255,0.12) 50.6%, transparent 51.5%)',
                inset: 0,
                pointerEvents: 'none',
                position: 'absolute',
              }}
            />

            {/* Masthead Header */}
            <div
              style={{
                borderBottom: `4px double ${theme.rule}`,
                paddingBottom: 14,
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <div style={{fontSize: 44, letterSpacing: 1.5, lineHeight: 1.2}}>{masthead}</div>
              <div
                style={{
                  borderTop: `1.5px solid ${theme.rule}`,
                  color: theme.subInk,
                  display: 'flex',
                  fontSize: 22,
                  justifyContent: 'space-between',
                  marginTop: 10,
                  paddingTop: 7,
                }}
              >
                <span>{editionTag}</span>
                <span>{dateLine}</span>
                <span>{issueCode}</span>
              </div>
            </div>

            {/* Front-Page Headline */}
            <div
              style={{
                borderBottom: `1.5px solid ${theme.rule}44`,
                margin: '18px 0 22px',
                paddingBottom: 16,
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <div style={{color: theme.ink, fontSize: 52, lineHeight: 1.24}}>{headline}</div>
              <div style={{color: theme.subInk, fontSize: 27, lineHeight: 1.35, marginTop: 8}}>{subhead}</div>
            </div>

            {/* Editorial Two-Zone Body (Main Article + Archival Sidebar) */}
            <div style={{display: 'flex', flex: 1, gap: 38, position: 'relative'}}>
              {/* Main Article Column */}
              <div style={{display: 'flex', flex: 1, flexDirection: 'column', gap: 22}}>
                {paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    style={{
                      color: theme.ink,
                      fontSize: 27,
                      lineHeight: 1.58,
                      margin: 0,
                      textAlign: 'justify',
                    }}
                  >
                    {p.before}
                    {p.highlight ? (
                      <HighlighterSweep
                        color={highlightColor}
                        durationInFrames={f(1.25)}
                        frame={frame}
                        startFrame={tDocHighlight}
                        variant="marker"
                      >
                        {p.highlight}
                      </HighlighterSweep>
                    ) : null}
                    {p.after ?? ''}
                  </p>
                ))}
              </div>

              {/* Right Editorial Archival Sidebar */}
              <div
                style={{
                  background: theme.sidebarBg,
                  border: `1.5px solid ${theme.rule}44`,
                  borderRadius: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '20px 22px',
                  width: 310,
                }}
              >
                <div
                  style={{
                    borderBottom: `1px solid ${theme.rule}55`,
                    color: theme.subInk,
                    fontSize: 22,
                    paddingBottom: 8,
                    textAlign: 'center',
                  }}
                >
                  {sidebarTitle}
                </div>

                {/* Archival Crest / Seal SVG */}
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', padding: '10px 0'}}>
                  <svg height={164} viewBox="0 0 180 180" width={164}>
                    <defs>
                      <radialGradient cx="38%" cy="35%" id={sealGradId} r="68%">
                        <stop offset="0%" stopColor={paperStyle === 'textbook' ? '#3B82F6' : '#B45309'} stopOpacity={0.28} />
                        <stop offset="100%" stopColor={theme.rule} stopOpacity={0.08} />
                      </radialGradient>
                    </defs>
                    <circle cx={90} cy={90} fill={`url(#${sealGradId})`} r={76} stroke={theme.rule} strokeDasharray="6 4" strokeWidth={2.5} />
                    <circle cx={90} cy={90} fill="none" r={60} stroke={theme.rule} strokeWidth={2} />
                    <circle cx={90} cy={90} fill="none" r={42} stroke={theme.rule} strokeOpacity={0.55} strokeWidth={1.2} />
                    {/* Archival Compass Star */}
                    <path
                      d="M90 36 L98 78 L140 90 L98 102 L90 144 L82 102 L40 90 L82 78 Z"
                      fill={theme.rule}
                      fillOpacity={0.78}
                    />
                    <circle cx={90} cy={90} fill={theme.cutoutTop} r={10} stroke={theme.rule} strokeWidth={2} />
                  </svg>
                </div>

                <div
                  style={{
                    borderTop: `1px solid ${theme.rule}44`,
                    color: theme.subInk,
                    fontSize: 21,
                    lineHeight: 1.4,
                    paddingTop: 10,
                    textAlign: 'center',
                  }}
                >
                  {sidebarCaption}
                </div>
              </div>
            </div>
          </div>
        </Layer>

        {/* Foreground Atmospheric Dust Motes (2.5D Depth Layer) */}
        <Layer z={-180}>
          {DUST_MOTES.map((m, idx) => {
            const dx = Math.sin(frame * 0.018 + m.seed) * 28;
            const dy = Math.cos(frame * 0.015 + m.seed) * 20;
            return (
              <div
                key={idx}
                style={{
                  background: 'radial-gradient(circle, rgba(253, 224, 71, 0.52) 0%, transparent 72%)',
                  borderRadius: '50%',
                  height: m.r * 2.4,
                  left: m.x + dx,
                  opacity: 0.45,
                  position: 'absolute',
                  top: m.y + dy,
                  width: m.r * 2.4,
                }}
              />
            );
          })}
        </Layer>

        {/* Screen-Space Focus Layer: Scrim + Torn-Paper Cutout + Stamp + Lower-Third */}
        <ScreenLayer>
          {/* Smooth Focus Scrim behind Torn-Paper Cutout */}
          {scrimOpacity > 0.005 ? (
            <AbsoluteFill
              style={{
                background:
                  'radial-gradient(ellipse at 50% 44%, rgba(6, 10, 18, 0.42) 0%, rgba(4, 8, 16, 0.86) 100%)',
                opacity: scrimOpacity,
                pointerEvents: 'none',
              }}
            />
          ) : null}

          {/* Floating Jagged Torn-Paper Cutout Excerpt */}
          {cutoutC > 0.005 ? (
            <div
              style={{
                left: '50%',
                opacity: cutoutC,
                position: 'absolute',
                top: 175,
                transform: `translateX(-50%) translateY(${cutoutY + cutoutFloat}px) scale(${cutoutScale}) rotate(-1.1deg)`,
                width: 1320,
              }}
            >
              <div
                style={{
                  filter: 'drop-shadow(0 36px 54px rgba(0, 0, 0, 0.72))',
                  padding: '62px 84px 66px',
                  position: 'relative',
                }}
              >
                {/* Authentic Jagged Torn-Paper Silhouette */}
                <svg
                  preserveAspectRatio="none"
                  style={{height: '100%', inset: 0, position: 'absolute', width: '100%', zIndex: 0}}
                  viewBox="0 0 1200 420"
                >
                  <defs>
                    <linearGradient id={tornGradId} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={theme.cutoutTop} />
                      <stop offset="100%" stopColor={theme.cutoutBottom} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M18,16 L88,8 L162,18 L244,9 L330,17 L418,7 L510,16 L602,8 L698,17 L788,9 L880,18 L972,8 L1064,17 L1145,10 L1184,18
                       L1192,68 L1182,126 L1194,186 L1183,248 L1193,310 L1184,368 L1188,402
                       L1120,410 L1038,399 L952,412 L866,401 L778,411 L688,400 L598,412 L506,401 L416,410 L328,399 L238,411 L150,400 L68,409 L16,401
                       L8,348 L17,288 L7,226 L16,162 L6,102 L15,48 Z"
                    fill={`url(#${tornGradId})`}
                    stroke={theme.cutoutBorder}
                    strokeWidth={3}
                  />
                  {/* Faint Ruled Archival Grain Lines inside the Torn Cutout */}
                  <line stroke={theme.rule} strokeOpacity={0.08} strokeWidth={1.2} x1={48} x2={1152} y1={110} y2={110} />
                  <line stroke={theme.rule} strokeOpacity={0.06} strokeWidth={1.2} x1={48} x2={1152} y1={324} y2={324} />
                </svg>

                {/* Translucent Archival Masking Tape Strips at Top Corners */}
                <div
                  style={{
                    background: 'rgba(254, 243, 199, 0.56)',
                    border: '1px solid rgba(180, 140, 70, 0.25)',
                    height: 34,
                    left: 66,
                    position: 'absolute',
                    top: -10,
                    transform: 'rotate(-16deg)',
                    width: 132,
                    zIndex: 2,
                  }}
                />
                <div
                  style={{
                    background: 'rgba(254, 243, 199, 0.56)',
                    border: '1px solid rgba(180, 140, 70, 0.25)',
                    height: 34,
                    position: 'absolute',
                    right: 76,
                    top: -8,
                    transform: 'rotate(14deg)',
                    width: 132,
                    zIndex: 2,
                  }}
                />

                {/* Cutout Text Content */}
                <div style={{position: 'relative', zIndex: 1}}>
                  <div
                    style={{
                      alignItems: 'center',
                      color: theme.subInk,
                      display: 'flex',
                      fontSize: 24,
                      gap: 12,
                      letterSpacing: 0.6,
                      marginBottom: 18,
                    }}
                  >
                    <span
                      style={{
                        background: accentColor,
                        borderRadius: 99,
                        display: 'inline-block',
                        height: 10,
                        width: 10,
                      }}
                    />
                    <span>{cutoutKicker}</span>
                  </div>

                  <div
                    style={{
                      color: theme.ink,
                      fontSize: 44,
                      lineHeight: 1.46,
                      maxWidth: 1120,
                    }}
                  >
                    <span>{cutoutBefore}</span>
                    <HighlighterSweep
                      color={highlightColor}
                      durationInFrames={f(1.3)}
                      frame={frame}
                      startFrame={tCutoutHighlight}
                      variant="marker"
                    >
                      {cutoutHighlight}
                    </HighlighterSweep>
                    <span>{cutoutAfter}</span>
                  </div>
                </div>

                {/* Archival StampSlam stamped cleanly inside Bottom-Right Paper Corner */}
                <div style={{bottom: 22, position: 'absolute', right: 56, zIndex: 4}}>
                  <StampSlam
                    color={stampColor}
                    fontFamily={font}
                    fontSize={30}
                    fps={fps}
                    frame={frame}
                    label={stampLabel}
                    rotateDeg={-6}
                    startFrame={tStampSlam}
                  />
                </div>
              </div>
            </div>
          ) : null}

          {/* Bottom Scrim & Broadcast Documentary Lower-Third */}
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(4,10,20,0) 0%, rgba(4,10,20,0.88) 100%)',
              bottom: 0,
              height: 250,
              left: 0,
              opacity: prog(frame, tLowerThird - 8, 20),
              pointerEvents: 'none',
              position: 'absolute',
              right: 0,
            }}
          />
          <DocumentaryLowerThird
            accent={accentColor}
            bottom={64}
            eyebrow={sourceEyebrow}
            eyebrowColor="#FDE68A"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText={sourceHighlight}
            left={84}
            startFrame={tLowerThird}
            title={sourceTitle}
            titleSize={52}
          />

          <CinemaGrade grain={0.048} vignette={0.34} warmBloom={0.14} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
