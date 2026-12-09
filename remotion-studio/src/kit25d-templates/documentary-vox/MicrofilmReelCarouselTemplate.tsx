import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CinemaGrade, StepProgressBar, TitleBadge, useBanglaFont} from '../../kit25d';

export interface FilmReelSlideItem {
  frameCode: string;
  year: string;
  title: string;
  caption: string;
  /** Optional custom archival photo inside `remotion-studio/public/` */
  imagePath?: string;
  motif?: 'swadeshi' | 'noncoop' | 'saltmarch' | 'independence';
}

export interface MicrofilmReelCarouselProps {
  kicker?: string;
  title?: string;
  slides?: FilmReelSlideItem[];
  enableSfx?: boolean;
}

const DEFAULT_SLIDES: FilmReelSlideItem[] = [
  {
    caption: 'বঙ্গভঙ্গের প্রতিবাদে রাখীবন্ধন, স্বদেশী শিল্প ও জাতীয় শিক্ষার ঐতিহাসিক জাগরণ।',
    frameCode: 'FRAME 01A · CALCUTTA',
    motif: 'swadeshi',
    title: 'বঙ্গভঙ্গ বিরোধী ও স্বদেশী আন্দোলন',
    year: '১৯০৫',
  },
  {
    caption: 'বিদেশি পণ্য ও সরকারি প্রতিষ্ঠান বর্জনের মাধ্যমে সর্বভারতীয় গণআন্দোলনের সূচনা।',
    frameCode: 'FRAME 02A · ALL-INDIA',
    motif: 'noncoop',
    title: 'অসহযোগ ও গণজাগরণ পর্ব',
    year: '১৯২০',
  },
  {
    caption: 'সবরমতী থেকে ডান্ডি উপকূল পর্যন্ত ঐতিহাসিক পদযাত্রা ও লবণ আইন অমান্য আন্দোলন।',
    frameCode: 'FRAME 03A · DANDI COAST',
    motif: 'saltmarch',
    title: 'ডান্ডি অভিযান ও আইন অমান্য',
    year: '১৯৩০',
  },
  {
    caption: 'দীর্ঘ সংগ্রামের শেষে ১৫ আগস্ট মধ্যরাতে স্বাধীন ভারতের ঐতিহাসিক অভ্যুদয়।',
    frameCode: 'FRAME 04A · NEW DELHI',
    motif: 'independence',
    title: 'স্বাধীন ভারতের সূর্যোদয়',
    year: '১৯৪৭',
  },
];

