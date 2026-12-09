import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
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
 * 15-second realistic daytime 2.5D educational demo: জলচক্র (Water Cycle).
 * Built with src/kit25d/ following .claude/skills/muse-25d-explainer/SKILL.md.
 *
 * Depth planes:
 *  z = 1600  Sunlit daytime sky, glowing sun + warm god-rays, distant hazy alpine peaks
 *  z = 900   Mid blue-green mountain range, drifting clouds, sunlit valley mist
 *  z = 420   Lush green foothills & layered pine forest
 *  z = 0     Hero turquoise sea with sun shimmer, realistic serrated granite peak
 *            with crags & snow ridges, cascading river, volumetric clouds & rain
 *  z = -340  Out-of-focus foreground lakeside reeds
 */
const CUES = {
  intro: 0.3,
  evap: 1.2,
  pushCloud: 3.6,
  condense: 4.5,
  panRain: 7.4,
  rain: 8.1,
  runoff: 9.8,
  pullBack: 11.4,
  summary: 12.5,
  end: 14.8,
};

const C = {
  skyTop: '#16619C',
  skyMid: '#3C94CC',
  skyLow: '#A8DBF0',
  skyHorizon: '#E4F2F5',
  sunCore: '#FFFDF0',
  sun: '#FFE07A',
  peakFar: '#6C97B8',
  peakFarShade: '#527C9E',
  peakMid: '#4A7F8A',
  peakMidShade: '#34616E',
  hill: '#3E8B63',
  pineDark: '#1C5440',
  pineLit: '#2E7855',
  rockLit: '#8E9CA3',
  rockMid: '#687C87',
  rockShade: '#344B5C',
  rockDeep: '#223544',
  snowLit: '#FFFFFF',
  snowMid: '#E6F3FA',
  snowShade: '#9BC0D9',
  seaTop: '#1A9AD4',
  seaMid: '#0F74A8',
  seaDeep: '#094D78',
  vapor: '#E2FAFF',
  rain: '#4CC6F5',
  river: '#38B6EB',
  gold: '#F5C443',
};

/** Multi-puff volumetric 2.5D daytime cloud with bright sunlit top and cool shadow base. */
const VolumetricCloud: React.FC<{darkness: number; scale?: number; idPrefix: string}> = ({darkness, scale = 1, idPrefix}) => {
  const topColor = darkness > 0.45 ? '#DCE6EC' : '#FFFFFF';
  const midColor = darkness > 0.45 ? '#9EB4C2' : '#E3EFF5';
  const bellyColor = darkness > 0.45 ? '#5E788A' : '#A9C3D4';
  return (
    <svg height={230 * scale} style={{overflow: 'visible'}} viewBox="0 0 460 230" width={460 * scale}>
      <defs>
        <SvgLit base={topColor} id={`${idPrefix}-top`} strength={0.75} />
        <SvgLit base={midColor} id={`${idPrefix}-mid`} strength={0.85} />
        <linearGradient id={`${idPrefix}-belly`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={midColor} />
          <stop offset="1" stopColor={bellyColor} />
        </linearGradient>
      </defs>
      <ellipse cx="230" cy="166" fill={`url(#${idPrefix}-belly)`} rx="188" ry="34" />
      <ellipse cx="122" cy="146" fill={`url(#${idPrefix}-mid)`} rx="84" ry="44" />
      <ellipse cx="342" cy="148" fill={`url(#${idPrefix}-mid)`} rx="78" ry="42" />
      <ellipse cx="164" cy="116" fill={`url(#${idPrefix}-top)`} rx="78" ry="52" />
      <ellipse cx="246" cy="96" fill={`url(#${idPrefix}-top)`} rx="98" ry="68" />
      <ellipse cx="322" cy="120" fill={`url(#${idPrefix}-top)`} rx="68" ry="46" />
      <path d="M108 110 Q168 62 246 42 Q288 38 318 64" fill="none" opacity={0.7 - darkness * 0.25} stroke="#FFFFFF" strokeLinecap="round" strokeWidth="6" />
    </svg>
  );
};

/** Multi-tiered evergreen tree for realistic foothill depth. */
const PineTree: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect fill="#473428" height="22" width="7" x="-3.5" y="-12" />
    <polygon fill={C.pineLit} points="0,-105 -22,-58 22,-58" />
    <polygon fill={C.pineDark} points="0,-105 0,-58 22,-58" opacity="0.55" />
    <polygon fill={C.pineLit} points="0,-78 -30,-30 30,-30" />
    <polygon fill={C.pineDark} points="0,-78 0,-30 30,-30" opacity="0.58" />
    <polygon fill={C.pineLit} points="0,-52 -38,-6 38,-6" />
    <polygon fill={C.pineDark} points="0,-52 0,-6 38,-6" opacity="0.62" />
  </g>
);

