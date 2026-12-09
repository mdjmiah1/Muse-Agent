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
  useBanglaFont,
} from '../../kit25d';

export type QuotePhotoLayout = 'cinematic-full' | 'archival-frame';
export type QuotePhotoGrade = 'cinematic' | 'archival-warm' | 'noir-editorial';

export interface DocumentaryQuotePhotoProps {
  /** Image path relative to `remotion-studio/public/` */
  imagePath?: string;
  layout?: QuotePhotoLayout;
  photoGrade?: QuotePhotoGrade;
  /** Toggle 38px cinematic letterbox bars */
  letterbox?: boolean;
  /** Top-right archival catalog pill (e.g., location & year) */
  archiveTag?: string;
  /** Archival photo caption shown beneath the frame when `layout="archival-frame"` */
  photoCaption?: string;
  /** 2–3 concise lines of the quote so every line reveals cleanly without overflow */
  quoteLines?: string[];
  /** Single-line phrase inside the last quote line to highlight with an animated accent underline */
  highlightPhrase?: string;
  /** Brief source/book/speech context shown beneath the quote */
  quoteContext?: string;
  /** Lower-third eyebrow (speaker role / historical context) */
  eyebrow?: string;
  /** Lower-third main headline (speaker / subject name) */
  speakerName?: string;
  /** Optional accent suffix on lower-third (e.g., years or milestone) */
  speakerHighlight?: string;
  accentColor?: string;
  enableSfx?: boolean;
}

const PHOTO_FILTERS: Record<QuotePhotoGrade, string> = {
  'archival-warm': 'brightness(0.76) sepia(0.42) contrast(1.12) saturate(0.84)',
  cinematic: 'brightness(0.74) contrast(1.08) saturate(1.06)',
  'noir-editorial': 'brightness(0.68) grayscale(0.78) contrast(1.18)',
};

const LIGHT_MOTES = [
  {r: 6, seed: 0.9, x: -640, y: -260},
  {r: 9, seed: 2.1, x: -180, y: -360},
  {r: 5, seed: 3.4, x: 340, y: -280},
  {r: 8, seed: 4.8, x: 720, y: -120},
  {r: 6, seed: 6.1, x: -490, y: 210},
  {r: 7, seed: 7.5, x: 520, y: 240},
];

const renderLineWithHighlight = (
  line: string,
  highlightPhrase: string | undefined,
  frame: number,
  startFrame: number,
  durationInFrames: number,
  accentColor: string,
) => {
  if (!highlightPhrase || !line.includes(highlightPhrase)) {
    return line;
  }
  const idx = line.indexOf(highlightPhrase);
  const before = line.slice(0, idx);
  const after = line.slice(idx + highlightPhrase.length);
  return (
    <>
      {before}
      <HighlighterSweep
        color={accentColor}
        durationInFrames={durationInFrames}
        frame={frame}
        startFrame={startFrame}
        variant="underline"
      >
        <span style={{color: '#FEF3C7'}}>{highlightPhrase}</span>
      </HighlighterSweep>
      {after}
    </>
  );
};

/**
 * National Geographic / Netflix-style Documentary Quote & Archival Ken Burns Photo Template.
 * - Beat 1 (0–2.2s): 2.5D Ken Burns dolly over photorealistic/archival photo + top-right archive tag
 * - Beat 2 (2.2–6.0s): Oversized editorial quote mark + line-by-line Bangla clip-mask reveal
 * - Beat 3 (6.0–8.4s): Accent underline sweep on the core phrase + book/speech context line
 * - Beat 4 (8.4–12.0s): Broadcast `<DocumentaryLowerThird>` speaker attribution + smooth final hold
 */
