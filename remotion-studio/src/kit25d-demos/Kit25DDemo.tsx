import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  ContactShadow,
  enterStyle,
  FlowCurve,
  FlowDots,
  idle,
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  SvgLit,
  useBanglaFont,
  window01,
} from '../kit25d';

/**
 * High-detail cinema-grade 2.5D botanical demo:
 * - Full-width underground soil cross-section below the horizon line
 * - Deep, sprawling multi-tier root network with multi-path H2O uptake
 * - Realistic woodland broadleaf trees flanking left & right at multiple depths
 * - Improved daytime sky with volumetric clouds, sunbeams, distant mountains & mist
 */
const CUES = {roots: 1.2, push: 3.5, co2: 4.0, leaf: 5.0, end: 7.6};

const C = {
  skyTop: '#155C94',
  skyMid: '#3F96CC',
  skyLow: '#BBE4F2',
  skyHorizon: '#E7F4F5',
  mtFar: '#6C98B8',
  mtFarShade: '#547F9F',
  hillMid: '#4A8972',
  hillNear: '#589D5C',
  turfTop: '#67B85B',
  turfDark: '#3B7E3E',
  soilTop: '#734B2D',
  soilMid: '#563620',
  soilDeep: '#3A2314',
  rootMain: '#F1DCAC',
  rootFine: '#DFC58D',
  stem: '#2E7D4B',
  leaf: '#5AB664',
  gold: '#F6C94E',
  water: '#52CCFA',
};

/** Realistic broadleaf tree with tapered bark trunk, branches & multi-layer sunlit canopy. */
const RealisticTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  swayDeg?: number;
  idPrefix: string;
  flip?: boolean;
}> = ({x, y, scale = 1, swayDeg = 0, idPrefix, flip = false}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}-bark`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#7C5A43" />
        <stop offset="0.45" stopColor="#5C3E2B" />
        <stop offset="1" stopColor="#3B2619" />
      </linearGradient>
      <SvgLit base="#469952" id={`${idPrefix}-fol-mid`} strength={0.9} />
      <SvgLit base="#6EC268" id={`${idPrefix}-fol-lit`} strength={0.85} />
    </defs>

    {/* Ground shadow beneath trunk */}
    <ellipse cx="0" cy="4" fill="#183823" opacity="0.34" rx="76" ry="15" />

    {/* Tapered trunk with root flare & main boughs */}
    <path
      d="M-32 6 C-22 -35 -18 -120 -16 -225 L-66 -305 L-54 -314 L-12 -255 L-6 -335 L8 -335 L12 -248 L62 -298 L72 -286 L18 -218 C20 -118 24 -35 36 6 Z"
      fill={`url(#${idPrefix}-bark)`}
    />
    {/* Subtle bark vertical ridges */}
    <path d="M-8 -18 C-7 -95 -6 -165 -5 -220 M6 -24 C7 -105 9 -170 10 -225" fill="none" opacity="0.32" stroke="#2B1A10" strokeLinecap="round" strokeWidth="3" />

    {/* Gently swaying multi-layered foliage crown */}
    <g transform={`rotate(${swayDeg} 0 -240)`}>
      {/* Deep back shadow foliage */}
      <ellipse cx="-68" cy="-315" fill="#235C38" rx="68" ry="58" />
      <ellipse cx="72" cy="-308" fill="#205534" rx="72" ry="60" />
      <ellipse cx="4" cy="-370" fill="#25623B" rx="88" ry="72" />
      <ellipse cx="0" cy="-288" fill="#1F5232" rx="108" ry="52" />

      {/* Mid sunlit foliage clusters */}
      <ellipse cx="-56" cy="-326" fill={`url(#${idPrefix}-fol-mid)`} rx="58" ry="50" />
      <ellipse cx="52" cy="-322" fill={`url(#${idPrefix}-fol-mid)`} rx="62" ry="52" />
      <ellipse cx="-4" cy="-386" fill={`url(#${idPrefix}-fol-mid)`} rx="76" ry="62" />
      <ellipse cx="-88" cy="-296" fill={`url(#${idPrefix}-fol-mid)`} rx="46" ry="38" />
      <ellipse cx="86" cy="-294" fill={`url(#${idPrefix}-fol-mid)`} rx="48" ry="40" />

      {/* Bright top sunlit canopy highlights (facing top-right sun) */}
      <ellipse cx="32" cy="-404" fill={`url(#${idPrefix}-fol-lit)`} rx="54" ry="42" />
      <ellipse cx="74" cy="-346" fill={`url(#${idPrefix}-fol-lit)`} rx="44" ry="34" />
      <ellipse cx="-26" cy="-368" fill={`url(#${idPrefix}-fol-lit)`} opacity="0.88" rx="46" ry="36" />
      <ellipse cx="14" cy="-334" fill={`url(#${idPrefix}-fol-lit)`} opacity="0.82" rx="42" ry="32" />
    </g>
  </g>
);

