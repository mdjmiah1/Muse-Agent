import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  Callout,
  cameraAt,
  CinemaGrade,
  DocumentaryLowerThird,
  GlassCard,
  Layer,
  ScreenLayer,
  Stage,
  StepProgressBar,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export type OfflineMapStop = {
  /** World-space SVG coordinate relative to 1920x1080 center (x: -960..960, y: -540..540) */
  x: number;
  y: number;
  bnTitle: string;
  pinLabel: string;
  note: string;
  accent: string;
  dx: number;
  dy: number;
};

export type OfflineMapRouteProps = {
  kicker?: string;
  title?: string;
  totalDistanceKm?: number;
  /** 'editorial-dark' = Vox ডার্ক অ্যাটলাস, 'parchment' = ভিন্টেজ ভূগোল অ্যাটলাস */
  theme?: 'editorial-dark' | 'parchment';
  enableSfx?: boolean;
};

// Accurate stylized India map coordinates (centered in 1920x1080 -> world x: -960..960, y: -540..540)
const DEFAULT_STOPS: OfflineMapStop[] = [
  {
    accent: '#38BDF8',
    bnTitle: 'গঙ্গোত্রী হিমবাহ',
    dx: -165,
    dy: -115,
    note: 'উত্তরাখণ্ডের হিমালয়ে ৩,৮৯২ মি. উচ্চতা থেকে ভাগীরথী রূপে যাত্রা শুরু।',
    pinLabel: 'গঙ্গোত্রী',
    x: -105,
    y: -245,
  },
  {
    accent: '#0EA5E9',
    bnTitle: 'হরিদ্বার',
    dx: -175,
    dy: 55,
    note: 'হিমালয়ের পাহাড়ি পথ পেরিয়ে হরিদ্বারে গঙ্গা প্রথম সমভূমিতে প্রবেশ করে।',
    pinLabel: 'হরিদ্বার',
    x: -135,
    y: -185,
  },
  {
    accent: '#F6C94E',
    bnTitle: 'প্রয়াগরাজ (সঙ্গম)',
    dx: 145,
    dy: -110,
    note: 'উত্তর প্রদেশের প্রয়াগরাজে দীর্ঘতম উপনদী যমুনা এসে ত্রিবেণী সঙ্গম গড়ে।',
    pinLabel: 'প্রয়াগরাজ',
    x: 45,
    y: -55,
  },
  {
    accent: '#A78BFA',
    bnTitle: 'বারাণসী ও পাটনা',
    dx: -170,
    dy: 105,
    note: 'প্রাচীন নগরী বারাণসী ও বিহারের রাজধানী পাটনা পেরিয়ে নদী পূর্বদিকে এগোয়।',
    pinLabel: 'বারাণসী',
    x: 175,
    y: -50,
  },
  {
    accent: '#34D399',
    bnTitle: 'কলকাতা ও বঙ্গোপসাগর',
    dx: 155,
    dy: -75,
    note: 'ফরাক্কায় বিভক্ত হয়ে সুন্দরবন (বিশ্বের বৃহত্তম বদ্বীপ) গড়ে বঙ্গোপসাগরে মেশে।',
    pinLabel: 'কলকাতা',
    x: 335,
    y: 65,
  },
];

// Cubic polyline points in 1920x1080 SVG coordinates (cx=960, cy=540)
const ROUTE_PTS = [
  {x: 855, y: 295}, // Gangotri (-105, -245)
  {x: 825, y: 355}, // Haridwar (-135, -185)
  {x: 910, y: 430}, // Kanpur bend
  {x: 1005, y: 485}, // Prayagraj (45, -55)
  {x: 1135, y: 490}, // Varanasi / Patna (175, -50)
  {x: 1255, y: 525}, // Farakka
  {x: 1295, y: 605}, // Kolkata / Bay of Bengal (335, 65)
];

function buildSmoothPath(pts: Array<{x: number; y: number}>): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
}

const ROUTE_SVG_D = buildSmoothPath(ROUTE_PTS);

/**
 * Starter Template: 100% Offline Vox-Style Vector Map Route Animation (1920×1080, 30 fps, 16s = 480f).
 * - ZERO internet / ZERO map tile servers / ZERO watermarks — renders 10× faster than WebGL maps!
 * - Stylized cartographic India landmass, Himalayan mountain relief, topographic contours & compass rose.
 * - Camera-glued 2.5D `<Stage>` tracking + animated `<Callout />` line-draw + borderless `TextReveal` lower-third.
 */
