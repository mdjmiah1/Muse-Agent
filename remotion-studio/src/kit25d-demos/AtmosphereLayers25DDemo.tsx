import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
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
 * 60-second (1800 frames @ 30 fps) High-Detail Cinema-Grade 2.5D Short Demo:
 * বায়ুমণ্ডলের স্তরসমূহ (Layers of the Atmosphere)
 *
 * Upgraded to match WaterCycle25DDemo & Kit25DDemo visual craft:
 * - Smooth `interpolateColors` sky-to-space transition (zero abrupt color snaps)
 * - Bespoke multi-layer SVG vector artwork (no generic emojis)
 * - Volumetric multi-puff clouds with forked lightning, detailed twin-engine jetliner,
 *   rigged weather balloon, luminous O3 shield with UV shockwave deflection,
 *   plasma-cone meteors + noctilucent ice clouds, 3-curtain Aurora Borealis,
 *   detailed multi-module ISS, gold-foil communications satellite, and Finale overview.
 */
const CUES = {
  hook: 0,
  tropo: 8,
  strato: 18,
  meso: 28,
  thermo: 38,
  exo: 48,
  finale: 53.5,
  end: 60,
};

const SPEED_RAMP = Easing.bezier(0.8, 0, 0.2, 1);

const STARS = Array.from({length: 75}, (_, i) => ({
  x: ((i * 419) % 3400) - 1700,
  y: -1500 - ((i * 293) % 4500),
  r: 1.4 + (i % 3) * 1.05,
}));

/** Multi-puff volumetric cloud with sunlit top and cool shaded belly. */
const VolumetricCloud: React.FC<{storm?: boolean; scale?: number; idPrefix: string}> = ({storm = false, scale = 1, idPrefix}) => {
  const top = storm ? '#C2D4E0' : '#FFFFFF';
  const mid = storm ? '#7B95AA' : '#D9ECF5';
  const belly = storm ? '#465D73' : '#9EBED1';
  return (
    <svg height={210 * scale} style={{overflow: 'visible'}} viewBox="0 0 460 210" width={460 * scale}>
      <defs>
        <SvgLit base={top} id={`${idPrefix}-t`} strength={0.75} />
        <SvgLit base={mid} id={`${idPrefix}-m`} strength={0.85} />
        <linearGradient id={`${idPrefix}-b`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mid} />
          <stop offset="1" stopColor={belly} />
        </linearGradient>
      </defs>
      <ellipse cx="230" cy="158" fill={`url(#${idPrefix}-b)`} rx="192" ry="34" />
      <ellipse cx="118" cy="136" fill={`url(#${idPrefix}-m)`} rx="88" ry="44" />
      <ellipse cx="344" cy="138" fill={`url(#${idPrefix}-m)`} rx="82" ry="42" />
      <ellipse cx="164" cy="106" fill={`url(#${idPrefix}-t)`} rx="82" ry="52" />
      <ellipse cx="248" cy="86" fill={`url(#${idPrefix}-t)`} rx="102" ry="68" />
      <ellipse cx="324" cy="112" fill={`url(#${idPrefix}-t)`} rx="70" ry="46" />
      <path d="M108 100 Q168 54 248 34 Q292 32 320 58" fill="none" opacity={storm ? 0.35 : 0.7} stroke="#FFFFFF" strokeLinecap="round" strokeWidth="5.5" />
    </svg>
  );
};

/** Clean frosted glass layer card with custom crisp geometric SVG icon (no emojis). */
const LayerGlassCard: React.FC<{
  side: 'left' | 'right' | 'center';
  badge: string;
  title: string;
  sub: string;
  accent: string;
  icon: React.ReactNode;
  opacity: number;
  font: string;
}> = ({side, badge, title, sub, accent, icon, opacity, font}) => {
  if (opacity <= 0.01) return null;
  const pos: React.CSSProperties =
    side === 'center'
      ? {left: '50%', top: '38%', transform: `translate(-50%, -50%) translateY(${(1 - opacity) * 24}px)`}
      : side === 'left'
        ? {left: 64, top: '52%', transform: `translateY(-50%) translateX(${(1 - opacity) * -32}px)`}
        : {right: 126, top: '52%', transform: `translateY(-50%) translateX(${(1 - opacity) * 32}px)`};

  return (
    <div
      style={{
        alignItems: 'center',
        backdropFilter: 'blur(14px)',
        background: 'rgba(8, 20, 38, 0.76)',
        border: `1.5px solid ${accent}`,
        borderRadius: 22,
        boxShadow: `0 22px 54px rgba(0, 6, 18, 0.48), inset 0 0 26px ${accent}24`,
        display: 'flex',
        gap: 20,
        maxWidth: side === 'center' ? 840 : 590,
        opacity,
        padding: side === 'center' ? '26px 40px' : '20px 26px',
        position: 'absolute',
        ...pos,
      }}
    >
      <div style={{alignItems: 'center', background: `${accent}22`, border: `1.5px solid ${accent}88`, borderRadius: 16, display: 'flex', flexShrink: 0, height: 68, justifyContent: 'center', width: 68}}>
        {icon}
      </div>
      <div>
        <div style={{color: accent, fontFamily: font, fontSize: 21, letterSpacing: 0.7}}>{badge}</div>
        <div style={{color: '#FFFFFF', fontFamily: font, fontSize: side === 'center' ? 46 : 34, lineHeight: 1.24, marginTop: 4}}>{title}</div>
        <div style={{color: '#D5E7F5', fontFamily: font, fontSize: 21, marginTop: 5}}>{sub}</div>
      </div>
    </div>
  );
};

