import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  Callout,
  cameraAt,
  CinemaGrade,
  GlassCard,
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type ExplodedLayerSpec = {
  title: string;
  subtitle: string;
  detail: string;
  topColor: string;
  topColorDark: string;
  leftSide: string;
  rightSide: string;
  accent: string;
  thickness?: number;
  pattern?: 'glass' | 'grid' | 'silicon' | 'metal';
};

export type ExplodedView25DProps = {
  kicker?: string;
  title?: string;
  layers?: ExplodedLayerSpec[];
  theme?: BackdropTheme;
};

const DEFAULT_LAYERS: ExplodedLayerSpec[] = [
  {
    accent: '#7DD3FC',
    detail: 'বাইরের টেম্পার্ড গ্লাস স্তর বৃষ্টি, ধুলাবালি ও আঘাত থেকে ভেতরের সংবেদনশীল সিলিকন কোষকে সুরক্ষা দেয়।',
    leftSide: '#38BDF8',
    pattern: 'glass',
    rightSide: '#0284C7',
    subtitle: 'স্বচ্ছ সুরক্ষা স্তর',
    thickness: 16,
    title: 'প্রতিরক্ষামূলক কাচ',
    topColor: '#BAE6FD',
    topColorDark: '#38BDF8',
  },
  {
    accent: '#A78BFA',
    detail: 'অ্যান্টি-রিফ্লেক্টিভ কোটিং সূর্যের আলোর প্রতিফলন কমিয়ে সর্বাধিক ফোটন শোষণ নিশ্চিত করে।',
    leftSide: '#7C3AED',
    pattern: 'grid',
    rightSide: '#5B21B6',
    subtitle: 'আলো শোষণ বৃদ্ধি',
    thickness: 14,
    title: 'অ্যান্টি-রিফ্লেক্টিভ স্তর',
    topColor: '#C4B5FD',
    topColorDark: '#8B5CF6',
  },
  {
    accent: '#F6C94E',
    detail: 'এন-টাইপ ও পি-টাইপ সিলিকন জাংশনে সূর্যের ফোটন ইলেকট্রন মুক্ত করে সরাসরি বিদ্যুৎ প্রবাহ তৈরি করে।',
    leftSide: '#D97706',
    pattern: 'silicon',
    rightSide: '#92400E',
    subtitle: 'ফোটোভোল্টাইক জাংশন',
    thickness: 24,
    title: 'সিলিকন পি-এন স্তর',
    topColor: '#FDE047',
    topColorDark: '#F59E0B',
  },
  {
    accent: '#34D399',
    detail: 'নিচের অ্যালুমিনিয়াম ব্যাক কনট্যাক্ট উৎপন্ন ইলেকট্রন সংগ্রহ করে বাইরের সার্কিটে পৌঁছে দেয়।',
    leftSide: '#059669',
    pattern: 'metal',
    rightSide: '#065F46',
    subtitle: 'বিদ্যুৎ পরিবাহী ভিত্তি',
    thickness: 20,
    title: 'ধাতব ব্যাক কনট্যাক্ট',
    topColor: '#6EE7B7',
    topColorDark: '#10B981',
  },
];

const CUES = {assemble: 0.2, explodeStart: 1.5, explodeEnd: 3.3, l1: 3.5, l2: 5.3, l3: 7.1, l4: 8.9, overview: 10.6, end: 12.0};

/**
 * Renders a 2.5D extruded isometric slab centered at (cx, cy).
 */