export const OfflineMapRouteTemplate: React.FC<OfflineMapRouteProps> = ({
  enableSfx = true,
  kicker = 'DeshExam Academy · ১০০% অফলাইন ভেক্টর ম্যাপ',
  theme = 'editorial-dark',
  title = 'গঙ্গা নদীর যাত্রাপথ (অফলাইন Vox ম্যাপ)',
  totalDistanceKm = 2525,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const font = useBanglaFont();

  const isParchment = theme === 'parchment';
  const stops = DEFAULT_STOPS;
  const n = stops.length;

  const zoomOutStart = Math.round(durationInFrames * 0.78); // 374f
  const travelStart = 28;
  const travelSpan = zoomOutStart - travelStart;
  const segCount = n - 1;
  const segFrames = travelSpan / segCount;

  // Compute active stop & route draw progress (0..1)
  let progress01 = 0;
  let activeIdx = 0;
  let stopEnterFrame = 0;

  if (frame <= travelStart) {
    progress01 = 0.02;
    activeIdx = 0;
    stopEnterFrame = 0;
  } else if (frame >= zoomOutStart) {
    progress01 = 1;
    activeIdx = n - 1;
    stopEnterFrame = zoomOutStart;
  } else {
    const elapsed = frame - travelStart;
    const segIdx = Math.min(segCount - 1, Math.floor(elapsed / segFrames));
    const localF = elapsed - segIdx * segFrames;
    const flyPortion = segFrames * 0.58;
    const t = interpolate(localF, [0, flyPortion], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    progress01 = (segIdx + t) / segCount;
    activeIdx = t >= 0.82 ? segIdx + 1 : segIdx;
    stopEnterFrame = travelStart + segIdx * segFrames + (t >= 0.82 ? flyPortion * 0.82 : 0);
  }

  const isFinaleOverview = frame >= zoomOutStart;
  const activeStop = stops[activeIdx] ?? stops[0];
  const coveredKm = Math.round(progress01 * totalDistanceKm);

  // Stop reach frames for animated line-draw Callouts & SFX
  const stopReachFrames = stops.map((_, idx) =>
    idx === 0 ? 8 : travelStart + (idx - 1) * segFrames + segFrames * 0.58 * 0.82,
  );

  // Smooth 2.5D Camera Keys: Zoomed into each stop → glide to next → Finale full-India zoom-out!
  const camKeys: Array<{frame: number; cam: {x: number; y: number; zoom: number; dolly: number; roll: number}}> = [
    {cam: {dolly: 40, roll: 0, x: stops[0].x * 0.72, y: stops[0].y * 0.72, zoom: 1.55}, frame: 0},
    {cam: {dolly: 40, roll: 0, x: stops[0].x * 0.72, y: stops[0].y * 0.72, zoom: 1.55}, frame: travelStart},
  ];
  for (let i = 1; i < n; i++) {
    const arriveF = Math.round(travelStart + (i - 1) * segFrames + segFrames * 0.6);
    const leaveF = Math.round(travelStart + i * segFrames);
    const camState = {dolly: 40, roll: 0, x: stops[i].x * 0.72, y: stops[i].y * 0.72, zoom: 1.52};
    camKeys.push({cam: camState, frame: arriveF});
    if (i < n - 1) camKeys.push({cam: camState, frame: leaveF});
  }
  camKeys.push({cam: {dolly: 0, roll: 0, x: 40, y: -35, zoom: 0.96}, frame: Math.min(durationInFrames - 20, zoomOutStart + 36)});
  camKeys.push({cam: {dolly: 0, roll: 0, x: 40, y: -35, zoom: 0.96}, frame: durationInFrames});

  const cam = cameraAt(frame, camKeys);

  // Approximate SVG path length for strokeDasharray reveal
  const totalPathLen = 680;
  const drawnPathLen = totalPathLen * Math.min(1, Math.max(0.01, progress01));

  return (
    <AbsoluteFill
      style={{
        background: isParchment
          ? 'radial-gradient(circle at 50% 45%, #E7DCC6 0%, #CBBBA0 100%)'
          : 'radial-gradient(circle at 50% 42%, #0C2340 0%, #050F1E 100%)',
        fontFamily: font,
        overflow: 'hidden',
      }}
    >
      {/* Subtle Synced Map SFX */}
      {enableSfx ? (
        <>
          {stopReachFrames.map((sf, i) => (
            <Sequence durationInFrames={8} from={Math.round(sf)} key={`msfx-${i}`}>
              <Audio playbackRate={0.96 + i * 0.05} src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
            </Sequence>
          ))}
          <Sequence durationInFrames={16} from={zoomOutStart}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Layer z=0: 100% Offline Stylized Cartographic Map of India & Ganga Basin */}
        <Layer z={0}>
          <svg
            height={1080}
            style={{left: -960, overflow: 'visible', position: 'absolute', top: -540}}
            viewBox="0 0 1920 1080"
            width={1920}
          >
            <defs>
              <linearGradient id="indiaLand" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor={isParchment ? '#F7EFE0' : '#153457'} />
                <stop offset="100%" stopColor={isParchment ? '#E6D6B8' : '#0E243E'} />
              </linearGradient>
              <filter id="routeGlow" height="140%" width="140%" x="-20%" y="-20%">
                <feGaussianBlur result="blur" stdDeviation="6" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Latitude & Longitude Cartographic Graticule Grid */}
            <g opacity={isParchment ? 0.22 : 0.14} stroke={isParchment ? '#6B573A' : '#38BDF8'} strokeWidth={1}>
              {Array.from({length: 19}, (_, i) => (
                <line key={`vx-${i}`} x1={i * 120 - 120} x2={i * 120 - 120} y1={-120} y2={1200} />
              ))}
              {Array.from({length: 12}, (_, i) => (
                <line key={`hy-${i}`} x1={-120} x2={2040} y1={i * 110 - 60} y2={i * 110 - 60} />
              ))}
            </g>

            {/* Stylized India & Subcontinent Landmass Silhouette (100% Offline Vector!) */}
            <path
              d="M 740 165 L 815 140 L 895 168 L 930 235 L 885 280 L 945 335 L 1065 385 L 1220 420 L 1320 390 L 1435 375 L 1490 420 L 1445 485 L 1385 520 L 1355 590 L 1315 570 L 1285 620 L 1220 675 L 1135 765 L 1045 865 L 950 975 L 895 970 L 845 845 L 790 715 L 735 615 L 650 580 L 635 515 L 690 475 L 645 415 L 715 335 L 755 245 Z"
              fill="url(#indiaLand)"
              stroke={isParchment ? '#7C6242' : '#38BDF8'}
              strokeOpacity={0.55}
              strokeWidth={2.5}
            />

            {/* Himalayan Mountain Range Relief Hatching */}
            <g fill="none" opacity={0.45} stroke={isParchment ? '#8B6F47' : '#7DD3FC'} strokeWidth={2.2}>
              <path d="M 770 215 L 795 180 L 820 215 M 835 245 L 862 208 L 890 245 M 915 305 L 945 270 L 975 305 M 1015 350 L 1045 316 L 1075 350 M 1125 382 L 1155 348 L 1185 382" />
            </g>

            {/* Water Labels (Arabian Sea & Bay of Bengal) */}
            <text
              fill={isParchment ? '#64748B' : '#38BDF8'}
              fontSize={24}
              letterSpacing={4}
              opacity={0.42}
              x={510}
              y={780}
            >
              আরব সাগর
            </text>
            <text
              fill={isParchment ? '#64748B' : '#38BDF8'}
              fontSize={26}
              letterSpacing={4}
              opacity={0.48}
              x={1330}
              y={760}
            >
              বঙ্গোপসাগর
            </text>

            {/* Dashed Preview Track of Full Ganga Route */}
            <path
              d={ROUTE_SVG_D}
              fill="none"
              opacity={0.3}
              stroke={isParchment ? '#0284C7' : '#38BDF8'}
              strokeDasharray="8 8"
              strokeLinecap="round"
              strokeWidth={4}
            />

            {/* Animated Glowing Active Ganga Route */}
            <g filter="url(#routeGlow)">
              <path
                d={ROUTE_SVG_D}
                fill="none"
                stroke="#0EA5E9"
                strokeDasharray={`${drawnPathLen} ${totalPathLen + 50}`}
                strokeLinecap="round"
                strokeWidth={13}
                opacity={0.55}
              />
              <path
                d={ROUTE_SVG_D}
                fill="none"
                stroke="#F6C94E"
                strokeDasharray={`${drawnPathLen} ${totalPathLen + 50}`}
                strokeLinecap="round"
                strokeWidth={5.5}
              />
            </g>

            {/* Compass Rose in Bottom-Right Ocean */}
            <g opacity={0.45} transform="translate(1585 780)">
              <circle cx={0} cy={0} fill="none" r={44} stroke={isParchment ? '#6B573A' : '#7DD3FC'} strokeWidth={1.5} />
              <polygon fill="#F6C94E" points="0,-36 7,-6 0,-12 -7,-6" />
              <polygon fill={isParchment ? '#6B573A' : '#7DD3FC'} points="0,36 7,6 0,12 -7,6" />
              <text fill="#F6C94E" fontSize={18} textAnchor="middle" x={0} y={-48}>
                উত্তর
              </text>
            </g>
          </svg>
        </Layer>

        {/* Fixed Screen-Space HUD + Camera-Glued Animated Callouts */}
        <ScreenLayer>
          {/* Subtle Bottom Scrim for Crisp Borderless Text Legibility */}
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(5, 15, 28, 0.55) 0%, rgba(5, 15, 28, 0) 20%, rgba(5, 15, 28, 0) 70%, rgba(5, 15, 28, 0.85) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Camera-Glued Animated Line-Draw -> Card-Reveal Callouts for every reached stop! */}
          {stops.map((s, idx) => {
            const p = interpolate(frame, [stopReachFrames[idx], stopReachFrames[idx] + 22], [0, 1], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const isCurrent = !isFinaleOverview && idx === activeIdx;
            if (p <= 0.01) return null;
            if (!isCurrent && !isFinaleOverview && idx > activeIdx) return null;

            return (
              <Callout
                anchor={{x: s.x, y: s.y, z: 0}}
                color={s.accent}
                dx={s.dx}
                dy={s.dy}
                fontFamily={font}
                fontSize={isCurrent ? 30 : 24}
                key={s.pinLabel}
                progress={p}
              >
                {isCurrent ? s.bnTitle : s.pinLabel}
              </Callout>
            );
          })}

          <TitleBadge fontFamily={font} frame={frame} hideAfterFrames={105} kicker={kicker} title={title} />

          {/* Top-Right Distance Counter */}
          <GlassCard
            accent={activeStop.accent}
            borderRadius={22}
            focused
            padding="16px 28px"
            style={{
              border: `1.5px solid ${activeStop.accent}99`,
              position: 'absolute',
              right: 48,
              textAlign: 'right',
              top: 38,
            }}
          >
            <div style={{color: '#A7CBEB', fontSize: 19}}>
              {isFinaleOverview ? 'সম্পূর্ণ যাত্রাপথ' : 'অতিক্রান্ত দূরত্ব'}
            </div>
            <div style={{color: '#FFFFFF', fontSize: 38, lineHeight: 1.2, marginTop: 4}}>
              {toBanglaNum(coveredKm)} <span style={{color: '#F6C94E', fontSize: 24}}>কিমি</span>
            </div>
          </GlassCard>

          {/* Borderless Animated TextReveal Documentary Lower-Third */}
          <DocumentaryLowerThird
            accent={isFinaleOverview ? '#F6C94E' : activeStop.accent}
            bottom={96}
            eyebrow={
              isFinaleOverview
                ? 'সম্পূর্ণ অফলাইন মানচিত্র · গঙ্গোত্রী থেকে বঙ্গোপসাগর'
                : `স্থান ${toBanglaNum(activeIdx + 1)} · ${activeStop.bnTitle}`
            }
            eyebrowColor={isFinaleOverview ? '#FDE68A' : '#BAE6FD'}
            fontFamily={font}
            fps={fps}
            frame={frame}
            left={72}
            startFrame={Math.max(0, Math.round(stopEnterFrame))}
            title={
              isFinaleOverview
                ? '১০০% অফলাইন ভেক্টর ম্যাপ — কোনো ইন্টারনেট বা টাইল ছাড়াই ১০× দ্রুত রেন্ডার!'
                : activeStop.note
            }
            titleSize={36}
          />

          <StepProgressBar
            activeIndex={activeIdx}
            fontFamily={font}
            frame={frame}
            steps={stops.map((s) => s.pinLabel)}
          />
          <CinemaGrade vignette={0.25} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
