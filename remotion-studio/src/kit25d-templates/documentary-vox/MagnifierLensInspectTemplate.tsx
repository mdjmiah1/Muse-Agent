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
import {CinemaGrade, prog, StepProgressBar, TitleBadge, useBanglaFont} from '../../kit25d';

export type LensInspectMode = 'optical-glass' | 'xray-cyan';

export interface LensHotspot {
  /** Pixel coordinates on the 1920x1080 canvas */
  x: number;
  y: number;
  stepLabel: string;
  title: string;
  detail: string;
  accent: string;
}

export interface MagnifierLensInspectProps {
  kicker?: string;
  title?: string;
  /** Base 1920x1080 image path inside `remotion-studio/public/` */
  imagePath?: string;
  lensMode?: LensInspectMode;
  zoomFactor?: number;
  lensRadius?: number;
  hotspots?: LensHotspot[];
  enableSfx?: boolean;
}

const DEFAULT_HOTSPOTS: LensHotspot[] = [
  {
    accent: '#38BDF8',
    detail: 'গঙ্গোত্রী হিমবাহের গোমুখ গুহা থেকে নেমে আসা হিমশীতল ও খরস্রোতা নীলচে ধারা।',
    stepLabel: '১ · ভাগীরথী নদী',
    title: 'ভাগীরথী নদী (উত্তর-বাম ধারা)',
    x: 520,
    y: 350,
  },
  {
    accent: '#F6C94E',
    detail: 'সতোপন্থ হিমবাহ থেকে আগত প্রশস্ত ও পলি-সমৃদ্ধ জলপাই রঙের পাহাড়ি প্রবাহ।',
    stepLabel: '২ · অলকনন্দা নদী',
    title: 'অলকনন্দা নদী (পূর্ব-ডান ধারা)',
    x: 1510,
    y: 455,
  },
  {
    accent: '#34D399',
    detail: 'দুই ভিন্ন রঙের জলধারার স্পষ্ট মিলনরেখা — এখান থেকেই নদীটির নাম ‘গঙ্গা’!',
    stepLabel: '৩ · দেবপ্রয়াগ সঙ্গম',
    title: 'দেবপ্রয়াগ সঙ্গমস্থল',
    x: 1035,
    y: 615,
  },
];

/**
 * Vox / Scientific Documentary Moving Magnifying Glass & X-Ray Scanner Lens Inspection Template.
 * - Circular optical lens glides across 3 canvas hotspots, magnifying the exact underlying pixels (`2.15x`)
 * - Smart auto-flipping frosted HUD inspection card pops beside the lens with zero off-screen clipping
 */