const IsometricSlab: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  layer: ExplodedLayerSpec;
  index: number;
  isActive: boolean;
}> = ({cx, cy, index, isActive, layer, rx, ry}) => {
  const t = layer.thickness ?? 18;
  const gradId = `iso-top-${index}`;

  // 4 diamond vertices of the top face
  const top = `${cx},${cy - ry}`;
  const right = `${cx + rx},${cy}`;
  const bottom = `${cx},${cy + ry}`;
  const left = `${cx - rx},${cy}`;

  // Extruded side faces
  const leftFace = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + t} ${cx - rx},${cy + t}`;
  const rightFace = `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + t} ${cx},${cy + ry + t}`;

  return (
    <g style={{filter: isActive ? `drop-shadow(0 0 22px ${layer.accent}99)` : 'drop-shadow(0 14px 18px rgba(0,0,0,0.48))'}}>
      <defs>
        <linearGradient id={gradId} x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor={layer.topColor} stopOpacity={layer.pattern === 'glass' ? 0.72 : 0.96} />
          <stop offset="100%" stopColor={layer.topColorDark} stopOpacity={layer.pattern === 'glass' ? 0.52 : 0.96} />
        </linearGradient>
      </defs>

      {/* Left & Right Extruded 3D Side Walls */}
      <polygon fill={layer.leftSide} opacity={layer.pattern === 'glass' ? 0.78 : 1} points={leftFace} />
      <polygon fill={layer.rightSide} opacity={layer.pattern === 'glass' ? 0.78 : 1} points={rightFace} />

      {/* Lit Top Face */}
      <polygon
        fill={`url(#${gradId})`}
        points={`${top} ${right} ${bottom} ${left}`}
        stroke={isActive ? '#FFFFFF' : `${layer.accent}AA`}
        strokeWidth={isActive ? 3 : 1.5}
      />

      {/* Optional Surface Detail Lines (Solar Grid / Glass Specular / Silicon Wafer) */}
      {layer.pattern === 'glass' ? (
        <polygon
          fill="#FFFFFF"
          opacity={0.28}
          points={`${cx - rx * 0.45},${cy - ry * 0.45} ${cx + rx * 0.15},${cy - ry * 0.85} ${cx + rx * 0.35},${cy - ry * 0.65} ${cx - rx * 0.25},${cy - ry * 0.25}`}
        />
      ) : null}

      {layer.pattern === 'grid' || layer.pattern === 'silicon' ? (
        <g opacity={0.34} stroke="#FFFFFF" strokeWidth={1.3}>
          {[-0.5, 0, 0.5].map((f) => (
            <React.Fragment key={f}>
              <line
                x1={cx - rx * 0.5 + rx * f * 0.5}
                x2={cx + rx * 0.5 + rx * f * 0.5}
                y1={cy - ry * 0.5 - ry * f * 0.5}
                y2={cy + ry * 0.5 - ry * f * 0.5}
              />
              <line
                x1={cx - rx * 0.5 + rx * f * 0.5}
                x2={cx + rx * 0.5 + rx * f * 0.5}
                y1={cy + ry * 0.5 + ry * f * 0.5}
                y2={cy - ry * 0.5 + ry * f * 0.5}
              />
            </React.Fragment>
          ))}
        </g>
      ) : null}
    </g>
  );
};

/**
 * Starter Template: 2.5D Isometric Exploded View & Auto-Clamped Callouts (1920×1080, 30 fps, 12s).
 * Starts as a compact stacked 3D assembly, smoothly explodes vertically with alignment guide rails,
 * spotlights each layer with alternating Callouts, and explains it in a floating-badge GlassCard.
 */