/** Soft fluffy daytime cumulus cloud. */
const SkyCloud: React.FC<{scale?: number; idPrefix: string; opacity?: number}> = ({scale = 1, idPrefix, opacity = 0.85}) => (
  <svg height={150 * scale} style={{opacity, overflow: 'visible'}} viewBox="0 0 360 150" width={360 * scale}>
    <defs>
      <linearGradient id={`${idPrefix}-c`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#D3E8F4" />
      </linearGradient>
    </defs>
    <ellipse cx="180" cy="108" fill={`url(#${idPrefix}-c)`} rx="135" ry="26" />
    <ellipse cx="105" cy="92" fill={`url(#${idPrefix}-c)`} rx="62" ry="36" />
    <ellipse cx="185" cy="70" fill={`url(#${idPrefix}-c)`} rx="78" ry="50" />
    <ellipse cx="260" cy="92" fill={`url(#${idPrefix}-c)`} rx="56" ry="34" />
  </svg>
);

export const Kit25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 40, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('push'), cam: {dolly: 35}},
    {frame: cue('push') + 72, cam: {x: 110, y: -125, dolly: 480, roll: -1.1}},
    {frame: cue('end'), cam: {dolly: 520}},
  ]);

  const sway = idle(frame, 1, 1);
  const sway2 = idle(frame, 4, 0.85);
  const treeSwayL = idle(frame, 2, 0.55, 130);
  const treeSwayR = idle(frame, 6, 0.6, 140);
  const sunX = 1120 - frame * 1.1;
  const sunY = -960 - Math.sin((frame / 240) * Math.PI) * 70;
  const cloudDrift1 = frame * 1.35;
  const cloudDrift2 = frame * 0.95;
  const rootGrow = prog(frame, cue('roots'), 28);
  const waterActive = window01(frame, cue('roots'), cue('end') + 20, 18, 20);

  return (
    <Stage background={`linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 48%, ${C.skyLow} 78%, ${C.skyHorizon} 100%)`} camera={camera}>
      {/* Far plane (z = 1500): Slowly arcing sun, sunbeams, wind-drifting clouds & distant mountains */}
      <Layer z={1500}>
        <At x={-1320 + cloudDrift1} y={-820 + Math.sin(frame / 48) * 6}>
          <SkyCloud idPrefix="k25-cld1" opacity={0.78} scale={1.15} />
        </At>
        <At x={80 + cloudDrift2} y={-880 + Math.cos(frame / 54) * 6}>
          <SkyCloud idPrefix="k25-cld2" opacity={0.65} scale={0.85} />
        </At>

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="k25-ray" x1="1" x2="0.2" y1="0" y2="1">
              <stop offset="0" stopColor="#FFF6C9" stopOpacity="0.34" />
              <stop offset="0.65" stopColor="#FFF6C9" stopOpacity="0.1" />
              <stop offset="1" stopColor="#FFF6C9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="k25-mt-far" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#8CB4D0" />
              <stop offset="1" stopColor={C.mtFar} />
            </linearGradient>
          </defs>
          <polygon fill="url(#k25-ray)" points={`${sunX - 90},${sunY + 20} ${sunX + 130},${sunY + 20} ${sunX - 630},640 ${sunX - 1090},640`} />
          <polygon fill="url(#k25-ray)" opacity="0.65" points={`${sunX - 170},${sunY + 20} ${sunX + 10},${sunY + 20} ${sunX - 1110},640 ${sunX - 1490},640`} />

          {/* Serrated distant mountain range */}
          <path
            d="M-3000 280 L-2360 -40 L-1940 -190 L-1520 40 L-1080 -140 L-620 80 L-140 -95 L380 95 L980 -185 L1460 -60 L1980 -210 L2560 40 L3000 -50 L3000 1600 L-3000 1600 Z"
            fill="url(#k25-mt-far)"
          />
          <path d="M-1940 -190 L-1520 40 L-1420 340 L-1900 340 Z" fill={C.mtFarShade} opacity="0.4" />
          <path d="M980 -185 L1460 -60 L1560 340 L1020 340 Z" fill={C.mtFarShade} opacity="0.4" />
        </svg>

        <At x={sunX} y={sunY}>
          <div
            style={{
              background: 'radial-gradient(circle, rgba(255,248,205,.94) 0%, rgba(248,207,101,.4) 34%, transparent 70%)',
              borderRadius: '50%',
              height: 820,
              transform: `scale(${1 + Math.sin(frame / 28) * 0.03})`,
              width: 820,
            }}
          />
        </At>
        <At x={sunX} y={sunY}>
          <div style={{background: 'radial-gradient(circle at 38% 35%, #FFFDF0, #FFE07A 60%, #EDAE34)', borderRadius: '50%', height: 210, width: 210}} />
        </At>
      </Layer>

      {/* Mid plane (z = 780): Rolling wooded hills, blurred valley mist & distant trees */}
      <Layer z={780}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hillMid} id="k25-hill-mid" />
            <linearGradient id="k25-mist" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#EEF9FC" stopOpacity="0" />
              <stop offset="0.52" stopColor="#EEF9FC" stopOpacity="0.44" />
              <stop offset="1" stopColor="#EEF9FC" stopOpacity="0" />
            </linearGradient>
            <filter height="200%" id="k25-mist-blur" width="120%" x="-10%" y="-50%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          <path d="M-2300 320 Q-1450 55 -520 270 T 1180 215 T 2300 265 L2300 1500 L-2300 1500 Z" fill="url(#k25-hill-mid)" />
          <g filter="url(#k25-mist-blur)">
            <ellipse cx={-680 + Math.sin(frame / 45) * 32} cy="270" fill="url(#k25-mist)" rx="860" ry="95" />
            <ellipse cx={680 - Math.sin(frame / 50) * 30} cy="255" fill="url(#k25-mist)" rx="900" ry="100" />
          </g>
        </svg>
      </Layer>

      {/* Ground/Woodland plane (z = 260): Meadow slope + 2 mid-distance realistic trees */}
      <Layer z={260}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hillNear} id="k25-field" />
          </defs>
          <path d="M-2000 260 Q0 190 2000 260 L2000 1400 L-2000 1400 Z" fill="url(#k25-field)" />
          {/* Inner flanking trees (slightly farther back for authentic 2.5D parallax) */}
          <RealisticTree idPrefix="k25-t-in-l" scale={1.12} swayDeg={treeSwayL.rot} x={-515} y={248} />
          <RealisticTree flip idPrefix="k25-t-in-r" scale={1.06} swayDeg={treeSwayR.rot} x={595} y={252} />
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Outer trees, FULL-WIDTH underground soil, sprawling deep roots & hero plant */}
      <Layer blur z={0}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="k25-turf" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={C.turfTop} />
              <stop offset="1" stopColor={C.turfDark} />
            </linearGradient>
            <linearGradient id="k25-soil-top" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#855836" />
              <stop offset="1" stopColor={C.soilTop} />
            </linearGradient>
            <linearGradient id="k25-soil-mid" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={C.soilTop} />
              <stop offset="0.55" stopColor={C.soilMid} />
              <stop offset="1" stopColor={C.soilDeep} />
            </linearGradient>
            <SvgLit base={C.leaf} id="k25-leaf" strength={0.95} />
            <SvgLit base={C.stem} id="k25-stem" strength={0.75} />
          </defs>

          {/* Outer flanking realistic trees standing right on the soil horizon */}
          <RealisticTree idPrefix="k25-t-out-l" scale={1.05} swayDeg={treeSwayL.rot * 0.85} x={-725} y={255} />
          <RealisticTree flip idPrefix="k25-t-out-r" scale={1.08} swayDeg={treeSwayR.rot * 0.9} x={790} y={255} />

          {/* === FULL-WIDTH UNDERGROUND SOIL CROSS-SECTION (below horizon y = 248) === */}
          {/* Deep rich earth body across full width */}
          <path d="M-1600 248 Q-700 236 0 248 T 1600 248 L1600 1000 L-1600 1000 Z" fill="url(#k25-soil-mid)" />
          {/* Darker organic topsoil stratum */}
          <path d="M-1600 248 Q-700 236 0 248 T 1600 248 L1600 328 Q700 342 0 328 T -1600 330 Z" fill="url(#k25-soil-top)" />
          {/* Subtle deeper geological soil wave */}
          <path d="M-1600 435 Q-500 410 200 445 T 1600 430 L1600 1000 L-1600 1000 Z" fill="#2D1B0F" opacity="0.45" />

          {/* Lush green grass turf cap along the top edge of the soil line */}
          <path d="M-1600 244 Q-700 232 0 244 T 1600 244 L1600 264 Q700 256 0 264 T -1600 264 Z" fill="url(#k25-turf)" />
          <path d="M-1600 244 Q-700 232 0 244 T 1600 244" fill="none" opacity="0.65" stroke="#9EE48A" strokeWidth="3" />

          {/* Small underground stones, pebbles & mineral specks across the soil */}
          {[
            [-780, 315, 11, 7],
            [-610, 395, 14, 9],
            [-435, 345, 9, 6],
            [-315, 455, 13, 8],
            [-190, 310, 7, 5],
            [-95, 488, 12, 7],
            [115, 325, 8, 5],
            [245, 465, 14, 8],
            [390, 355, 10, 6],
            [560, 420, 15, 9],
            [725, 330, 11, 7],
            [860, 465, 13, 8],
          ].map(([px, py, rx, ry], i) => (
            <ellipse cx={px} cy={py} fill={i % 3 === 0 ? '#9B7654' : i % 3 === 1 ? '#472E1D' : '#7D6450'} key={i} opacity="0.62" rx={rx} ry={ry} />
          ))}

          {/* === DEEP, SPRAWLING MULTI-TIER ROOT NETWORK === */}
          <g fill="none" opacity={0.35 + 0.65 * rootGrow} strokeLinecap="round" strokeLinejoin="round">
            {/* Primary taproot & major lateral roots */}
            <g stroke={C.rootMain}>
              {/* Central deep taproot */}
              <path d="M0 248 C-2 315 -14 385 -8 455 C-4 495 14 525 22 552" strokeWidth="11" />
              {/* Major left spreading roots */}
              <path d="M-2 272 C-58 295 -125 322 -215 352 C-275 372 -335 398 -395 418" strokeWidth="8.5" />
              <path d="M-5 318 C-78 352 -152 395 -238 438 C-285 462 -325 485 -368 505" strokeWidth="7" />
              <path d="M-8 378 C-55 418 -110 462 -175 508 C-205 528 -230 542 -255 552" strokeWidth="6" />
              {/* Major right spreading roots */}
              <path d="M2 274 C65 298 138 326 225 356 C288 378 348 402 412 422" strokeWidth="8.5" />
              <path d="M4 322 C74 358 148 398 232 442 C282 468 325 492 365 512" strokeWidth="7" />
              <path d="M2 385 C48 424 102 468 165 512 C195 532 222 544 248 554" strokeWidth="6" />
            </g>

            {/* Secondary branching roots & fine root hairs */}
            <g stroke={C.rootFine}>
              {/* Left branches */}
              <path d="M-112 316 C-135 355 -158 392 -178 432" strokeWidth="4.5" />
              <path d="M-215 352 C-242 392 -268 422 -298 448" strokeWidth="4" />
              <path d="M-292 384 C-325 378 -355 374 -390 368" strokeWidth="3.2" />
              <path d="M-148 392 C-122 435 -98 475 -78 518" strokeWidth="4" />
              <path d="M-238 438 C-262 478 -278 510 -298 538" strokeWidth="3.5" />
              <path d="M-92 448 C-118 485 -138 518 -155 548" strokeWidth="3.5" />
              <path d="M-68 298 C-86 335 -95 368 -108 405" strokeWidth="4" />
              {/* Central deep forks */}
              <path d="M-8 448 C-34 482 -52 514 -68 546" strokeWidth="4.5" />
              <path d="M-4 415 C28 455 52 492 78 532" strokeWidth="4.5" />
              <path d="M-2 355 C32 395 56 432 82 472" strokeWidth="4" />
              {/* Right branches */}
              <path d="M118 318 C142 356 164 395 186 435" strokeWidth="4.5" />
              <path d="M225 356 C252 394 278 424 308 452" strokeWidth="4" />
              <path d="M298 386 C332 380 364 375 398 370" strokeWidth="3.2" />
              <path d="M155 398 C128 440 106 478 88 522" strokeWidth="4" />
              <path d="M232 442 C258 480 278 512 296 540" strokeWidth="3.5" />
              <path d="M98 452 C122 488 144 520 162 548" strokeWidth="3.5" />
              <path d="M72 302 C88 338 98 370 112 408" strokeWidth="4" />
            </g>
          </g>

          {/* === HERO BOTANICAL PLANT (Above ground from y = 248 up to y = -280) === */}
          {/* Tapered organic stem with sunlit rim highlight */}
          <path d="M0 250 C-8 120 10 -20 -2 -230" fill="none" stroke="url(#k25-stem)" strokeLinecap="round" strokeWidth="22" />
          <path d="M-8 246 C-16 120 2 -20 -10 -224" fill="none" opacity="0.48" stroke="#A6E8A2" strokeLinecap="round" strokeWidth="4" />

          {/* Lower Left Leaf */}
          <g transform={`rotate(${sway2.rot} 0 115)`}>
            <path d="M0 115 C-55 32 -162 2 -235 24 C-218 98 -108 138 0 132 Z" fill="url(#k25-leaf)" stroke="#23613A" strokeWidth="4" />
            <path d="M-2 122 Q-118 68 -222 29" fill="none" stroke="#DCF5C2" strokeLinecap="round" strokeWidth="3.5" />
            <path d="M-62 94 L-88 54 M-112 72 L-138 38 M-158 53 L-180 30 M-74 90 L-112 108 M-126 68 L-160 84" fill="none" opacity="0.65" stroke="#DCF5C2" strokeLinecap="round" strokeWidth="2" />
          </g>

          {/* Lower Right Small Leaf (adds natural botanical fullness) */}
          <g transform={`rotate(${-sway2.rot * 0.8} 2 155)`}>
            <path d="M2 155 C45 112 110 95 154 106 C142 152 80 176 2 168 Z" fill="url(#k25-leaf)" stroke="#23613A" strokeWidth="3.5" />
            <path d="M4 160 Q75 128 144 110" fill="none" stroke="#DCF5C2" strokeLinecap="round" strokeWidth="2.8" />
          </g>

          {/* Hero Upper Right Leaf */}
          <g transform={`rotate(${sway.rot} 0 -20)`}>
            <path d="M0 -15 C54 -120 178 -182 256 -172 C240 -88 124 -20 0 -4 Z" fill="url(#k25-leaf)" stroke="#23613A" strokeWidth="4" />
            <path d="M4 -12 Q136 -104 244 -164" fill="none" stroke="#E0F7C7" strokeLinecap="round" strokeWidth="3.5" />
            <path d="M66 -54 L90 -102 M122 -88 L146 -134 M174 -120 L196 -154 M80 -60 L124 -54 M138 -98 L178 -96" fill="none" opacity="0.65" stroke="#E0F7C7" strokeLinecap="round" strokeWidth="2" />
          </g>

          {/* Upper Left Secondary Leaf */}
          <g transform={`rotate(${sway.rot * 0.75} -2 -105)`}>
            <path d="M-2 -105 C-42 -152 -106 -172 -152 -162 C-140 -114 -82 -90 -2 -94 Z" fill="url(#k25-leaf)" stroke="#23613A" strokeWidth="3.5" />
            <path d="M-4 -100 Q-76 -134 -142 -156" fill="none" stroke="#DCF5C2" strokeLinecap="round" strokeWidth="2.8" />
          </g>

          {/* Top Apical Bud */}
          <path d="M-2 -230 C-30 -272 -22 -314 0 -330 C22 -314 28 -272 -2 -230 Z" fill="url(#k25-leaf)" stroke="#23613A" strokeWidth="3.5" />
          <path d="M0 -236 L0 -316" fill="none" opacity="0.72" stroke="#DCF5C2" strokeLinecap="round" strokeWidth="2.5" />
        </svg>

        <ContactShadow opacity={0.32} width={190} x={0} y={248} />

        {/* Multi-path H2O absorption droplets: from deep left/right roots up into the main stem */}
        <FlowDots
          active={waterActive}
          count={4}
          ctrl={{x: -110, y: 315}}
          fps={fps}
          frame={frame}
          from={{x: -290, y: 405}}
          render={() => (
            <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #7CE2FC 62%, #1D94CE)', borderRadius: '50%', boxShadow: '0 0 12px rgba(82,204,250,.9)', height: 13, width: 13}} />
          )}
          to={{x: -2, y: 255}}
          travelSeconds={2.0}
        />
        <FlowDots
          active={waterActive}
          count={4}
          ctrl={{x: 115, y: 318}}
          fps={fps}
          frame={frame + 14}
          from={{x: 300, y: 410}}
          render={() => (
            <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #7CE2FC 62%, #1D94CE)', borderRadius: '50%', boxShadow: '0 0 12px rgba(82,204,250,.9)', height: 13, width: 13}} />
          )}
          to={{x: 2, y: 255}}
          travelSeconds={2.0}
        />
        <FlowDots
          active={waterActive}
          count={5}
          ctrl={{x: -2, y: 120}}
          fps={fps}
          frame={frame}
          from={{x: -2, y: 260}}
          render={() => (
            <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #7CE2FC 62%, #1D94CE)', borderRadius: '50%', boxShadow: '0 0 12px rgba(82,204,250,.9)', height: 15, width: 15}} />
          )}
          to={{x: 2, y: -35}}
          travelSeconds={1.9}
        />

        {/* Sunlight curve & CO2 molecules */}
        <FlowCurve color={C.gold} ctrl={{x: 600, y: -620}} dashed from={{x: 900, y: -900}} progress={prog(frame, cue('co2') - 10, 30)} to={{x: 175, y: -175}} width={7} />
        <FlowDots
          active={window01(frame, cue('co2'), cue('end') + 30)}
          ctrl={{x: 520, y: -65}}
          count={6}
          fps={fps}
          frame={frame}
          from={{x: 980, y: -45}}
          render={() => (
            <svg height={34} viewBox="0 0 90 34" width={90}>
              <circle cx="17" cy="17" fill="#E0634E" r="13" />
              <circle cx="45" cy="17" fill="#546873" r="11" />
              <circle cx="73" cy="17" fill="#E0634E" r="13" />
            </svg>
          )}
          to={{x: 165, y: -125}}
        />
      </Layer>

      {/* Foreground plane (z = -320): Out-of-focus meadow blades along left/right edges */}
      <Layer blur z={-320}>
        {[
          {x: -760, y: 215, s: 0.95},
          {x: 780, y: 220, s: 1.05},
        ].map((g, i) => (
          <At anchor="bottom" key={i} style={{transform: `translate(-50%, -100%) scale(${g.s})`}} x={g.x} y={g.y}>
            <svg height={210} viewBox="0 0 240 210" width={240}>
              {[0, 1, 2, 3, 4].map((b) => (
                <path
                  d={`M${60 + b * 30} 210 Q${50 + b * 34} ${115 - b * 6} ${30 + b * 42 + Math.sin((frame + b * 9) / 20) * 6} ${20 + (b % 2) * 28}`}
                  fill="none"
                  key={b}
                  stroke={b % 2 ? '#2B7744' : '#1B5531'}
                  strokeLinecap="round"
                  strokeWidth="12"
                />
              ))}
            </svg>
          </At>
        ))}
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -115, y: 365, z: 0}} color={C.water} dx={-215} dy={-20} fontFamily={font} progress={window01(frame, cue('roots'), cue('push') + 20, 22, 14)}>
        শিকড় — মাটি থেকে পানি শোষণ
      </Callout>
      <Callout anchor={{x: 155, y: -115, z: 0}} color={C.gold} dx={235} dy={-165} fontFamily={font} progress={prog(frame, cue('leaf'), 26)}>
        পাতা — এখানে খাবার তৈরি হয়
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.28} warmBloom={0.14} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 34, 48, 0.72)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 16,
            boxShadow: '0 12px 32px rgba(4, 18, 28, 0.28)',
            left: 56,
            padding: '12px 24px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 6),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 20, letterSpacing: 1}}>MUSE 2.5D KIT · REFERENCE DEMO</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 34, lineHeight: 1.25, marginTop: 2}}>স্তরভিত্তিক গভীরতা ও ক্যামেরা পুশ-ইন</div>
        </div>
      </ScreenLayer>
    </Stage>
  );
};