/** Bespoke Sepia Archival Copperplate Engraving Plates (Zero Borrowed Project Photos!) */
const ArchivalEngravingPlate: React.FC<{motif: FilmReelSlideItem['motif']; year: string; fontFamily: string}> = ({
  fontFamily,
  motif = 'swadeshi',
  year,
}) => (
  <svg height="100%" viewBox="0 0 760 390" width="100%">
    <rect fill="#E8D8B9" height={390} width={760} x={0} y={0} />
    {/* Fine Archival Engraving Scanlines */}
    {Array.from({length: 26}).map((_, i) => (
      <line
        key={i}
        stroke="#6B5335"
        strokeOpacity={0.12}
        strokeWidth={1}
        x1={0}
        x2={760}
        y1={i * 15}
        y2={i * 15}
      />
    ))}
    <rect fill="none" height={354} stroke="#5C4428" strokeWidth={2.5} width={724} x={18} y={18} />
    <rect fill="none" height={340} stroke="#5C4428" strokeDasharray="6 4" strokeWidth={1.2} width={710} x={25} y={25} />

    {/* Giant Sepia Watermark Year */}
    <text fill="#5C4428" fillOpacity={0.13} fontFamily={fontFamily} fontSize={148} textAnchor="middle" x={380} y={245}>
      {year}
    </text>

    {motif === 'swadeshi' ? (
      /* Traditional Spinning Wheel (Charkha) Emblem */
      <g stroke="#3E2C18" strokeLinecap="round" transform="translate(380 195)">
        <circle cx={-70} cy={0} fill="none" r={88} strokeWidth={5} />
        <circle cx={-70} cy={0} fill="#3E2C18" r={11} />
        {Array.from({length: 12}).map((_, i) => (
          <line
            key={i}
            strokeWidth={2}
            transform={`rotate(${i * 30} -70 0)`}
            x1={-70}
            x2={-70}
            y1={-88}
            y2={88}
          />
        ))}
        <circle cx={115} cy={22} fill="none" r={34} strokeWidth={3.5} />
        <line strokeDasharray="5 4" strokeWidth={2} x1={-70} x2={115} y1={-88} y2={-12} />
        <line strokeDasharray="5 4" strokeWidth={2} x1={-70} x2={115} y1={88} y2={56} />
        <line strokeWidth={6} x1={-175} x2={165} y1={96} y2={96} />
      </g>
    ) : motif === 'noncoop' ? (
      /* Archival Freedom Torch & Laurel Rays */
      <g stroke="#3E2C18" transform="translate(380 205)">
        {Array.from({length: 11}).map((_, i) => (
          <line
            key={i}
            strokeOpacity={0.4}
            strokeWidth={2}
            transform={`rotate(${(i - 5) * 16} 0 -45)`}
            x1={0}
            x2={0}
            y1={-75}
            y2={-145}
          />
        ))}
        <polygon fill="#3E2C18" fillOpacity={0.22} points="-26,-25 26,-25 14,95 -14,95" strokeWidth={3.5} />
        <line strokeWidth={4} x1={-36} x2={36} y1={-25} y2={-25} />
        <path
          d="M 0 -122 C 34 -88 30 -45 0 -28 C -30 -45 -34 -88 0 -122 Z"
          fill="#B45309"
          fillOpacity={0.48}
          strokeWidth={3}
        />
      </g>
    ) : motif === 'saltmarch' ? (
      /* Coastal Sea Waves & Salt Crystal Mound */
      <g stroke="#3E2C18" transform="translate(380 215)">
        <path d="M -250 45 Q -185 18 -120 45 T 10 45 T 140 45 T 260 45" fill="none" strokeWidth={3} />
        <path d="M -230 72 Q -165 48 -100 72 T 30 72 T 160 72 T 240 72" fill="none" strokeWidth={2.2} />
        <polygon fill="#FAF3E0" fillOpacity={0.75} points="-115,28 0,-82 115,28" strokeWidth={3.5} />
        <polygon fill="none" points="-55,28 0,-42 55,28" strokeOpacity={0.55} strokeWidth={2} />
        <circle cx={155} cy={-88} fill="#B45309" fillOpacity={0.28} r={38} strokeWidth={2.5} />
      </g>
    ) : (
      /* Rising Dawn Sun & 24-Spoke Chakra over Monument Dome */
      <g stroke="#3E2C18" transform="translate(380 215)">
        {Array.from({length: 13}).map((_, i) => (
          <line
            key={i}
            stroke="#B45309"
            strokeOpacity={0.55}
            strokeWidth={2.2}
            transform={`rotate(${(i - 6) * 14} 0 40)`}
            x1={0}
            x2={0}
            y1={-75}
            y2={-155}
          />
        ))}
        <circle cx={0} cy={-45} fill="#FAF3E0" fillOpacity={0.5} r={52} strokeWidth={3.5} />
        {Array.from({length: 12}).map((_, i) => (
          <line
            key={i}
            strokeWidth={1.6}
            transform={`rotate(${i * 30} 0 -45)`}
            x1={0}
            x2={0}
            y1={-97}
            y2={7}
          />
        ))}
        <path d="M -185 82 L -185 42 L -75 42 A 75 52 0 0 1 75 42 L 185 42 L 185 82 Z" fill="#3E2C18" fillOpacity={0.25} strokeWidth={3} />
      </g>
    )}
  </svg>
);

/**
 * BBC History / Ken Burns Vintage 35mm Archival Filmstrip Reel & Projector Light Gate Template (14s).
 * - Authentic perforated 35mm celluloid filmstrip advances horizontally across a warm projector aperture every ~3.3s
 * - Includes projector bulb micro-flicker, shutter advance clicks, sepia engraving plates (or custom `imagePath`), and synchronized era caption console!
 */