export const ExplodedView25DTemplate: React.FC<ExplodedView25DProps> = ({
  kicker = 'MUSE 2.5D EXPLODED VIEW · স্তরভিত্তিক গঠন',
  layers = DEFAULT_LAYERS,
  theme = 'physics',
  title = 'সৌরকোষের অভ্যন্তরীণ স্তরসমূহ (Exploded View)',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const safeLayers = layers.slice(0, 4);
  const n = safeLayers.length;

  // Smooth 0 → 1 explode transition
  const explode = interpolate(frame, [cue('explodeStart'), cue('explodeEnd')], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cinematic 2.5D camera choreography:
  // Tight on assembled cell → pull back during explode → pan/zoom into each layer → hero wide shot
  const cam = cameraAt(frame, [
    {cam: {dolly: 110, roll: -0.6, x: 0, y: 15, zoom: 1.24}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 0, y: -15, zoom: 0.96}, frame: cue('explodeEnd')},
    {cam: {dolly: 90, roll: -0.7, x: -75, y: -165, zoom: 1.22}, frame: cue('l1') + 16},
    {cam: {dolly: 90, roll: 0.7, x: 75, y: -55, zoom: 1.22}, frame: cue('l2') + 16},
    {cam: {dolly: 95, roll: -0.6, x: -75, y: 55, zoom: 1.24}, frame: cue('l3') + 16},
    {cam: {dolly: 95, roll: 0.6, x: 75, y: 165, zoom: 1.24}, frame: cue('l4') + 16},
    {cam: {dolly: 0, roll: 0, x: 0, y: -15, zoom: 0.96}, frame: cue('overview') + 12},
  ]);

  const layerCues = [cue('l1'), cue('l2'), cue('l3'), cue('l4')];
  const isOverview = frame >= cue('overview');
  const activeIdx =
    frame < cue('l2') ? 0 : frame < cue('l3') ? 1 : frame < cue('l4') ? 2 : 3;

  // Geometry constants in 1920×1080 screen space (centered at x=960, y=455)
  const cx = 960;
  const baseCy = 445;
  const rx = 250;
  const ry = 82;
  const compactGap = 20;
  const explodedGap = 112;
  const gap = compactGap + explode * (explodedGap - compactGap);

  // Compute Y position of each layer (index 0 = top, index n-1 = bottom)
  const layerYs = safeLayers.map((_, i) => {
    const offsetFromMid = i - (n - 1) / 2;
    const floatBreath = Math.sin(frame / 28 + i * 0.9) * 3.5 * explode;
    return baseCy + offsetFromMid * gap + floatBreath;
  });

  const activeLayer = safeLayers[activeIdx] ?? safeLayers[0];
  const cardP = prog(frame, Math.max(cue('explodeEnd'), layerCues[activeIdx]), 18);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme={theme} />

      <Stage camera={cam}>
        {/* Far Parallax Depth Layer (moves slower than the solar stack during camera pan/dolly) */}
        <Layer z={340}>
          <svg
            height={1080}
            style={{left: -960, opacity: 0.24, pointerEvents: 'none', position: 'absolute', top: -540}}
            viewBox="0 0 1920 1080"
            width={1920}
          >
            <g transform={`translate(960 455) rotate(${frame * 0.14})`}>
              <circle cx={0} cy={0} fill="none" r={380} stroke="#38BDF8" strokeDasharray="10 14" strokeWidth={1.6} />
              <circle cx={0} cy={0} fill="none" r={510} stroke="#F6C94E" strokeDasharray="4 20" strokeWidth={1.2} />
            </g>
          </svg>
        </Layer>

        <Layer z={0}>
          <svg
            height={1080}
            style={{left: -960, position: 'absolute', top: -540}}
            viewBox="0 0 1920 1080"
            width={1920}
          >
            {/* Soft Ambient Base Shadow beneath the entire exploded stack */}
            <ellipse
              cx={cx}
              cy={layerYs[n - 1] + 95}
              fill="rgba(0, 0, 0, 0.45)"
              rx={rx * 0.95}
              ry={ry * 0.65}
              style={{filter: 'blur(18px)'}}
            />

            {/* Vertical Dashed Corner Alignment Rails (appear as stack explodes) */}
            {explode > 0.08 ? (
              <g opacity={explode * 0.48} stroke="#7DD3FC" strokeDasharray="6 7" strokeWidth={1.6}>
                {[
                  [cx - rx, layerYs[0], layerYs[n - 1]],
                  [cx + rx, layerYs[0], layerYs[n - 1]],
                  [cx, layerYs[0] - ry, layerYs[n - 1] - ry],
                ].map(([x, yTop, yBot], i) => (
                  <line key={i} x1={x} x2={x} y1={yTop} y2={yBot} />
                ))}
              </g>
            ) : null}

            {/* Draw Slabs Bottom → Top so upper slabs properly overlap lower slabs in 2.5D */}
            {[...safeLayers]
              .map((layer, idx) => ({idx, layer}))
              .reverse()
              .map(({idx, layer}) => (
                <IsometricSlab
                  cx={cx}
                  cy={layerYs[idx]}
                  index={idx}
                  isActive={!isOverview && frame >= cue('l1') && idx === activeIdx}
                  key={layer.title}
                  layer={layer}
                  rx={rx}
                  ry={ry}
                />
              ))}
          </svg>
        </Layer>

        {/* Foreground Parallax Light Motes (move faster than the stack for true 2.5D depth) */}
        <Layer z={-160}>
          <svg
            height={1080}
            style={{left: -960, opacity: 0.45, pointerEvents: 'none', position: 'absolute', top: -540}}
            viewBox="0 0 1920 1080"
            width={1920}
          >
            {[
              [420, 260, '#7DD3FC', 4],
              [1480, 310, '#F6C94E', 4.5],
              [520, 690, '#A78BFA', 3.5],
              [1410, 660, '#34D399', 4],
            ].map(([x, y, c, r], i) => (
              <circle
                cx={Number(x) + Math.sin(frame / 35 + i) * 18}
                cy={Number(y) + Math.cos(frame / 40 + i) * 14}
                fill={String(c)}
                key={i}
                r={Number(r)}
              />
            ))}
          </svg>
        </Layer>

        {/* Auto-Clamped Alternating Left & Right Callouts */}
        {safeLayers.map((layer, idx) => {
          const isLeft = idx % 2 === 0;
          const p = prog(frame, layerCues[idx], 18);
          // Convert screen (x, y) to world coordinates centered at (960, 540)
          const anchorWorldX = isLeft ? -rx + 28 : rx - 28;
          const anchorWorldY = layerYs[idx] - 540;
          return (
            <Callout
              anchor={{x: anchorWorldX, y: anchorWorldY, z: 0}}
              color={layer.accent}
              dx={isLeft ? -155 : 155}
              dy={idx === 0 ? -28 : idx === n - 1 ? 18 : -4}
              fontFamily={font}
              fontSize={24}
              key={layer.title}
              progress={p}
            >
              {`${toBanglaNum(idx + 1)}. ${layer.title} — ${layer.subtitle}`}
            </Callout>
          );
        })}

        <ScreenLayer>
          <TitleBadge fontFamily={font} frame={frame} hideAfterFrames={105} kicker={kicker} title={title} />

          {/* Bottom Floating-Notch Explanation GlassCard */}
          <div
            style={{
              bottom: 108,
              left: 165,
              opacity: frame >= cue('explodeEnd') ? cardP : 0,
              position: 'absolute',
              right: 165,
              transform: `translateY(${(1 - cardP) * 20}px)`,
            }}
          >
            <div
              style={{
                background: activeLayer.accent,
                border: '3px solid #091B33',
                borderRadius: 99,
                boxShadow: `0 0 24px ${activeLayer.accent}66`,
                color: '#071424',
                fontSize: 22,
                left: 34,
                padding: '6px 24px',
                position: 'absolute',
                top: -21,
                zIndex: 6,
              }}
            >
              স্তর {toBanglaNum(activeIdx + 1)} · {activeLayer.title}
            </div>
            <GlassCard
              accent={activeLayer.accent}
              borderRadius={22}
              focused
              padding="30px 38px 22px"
              style={{border: `1.5px solid ${activeLayer.accent}88`}}
            >
              <div style={{color: '#F3F8FF', fontSize: 29, lineHeight: 1.42}}>{activeLayer.detail}</div>
            </GlassCard>
          </div>

          <StepProgressBar
            activeIndex={activeIdx}
            fontFamily={font}
            frame={frame}
            steps={safeLayers.map((l) => l.title)}
          />
          <CinemaGrade vignette={0.28} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