export const WaterCycle25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 20, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('pushCloud'), cam: {x: -30, y: 25, dolly: 55}},
    {frame: cue('pushCloud') + 54, cam: {x: 105, y: -150, dolly: 400, roll: -1.2}},
    {frame: cue('panRain'), cam: {x: 120, y: -150, dolly: 410, roll: -1.0}},
    {frame: cue('panRain') + 48, cam: {x: 235, y: 18, dolly: 455, roll: 0.8}},
    {frame: cue('pullBack'), cam: {x: 225, y: 22, dolly: 445, roll: 0.7}},
    {frame: cue('pullBack') + 54, cam: {x: 0, y: 15, dolly: 45, roll: 0}},
    {frame: cue('end'), cam: {dolly: 65}},
  ]);

  const cloudFloat = idle(frame, 2, 0.85, 120);
  // Full Left → Right solar arc across the sky over 15s (450 frames)
  const sunT = interpolate(frame, [0, 450], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sunX = interpolate(sunT, [0, 1], [-1720, 1480]);
  const sunY = -720 - Math.sin(sunT * Math.PI) * 280;
  // Sunbeams & ocean reflection dynamically pivot with the sun's horizontal position
  const beamLean = interpolate(sunT, [0, 1], [620, -540]);
  const waterSunX = interpolate(sunT, [0, 1], [-680, -140]);
  // Wind-driven multi-depth clouds drifting left → right across the sky
  const farCloud1X = -1150 + frame * 3.1;
  const farCloud2X = -220 + frame * 2.2;
  const heroCloudDrift = frame * 0.35;
  const waveShift = Math.sin(frame / 18) * 14;
  const condenseP = prog(frame, cue('condense'), 42);
  const rainActive = window01(frame, cue('rain'), cue('end') + 20, 18, 20);
  const evapActive = window01(frame, cue('evap'), cue('end') + 20, 22, 20);
  const runoffP = prog(frame, cue('runoff'), 44);
  const runoffActive = window01(frame, cue('runoff'), cue('end') + 20, 20, 20);
  const activeStage = frame < cue('pushCloud') ? 0 : frame < cue('panRain') ? 1 : frame < cue('runoff') ? 2 : 3;

  return (
    <Stage background={`linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 46%, ${C.skyLow} 78%, ${C.skyHorizon} 100%)`} camera={camera}>
      {/* Far plane (z = 1600): Daytime sun, warm sunbeams & serrated distant alpine range */}
      <Layer z={1600}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="wc25-ray" x1="0" x2="0.4" y1="0" y2="1">
              <stop offset="0" stopColor="#FFF6C9" stopOpacity="0.34" />
              <stop offset="0.65" stopColor="#FFF6C9" stopOpacity="0.1" />
              <stop offset="1" stopColor="#FFF6C9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wc25-far-mt" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#8DB6D4" />
              <stop offset="1" stopColor={C.peakFar} />
            </linearGradient>
          </defs>
          {/* Warm volumetric sunbeams dynamically pivoting with the Left → Right sun */}
          <polygon fill="url(#wc25-ray)" points={`${sunX - 110},${sunY + 20} ${sunX + 110},${sunY + 20} ${sunX + beamLean + 340},780 ${sunX + beamLean - 240},780`} />
          <polygon fill="url(#wc25-ray)" opacity="0.65" points={`${sunX - 40},${sunY + 20} ${sunX + 140},${sunY + 20} ${sunX + beamLean + 720},780 ${sunX + beamLean + 180},780`} />

          {/* Distant serrated alpine silhouette (light + shadow facets) */}
          <path
            d="M-3200 320 L-2720 60 L-2480 -120 L-2280 -230 L-2040 -80 L-1860 -150 L-1520 120 L-1160 -90 L-880 -260 L-680 -195 L-420 -310 L-160 -110 L180 110 L560 -120 L920 -290 L1240 -390 L1520 -180 L1860 -260 L2240 60 L2680 -160 L3200 -40 L3200 1700 L-3200 1700 Z"
            fill="url(#wc25-far-mt)"
          />
          {/* Subtle shadow faces on distant peaks */}
          <path d="M-2280 -230 L-2040 -80 L-1980 280 L-2240 280 Z" fill={C.peakFarShade} opacity="0.45" />
          <path d="M-880 -260 L-680 -195 L-560 280 L-840 280 Z" fill={C.peakFarShade} opacity="0.4" />
          <path d="M-420 -310 L-160 -110 L-40 280 L-380 280 Z" fill={C.peakFarShade} opacity="0.45" />
          <path d="M1240 -390 L1520 -180 L1660 280 L1260 280 Z" fill={C.peakFarShade} opacity="0.45" />
          {/* Distant hazy snowcaps */}
          <path d="M-495 -250 L-420 -310 L-345 -245 L-385 -225 L-425 -252 L-462 -228 Z" fill="#EEF7FC" opacity="0.72" />
          <path d="M1155 -325 L1240 -390 L1320 -322 L1275 -302 L1238 -332 L1192 -306 Z" fill="#EEF7FC" opacity="0.75" />
        </svg>

        {/* Slowly arcing Sun halo & core */}
        <At x={sunX} y={sunY}>
          <div
            style={{
              background: 'radial-gradient(circle, rgba(255,250,214,.92) 0%, rgba(255,224,122,.4) 32%, transparent 70%)',
              borderRadius: '50%',
              height: 880,
              transform: `scale(${1 + Math.sin(frame / 26) * 0.035})`,
              width: 880,
            }}
          />
        </At>
        <At x={sunX} y={sunY}>
          <div style={{background: `radial-gradient(circle at 36% 34%, ${C.sunCore}, ${C.sun} 60%, #F2B53A)`, borderRadius: '50%', height: 225, width: 225}} />
        </At>
      </Layer>

      {/* Midground (z = 900): Sculpted ridges, multiple wind-drifting clouds & sunlit valley mist */}
      <Layer z={900}>
        <At x={farCloud1X} y={-560 + Math.sin(frame / 50) * 10}>
          <div style={{opacity: 0.78}}>
            <VolumetricCloud darkness={0.05} idPrefix="wc25-far-cloud" scale={0.78} />
          </div>
        </At>
        <At x={farCloud2X} y={-440 + Math.cos(frame / 56) * 8}>
          <div style={{opacity: 0.62}}>
            <VolumetricCloud darkness={0.08} idPrefix="wc25-far-cloud2" scale={0.58} />
          </div>
        </At>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="wc25-mid-mt" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5C949C" />
              <stop offset="1" stopColor={C.peakMid} />
            </linearGradient>
            <linearGradient id="wc25-mist" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#EBF8FC" stopOpacity="0" />
              <stop offset="0.52" stopColor="#EBF8FC" stopOpacity="0.42" />
              <stop offset="1" stopColor="#EBF8FC" stopOpacity="0" />
            </linearGradient>
            <filter height="200%" id="wc25-mist-blur" width="120%" x="-10%" y="-50%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          {/* Midground jagged mountain ridge */}
          <path
            d="M-2500 390 L-2040 165 L-1720 65 L-1480 120 L-1160 220 L-880 140 L-620 260 L-240 175 L120 265 L480 135 L860 15 L1180 -145 L1420 -240 L1760 -40 L2120 120 L2500 260 L2500 1600 L-2500 1600 Z"
            fill="url(#wc25-mid-mt)"
          />
          {/* Shaded eastern facets of midground ridges */}
          <path d="M-1720 65 L-1480 120 L-1340 420 L-1680 420 Z" fill={C.peakMidShade} opacity="0.5" />
          <path d="M1420 -240 L1760 -40 L1940 420 L1440 420 Z" fill={C.peakMidShade} opacity="0.55" />
          {/* Soft organic sunlit valley mist (blurred ellipses, no hard band edges) */}
          <g filter="url(#wc25-mist-blur)">
            <ellipse cx={-920 + Math.sin(frame / 45) * 35} cy="255" fill="url(#wc25-mist)" rx="860" ry="110" />
            <ellipse cx={220 - Math.sin(frame / 52) * 30} cy="275" fill="url(#wc25-mist)" rx="920" ry="120" />
            <ellipse cx={1280 + Math.sin(frame / 48) * 28} cy="245" fill="url(#wc25-mist)" rx="760" ry="105" />
          </g>
        </svg>
      </Layer>

      {/* Support plane (z = 420): Lush sunlit foothills & layered evergreen forest */}
      <Layer z={420}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hill} id="wc25-valley" />
          </defs>
          <path d="M-2000 385 Q-950 235 -80 355 T 1800 245 L1800 1400 L-2000 1400 Z" fill="url(#wc25-valley)" />
          {[
            [-810, 318, 0.92],
            [-755, 322, 0.78],
            [-690, 312, 1.05],
            [-625, 320, 0.84],
            [-565, 326, 0.72],
            [-145, 345, 0.9],
            [-95, 342, 0.72],
            [810, 295, 1.12],
            [875, 290, 0.88],
            [935, 298, 1.02],
          ].map(([tx, ty, ts], i) => (
            <PineTree key={i} scale={ts} x={tx} y={ty} />
          ))}
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Sunlit Sea, Realistic Alpine Mountain, Clouds & Flows */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.28} width={960} x={380} y={332} />

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="wc25-sea-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={C.seaTop} />
              <stop offset="0.35" stopColor={C.seaMid} />
              <stop offset="1" stopColor={C.seaDeep} />
            </linearGradient>
            <linearGradient id="wc25-rock-lit" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#A9B7BE" />
              <stop offset="0.5" stopColor={C.rockLit} />
              <stop offset="1" stopColor={C.rockMid} />
            </linearGradient>
            <linearGradient id="wc25-rock-shade" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#435E70" />
              <stop offset="0.55" stopColor={C.rockShade} />
              <stop offset="1" stopColor={C.rockDeep} />
            </linearGradient>
            <linearGradient id="wc25-snow-lit" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor={C.snowLit} />
              <stop offset="1" stopColor={C.snowMid} />
            </linearGradient>
            <linearGradient id="wc25-river-grad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#9CEEFF" />
              <stop offset="1" stopColor={C.river} />
            </linearGradient>
            <radialGradient id="wc25-sun-water-glow" cx="50%" cy="20%" r="55%">
              <stop offset="0" stopColor="#FFF5BE" stopOpacity="0.45" />
              <stop offset="0.55" stopColor="#9CE9FA" stopOpacity="0.16" />
              <stop offset="1" stopColor="#1A9AD4" stopOpacity="0" />
            </radialGradient>
            <filter height="240%" id="wc25-soft-shadow" width="240%" x="-70%" y="-70%">
              <feGaussianBlur stdDeviation="20" />
            </filter>
          </defs>

          {/* Sunlit Ocean basin */}
          <path d="M-1300 286 Q-620 264 55 298 L260 335 L260 920 L-1300 920 Z" fill="url(#wc25-sea-grad)" />

          {/* Soft golden sunlight bloom + organic wavy water specular glints tracking the moving sun */}
          <ellipse cx={waterSunX} cy="340" fill="url(#wc25-sun-water-glow)" rx="290" ry="95" />
          {[0, 1, 2, 3, 4, 5].map((row) => {
            const swayX = Math.sin((frame + row * 11) / 14) * 14;
            const halfW = 86 - row * 11 + Math.sin((frame + row * 9) / 11) * 10;
            const y = 296 + row * 22;
            return (
              <path
                d={`M${waterSunX - halfW + swayX} ${y} Q${waterSunX + swayX} ${y - 4} ${waterSunX + halfW + swayX} ${y}`}
                fill="none"
                key={row}
                opacity={0.55 - row * 0.075}
                stroke="#FFF7CC"
                strokeLinecap="round"
                strokeWidth={5.5 - row * 0.55}
              />
            );
          })}

          {/* Gentle animated sea wave crests */}
          <path
            d={`M${-860 + waveShift} 352 Q${-740 + waveShift} 338 ${-620 + waveShift} 352 T${-380 + waveShift} 352 T${-140 + waveShift} 352`}
            fill="none"
            opacity="0.52"
            stroke="#C7F3FC"
            strokeLinecap="round"
            strokeWidth="5"
          />
          <path
            d={`M${-680 - waveShift} 414 Q${-560 - waveShift} 402 ${-440 - waveShift} 414 T${-200 - waveShift} 414`}
            fill="none"
            opacity="0.34"
            stroke="#DFF9FE"
            strokeLinecap="round"
            strokeWidth="4"
          />

          {/* Shoreline foam */}
          <path d="M-55 308 Q5 298 68 308" fill="none" opacity="0.72" stroke="#EDFBFD" strokeLinecap="round" strokeWidth="8" />

          {/* === REALISTIC SCULPTED ALPINE MOUNTAIN (Serrated Ridgelines, Crags, Snow Ridges) === */}
          {/* 1. Secondary rocky shoulder on the left */}
          <path d="M-95 340 L25 180 L95 112 L152 62 L212 96 L278 165 L195 395 Z" fill={C.rockMid} />
          <path d="M152 62 L212 96 L245 190 L165 250 L142 145 Z" fill={C.rockShade} opacity="0.58" />

          {/* 2. Main sunlit granite mountain mass (organic jagged ridgeline) */}
          <path
            d="M-30 355 L85 210 L170 95 L238 18 L284 -42 L344 -92 L392 -148 L446 -192 L498 -132 L548 -78 L612 -18 L685 78 L775 182 L890 278 L1100 390 L1100 920 L-30 920 Z"
            fill="url(#wc25-rock-lit)"
          />

          {/* 3. Main eastern shadow mass separated by an organic jagged central ridge */}
          <path
            d="M446 -192 L434 -120 L462 -46 L444 38 L478 128 L452 240 L488 380 L460 920 L1100 920 L1100 390 L890 278 L775 182 L685 78 L612 -18 L548 -78 L498 -132 Z"
            fill="url(#wc25-rock-shade)"
          />

          {/* 4. Secondary sunlit ridge buttresses & rock gullies on the left face */}
          <path d="M284 -42 L338 18 L286 115 L230 190 L170 285 L125 265 L205 140 L248 45 Z" fill={C.rockShade} opacity="0.34" />
          <path d="M392 -148 L368 -68 L398 15 L345 128 L315 245 L355 245 L418 82 L434 -42 Z" fill={C.rockShade} opacity="0.24" />
          {/* Lit granite catchlights on rocky spurs */}
          <path d="M170 95 L238 18 L248 48 L195 128 Z" fill="#C4D2D8" opacity="0.45" />
          <path d="M344 -92 L392 -148 L382 -82 L336 -38 Z" fill="#C9D7DD" opacity="0.45" />

          {/* 5. Secondary lit rocky spur on the shaded right flank */}
          <path d="M548 -78 L612 -18 L585 88 L525 42 Z" fill={C.rockMid} opacity="0.48" />
          <path d="M685 78 L775 182 L718 255 L645 152 Z" fill={C.rockMid} opacity="0.36" />

          {/* 6. Realistic Alpine Snowpack clinging to ridges & glacial gullies */}
          {/* Sunlit left snow ridges */}
          <path
            d="M328 -80 L392 -148 L446 -192 L434 -120 L452 -64 L412 -88 L378 -42 L364 -74 L322 -36 L340 -68 Z"
            fill="url(#wc25-snow-lit)"
          />
          {/* Secondary snow pocket on upper left shoulder */}
          <path d="M254 -8 L284 -42 L318 -14 L295 2 L276 -12 Z" fill={C.snowMid} opacity="0.9" />
          {/* Cool glacier-blue shaded snow on right ridge */}
          <path
            d="M446 -192 L498 -132 L548 -78 L516 -52 L486 -82 L462 -46 L434 -120 Z"
            fill={C.snowShade}
          />
          <path d="M548 -78 L582 -42 L560 -28 L536 -54 Z" fill={C.snowShade} opacity="0.82" />

          {/* 7. Soft Gaussian-blurred cloud shadow cast onto upper mountain + sunlit western rim light */}
          <ellipse cx="325" cy={-38 + cloudFloat.y * 0.35} fill="#0F2C3D" filter="url(#wc25-soft-shadow)" opacity={0.22 + condenseP * 0.16} rx="165" ry="30" />
          <path
            d="M85 210 L170 95 L238 18 L284 -42 L344 -92 L392 -148 L446 -192"
            fill="none"
            opacity="0.52"
            stroke="#E8F6FC"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.5"
          />

          {/* 8. Foothill grassy scree & pine trees grounding the mountain base */}
          <path d="M545 270 Q690 210 885 280 L1080 390 L1080 460 L545 460 Z" fill="#327A54" opacity="0.72" />
          <PineTree scale={0.78} x={665} y={248} />
          <PineTree scale={0.96} x={720} y={272} />
          <PineTree scale={0.72} x={772} y={286} />
          <PineTree scale={0.85} x={825} y={302} />

          {/* 9. Mountain stream carving down the gully to the sea */}
          <path
            d="M424 -42 Q332 68 250 155 T 38 302"
            fill="none"
            opacity={0.42 + 0.58 * runoffP}
            stroke="url(#wc25-river-grad)"
            strokeLinecap="round"
            strokeWidth="18"
          />
          <path
            d="M424 -42 Q332 68 250 155 T 38 302"
            fill="none"
            opacity={0.62 * runoffP}
            stroke="#E8FCFF"
            strokeDasharray="16 26"
            strokeDashoffset={-frame * 3.5}
            strokeLinecap="round"
            strokeWidth="5"
          />
          <ellipse cx="34" cy="302" fill="none" opacity={runoffActive * (0.55 + Math.sin(frame / 6) * 0.2)} rx={22 + (frame % 18) * 1.4} ry={7 + (frame % 18) * 0.45} stroke="#EBFBFF" strokeWidth="3" />
        </svg>

        {/* 1. Evaporation: Curved vapor guide + shimmering rising droplets */}
        <FlowCurve color={C.vapor} ctrl={{x: -235, y: 20}} dashed from={{x: -315, y: 272}} progress={prog(frame, cue('evap'), 34)} to={{x: 68, y: -176}} width={5} />
        <FlowDots
          active={evapActive}
          count={8}
          ctrl={{x: -230, y: 15}}
          fps={fps}
          frame={frame}
          from={{x: -330, y: 275}}
          render={(i) => (
            <div
              style={{
                background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #B3F2FF 62%, #3BBDE0)',
                borderRadius: '50%',
                boxShadow: '0 0 16px rgba(255,255,255,.85)',
                height: 16 + (i % 3) * 5,
                width: 16 + (i % 3) * 5,
              }}
            />
          )}
          to={{x: 82, y: -185}}
          travelSeconds={2.5}
        />

        {/* 2. Condensation: Volumetric 2.5D cloud bank drifting gently in the wind */}
        <At x={145 + heroCloudDrift} y={-255 + cloudFloat.y}>
          <div style={{transform: `scale(${0.86 + condenseP * 0.22})`}}>
            <VolumetricCloud darkness={condenseP} idPrefix="wc25-hero-cloud" scale={1.12} />
          </div>
        </At>

        {/* 3. Precipitation: Raindrops + impact ripples on the slope */}
        {[0, 1, 2, 3, 4].map((lane) => {
          const sx = 122 + lane * 68;
          const endY = 48 + (lane % 3) * 28;
          return (
            <React.Fragment key={lane}>
              <FlowDots
                active={rainActive}
                count={5}
                ctrl={{x: sx + 8, y: -60}}
                fps={fps}
                frame={frame + lane * 8}
                from={{x: sx, y: -165}}
                render={() => (
                  <svg height={26} viewBox="0 0 18 26" width={18}>
                    <path d="M9 2 C5 10 2 14 2 18 A7 7 0 0 0 16 18 C16 14 13 10 9 2 Z" fill={C.rain} />
                    <ellipse cx="7" cy="16" fill="#FFFFFF" opacity="0.72" rx="2" ry="3.5" />
                  </svg>
                )}
                to={{x: sx + 18, y: endY}}
                travelSeconds={1.1}
              />
              <At x={sx + 18} y={endY}>
                <div
                  style={{
                    border: '2px solid #D9F7FF',
                    borderRadius: '50%',
                    height: 8,
                    opacity: rainActive * (0.55 - (((frame + lane * 7) % 16) / 16) * 0.55),
                    transform: `scale(${0.6 + (((frame + lane * 7) % 16) / 16) * 1.4})`,
                    width: 24,
                  }}
                />
              </At>
            </React.Fragment>
          );
        })}

        {/* 4. Collection / Runoff: Sparkling droplets flowing back to the sea */}
        <FlowDots
          active={runoffActive}
          count={7}
          ctrl={{x: 255, y: 150}}
          fps={fps}
          frame={frame}
          from={{x: 410, y: -25}}
          render={() => <div style={{background: '#FFFFFF', borderRadius: '50%', boxShadow: '0 0 12px #7CE5FF', height: 13, width: 13}} />}
          to={{x: 35, y: 300}}
          travelSeconds={1.8}
        />
      </Layer>

      {/* Foreground plane (z = -340): Blurred lakeside reeds */}
      <Layer blur z={-340}>
        {[
          {x: -740, y: 385, s: 1.15},
          {x: 785, y: 395, s: 1.25},
        ].map((clump, ci) => (
          <At anchor="bottom" key={ci} style={{transform: `translate(-50%, -100%) scale(${clump.s})`}} x={clump.x} y={clump.y}>
            <svg height={270} viewBox="0 0 260 270" width={260}>
              {[0, 1, 2, 3, 4].map((b) => (
                <path
                  d={`M${48 + b * 36} 270 Q${40 + b * 38} ${135 - b * 8} ${22 + b * 44 + Math.sin((frame + b * 11) / 22) * 7} ${24 + (b % 2) * 34}`}
                  fill="none"
                  key={b}
                  stroke={b % 2 ? '#1E6147' : '#134736'}
                  strokeLinecap="round"
                  strokeWidth="14"
                />
              ))}
            </svg>
          </At>
        ))}
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -250, y: 205, z: 0}} color={C.vapor} dx={115} dy={-145} fontFamily={font} progress={window01(frame, cue('evap') + 8, cue('pushCloud') + 14, 22, 14)}>
        ১. বাষ্পীভবন — সূর্যের তাপে পানি বাষ্প হয়
      </Callout>
      <Callout anchor={{x: 185, y: -245, z: 0}} color={C.gold} dx={-240} dy={-85} fontFamily={font} progress={window01(frame, cue('condense'), cue('panRain') + 12, 22, 14)}>
        ২. ঘনীভবন — ঠান্ডা হয়ে মেঘ তৈরি হয়
      </Callout>
      <Callout anchor={{x: 270, y: -45, z: 0}} color={C.rain} dx={180} dy={-110} fontFamily={font} progress={window01(frame, cue('rain'), cue('pullBack') + 8, 20, 14)}>
        ৩. বৃষ্টিপাত — মেঘ থেকে পানি ঝরে
      </Callout>
      <Callout anchor={{x: 195, y: 175, z: 0}} color="#7CE0FA" dx={-210} dy={115} fontFamily={font} progress={window01(frame, cue('runoff'), cue('pullBack') + 18, 20, 14)}>
        ৪. সংগ্রহ — নদী হয়ে আবার সাগরে ফেরে
      </Callout>

      {/* Screen-space HUD: Frosted Title badge + Active 4-stage indicator bar + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.28} warmBloom={0.14} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 34, 52, 0.7)',
            border: '1px solid rgba(255,255,255,0.24)',
            borderRadius: 18,
            boxShadow: '0 14px 36px rgba(4, 18, 30, 0.28)',
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · ভূগোল ও বিজ্ঞান</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>জলচক্র (Water Cycle)</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 34, 52, 0.84)',
            border: `1.5px solid ${frame >= cue('summary') ? C.gold : 'rgba(255,255,255,0.24)'}`,
            borderRadius: 999,
            bottom: 38,
            boxShadow: '0 12px 32px rgba(4, 18, 30, 0.3)',
            display: 'flex',
            gap: 14,
            left: '50%',
            opacity: prog(frame, 10, 20),
            padding: '10px 26px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${interpolate(prog(frame, 10, 20), [0, 1], [14, 0])}px)`,
          }}
        >
          {['১. বাষ্পীভবন', '২. ঘনীভবন', '৩. বৃষ্টিপাত', '৪. সংগ্রহ'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span
                  style={{
                    background: isActive ? 'rgba(245, 196, 67, 0.24)' : 'transparent',
                    borderRadius: 999,
                    color: isActive ? '#FFFFFF' : 'rgba(220, 240, 248, 0.58)',
                    fontFamily: font,
                    fontSize: 26,
                    padding: '4px 16px',
                  }}
                >
                  {step}
                </span>
                {idx < 3 ? <span style={{color: C.gold, fontSize: 22, opacity: 0.8}}>→</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      </ScreenLayer>
    </Stage>
  );
};