export const MagnifierLensInspectTemplate: React.FC<MagnifierLensInspectProps> = ({
  enableSfx = true,
  hotspots = DEFAULT_HOTSPOTS,
  imagePath = 'templates/documentary-vox/confluence_inspect_aerial.jpg',
  kicker = 'ম্যাগনিফায়ার লেন্স বিশ্লেষণ · ভূগোল ও বিজ্ঞান',
  lensMode = 'optical-glass',
  lensRadius = 176,
  title = 'দেবপ্রয়াগে গঙ্গা নদীর উৎপত্তি পর্যবেক্ষণ',
  zoomFactor = 2.15,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const pts = hotspots.slice(0, 3);
  const h0 = pts[0] ?? DEFAULT_HOTSPOTS[0];
  const h1 = pts[1] ?? DEFAULT_HOTSPOTS[1];
  const h2 = pts[2] ?? DEFAULT_HOTSPOTS[2];

  const f = (sec: number) => Math.round(sec * fps);
  const tArrive0 = f(0.95);
  const tLeave0 = f(3.8);
  const tArrive1 = f(4.75);
  const tLeave1 = f(7.65);
  const tArrive2 = f(8.6);

  // Piecewise cubic lens trajectory (lx, ly) across the 3 hotspots
  let lx = h0.x;
  let ly = h0.y;
  let activeIdx = 0;

  if (frame < tArrive0) {
    const p = interpolate(frame, [0, tArrive0], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    lx = interpolate(p, [0, 1], [220, h0.x]);
    ly = interpolate(p, [0, 1], [760, h0.y]);
    activeIdx = 0;
  } else if (frame < tLeave0) {
    lx = h0.x + Math.sin((frame - tArrive0) / 16) * 4;
    ly = h0.y + Math.cos((frame - tArrive0) / 18) * 3;
    activeIdx = 0;
  } else if (frame < tArrive1) {
    const p = interpolate(frame, [tLeave0, tArrive1], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    lx = interpolate(p, [0, 1], [h0.x, h1.x]);
    ly = interpolate(p, [0, 1], [h0.y, h1.y]);
    activeIdx = p < 0.5 ? 0 : 1;
  } else if (frame < tLeave1) {
    lx = h1.x + Math.sin((frame - tArrive1) / 16) * 4;
    ly = h1.y + Math.cos((frame - tArrive1) / 18) * 3;
    activeIdx = 1;
  } else if (frame < tArrive2) {
    const p = interpolate(frame, [tLeave1, tArrive2], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    lx = interpolate(p, [0, 1], [h1.x, h2.x]);
    ly = interpolate(p, [0, 1], [h1.y, h2.y]);
    activeIdx = p < 0.5 ? 1 : 2;
  } else {
    lx = h2.x + Math.sin((frame - tArrive2) / 16) * 4;
    ly = h2.y + Math.cos((frame - tArrive2) / 18) * 3;
    activeIdx = 2;
  }

  const activeSpot = pts[activeIdx] ?? h0;
  const arriveFrames = [tArrive0, tArrive1, tArrive2];
  const leaveFrames = [tLeave0, tLeave1, f(12.2)];

  // Active inspection card visibility (fades in on arrival, fades out right as lens departs)
  const curArrive = arriveFrames[activeIdx] ?? 0;
  const curLeave = leaveFrames[activeIdx] ?? f(12.0);
  const cardInSp = spring({config: {damping: 16, stiffness: 150}, fps, frame: frame - curArrive});
  const cardIn = interpolate(cardInSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cardOut = prog(frame, curLeave - 6, 8);
  const cardOp = cardIn * (1 - cardOut);

  const lensEnter = prog(frame, 2, f(0.55));
  const R = lensRadius;
  const M = zoomFactor;
  const isXray = lensMode === 'xray-cyan';
  const rimColor = isXray ? '#22D3EE' : activeSpot.accent;

  // Smart card placement so it never clips off the 1920x1080 canvas
  const CARD_W = 510;
  const placeLeft = lx > 1040;
  const rawCardLeft = placeLeft ? lx - R - 34 - CARD_W : lx + R + 34;
  const cardLeft = Math.max(48, Math.min(1920 - CARD_W - 48, rawCardLeft));
  const cardTop = Math.max(150, Math.min(730, ly - 98));

  return (
    <AbsoluteFill style={{background: '#040914', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={4}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={16} from={tArrive0}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tLeave0}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={16} from={tArrive1}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tLeave1}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={24} from={tArrive2}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* Base Dimmed Canvas Image */}
      <AbsoluteFill>
        <Img
          src={staticFile(imagePath)}
          style={{
            filter: 'brightness(0.54) contrast(1.04) saturate(0.88)',
            height: 1080,
            objectFit: 'cover',
            width: 1920,
          }}
        />
      </AbsoluteFill>

      {/* Subtle Hotspot Beacon Rings on Base Map */}
      {pts.map((spot, idx) => {
        const visited = idx <= activeIdx;
        return (
          <div
            key={idx}
            style={{
              border: `2px dashed ${spot.accent}`,
              borderRadius: '50%',
              height: 36,
              left: spot.x - 18,
              opacity: visited ? 0.65 : 0.28,
              position: 'absolute',
              top: spot.y - 18,
              width: 36,
            }}
          />
        );
      })}

      {/* Moving Magnifier / X-Ray Lens Assembly */}
      <div
        style={{
          height: R * 2,
          left: lx - R,
          opacity: lensEnter,
          pointerEvents: 'none',
          position: 'absolute',
          top: ly - R,
          transform: `scale(${0.86 + lensEnter * 0.14})`,
          width: R * 2,
          zIndex: 18,
        }}
      >
        {/* Physical Magnifier Handle (Optical Glass Mode) */}
        {!isXray ? (
          <div
            style={{
              background: 'linear-gradient(90deg, #1E293B 0%, #475569 48%, #0F172A 100%)',
              border: '2px solid rgba(255,255,255,0.28)',
              borderRadius: 14,
              boxShadow: '0 18px 34px rgba(0,0,0,0.72)',
              height: 28,
              left: R + R * 0.62,
              position: 'absolute',
              top: R + R * 0.62,
              transform: 'rotate(42deg)',
              transformOrigin: '0 50%',
              width: 148,
              zIndex: -1,
            }}
          />
        ) : null}

        {/* Circular Clipped Pixel-Accurate Zoomed Viewport */}
        <div
          style={{
            border: `5px solid ${rimColor}`,
            borderRadius: '50%',
            boxShadow: `0 28px 64px rgba(0,0,0,0.82), 0 0 34px ${rimColor}66, inset 0 0 28px rgba(0,0,0,0.52)`,
            height: R * 2,
            overflow: 'hidden',
            position: 'relative',
            width: R * 2,
          }}
        >
          <div
            style={{
              height: 1080,
              left: 0,
              position: 'absolute',
              top: 0,
              transform: `translate(${R - lx * M}px, ${R - ly * M}px) scale(${M})`,
              transformOrigin: '0 0',
              width: 1920,
            }}
          >
            <Img
              src={staticFile(imagePath)}
              style={{
                filter: isXray
                  ? 'brightness(1.18) contrast(1.26) hue-rotate(155deg) saturate(1.4)'
                  : 'brightness(1.12) contrast(1.14) saturate(1.18)',
                height: 1080,
                objectFit: 'cover',
                width: 1920,
              }}
            />
          </div>

          {/* X-Ray Scan Grid or Optical Reticle + Specular Glass Glare */}
          {isXray ? (
            <div
              style={{
                backgroundImage:
                  'linear-gradient(rgba(34, 211, 238, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.18) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
                inset: 0,
                position: 'absolute',
              }}
            />
          ) : null}

          {/* Precision Crosshair + Specular Glass Reflection */}
          <svg height={R * 2} style={{inset: 0, position: 'absolute'}} viewBox={`0 0 ${R * 2} ${R * 2}`} width={R * 2}>
            <circle
              cx={R}
              cy={R}
              fill="none"
              r={R - 14}
              stroke={rimColor}
              strokeDasharray="10 8"
              strokeOpacity={0.55}
              strokeWidth={1.8}
            />
            <line stroke="#FFFFFF" strokeOpacity={0.65} strokeWidth={1.6} x1={R - 18} x2={R - 6} y1={R} y2={R} />
            <line stroke="#FFFFFF" strokeOpacity={0.65} strokeWidth={1.6} x1={R + 6} x2={R + 18} y1={R} y2={R} />
            <line stroke="#FFFFFF" strokeOpacity={0.65} strokeWidth={1.6} x1={R} x2={R} y1={R - 18} y2={R - 6} />
            <line stroke="#FFFFFF" strokeOpacity={0.65} strokeWidth={1.6} x1={R} x2={R} y1={R + 6} y2={R + 18} />
            {/* Curved Top-Left Specular Glass Glint */}
            <path
              d={`M ${R * 0.34} ${R * 0.56} A ${R * 0.72} ${R * 0.72} 0 0 1 ${R * 1.32} ${R * 0.28}`}
              fill="none"
              stroke="rgba(255,255,255,0.34)"
              strokeLinecap="round"
              strokeWidth={10}
            />
          </svg>

          {/* Zoom Magnification Pill inside Bottom of Lens */}
          <div
            style={{
              background: 'rgba(6, 15, 30, 0.78)',
              border: `1px solid ${rimColor}88`,
              borderRadius: 999,
              bottom: 16,
              color: '#FFFFFF',
              fontSize: 18,
              left: '50%',
              padding: '2px 14px',
              position: 'absolute',
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
            }}
          >
            {isXray ? `X-RAY · ${M}×` : `জুম · ${M}×`}
          </div>
        </div>
      </div>

      {/* Auto-Positioned Frosted Inspection Detail Card */}
      {cardOp > 0.01 ? (
        <div
          style={{
            backdropFilter: 'blur(14px)',
            background: 'linear-gradient(150deg, rgba(8, 20, 38, 0.90) 0%, rgba(5, 13, 26, 0.84) 100%)',
            border: `1.5px solid ${activeSpot.accent}99`,
            borderLeft: `6px solid ${activeSpot.accent}`,
            borderRadius: 18,
            boxShadow: '0 24px 54px rgba(0,0,0,0.68)',
            left: cardLeft,
            opacity: cardOp,
            padding: '22px 28px',
            position: 'absolute',
            top: cardTop,
            transform: `translateY(${(1 - cardIn) * 20}px)`,
            width: CARD_W,
            zIndex: 22,
          }}
        >
          <div style={{color: activeSpot.accent, fontSize: 21, letterSpacing: 0.5}}>{activeSpot.stepLabel}</div>
          <div style={{color: '#FFFFFF', fontSize: 36, lineHeight: 1.25, marginTop: 4}}>{activeSpot.title}</div>
          <div style={{color: '#CBD5E1', fontSize: 25, lineHeight: 1.44, marginTop: 10}}>{activeSpot.detail}</div>
        </div>
      ) : null}

      {/* Top TitleBadge (Auto-Hides After 3.4s) + Bottom Active Hotspot Progress Bar */}
      <TitleBadge
        accent="#38BDF8"
        fontFamily={font}
        frame={frame}
        hideAfterFrames={f(3.4)}
        kicker={kicker}
        title={title}
      />

      <StepProgressBar
        accent={activeSpot.accent}
        activeIndex={activeIdx}
        fontFamily={font}
        frame={frame}
        steps={pts.map((p) => p.stepLabel)}
      />

      <CinemaGrade grain={0.04} vignette={0.3} warmBloom={0.1} />
    </AbsoluteFill>
  );
};
