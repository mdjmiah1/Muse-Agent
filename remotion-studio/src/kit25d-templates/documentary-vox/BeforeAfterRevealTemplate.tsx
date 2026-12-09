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
import {CinemaGrade, prog, useBanglaFont} from '../../kit25d';

export interface BeforeAfterRevealProps {
  /** Top center context title (auto-fades cleanly after 3.4s so canvas stays cinematic) */
  kicker?: string;
  title?: string;
  /** Image paths relative to `remotion-studio/public/` */
  beforeImage?: string;
  afterImage?: string;
  /** Optional CSS filters (great for comparing the same photo before/after restoration or climate shift) */
  beforeFilter?: string;
  afterFilter?: string;
  /** Optional custom visual slots instead of static images (e.g., 2.5D SVG or Manim scenes) */
  beforeVisual?: React.ReactNode;
  afterVisual?: React.ReactNode;
  /** Side labels */
  beforeBadge?: string;
  afterBadge?: string;
  beforeAccent?: string;
  afterAccent?: string;
  /** Bottom comparison metric cards revealed at 50/50 split */
  beforeStatTitle?: string;
  beforeStatValue?: string;
  beforeStatSub?: string;
  afterStatTitle?: string;
  afterStatValue?: string;
  afterStatSub?: string;
  /** Bottom-center teaching takeaway banner */
  takeawayText?: string;
  dividerColor?: string;
  enableSfx?: boolean;
}

/**
 * Vox / National Geographic Before-vs-After Curtain Wipe Reveal Template.
 * - Beat 1 (0–2.3s): Establishes BEFORE full-frame with slow Ken Burns + top title pill (auto-fades at 3.4s)
 * - Beat 2 (2.3–5.8s): Glowing vertical curtain handle glides 100% -> 50% (brief split hold) -> 15% revealing AFTER
 * - Beat 3 (5.8–8.6s): Handle returns to balanced 50/50 split + left/right frosted metric comparison cards spring in
 * - Beat 4 (8.6–12.0s): Bottom teaching takeaway banner slides up + clean 1.8s hold
 */