export const DocumentaryQuotePhotoTemplate: React.FC<DocumentaryQuotePhotoProps> = ({
  accentColor = '#F6C94E',
  archiveTag = 'আর্কাইভ · বিজ্ঞান ও মহাকাশ গবেষণা · ভারত',
  enableSfx = true,
  eyebrow = 'ভারতের মিসাইল ম্যান · প্রাক্তন রাষ্ট্রপতি',
  highlightPhrase = 'ঘুমোতে দেয় না',
  imagePath = 'templates/documentary-vox/space_dream_observatory.jpg',
  layout = 'cinematic-full',
  letterbox = true,
  photoCaption = 'ভারতের চন্দ্রাভিযান · বিজ্ঞান ও উদ্ভাবনের মাইলফলক',
  photoGrade = 'cinematic',
  quoteContext = '‘উইংস অফ ফায়ার’ · অনুপ্রেরণামূলক বাণী',
  quoteLines = [
    'স্বপ্ন সেটা নয় যা তুমি ঘুমিয়ে দেখো,',
    'স্বপ্ন সেটাই যা তোমাকে',
    'ঘুমোতে দেয় না।',
  ],
  speakerHighlight = '(১৯৩১–২০১৫)',
  speakerName = 'ড. এ.পি.জে. আব্দুল কালাম',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tTag = f(0.45);
  const tQuoteMark = f(1.5);
  const tLineStart = f(2.1);
  const tLineGap = f(1.15);
  const tUnderline = f(5.8);
  const tContext = f(7.2);
  const tLowerThird = f(8.2);
  const tEnd = f(12.0);

  // Smooth Ken Burns 2.5D dolly choreography (starts establishing, drifts slowly forward)
  const cam = cameraAt(frame, [
    {cam: {dolly: 0, roll: 0, x: -18, y: 8, zoom: 1.05}, frame: 0},
    {cam: {dolly: 24, roll: 0.3, x: 10, y: -4, zoom: 1.11}, frame: f(6.0)},
    {cam: {dolly: 42, roll: 0.5, x: 28, y: -12, zoom: 1.16}, frame: tEnd},
  ]);

  const filterCss = PHOTO_FILTERS[photoGrade];
  const barHeight = letterbox ? 38 : 0;

  // Editorial quotation mark spring
  const qmSp = spring({config: {damping: 16, stiffness: 120}, fps, frame: frame - tQuoteMark});
  const qmC = interpolate(qmSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Archive tag entrance
  const tagP = prog(frame, tTag, f(0.75));

  // Context divider + text reveal
  const ctxP = prog(frame, tContext, f(0.8));

  // Archival photo frame float (when layout === 'archival-frame')
  const frameFloat = idle(frame, 1.9, 0.9).y;
  const frameEnterSp = spring({config: {damping: 17, stiffness: 110}, fps, frame: frame - f(0.25)});
  const frameEnter = interpolate(frameEnterSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#050A14', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={f(0.15)}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tLineStart}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={22} from={tUnderline}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tContext}>
            <Audio src={staticFile('sfx/tick_light.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={24} from={tLowerThird}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Photo / Archival Backdrop Layer */}
        {layout === 'cinematic-full' ? (
          <Layer z={0}>
            <Img
              src={staticFile(imagePath)}
              style={{
                filter: filterCss,
                height: 1080,
                left: -960,
                objectFit: 'cover',
                position: 'absolute',
                top: -540,
                width: 1920,
              }}
            />
          </Layer>
        ) : (
          <>
            <Layer z={900}>
              <div
                style={{
                  background: 'radial-gradient(ellipse at 72% 46%, #1C273B 0%, #0D1422 52%, #050912 100%)',
                  height: 2200,
                  left: -1920,
                  position: 'absolute',
                  top: -1100,
                  width: 3840,
                }}
              >
                <div
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px)',
                    backgroundSize: '36px 36px',
                    inset: 0,
                    position: 'absolute',
                  }}
                />
              </div>
            </Layer>

            {/* Right-Side Tilted Archival Polaroid / Print */}
            <Layer z={0}>
              <div
                style={{
                  background: 'linear-gradient(160deg, #FAF6EC 0%, #EBE2CE 100%)',
                  border: '2px solid #D4C5A6',
                  borderRadius: 8,
                  boxShadow: '0 40px 84px rgba(0,0,0,0.72), 0 12px 24px rgba(0,0,0,0.45)',
                  left: 112,
                  opacity: frameEnter,
                  padding: '20px 20px 62px',
                  position: 'absolute',
                  top: -280,
                  transform: `translateY(${(1 - frameEnter) * 44 + frameFloat}px) rotate(2.1deg)`,
                  width: 610,
                }}
              >
                {/* Archival Tape Strip */}
                <div
                  style={{
                    background: 'rgba(254, 243, 199, 0.6)',
                    border: '1px solid rgba(180, 140, 70, 0.25)',
                    height: 28,
                    left: '50%',
                    position: 'absolute',
                    top: -13,
                    transform: 'translateX(-50%) rotate(-2deg)',
                    width: 140,
                  }}
                />
                <div style={{borderRadius: 4, height: 425, overflow: 'hidden', width: '100%'}}>
                  <Img
                    src={staticFile(imagePath)}
                    style={{
                      filter: filterCss,
                      height: '100%',
                      objectFit: 'cover',
                      transform: `scale(${interpolate(frame, [0, tEnd], [1.02, 1.12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
                      width: '100%',
                    }}
                  />
                </div>
                <div
                  style={{
                    bottom: 16,
                    color: '#3D3428',
                    fontSize: 22,
                    left: 24,
                    position: 'absolute',
                    right: 24,
                    textAlign: 'center',
                  }}
                >
                  {photoCaption}
                </div>
              </div>
            </Layer>
          </>
        )}

        {/* Foreground Atmospheric Light Motes */}
        <Layer z={-160}>
          {LIGHT_MOTES.map((m, idx) => {
            const dx = Math.sin(frame * 0.017 + m.seed) * 32;
            const dy = Math.cos(frame * 0.014 + m.seed) * 22;
            return (
              <div
                key={idx}
                style={{
                  background: `radial-gradient(circle, ${accentColor}77 0%, transparent 72%)`,
                  borderRadius: '50%',
                  height: m.r * 2.5,
                  left: m.x + dx,
                  opacity: 0.4,
                  position: 'absolute',
                  top: m.y + dy,
                  width: m.r * 2.5,
                }}
              />
            );
          })}
        </Layer>

        {/* Screen-Space Typography, Editorial Scrim & Lower-Third */}
        <ScreenLayer>
          {/* Left-Heavy Editorial Contrast Scrim for Cinematic Full Mode */}
          {layout === 'cinematic-full' ? (
            <AbsoluteFill
              style={{
                background:
                  'linear-gradient(95deg, rgba(4, 9, 20, 0.90) 0%, rgba(4, 9, 20, 0.72) 48%, rgba(4, 9, 20, 0.22) 78%, rgba(4, 9, 20, 0.46) 100%)',
                pointerEvents: 'none',
              }}
            />
          ) : null}

          {/* Subtle Bottom Scrim for Lower-Third Legibility */}
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(4,9,20,0) 0%, rgba(4,9,20,0.88) 100%)',
              bottom: 0,
              height: 290,
              left: 0,
              pointerEvents: 'none',
              position: 'absolute',
              right: 0,
            }}
          />

          {/* Top-Right Archival Catalog Tag */}
          <div
            style={{
              alignItems: 'center',
              backdropFilter: 'blur(10px)',
              background: 'rgba(8, 18, 34, 0.68)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 999,
              color: '#E2E8F0',
              display: 'flex',
              fontSize: 22,
              gap: 10,
              opacity: tagP,
              padding: '9px 22px',
              position: 'absolute',
              right: 68,
              top: barHeight + 34,
              transform: `translateY(${(1 - tagP) * -14}px)`,
            }}
          >
            <span
              style={{
                background: accentColor,
                borderRadius: '50%',
                boxShadow: `0 0 12px ${accentColor}`,
                display: 'inline-block',
                height: 9,
                width: 9,
              }}
            />
            <span>{archiveTag}</span>
          </div>

          {/* Editorial Quote Block (Upper-Left Safe Zone, Zero Overlap with Lower-Third) */}
          <div
            style={{
              left: 84,
              maxWidth: layout === 'archival-frame' ? 980 : 1120,
              position: 'absolute',
              top: barHeight + 132,
            }}
          >
            {/* Oversized Translucent Quotation Mark */}
            <div
              style={{
                color: accentColor,
                fontSize: 152,
                lineHeight: 0.55,
                marginBottom: 14,
                opacity: qmC * 0.82,
                textShadow: `0 0 36px ${accentColor}55`,
                transform: `translateY(${(1 - qmC) * 18}px)`,
              }}
            >
              “
            </div>

            {/* Line-by-Line Bangla Quote Reveal */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              {quoteLines.map((line, idx) => {
                const start = tLineStart + idx * tLineGap;
                const revealPct = interpolate(frame, [start, start + f(0.85)], [0, 100], {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const riseY = interpolate(frame, [start, start + f(0.85)], [18, 0], {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={idx}
                    style={{
                      clipPath: `inset(-12px ${100 - revealPct}% -16px 0)`,
                      color: '#FFFFFF',
                      fontSize: 58,
                      lineHeight: 1.32,
                      textShadow: '0 10px 32px rgba(0, 0, 0, 0.85)',
                      transform: `translateY(${riseY}px)`,
                    }}
                  >
                    {renderLineWithHighlight(
                      line,
                      highlightPhrase,
                      frame,
                      tUnderline,
                      f(1.15),
                      accentColor,
                    )}
                  </div>
                );
              })}
            </div>

            {/* Subtle Glowing Divider + Book / Speech Context */}
            <div
              style={{
                alignItems: 'center',
                display: 'flex',
                gap: 18,
                marginTop: 34,
                opacity: ctxP,
                transform: `translateX(${(1 - ctxP) * -22}px)`,
              }}
            >
              <div
                style={{
                  background: accentColor,
                  borderRadius: 99,
                  boxShadow: `0 0 16px ${accentColor}AA`,
                  height: 4,
                  width: 72 * ctxP,
                }}
              />
              <div
                style={{
                  color: '#CBD5E1',
                  fontSize: 28,
                  letterSpacing: 0.4,
                  textShadow: '0 4px 16px rgba(0,0,0,0.85)',
                }}
              >
                {quoteContext}
              </div>
            </div>
          </div>

          {/* Broadcast Documentary Lower-Third Speaker Attribution */}
          <DocumentaryLowerThird
            accent={accentColor}
            bottom={barHeight + 54}
            eyebrow={eyebrow}
            eyebrowColor="#FDE68A"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText={speakerHighlight}
            left={84}
            startFrame={tLowerThird}
            title={speakerName}
            titleSize={54}
          />

          {/* Optional Cinema Letterbox Bars */}
          {letterbox ? (
            <>
              <div style={{background: '#020409', height: barHeight, left: 0, position: 'absolute', right: 0, top: 0}} />
              <div style={{background: '#020409', bottom: 0, height: barHeight, left: 0, position: 'absolute', right: 0}} />
            </>
          ) : null}

          <CinemaGrade grain={0.052} vignette={0.36} warmBloom={0.14} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