export const MicrofilmReelCarouselTemplate: React.FC<MicrofilmReelCarouselProps> = ({
  enableSfx = true,
  kicker = 'আর্কাইভ ৩৫মিমি ফিল্ম রিল · ইতিহাস পরিক্রমা',
  slides = DEFAULT_SLIDES,
  title = 'ভারতের স্বাধীনতা সংগ্রামের ৪টি প্রধান অধ্যায় (১৯০৫ – ১৯৪৭)',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const items = slides.slice(0, 4);
  const count = items.length;
  const f = (sec: number) => Math.round(sec * fps);

  // Filmstrip stops on each of the 4 exposures with crisp mechanical shutter advance
  const stops = [
    {holdEnd: f(2.9), idx: 0, reach: 0},
    {holdEnd: f(6.4), idx: 1, reach: f(3.6)},
    {holdEnd: f(9.9), idx: 2, reach: f(7.1)},
    {holdEnd: f(14.0), idx: 3, reach: f(10.6)},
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
  const activeSlide = items[activeIdx] ?? DEFAULT_SLIDES[0];

  const FRAME_STRIDE = 840; // 760px exposure + 80px celluloid bar
  const stripOffsetX = 960 - (continuousIdx * FRAME_STRIDE + 380);
  const bulbFlicker = 0.96 + Math.sin(frame * 1.3) * 0.025 + Math.cos(frame * 2.7) * 0.015;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 50% 44%, #261C12 0%, #100C09 58%, #050404 100%)',
        fontFamily: font,
        overflow: 'hidden',
      }}
    >
      {/* Mechanical Projector Shutter Advance SFX */}
      {enableSfx ? (
        <>
          {stops.map((st, idx) => (
            <React.Fragment key={idx}>
              <Sequence durationInFrames={14} from={Math.max(2, st.reach)}>
                <Audio src={staticFile('sfx/key_click.wav')} volume={0.24} />
              </Sequence>
              {idx > 0 ? (
                <Sequence durationInFrames={18} from={Math.max(2, st.reach - f(0.55))}>
                  <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.18} />
                </Sequence>
              ) : null}
            </React.Fragment>
          ))}
        </>
      ) : null}

      {/* Warm Projector Lamp Cone Behind Center Gate */}
      <div
        style={{
          background:
            'radial-gradient(ellipse at 50% 43%, rgba(251, 191, 36, 0.28) 0%, rgba(217, 119, 6, 0.08) 42%, transparent 70%)',
          inset: 0,
          opacity: bulbFlicker,
          pointerEvents: 'none',
          position: 'absolute',
        }}
      />

      {/* Top TitleBadge (Auto-Fades Out After 3.3s) */}
      <TitleBadge
        accent="#F6C94E"
        fontFamily={font}
        frame={frame}
        hideAfterFrames={f(3.3)}
        kicker={kicker}
        title={title}
      />

      {/* Horizontal 35mm Celluloid Filmstrip Band (extends continuously past both screen edges) */}
      <div
        style={{
          background: '#12100E',
          borderBottom: '3px solid #292524',
          borderTop: '3px solid #292524',
          boxShadow: '0 34px 80px rgba(0,0,0,0.88)',
          height: 525,
          left: stripOffsetX - 760,
          overflow: 'hidden',
          padding: '66px 760px',
          position: 'absolute',
          top: 162,
          width: count * FRAME_STRIDE + 1520,
        }}
      >
        {/* Top Row of 35mm Perforated Sprocket Holes */}
        <div
          style={{
            alignItems: 'center',
            display: 'flex',
            gap: 30,
            left: 24,
            position: 'absolute',
            right: 24,
            top: 16,
          }}
        >
          {Array.from({length: 84}).map((_, sIdx) => (
            <div
              key={sIdx}
              style={{
                background: '#050404',
                border: '1.5px solid #3F3A34',
                borderRadius: 5,
                boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.9)',
                flexShrink: 0,
                height: 24,
                width: 34,
              }}
            />
          ))}
        </div>

        {/* Bottom Row of 35mm Perforated Sprocket Holes */}
        <div
          style={{
            alignItems: 'center',
            bottom: 16,
            display: 'flex',
            gap: 30,
            left: 24,
            position: 'absolute',
            right: 24,
          }}
        >
          {Array.from({length: 84}).map((_, sIdx) => (
            <div
              key={sIdx}
              style={{
                background: '#050404',
                border: '1.5px solid #3F3A34',
                borderRadius: 5,
                boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.9)',
                flexShrink: 0,
                height: 24,
                width: 34,
              }}
            />
          ))}
        </div>

        {/* Exposure Frames Along the Filmstrip */}
        <div style={{display: 'flex', gap: 80, height: 390}}>
          {items.map((slide, idx) => {
            const dist = Math.abs(continuousIdx - idx);
            const gateBrightness = interpolate(dist, [0, 0.85], [1.04, 0.42], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            return (
              <div
                key={idx}
                style={{
                  border: '2.5px solid #44403C',
                  borderRadius: 6,
                  filter: `brightness(${gateBrightness * bulbFlicker})`,
                  flexShrink: 0,
                  height: 390,
                  overflow: 'hidden',
                  position: 'relative',
                  width: 760,
                }}
              >
                {slide.imagePath ? (
                  <Img
                    src={staticFile(slide.imagePath)}
                    style={{
                      filter: 'sepia(0.45) contrast(1.1)',
                      height: '100%',
                      objectFit: 'cover',
                      width: '100%',
                    }}
                  />
                ) : (
                  <ArchivalEngravingPlate fontFamily={font} motif={slide.motif} year={slide.year} />
                )}

                {/* Amber Celluloid Frame Code Stamp Above Frame */}
                <div
                  style={{
                    background: 'rgba(18, 14, 10, 0.78)',
                    borderRadius: 4,
                    color: '#F59E0B',
                    fontSize: 16,
                    letterSpacing: 1.4,
                    padding: '3px 10px',
                    position: 'absolute',
                    right: 14,
                    top: 12,
                  }}
                >
                  {slide.frameCode}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Glowing Brass Projector Aperture Frame Over Center Exposure (960, 424) */}
      <div
        style={{
          border: '3px solid rgba(246, 201, 78, 0.72)',
          borderRadius: 10,
          boxShadow: '0 0 38px rgba(246, 201, 78, 0.25), inset 0 0 28px rgba(0,0,0,0.42)',
          height: 404,
          left: 960 - 387,
          pointerEvents: 'none',
          position: 'absolute',
          top: 221,
          width: 774,
          zIndex: 15,
        }}
      />

      {/* Synchronized Archival Era & Caption Console Below Filmstrip */}
      <div
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(14px)',
          background: 'rgba(14, 12, 10, 0.90)',
          border: '1.5px solid rgba(245, 158, 11, 0.48)',
          borderRadius: 20,
          bottom: 94,
          boxShadow: '0 20px 48px rgba(0,0,0,0.75)',
          display: 'flex',
          gap: 28,
          left: '50%',
          padding: '18px 36px',
          position: 'absolute',
          transform: 'translateX(-50%)',
          width: 1180,
          zIndex: 20,
        }}
      >
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.18)',
            border: '2px solid #F59E0B',
            borderRadius: 14,
            color: '#FDE68A',
            flexShrink: 0,
            fontSize: 44,
            padding: '8px 26px',
            textAlign: 'center',
          }}
        >
          {activeSlide.year}
        </div>
        <div style={{flex: 1}}>
          <div style={{color: '#FFFFFF', fontSize: 34, lineHeight: 1.24}}>{activeSlide.title}</div>
          <div style={{color: '#D6D3D1', fontSize: 24, lineHeight: 1.4, marginTop: 6}}>{activeSlide.caption}</div>
        </div>
      </div>

      {/* Bottom Timeline Step Rail */}
      <StepProgressBar
        accent="#F59E0B"
        activeIndex={activeIdx}
        fontFamily={font}
        frame={frame}
        steps={items.map((s) => `${s.year} · ${s.title.split(' ')[0]}`)}
      />

      <CinemaGrade grain={0.055} vignette={0.38} warmBloom={0.14} />
    </AbsoluteFill>
  );
};