export const BeforeAfterRevealTemplate: React.FC<BeforeAfterRevealProps> = ({
  afterAccent = '#F59E0B',
  afterBadge = 'পরে · হিমবাহ ক্ষয় ও তীব্র খরা',
  afterFilter = 'brightness(0.95) contrast(1.06)',
  afterImage = 'templates/documentary-vox/river_gorge_drought_after.jpg',
  afterStatSub = 'হিমবাহ দ্রুত ক্ষয় হলে শুষ্ক মৌসুমে ভয়াবহ জলসংকট',
  afterStatTitle = 'খরা ও জলবায়ু সংকটের প্রভাব',
  afterStatValue = 'ক্ষীণ প্রবাহ · শুষ্ক বালুচর',
  afterVisual,
  beforeAccent = '#38BDF8',
  beforeBadge = 'আগে · হিমবাহ-পুষ্ট খরস্রোতা নদী',
  beforeFilter = 'brightness(0.95) contrast(1.06) saturate(1.06)',
  beforeImage = 'templates/documentary-vox/river_gorge_healthy_before.jpg',
  beforeStatSub = 'বরফগলা স্বচ্ছ জলে বারোমাসি খরস্রোতা নদীপ্রবাহ',
  beforeStatTitle = 'স্বাভাবিক প্রবাহ ও জলস্তর',
  beforeStatValue = 'পূর্ণ জলপ্রবাহ · জীবন্ত নদীখাত',
  beforeVisual,
  dividerColor = '#FFFFFF',
  enableSfx = true,
  kicker = 'জলবায়ু ও পরিবেশ রূপান্তর · আগে বনাম পরে',
  takeawayText = 'হিমালয়ের হিমবাহ সংরক্ষণ না করলে কোটি মানুষের জীবনদায়ী নদীখাত তীব্র খরার মুখে পড়বে!',
  title = 'জলবায়ু পরিবর্তন: হিমালয় নদীখাতের রূপান্তর',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tTitleFade = f(3.3);
  const tWipe1Start = f(2.2);
  const tWipe1Mid = f(3.6);
  const tWipe2Start = f(4.3);
  const tWipe2End = f(5.6);
  const tReturnStart = f(6.4);
  const tReturnEnd = f(7.5);
  const tStatsEnter = f(7.6);
  const tTakeaway = f(8.8);
  const tEnd = f(12.0);

  // Piecewise smooth curtain position (percentage from left: 100 = full Before, 50 = even split, 15 = wide After)
  let splitPct = 100;
  if (frame < tWipe1Start) {
    splitPct = 100;
  } else if (frame <= tWipe1Mid) {
    splitPct = interpolate(frame, [tWipe1Start, tWipe1Mid], [100, 50], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame < tWipe2Start) {
    splitPct = 50;
  } else if (frame <= tWipe2End) {
    splitPct = interpolate(frame, [tWipe2Start, tWipe2End], [50, 15], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame < tReturnStart) {
    splitPct = 15;
  } else if (frame <= tReturnEnd) {
    splitPct = interpolate(frame, [tReturnStart, tReturnEnd], [15, 50], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else {
    splitPct = 50;
  }

  // Synchronized gentle Ken Burns scale across both layers
  const imgScale = interpolate(frame, [0, tEnd], [1.03, 1.11], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Top-center establishing title pill (enters cleanly, fades out after 3.3s)
  const titleEnter = prog(frame, f(0.15), f(0.55));
  const titleExit = prog(frame, tTitleFade, f(0.6));
  const titleOpacity = titleEnter * (1 - titleExit);

  // Side badge visibility tracks how much of each side is visible
  const beforeBadgeOp =
    prog(frame, f(0.3), f(0.5)) *
    interpolate(splitPct, [18, 28], [0.25, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const afterBadgeOp = interpolate(splitPct, [74, 88], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Divider handle visibility & subtle pulse
  const dividerOp = interpolate(splitPct, [96, 99.5], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const handlePulse = 1 + Math.sin(frame / 10) * 0.04;

  // Stat comparison cards spring entrance
  const leftStatSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tStatsEnter});
  const rightStatSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - (tStatsEnter + f(0.22))});
  const leftStatC = interpolate(leftStatSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rightStatC = interpolate(rightStatSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Bottom takeaway pill spring
  const takeawaySp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tTakeaway});
  const takeawayC = interpolate(takeawaySp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#050A14', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tWipe1Start}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tWipe2Start}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tReturnStart}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={16} from={tStatsEnter}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={24} from={tTakeaway}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* BEFORE Layer (Left Side of Curtain) */}
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {beforeVisual ?? (
          <Img
            src={staticFile(beforeImage)}
            style={{
              filter: beforeFilter,
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imgScale})`,
              width: '100%',
            }}
          />
        )}
      </AbsoluteFill>

      {/* AFTER Layer (Right Side of Curtain, Revealed by Clip-Path Wipe) */}
      <AbsoluteFill
        style={{
          clipPath: `inset(0 0 0 ${splitPct}%)`,
          overflow: 'hidden',
        }}
      >
        {afterVisual ?? (
          <Img
            src={staticFile(afterImage)}
            style={{
              filter: afterFilter,
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imgScale})`,
              width: '100%',
            }}
          />
        )}
      </AbsoluteFill>

      {/* Top & Bottom Edge Contrast Gradients (Keep Center Image Crisp & Clear) */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(4,10,22,0.52) 0%, rgba(4,10,22,0) 24%, rgba(4,10,22,0) 58%, rgba(4,10,22,0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Glowing Curtain Vertical Divider Line + Circular Drag Handle */}
      {dividerOp > 0.01 ? (
        <div
          style={{
            bottom: 0,
            left: `${splitPct}%`,
            opacity: dividerOp,
            pointerEvents: 'none',
            position: 'absolute',
            top: 0,
            transform: 'translateX(-50%)',
            zIndex: 20,
          }}
        >
          {/* Vertical Razor Line */}
          <div
            style={{
              background: dividerColor,
              boxShadow: `0 0 24px rgba(0,0,0,0.85), 0 0 18px ${dividerColor}CC`,
              height: '100%',
              margin: '0 auto',
              width: 5,
            }}
          />

          {/* Tactile Circular Slider Knob */}
          <div
            style={{
              alignItems: 'center',
              backdropFilter: 'blur(10px)',
              background: 'rgba(8, 18, 36, 0.88)',
              border: `3.5px solid ${dividerColor}`,
              borderRadius: '50%',
              boxShadow: '0 14px 36px rgba(0,0,0,0.68), 0 0 22px rgba(255,255,255,0.45)',
              display: 'flex',
              height: 82,
              justifyContent: 'center',
              left: '50%',
              position: 'absolute',
              top: '44%',
              transform: `translate(-50%, -50%) scale(${handlePulse})`,
              width: 82,
            }}
          >
            <svg height={36} viewBox="0 0 48 36" width={48}>
              <path
                d="M17 7 L6 18 L17 29"
                fill="none"
                stroke={beforeAccent}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={4}
              />
              <path
                d="M31 7 L42 18 L31 29"
                fill="none"
                stroke={afterAccent}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={4}
              />
            </svg>
          </div>
        </div>
      ) : null}

      {/* Top-Left BEFORE Pill Badge */}
      <div
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(10px)',
          background: 'rgba(7, 18, 34, 0.78)',
          border: `2px solid ${beforeAccent}`,
          borderRadius: 999,
          boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
          color: '#FFFFFF',
          display: 'flex',
          fontSize: 27,
          gap: 12,
          left: 52,
          opacity: beforeBadgeOp,
          padding: '10px 26px',
          position: 'absolute',
          top: 40,
          zIndex: 25,
        }}
      >
        <span
          style={{
            background: beforeAccent,
            borderRadius: '50%',
            boxShadow: `0 0 12px ${beforeAccent}`,
            display: 'inline-block',
            height: 12,
            width: 12,
          }}
        />
        <span>{beforeBadge}</span>
      </div>

      {/* Top-Right AFTER Pill Badge */}
      {afterBadgeOp > 0.01 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(7, 18, 34, 0.78)',
            border: `2px solid ${afterAccent}`,
            borderRadius: 999,
            boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 27,
            gap: 12,
            opacity: afterBadgeOp,
            padding: '10px 26px',
            position: 'absolute',
            right: 52,
            top: 40,
            zIndex: 25,
          }}
        >
          <span
            style={{
              background: afterAccent,
              borderRadius: '50%',
              boxShadow: `0 0 12px ${afterAccent}`,
              display: 'inline-block',
              height: 12,
              width: 12,
            }}
          />
          <span>{afterBadge}</span>
        </div>
      ) : null}

      {/* Top-Center Establishing Context Title (Auto-Fades Out After 3.3s) */}
      {titleOpacity > 0.005 ? (
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'rgba(8, 20, 38, 0.82)',
            border: '1.5px solid rgba(255, 255, 255, 0.22)',
            borderRadius: 18,
            boxShadow: '0 16px 40px rgba(0,0,0,0.52)',
            left: '50%',
            opacity: titleOpacity,
            padding: '12px 34px',
            position: 'absolute',
            textAlign: 'center',
            top: 34,
            transform: `translateX(-50%) translateY(${(1 - titleEnter) * -14 - titleExit * 18}px)`,
            zIndex: 24,
          }}
        >
          <div style={{color: '#F6C94E', fontSize: 20, letterSpacing: 0.8}}>{kicker}</div>
          <div style={{color: '#FFFFFF', fontSize: 38, lineHeight: 1.24, marginTop: 2}}>{title}</div>
        </div>
      ) : null}

      {/* Left Side BEFORE Comparison Stat Panel (Clear of Center Divider) */}
      {leftStatC > 0.005 ? (
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'linear-gradient(150deg, rgba(8, 20, 38, 0.86) 0%, rgba(6, 15, 30, 0.78) 100%)',
            border: `1.5px solid ${beforeAccent}88`,
            borderLeft: `6px solid ${beforeAccent}`,
            borderRadius: 18,
            bottom: 146,
            boxShadow: '0 22px 48px rgba(0,0,0,0.58)',
            left: 68,
            opacity: leftStatC,
            padding: '22px 28px',
            position: 'absolute',
            transform: `translateY(${(1 - leftStatC) * 32}px)`,
            width: 780,
            zIndex: 25,
          }}
        >
          <div style={{color: beforeAccent, fontSize: 22, letterSpacing: 0.4}}>{beforeStatTitle}</div>
          <div style={{color: '#FFFFFF', fontSize: 42, lineHeight: 1.24, marginTop: 4}}>{beforeStatValue}</div>
          <div style={{color: '#CBD5E1', fontSize: 24, lineHeight: 1.38, marginTop: 6}}>{beforeStatSub}</div>
        </div>
      ) : null}

      {/* Right Side AFTER Comparison Stat Panel (Clear of Center Divider) */}
      {rightStatC > 0.005 ? (
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'linear-gradient(150deg, rgba(8, 20, 38, 0.86) 0%, rgba(6, 15, 30, 0.78) 100%)',
            border: `1.5px solid ${afterAccent}88`,
            borderLeft: `6px solid ${afterAccent}`,
            borderRadius: 18,
            bottom: 146,
            boxShadow: '0 22px 48px rgba(0,0,0,0.58)',
            opacity: rightStatC,
            padding: '22px 28px',
            position: 'absolute',
            right: 68,
            transform: `translateY(${(1 - rightStatC) * 32}px)`,
            width: 780,
            zIndex: 25,
          }}
        >
          <div style={{color: afterAccent, fontSize: 22, letterSpacing: 0.4}}>{afterStatTitle}</div>
          <div style={{color: '#FFFFFF', fontSize: 42, lineHeight: 1.24, marginTop: 4}}>{afterStatValue}</div>
          <div style={{color: '#CBD5E1', fontSize: 24, lineHeight: 1.38, marginTop: 6}}>{afterStatSub}</div>
        </div>
      ) : null}

      {/* Bottom-Center Teaching Takeaway Strip */}
      {takeawayC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(12px)',
            background: 'rgba(10, 22, 42, 0.90)',
            border: '1.5px solid rgba(246, 201, 78, 0.52)',
            borderRadius: 999,
            bottom: 42,
            boxShadow: '0 16px 40px rgba(0,0,0,0.62)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 28,
            gap: 14,
            left: '50%',
            opacity: takeawayC,
            padding: '14px 36px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - takeawayC) * 26}px)`,
            whiteSpace: 'nowrap',
            zIndex: 26,
          }}
        >
          <span
            style={{
              background: '#F6C94E',
              borderRadius: '50%',
              boxShadow: '0 0 12px #F6C94E',
              display: 'inline-block',
              height: 11,
              width: 11,
            }}
          />
          <span>{takeawayText}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.04} vignette={0.28} warmBloom={0.1} />
    </AbsoluteFill>
  );
};