export const AtmosphereLayers25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  // Dynamic continuous 2.5D camera choreography: dolly push-ins, lateral pans,
  // subtle roll, rocket speed-ramp ascents, and gentle floating micro-drift
  const baseCam = cameraAt(frame, [
    // Hook: wide Earth horizon → smooth dolly push-in + pan across rim
    {frame: 0, cam: {x: -70, y: 120, zoom: 0.94, dolly: -110, roll: -1.4, focusZ: 0}},
    {frame: cue('tropo') - 38, cam: {x: 45, y: -40, zoom: 1.0, dolly: 190, roll: 0.8}},
    // Troposphere: rocket punch through clouds → track jetliner & storm cloud
    {frame: cue('tropo') + 10, cam: {x: 165, y: -930, dolly: 60, roll: -1.5}, ease: SPEED_RAMP},
    {frame: cue('strato') - 36, cam: {x: -115, y: -1080, dolly: 270, roll: 1.1}},
    // Stratosphere: rocket up → dolly in from balloon across glowing O3 shield
    {frame: cue('strato') + 10, cam: {x: -165, y: -1930, dolly: 40, roll: 1.4}, ease: SPEED_RAMP},
    {frame: cue('meso') - 36, cam: {x: 110, y: -2085, dolly: 310, roll: -1.1}},
    // Mesosphere: rocket up → sweep across fiery plasma meteors
    {frame: cue('meso') + 10, cam: {x: 160, y: -2920, dolly: 50, roll: -1.6}, ease: SPEED_RAMP},
    {frame: cue('thermo') - 36, cam: {x: -120, y: -3090, dolly: 295, roll: 1.2}},
    // Thermosphere: rocket up → glide alongside ISS across 3-curtain Aurora
    {frame: cue('thermo') + 10, cam: {x: -190, y: -3930, dolly: 60, roll: 1.3}, ease: SPEED_RAMP},
    {frame: cue('exo') - 36, cam: {x: 175, y: -4075, dolly: 325, roll: -1.1}},
    // Exosphere: rocket up → dolly in toward gold-foil Satellite
    {frame: cue('exo') + 10, cam: {x: 40, y: -4940, dolly: 40, roll: -1.0}, ease: SPEED_RAMP},
    {frame: cue('finale'), cam: {x: 215, y: -5025, dolly: 340, roll: 0.8}},
    // Finale pull-back
    {frame: cue('end'), cam: {x: 0, y: -5050, dolly: 20, roll: 0}},
  ]);
  const camera = {
    ...baseCam,
    x: baseCam.x + Math.sin(frame / 30) * 10,
    y: baseCam.y + Math.cos(frame / 26) * 7,
  };

  // Seamless continuous sky-to-space RGB color interpolation
  const climb = Math.max(0, Math.min(5000, -camera.y));
  const bgTop = interpolateColors(climb, [0, 1000, 2000, 3000, 4000, 5000], ['#145B96', '#0E4885', '#082559', '#051130', '#03081A', '#02050F']);
  const bgMid = interpolateColors(climb, [0, 1000, 2000, 3000, 4000, 5000], ['#3A93CC', '#236FB2', '#103D7D', '#091B45', '#050E29', '#030817']);
  const bgLow = interpolateColors(climb, [0, 1000, 2000, 3000, 4000, 5000], ['#B3E1F4', '#72B9E3', '#2363A6', '#102B5E', '#081738', '#060F26']);

  // Speed-ramp motion streaks during rapid climbs
  const climbWindows = [cue('tropo'), cue('strato'), cue('meso'), cue('thermo'), cue('exo')];
  const streakAlpha = climbWindows.reduce((acc, c) => Math.max(acc, window01(frame, c - 36, c + 12, 12, 14)), 0);

  // Layer animations
  const sunX = interpolate(frame, [0, 320], [-1160, -760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sunY = -560 - Math.sin(interpolate(frame, [0, 320], [0, Math.PI], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * 70;
  const windMid = frame * 0.85;
  const windFg = frame * 1.9;
  const planeX = interpolate(frame, [cue('tropo') - 10, cue('strato') - 20], [1060, -1080], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lightningFlash = frame > cue('tropo') + 50 && frame < cue('strato') - 35 && (frame % 44 === 0 || frame % 44 === 2 || frame % 44 === 5) ? 0.95 : 0;
  const balloonIdle = idle(frame, 2, 1.15, 110);
  const issX = interpolate(frame, [cue('thermo') - 18, cue('exo') - 16], [-980, 980], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const satIdle = idle(frame, 5, 1.0, 120);
  const finaleP = prog(frame, cue('finale'), 34);

  const activeLayer =
    frame < cue('tropo') - 10 ? -1 : frame < cue('strato') - 10 ? 0 : frame < cue('meso') - 10 ? 1 : frame < cue('thermo') - 10 ? 2 : frame < cue('exo') - 10 ? 3 : 4;

  const altKm = Math.round(
    interpolate(
      frame,
      [0, cue('tropo'), cue('strato') - 30, cue('strato'), cue('meso') - 30, cue('meso'), cue('thermo') - 30, cue('thermo'), cue('exo') - 30, cue('exo'), cue('finale')],
      [0, 10, 12, 32, 48, 65, 78, 380, 660, 2400, 10000],
      {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
    )
  );

  return (
    <Stage background={`linear-gradient(180deg, ${bgTop} 0%, ${bgMid} 52%, ${bgLow} 100%)`} camera={camera}>
      {/* Far plane (z = 1600): Moving sun + sunbeams at Earth, deep starfield, nebula & 3-curtain Aurora */}
      <Layer z={1600}>
        {/* Slowly arcing sun over Earth horizon */}
        <At x={sunX} y={sunY}>
          <div style={{background: 'radial-gradient(circle, rgba(255,250,214,.92) 0%, rgba(255,224,122,.36) 34%, transparent 70%)', borderRadius: '50%', height: 760, width: 760}} />
        </At>
        <At x={sunX} y={sunY}>
          <div style={{background: 'radial-gradient(circle at 36% 34%, #FFFDF0, #FFE07A 60%, #F0B232)', borderRadius: '50%', height: 190, width: 190}} />
        </At>

        {/* Deep space nebula glow in upper layers */}
        <At x={-680} y={-4950}>
          <div style={{background: 'radial-gradient(circle, rgba(124,77,255,0.22) 0%, transparent 65%)', borderRadius: '50%', height: 1400, width: 1400}} />
        </At>
        <At x={760} y={-4450}>
          <div style={{background: 'radial-gradient(circle, rgba(36,196,214,0.18) 0%, transparent 65%)', borderRadius: '50%', height: 1300, width: 1300}} />
        </At>

        {/* Twinkling stars (visible from upper Stratosphere upward) */}
        {STARS.map((s, i) => (
          <At key={i} x={s.x} y={s.y}>
            <div style={{background: i % 5 === 0 ? '#BCE6FF' : '#FFFFFF', borderRadius: '50%', height: s.r * 2, opacity: 0.42 + Math.sin((frame + i * 17) / 18) * 0.38, width: s.r * 2}} />
          </At>
        ))}

        {/* 3-Curtain Shimmering Volumetric Aurora Borealis in Thermosphere */}
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="atm25-aur-1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#9A5CFF" stopOpacity="0" />
              <stop offset="0.3" stopColor="#8E54FF" stopOpacity="0.48" />
              <stop offset="0.62" stopColor="#2EE8A5" stopOpacity="0.72" />
              <stop offset="1" stopColor="#2EE8A5" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="atm25-aur-2" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#38E8FF" stopOpacity="0" />
              <stop offset="0.5" stopColor="#38E8A5" stopOpacity="0.58" />
              <stop offset="1" stopColor="#1EC4D6" stopOpacity="0" />
            </linearGradient>
            <filter height="220%" id="atm25-aur-blur" width="140%" x="-20%" y="-60%">
              <feGaussianBlur stdDeviation="34" />
            </filter>
            <linearGradient id="atm25-sunbeam" x1="0" x2="0.4" y1="0" y2="1">
              <stop offset="0" stopColor="#FFF6C9" stopOpacity="0.3" />
              <stop offset="0.7" stopColor="#FFF6C9" stopOpacity="0.06" />
              <stop offset="1" stopColor="#FFF6C9" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Warm sunbeams tracking the slowly moving sun */}
          <polygon fill="url(#atm25-sunbeam)" points={`${sunX - 100},${sunY + 20} ${sunX + 120},${sunY + 20} ${sunX + 780},700 ${sunX + 140},700`} />
          <polygon fill="url(#atm25-sunbeam)" opacity="0.65" points={`${sunX + 40},${sunY + 20} ${sunX + 240},${sunY + 20} ${sunX + 1240},700 ${sunX + 760},700`} />

          {/* Multi-curtain Aurora Borealis */}
          <g filter="url(#atm25-aur-blur)">
            <path
              d={`M-2400 -4220 Q-1200 ${-4460 + Math.sin(frame / 20) * 120} 0 ${-4060 + Math.cos(frame / 24) * 95} T 2400 -4260 L2400 -3620 Q1200 -3480 0 -3700 T -2400 -3620 Z`}
              fill="url(#atm25-aur-1)"
            />
            <path
              d={`M-2200 -3980 Q-800 ${-4180 + Math.cos(frame / 18) * 100} 400 ${-3900 + Math.sin(frame / 22) * 85} T 2200 -4080 L2200 -3580 Q800 -3500 -400 -3660 T -2200 -3580 Z`}
              fill="url(#atm25-aur-2)"
              opacity="0.82"
            />
          </g>
        </svg>
      </Layer>

      {/* Mid plane (z = 720): Wind-drifting volumetric clouds in Troposphere & wispy noctilucent ice clouds */}
      <Layer z={720}>
        <At x={-960 + windMid * 0.9} y={-880 + Math.sin(frame / 45) * 8}>
          <VolumetricCloud idPrefix="atm25-mc1" scale={1.15} />
        </At>
        <At x={360 + windMid * 0.7} y={-1100 + Math.cos(frame / 50) * 7}>
          <VolumetricCloud idPrefix="atm25-mc2" scale={1.25} />
        </At>
        <At x={-180 + windMid * 1.1} y={-760 + Math.sin(frame / 42) * 6}>
          <VolumetricCloud idPrefix="atm25-mc3" scale={0.95} />
        </At>

        {/* Electric-blue wispy noctilucent ice clouds in freezing Mesosphere */}
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <filter height="200%" id="atm25-ice-blur" width="140%" x="-20%" y="-50%">
              <feGaussianBlur stdDeviation="20" />
            </filter>
          </defs>
          <g filter="url(#atm25-ice-blur)" opacity="0.42">
            <ellipse cx={-520 + Math.sin(frame / 45) * 30} cy="-2920" fill="#6CD8FF" rx="680" ry="42" />
            <ellipse cx={580 - Math.sin(frame / 48) * 26} cy="-3080" fill="#8AE6FF" rx="620" ry="38" />
          </g>
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Rich Detailed Earth Horizon + All 5 Atmospheric Scenes */}
      <Layer blur opacity={1 - finaleP} z={0}>
        {/* Volumetric Storm Cloud Bank in Troposphere */}
        <At x={330} y={-860}>
          <VolumetricCloud idPrefix="atm25-storm" scale={1.25} storm />
        </At>

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <radialGradient id="atm25-earth" cx="50%" cy="18%" r="72%">
              <stop offset="0" stopColor="#2AA6E0" />
              <stop offset="0.45" stopColor="#1465B0" />
              <stop offset="1" stopColor="#08244D" />
            </radialGradient>
            <filter height="240%" id="atm25-glow" width="240%" x="-70%" y="-70%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
            <linearGradient id="atm25-ozone" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#35D0FF" stopOpacity="0" />
              <stop offset="0.22" stopColor="#45E2FF" stopOpacity="0.9" />
              <stop offset="0.5" stopColor="#B8FBFF" stopOpacity="1" />
              <stop offset="0.78" stopColor="#45E2FF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#35D0FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="atm25-fuse" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.58" stopColor="#DCE8F2" />
              <stop offset="1" stopColor="#8AA5BA" />
            </linearGradient>
            <radialGradient id="atm25-balloon" cx="35%" cy="32%" r="68%">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.55" stopColor="#D7EAF5" />
              <stop offset="1" stopColor="#7DA2BA" />
            </radialGradient>
            <linearGradient id="atm25-gold-foil" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#FFE88A" />
              <stop offset="0.5" stopColor="#E6A935" />
              <stop offset="1" stopColor="#9C6616" />
            </linearGradient>
            <linearGradient id="atm25-solar-blue" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#2B7AC9" />
              <stop offset="1" stopColor="#123A70" />
            </linearGradient>
          </defs>

          {/* === 1. HOOK (y ≈ 0): DETAILED CURVED EARTH HORIZON WITH MOUNTAINS, OCEAN & RIM LIGHT === */}
          <ellipse cx="0" cy="1115" fill="#5CE1FF" filter="url(#atm25-glow)" opacity="0.82" rx="1480" ry="865" />
          <ellipse cx="0" cy="1135" fill="url(#atm25-earth)" rx="1450" ry="855" />
          {/* Sculpted sunlit continents + alpine mountain ranges along the horizon */}
          <path d="M-640 385 Q-320 265 -20 345 Q140 390 -180 495 Q-480 475 -640 385 Z" fill="#46A662" opacity="0.88" />
          <path d="M210 348 Q510 285 780 395 Q610 495 290 465 Z" fill="#3C9456" opacity="0.84" />
          {/* Snow-capped distant ridges hugging Earth's curvature */}
          <path d="M-430 338 L-360 282 L-305 316 L-240 272 L-175 322 Z" fill="#6F8A96" opacity="0.88" />
          <path d="M-385 302 L-360 282 L-336 300 Z M-264 292 L-240 272 L-214 294 Z" fill="#FFFFFF" opacity="0.9" />
          {/* Swirling horizon clouds & bright cyan-white atmospheric rim */}
          <ellipse cx="-80" cy="390" fill="#FFFFFF" opacity="0.34" rx="220" ry="18" />
          <ellipse cx="440" cy="365" fill="#FFFFFF" opacity="0.28" rx="180" ry="14" />
          <path d="M-1140 495 Q0 185 1140 495" fill="none" opacity="0.92" stroke="#C8F6FF" strokeWidth="7" />

          {/* === 2. TROPOSPHERE (y ≈ -1000): FORKED LIGHTNING & DETAILED TWIN-ENGINE JETLINER === */}
          <g transform="translate(0, -1000)">
            {/* Internal storm cloud lightning glow + forked bolt */}
            {lightningFlash > 0 ? (
              <g>
                <ellipse cx="330" cy="155" fill="#FFF7B3" filter="url(#atm25-glow)" opacity={lightningFlash * 0.7} rx="145" ry="52" />
                <path d="M325 182 L292 252 L332 252 L286 345 M312 252 L352 308" fill="none" opacity={lightningFlash} stroke="#FFF9C4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" />
              </g>
            ) : null}

            {/* Detailed 2.5D Commercial Jetliner flying right → left */}
            <g transform={`translate(${planeX}, -75)`}>
              {/* Soft dual engine contrails */}
              <line filter="url(#atm25-glow)" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="14" x1="95" x2="620" y1="14" y2="14" />
              <line stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="5" x1="85" x2="540" y1="14" y2="14" />
              {/* Far wing */}
              <path d="M-24 -12 L34 -72 L58 -72 L18 -10 Z" fill="#B5CCE0" stroke="#4D6C85" strokeWidth="2" />
              {/* Tail fin with blue airline livery */}
              <path d="M72 -12 L106 -64 L128 -64 L112 -8 Z" fill="#1F6FB8" stroke="#134575" strokeWidth="2" />
              {/* Sculpted Fuselage */}
              <path d="M-128 4 Q-105 -18 -20 -18 L98 -12 L122 -2 L100 14 L-88 18 Q-126 16 -128 4 Z" fill="url(#atm25-fuse)" stroke="#486680" strokeWidth="2.5" />
              {/* Cockpit windshield + cabin window row */}
              <path d="M-112 -2 Q-98 -12 -84 -10 L-86 -1 Z" fill="#1B3D5C" />
              {[-68, -52, -36, -20, -4, 12, 28, 44, 60].map((wx) => (
                <rect fill="#1E466B" height="6" key={wx} rx="2" width="8" x={wx} y="-6" />
              ))}
              {/* Near swept wing + turbofan engine */}
              <path d="M-22 10 L36 74 L62 74 L22 10 Z" fill="#DCE8F2" stroke="#486680" strokeWidth="2.5" />
              <rect fill="#68849C" height="16" rx="7" stroke="#364E63" strokeWidth="2" width="34" x="-6" y="24" />
            </g>
          </g>

          {/* === 3. STRATOSPHERE (y ≈ -2000): RIGGED WEATHER BALLOON, OZONE SHIELD & UV DEFLECTION === */}
          <g transform="translate(0, -2000)">
            {/* Multi-layer luminous curved Ozone Energy Shield */}
            <path d="M-1180 -40 Q0 -175 1180 -40" fill="none" filter="url(#atm25-glow)" stroke="#38D9FF" strokeWidth="34" />
            <path d="M-1180 -40 Q0 -175 1180 -40" fill="none" stroke="url(#atm25-ozone)" strokeWidth="11" />
            <path d="M-1180 -22 Q0 -155 1180 -22" fill="none" opacity="0.45" stroke="#8AF2FF" strokeDasharray="18 14" strokeWidth="3.5" />
            {/* O3 Molecule Badges embedded along the shield */}
            {[-420, 0, 420].map((ox) => (
              <g key={ox} transform={`translate(${ox}, ${-108 + Math.abs(ox) * 0.085})`}>
                <circle cx="-12" cy="4" fill="#5CE8FF" r="7" />
                <circle cx="0" cy="-6" fill="#B8FAFF" r="8" />
                <circle cx="12" cy="4" fill="#5CE8FF" r="7" />
              </g>
            ))}

            {/* Volumetric Purple UV Rays arriving & deflecting off Ozone Shield with shockwave rings */}
            {[-310, -70, 170].map((ux, i) => {
              const t = ((frame / 34) + i * 0.33) % 1;
              const hitY = -108 + Math.abs(ux) * 0.08;
              const incoming = t < 0.5;
              const p = incoming ? t * 2 : (t - 0.5) * 2;
              const px = incoming ? ux - 95 * (1 - p) : ux + 110 * p;
              const py = incoming ? hitY - 250 * (1 - p) : hitY - 230 * p;
              return (
                <g key={i}>
                  <line stroke="#C86BFF" strokeOpacity="0.42" strokeWidth="10" filter="url(#atm25-glow)" x1={ux - 95} x2={ux} y1={hitY - 250} y2={hitY} />
                  <line stroke="#E3A6FF" strokeDasharray="10 8" strokeWidth="4" x1={ux - 95} x2={ux} y1={hitY - 250} y2={hitY} />
                  <line stroke="#C86BFF" strokeDasharray="10 8" strokeOpacity="0.6" strokeWidth="4" x1={ux} x2={ux + 110} y1={hitY} y2={hitY - 230} />
                  <circle cx={px} cy={py} fill="#FFFFFF" r="8" />
                  <circle cx={px} cy={py} fill="#D57BFF" filter="url(#atm25-glow)" opacity="0.85" r="14" />
                  {/* Deflection shockwave ring on shield surface */}
                  <ellipse cx={ux} cy={hitY} fill="none" opacity={incoming ? 0.1 : 0.9 * (1 - p)} rx={14 + p * 38} ry={6 + p * 14} stroke="#A8FAFF" strokeWidth="3.5" />
                </g>
              );
            })}

            {/* Detailed High-Altitude Weather Balloon (Left side) */}
            <g transform={`translate(-460, ${95 + balloonIdle.y * 2.2}) rotate(${balloonIdle.rot})`}>
              {/* Pearlescent latex balloon envelope */}
              <path d="M0 12 C-42 -12 -68 -52 -68 -96 A68 68 0 1 1 68 -96 C68 -52 42 -12 0 12 Z" fill="url(#atm25-balloon)" stroke="#7EA4BD" strokeWidth="3" />
              <ellipse cx="-22" cy="-115" fill="#FFFFFF" opacity="0.65" rx="18" ry="30" transform="rotate(-18 -22 -115)" />
              {/* Orange recovery parachute + rigging lines */}
              <path d="M-18 48 Q0 28 18 48 Z" fill="#F27935" />
              <line stroke="#C2D8E6" strokeWidth="2" x1="0" x2="0" y1="12" y2="38" />
              <line stroke="#C2D8E6" strokeWidth="1.8" x1="-16" x2="-10" y1="48" y2="86" />
              <line stroke="#C2D8E6" strokeWidth="1.8" x1="16" x2="10" y1="48" y2="86" />
              {/* Telemetry Radiosonde payload box with blinking LED */}
              <rect fill="#F6C94E" height="30" rx="5" stroke="#85651A" strokeWidth="2.5" width="36" x="-18" y="86" />
              <circle cx="8" cy="96" fill="#FF3B3B" opacity={frame % 16 < 8 ? 1 : 0.25} r="3.5" />
            </g>
          </g>

          {/* === 4. MESOSPHERE (y ≈ -3000): PLASMA-CONE METEOROIDS + TRAILING SPARKS === */}
          <g transform="translate(0, -3000)">
            {[
              {sx: 560, sy: -330, ex: -10, ey: 165, phase: 0, s: 1.15},
              {sx: 840, sy: -170, ex: 260, ey: 255, phase: 0.35, s: 0.92},
              {sx: 320, sy: -380, ex: -180, ey: 80, phase: 0.68, s: 0.85},
            ].map((m, i) => {
              const t = ((frame / 54) + m.phase) % 1;
              const mx = interpolate(t, [0, 1], [m.sx, m.ex]);
              const my = interpolate(t, [0, 1], [m.sy, m.ey]);
              const fade = t < 0.72 ? 1 : (1 - t) / 0.28;
              return (
                <g key={i} opacity={fade} transform={`translate(${mx}, ${my}) scale(${m.s})`}>
                  {/* Outer fiery plasma wake */}
                  <polygon fill="#FF5A1F" filter="url(#atm25-glow)" opacity="0.65" points="-12,12 220,-195 190,-225" />
                  <polygon fill="#FFAE34" opacity="0.8" points="-6,6 155,-138 135,-158" />
                  <line stroke="#FFF9C4" strokeLinecap="round" strokeWidth="7" x1="0" x2="95" y1="0" y2="-84" />
                  {/* Incandescent Rocky Meteoroid Core */}
                  <polygon fill="#4F4543" points="-12,-4 -4,-13 10,-8 13,5 2,13 -10,8" stroke="#FFF4B8" strokeWidth="3" />
                  {/* Trailing glowing ash embers */}
                  {[1, 2, 3].map((ek) => (
                    <circle cx={42 * ek + Math.sin(frame + ek * 9) * 8} cy={-38 * ek + Math.cos(frame + ek * 7) * 6} fill="#FFD36B" key={ek} opacity={0.85 - ek * 0.22} r={4.5 - ek * 0.8} />
                  ))}
                </g>
              );
            })}
          </g>

          {/* === 5. THERMOSPHERE (y ≈ -4000): HIGH-DETAIL MULTI-MODULE ISS === */}
          <g transform={`translate(${issX}, -4025) rotate(-9) scale(1.25)`}>
            {/* Long structural integrated truss */}
            <rect fill="#B8CAD8" height="12" rx="4" stroke="#536B80" strokeWidth="2" width="320" x="-160" y="-6" />
            {/* Pressurized habitat modules (Destiny, Harmony, Zvezda, Cupola) */}
            <rect fill="#FFFFFF" height="28" rx="10" stroke="#5E788F" strokeWidth="2.5" width="94" x="-47" y="-14" />
            <rect fill="#DCE8F2" height="58" rx="9" stroke="#5E788F" strokeWidth="2" width="26" x="-13" y="-32" />
            <circle cx="0" cy="24" fill="#3B8AC4" r="8" stroke="#FFFFFF" strokeWidth="2" />
            {/* Thermal radiators (white panels near center) */}
            <rect fill="#EAF4FA" height="44" rx="3" stroke="#7A94A8" strokeWidth="1.5" width="16" x="-42" y="16" />
            <rect fill="#EAF4FA" height="44" rx="3" stroke="#7A94A8" strokeWidth="1.5" width="16" x="26" y="16" />
            {/* 8 Gridded Golden Photovoltaic Solar Array Wings */}
            {[-145, -110, -76, 52, 86, 120].map((wx, wi) => (
              <React.Fragment key={wi}>
                <rect fill="url(#atm25-gold-foil)" height="92" rx="3" stroke="#FFF0B0" strokeWidth="1.5" width="24" x={wx} y="-104" />
                <line stroke="#7A4C0E" strokeOpacity="0.45" strokeWidth="1.5" x1={wx + 12} x2={wx + 12} y1="-104" y2="-12" />
                <rect fill="url(#atm25-gold-foil)" height="92" rx="3" stroke="#FFF0B0" strokeWidth="1.5" width="24" x={wx} y="12" />
                <line stroke="#7A4C0E" strokeOpacity="0.45" strokeWidth="1.5" x1={wx + 12} x2={wx + 12} y1="12" y2="104" />
              </React.Fragment>
            ))}
          </g>

          {/* === 6. EXOSPHERE (y ≈ -5000): HIGH-DETAIL GOLD-FOIL COMMUNICATIONS SATELLITE === */}
          <g transform={`translate(285, ${-5005 + satIdle.y * 2}) rotate(${11 + satIdle.rot}) scale(1.22)`}>
            {/* Twin gridded deep-blue solar wings */}
            <rect fill="url(#atm25-solar-blue)" height="54" rx="5" stroke="#8CD2FF" strokeWidth="2.5" width="154" x="-204" y="-27" />
            <rect fill="url(#atm25-solar-blue)" height="54" rx="5" stroke="#8CD2FF" strokeWidth="2.5" width="154" x="50" y="-27" />
            {[-165, -126, -88, 88, 126, 165].map((gx) => (
              <line key={gx} stroke="#8CD2FF" strokeOpacity="0.45" strokeWidth="1.8" x1={gx} x2={gx} y1="-27" y2="27" />
            ))}
            {/* Octagonal gold Kapton-foil spacecraft bus */}
            <polygon fill="url(#atm25-gold-foil)" points="-32,-42 32,-42 46,-26 46,26 32,42 -32,42 -46,26 -46,-26" stroke="#FFF2B8" strokeWidth="2.5" />
            <rect fill="#2A3E59" height="24" rx="4" width="38" x="-19" y="-12" />
            {/* High-gain parabolic dish + feed horn + pulsing cyan telemetry waves */}
            <path d="M-32 42 Q0 76 32 42 Z" fill="#E6F2FA" stroke="#7A97B0" strokeWidth="2.5" />
            <line stroke="#FFFFFF" strokeWidth="3" x1="0" x2="0" y1="56" y2="74" />
            <circle cx="0" cy="76" fill="#6CE8FF" r="4.5" />
            {[1, 2, 3].map((w) => (
              <path
                d={`M${-24 * w} ${78 + w * 18} Q0 ${92 + w * 24} ${24 * w} ${78 + w * 18}`}
                fill="none"
                key={w}
                opacity={0.25 + Math.sin(frame / 7 - w) * 0.45}
                stroke="#6CE8FF"
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            ))}
          </g>
        </svg>
      </Layer>

      {/* Foreground plane (z = -280): Faster wind-drifting blurred foreground clouds */}
      <Layer blur opacity={1 - finaleP} z={-280}>
        <At x={-920 + windFg} y={-870}>
          <VolumetricCloud idPrefix="atm25-fg1" scale={0.9} />
        </At>
        <At x={160 + windFg * 0.85} y={-1140}>
          <VolumetricCloud idPrefix="atm25-fg2" scale={0.95} />
        </At>
      </Layer>

      {/* Camera-anchored Callout for Ozone Shield & ISS to tie HUD directly to 2.5D objects */}
      <Callout anchor={{x: 0, y: -2108, z: 0}} color="#45E2FF" dx={-245} dy={-115} fontFamily={font} progress={window01(frame, cue('strato') + 14, cue('meso') - 34, 18, 14)}>
        ওজোন স্তর (O₃) — UV রশ্মি প্রতিফলিত করে
      </Callout>

      {/* Screen-space overlays: Speed streaks, Sleek Glass Cards, -90°C Badge, Altitude Meter & Finale */}
      <ScreenLayer>
        {streakAlpha > 0.02 ? (
          <svg height="1080" style={{inset: 0, opacity: streakAlpha * 0.36, pointerEvents: 'none', position: 'absolute'}} viewBox="0 0 1920 1080" width="1920">
            {[160, 420, 740, 1180, 1480, 1740].map((sx, i) => {
              const y = ((frame * 52 + i * 190) % 1300) - 200;
              return <line key={i} stroke="#D8F4FF" strokeLinecap="round" strokeWidth="3" x1={sx} x2={sx} y1={y} y2={y + 170} />;
            })}
          </svg>
        ) : null}

        {/* Scene 1 Hook Center Card */}
        <LayerGlassCard
          accent="#5CE1FF"
          badge="MUSE 2.5D SHORT · ৬০ সেকেন্ডে মহাকাশ যাত্রা"
          font={font}
          icon={
            <svg height="40" viewBox="0 0 40 40" width="40">
              <circle cx="20" cy="20" fill="#2CA6E0" r="15" stroke="#99F0FF" strokeWidth="2" />
              <path d="M12 16 Q18 11 24 15 Q28 20 22 25 Q16 26 12 16 Z" fill="#46B86C" />
            </svg>
          }
          opacity={window01(frame, 8, cue('tropo') - 26, 20, 16)}
          side="center"
          sub="মাটি থেকে মহাকাশ পর্যন্ত পৃথিবীকে ঘিরে থাকা ৫টি অদৃশ্য চাদর"
          title="পৃথিবী থেকে মহাকাশ: ৫টি স্তর"
        />

        {/* Scene 2 Troposphere Card */}
        <LayerGlassCard
          accent="#6AD7FF"
          badge="স্তর ১ · ০ – ১২ কিমি"
          font={font}
          icon={
            <svg height="38" viewBox="0 0 44 38" width="44">
              <ellipse cx="22" cy="25" fill="#DFF4FF" rx="15" ry="7" />
              <circle cx="17" cy="18" fill="#FFFFFF" r="8" />
              <circle cx="26" cy="19" fill="#FFFFFF" r="7" />
            </svg>
          }
          opacity={window01(frame, cue('tropo') + 6, cue('strato') - 28, 18, 14)}
          side="left"
          sub="শ্বাস-প্রশ্বাস, মেঘ-বৃষ্টি ও যাত্রীবাহী বিমানের স্তর"
          title="১. ট্রপোস্ফিয়ার (০–১২ কিমি)"
        />

        {/* Scene 3 Stratosphere Card */}
        <LayerGlassCard
          accent="#45E2FF"
          badge="স্তর ২ · ১২ – ৫০ কিমি"
          font={font}
          icon={
            <svg height="38" viewBox="0 0 38 38" width="38">
              <path d="M19 4 L32 10 V19 C32 27 26 32 19 35 C12 32 6 27 6 19 V10 Z" fill="#45E2FF" fillOpacity="0.28" stroke="#7AF0FF" strokeWidth="2.5" />
            </svg>
          }
          opacity={window01(frame, cue('strato') + 6, cue('meso') - 28, 18, 14)}
          side="right"
          sub="ওজোন স্তর সূর্যের ক্ষতিকর UV রশ্মি আটকে প্রাণ বাঁচায়"
          title="২. স্ট্র্যাটোস্ফিয়ার (১২–৫০ কিমি)"
        />

        {/* Scene 4 Mesosphere Card + -90°C Badge */}
        <LayerGlassCard
          accent="#FF9442"
          badge="স্তর ৩ · ৫০ – ৮০ কিমি"
          font={font}
          icon={
            <svg height="38" viewBox="0 0 38 38" width="38">
              <line stroke="#FF9442" strokeLinecap="round" strokeWidth="4" x1="32" x2="12" y1="6" y2="26" />
              <circle cx="12" cy="26" fill="#FFF3B0" r="6" />
            </svg>
          }
          opacity={window01(frame, cue('meso') + 6, cue('thermo') - 28, 18, 14)}
          side="left"
          sub="বায়ুমণ্ডলের শীতলতম স্থান; উল্কাপিণ্ড এখানেই পুড়ে ছাই হয়"
          title="৩. মেসোস্ফিয়ার (৫০–৮০ কিমি)"
        />
        {window01(frame, cue('meso') + 10, cue('thermo') - 28, 16, 14) > 0.02 ? (
          <div
            style={{
              backdropFilter: 'blur(12px)',
              background: 'rgba(12, 30, 58, 0.84)',
              border: '1.5px solid #7BD8FF',
              borderRadius: 16,
              color: '#C2F0FF',
              fontFamily: font,
              fontSize: 30,
              opacity: window01(frame, cue('meso') + 10, cue('thermo') - 28, 16, 14),
              padding: '12px 26px',
              position: 'absolute',
              right: 126,
              top: 42,
            }}
          >
            তাপমাত্রা: −90°C (শীতলতম)
          </div>
        ) : null}

        {/* Scene 5 Thermosphere Card */}
        <LayerGlassCard
          accent="#38E8A5"
          badge="স্তর ৪ · ৮০ – ৭০০ কিমি"
          font={font}
          icon={
            <svg height="38" viewBox="0 0 42 38" width="42">
              <path d="M4 26 Q14 8 22 20 T 38 12" fill="none" stroke="#38E8A5" strokeLinecap="round" strokeWidth="4" />
              <path d="M6 30 Q16 14 24 24 T 38 18" fill="none" opacity="0.6" stroke="#9B6BFF" strokeLinecap="round" strokeWidth="3" />
            </svg>
          }
          opacity={window01(frame, cue('thermo') + 6, cue('exo') - 28, 18, 14)}
          side="right"
          sub="মেরুজ্যোতি (Aurora) ও আন্তর্জাতিক মহাকাশ স্টেশনের (ISS) কক্ষপথ"
          title="৪. থার্মোস্ফিয়ার (৮০–৭০০ কিমি)"
        />

        {/* Scene 6 Exosphere Card */}
        <LayerGlassCard
          accent="#A88CFF"
          badge="স্তর ৫ · ৭০০ – ১০,০০০ কিমি"
          font={font}
          icon={
            <svg height="38" viewBox="0 0 42 38" width="42">
              <rect fill="#3B8CD9" height="10" rx="2" width="12" x="2" y="14" />
              <rect fill="#3B8CD9" height="10" rx="2" width="12" x="28" y="14" />
              <rect fill="#F6C94E" height="14" rx="3" width="12" x="15" y="12" />
            </svg>
          }
          opacity={window01(frame, cue('exo') + 6, cue('finale') - 6, 18, 14)}
          side="left"
          sub="অসীম মহাকাশের শুরু এবং স্যাটেলাইট প্রদক্ষিণের অঞ্চল"
          title="৫. এক্সোস্ফিয়ার (৭০০–১০,০০০ কিমি)"
        />

        {/* === FINALE ZOOM-OUT OVERVIEW (0:53.5 – 1:00) === */}
        {finaleP > 0.01 ? (
          <div style={{inset: 0, opacity: finaleP, position: 'absolute'}}>
            <svg height="1080" style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width="1920">
              <defs>
                <radialGradient id="atm25-fin-earth" cx="50%" cy="20%" r="70%">
                  <stop offset="0" stopColor="#4BC8FA" />
                  <stop offset="0.55" stopColor="#1868B5" />
                  <stop offset="1" stopColor="#082348" />
                </radialGradient>
                <filter height="200%" id="atm25-fin-glow" width="200%" x="-50%" y="-50%">
                  <feGaussianBlur stdDeviation="20" />
                </filter>
              </defs>
              {[940, 810, 680, 550, 420].map((r, i) => (
                <circle
                  cx="960"
                  cy="1260"
                  fill="none"
                  key={r}
                  stroke={['#A88CFF', '#38E8A5', '#FF9442', '#45E2FF', '#6AD7FF'][i]}
                  strokeOpacity={0.34 + i * 0.09}
                  strokeWidth="3.5"
                  r={r}
                />
              ))}
              <circle cx="960" cy="1260" fill="#5CE1FF" filter="url(#atm25-fin-glow)" opacity="0.65" r="325" />
              <circle cx="960" cy="1260" fill="url(#atm25-fin-earth)" r="310" />
              <path d="M820 1005 Q920 960 1040 1010 Q990 1065 860 1055 Z" fill="#46A662" opacity="0.82" />
            </svg>

            <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 44, left: 0, position: 'absolute', right: 0, textAlign: 'center', top: 44}}>
              বায়ুমণ্ডলের ৫টি স্তর — এক নজরে
            </div>

            <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 18, left: 0, position: 'absolute', right: 0, top: 136}}>
              {[
                {label: '৫. এক্সোস্ফিয়ার (৭০০–১০,০০০ কিমি) · স্যাটেলাইট ও মহাকাশ', color: '#A88CFF'},
                {label: '৪. থার্মোস্ফিয়ার (৮০–৭০০ কিমি) · অরোরা ও ISS', color: '#38E8A5'},
                {label: '৩. মেসোস্ফিয়ার (৫০–৮০ কিমি) · উল্কা ও −90°C', color: '#FF9442'},
                {label: '২. স্ট্র্যাটোস্ফিয়ার (১২–৫০ কিমি) · ওজোন স্তর (UV শিল্ড)', color: '#45E2FF'},
                {label: '১. ট্রপোস্ফিয়ার (০–১২ কিমি) · মেঘ, বৃষ্টি ও বিমান', color: '#6AD7FF'},
              ].map((item, idx) => (
                <div
                  key={item.label}
                  style={{
                    backdropFilter: 'blur(12px)',
                    background: 'rgba(10, 22, 44, 0.8)',
                    border: `1.5px solid ${item.color}`,
                    borderRadius: 16,
                    color: '#FFFFFF',
                    fontFamily: font,
                    fontSize: 27,
                    padding: '13px 34px',
                    textAlign: 'center',
                    transform: `translateY(${(1 - finaleP) * (20 + idx * 8)}px)`,
                    width: 840 - idx * 34,
                  }}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Top-left persistent altitude HUD */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 18, 36, 0.72)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 14,
            left: 48,
            opacity: window01(frame, cue('tropo') - 6, cue('finale') + 4, 16, 16),
            padding: '10px 22px',
            position: 'absolute',
            top: 34,
          }}
        >
          <div style={{color: '#5CE1FF', fontFamily: font, fontSize: 18}}>বায়ুমণ্ডলের স্তরসমূহ · 2.5D</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 26}}>উচ্চতা: {altKm.toLocaleString()} কিমি</div>
        </div>

        {/* Right-edge Vertical 5-Layer Stepper */}
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 18, 36, 0.74)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 999,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            opacity: 1 - finaleP,
            padding: '18px 12px',
            position: 'absolute',
            right: 36,
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          {['৫', '৪', '৩', '২', '১'].map((num, idx) => {
            const layerIdx = 4 - idx;
            const isActive = layerIdx === activeLayer;
            return (
              <div
                key={num}
                style={{
                  alignItems: 'center',
                  background: isActive ? '#5CE1FF' : 'rgba(255,255,255,0.14)',
                  borderRadius: '50%',
                  color: isActive ? '#061529' : '#D5E7F5',
                  display: 'flex',
                  fontFamily: font,
                  fontSize: 20,
                  height: 36,
                  justifyContent: 'center',
                  width: 36,
                }}
              >
                {num}
              </div>
            );
          })}
        </div>

        <CinemaGrade grain={0.035} vignette={0.32} warmBloom={0.08} />
      </ScreenLayer>
    </Stage>
  );
};
