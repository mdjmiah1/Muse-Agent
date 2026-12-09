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
 * 20-second (600 frames @ 30 fps) Class 10 Math Full Step-by-Step Demo:
 * ত্রিকোণমিতি — দূরত্ব ও উচ্চতা (Heights & Distances)
 *
 * Problem: From a point 30 m away from the foot of a tower, the angle of
 * elevation of its top is 60°. Find the height of the tower (√3 ≈ 1.732).
 * Exact solution: tan 60° = h / 30 => h = 30√3 ≈ 51.96 m.
 */
const CUES = {
  intro: 0.3,
  problem: 1.0,
  step1: 4.5,
  step2: 6.8,
  step3: 9.2,
  step4: 11.6,
  step5: 13.8,
  answer: 16.0,
  end: 19.8,
};

const C = {
  skyTop: '#145B96',
  skyMid: '#3C93CC',
  skyLow: '#B5E2F4',
  skyHorizon: '#E7F5F7',
  mtFar: '#6C98B8',
  hillMid: '#488A72',
  ground: '#4C9656',
  gold: '#F6C94E',
  cyan: '#4CD9FF',
  emerald: '#3BE39A',
  coral: '#FF8463',
};

const SkyCloud: React.FC<{scale?: number; idPrefix: string; opacity?: number}> = ({scale = 1, idPrefix, opacity = 0.8}) => (
  <svg height={130 * scale} style={{opacity, overflow: 'visible'}} viewBox="0 0 320 130" width={320 * scale}>
    <defs>
      <linearGradient id={`${idPrefix}-c`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#D6EAF5" />
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="92" fill={`url(#${idPrefix}-c)`} rx="115" ry="22" />
    <ellipse cx="95" cy="76" fill={`url(#${idPrefix}-c)`} rx="52" ry="30" />
    <ellipse cx="165" cy="58" fill={`url(#${idPrefix}-c)`} rx="66" ry="42" />
    <ellipse cx="232" cy="76" fill={`url(#${idPrefix}-c)`} rx="48" ry="28" />
  </svg>
);

/** Small cozy 2.5D cottage house to give real-world height scale to the 52m Minar. */
const SmallHouse: React.FC<{x: number; y: number; scale?: number; roofColor?: string}> = ({x, y, scale = 1, roofColor = '#C45A42'}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="4" fill="#1B4226" opacity="0.32" rx="58" ry="10" />
    <rect fill="#F2ECE1" height="58" rx="3" stroke="#8F8272" strokeWidth="2" width="88" x="-44" y="-58" />
    <rect fill="#D6CEC2" height="58" width="26" x="18" y="-58" />
    <polygon fill={roofColor} points="-54,-56 0,-94 54,-56" stroke="#7A3222" strokeWidth="2" />
    <rect fill="#6E4A32" height="28" rx="2" width="16" x="-26" y="-28" />
    <rect fill="#3B6E8C" height="18" rx="2" stroke="#FFFFFF" strokeWidth="1.5" width="18" x="4" y="-42" />
  </g>
);

/** Small sawtooth-roof factory with gentle animated chimney smoke puffs. */
const SmallFactory: React.FC<{x: number; y: number; scale?: number; frame: number}> = ({x, y, scale = 1, frame}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="4" fill="#1B4226" opacity="0.32" rx="95" ry="12" />
    {/* Animated soft smoke puffs drifting rightward in the wind */}
    {[0, 1, 2, 3].map((p) => {
      const t = ((frame / 75) + p * 0.25) % 1;
      return (
        <circle
          cx={56 + t * 88}
          cy={-132 - t * 68}
          fill="#E8F1F5"
          key={p}
          opacity={(1 - t) * 0.55}
          r={8 + t * 18}
        />
      );
    })}
    {/* Chimney */}
    <rect fill="#8C5343" height="72" rx="2" stroke="#593227" strokeWidth="2" width="16" x="48" y="-128" />
    <rect fill="#D9D2C7" height="8" width="16" x="48" y="-116" />
    {/* Sawtooth factory hall */}
    <path d="M-78 0 L-78 -62 L-38 -84 L-38 -62 L2 -84 L2 -62 L42 -84 L42 -62 L78 -62 L78 0 Z" fill="#C9D2D9" stroke="#627380" strokeWidth="2.5" />
    <path d="M42 -62 L78 -62 L78 0 L42 0 Z" fill="#9AA9B5" />
    {/* Industrial windows */}
    {[-62, -32, -2, 28].map((wx) => (
      <rect fill="#3B5D75" height="20" key={wx} rx="2" width="18" x={wx} y="-42" />
    ))}
  </g>
);

/** Compact broadleaf tree for midground depth. */
const MidTree: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="3" fill="#1B4226" opacity="0.3" rx="34" ry="7" />
    <rect fill="#5E402B" height="46" rx="3" width="12" x="-6" y="-44" />
    <circle cx="-18" cy="-58" fill="#2A6B3E" r="24" />
    <circle cx="18" cy="-56" fill="#256137" r="24" />
    <circle cx="0" cy="-76" fill="#3F914E" r="30" />
    <circle cx="-8" cy="-84" fill="#63B862" opacity="0.85" r="18" />
  </g>
);

/** Clean mathematical fraction component for the Digital Whiteboard. */
const Frac: React.FC<{num: React.ReactNode; den: React.ReactNode; color?: string}> = ({num, den, color = '#FFFFFF'}) => (
  <span style={{alignItems: 'center', display: 'inline-flex', flexDirection: 'column', lineHeight: 1.08, margin: '0 8px', verticalAlign: 'middle'}}>
    <span style={{borderBottom: `2px solid ${color}`, padding: '0 8px 3px'}}>{num}</span>
    <span style={{padding: '3px 8px 0'}}>{den}</span>
  </span>
);

export const Class10TrigSolve25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  // Camera starts focused on the 2.5D Tower + 60° triangle, then shifts so
  // the 2.5D diagram frames cleanly on the left while the Whiteboard solves on the right.
  const baseCam = cameraAt(frame, [
    {frame: 0, cam: {x: -360, y: 15, zoom: 1.08, dolly: 180, roll: -0.9, focusZ: 0}},
    {frame: cue('step1') - 18, cam: {x: -340, y: 20, zoom: 1.06, dolly: 210, roll: 0.4}},
    {frame: cue('step1') + 24, cam: {x: 40, y: 25, zoom: 0.96, dolly: 20, roll: 0}},
    {frame: cue('answer'), cam: {x: 55, y: 20, zoom: 0.97, dolly: 45, roll: -0.3}},
    {frame: cue('end'), cam: {x: 35, y: 15, zoom: 0.98, dolly: 65, roll: 0}},
  ]);
  const camera = {
    ...baseCam,
    x: baseCam.x + Math.sin(frame / 36) * 5,
    y: baseCam.y + Math.cos(frame / 32) * 4,
  };

  // Steady sunlit sky (sun fixed in place; clouds drift gently in the wind)
  const sunX = -1120;
  const sunY = -820;
  const beamLean = 420;
  const wind1 = frame * 1.45;
  const wind2 = frame * 1.05;

  const sightP = prog(frame, cue('problem'), 30);
  const boardP = prog(frame, cue('step1') - 10, 26);
  const s1 = prog(frame, cue('step1'), 18);
  const s2 = prog(frame, cue('step2'), 18);
  const s3 = prog(frame, cue('step3'), 18);
  const s4 = prog(frame, cue('step4'), 18);
  const s5 = prog(frame, cue('step5'), 18);
  const ansP = prog(frame, cue('answer'), 22);

  const activeStage = frame < cue('step1') ? 0 : frame < cue('step3') ? 1 : frame < cue('answer') ? 2 : 3;

  // World coordinates of the 2.5D Right Triangle ABC on the left side
  // B = (-620, 250) base of tower, A = (-620, -185) top of tower, C = (-260, 250) observer
  const BX = -620;
  const BY = 250;
  const AX = -620;
  const AY = -185;
  const CX = -260;
  const CY = 250;

  return (
    <Stage background={`linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 48%, ${C.skyLow} 78%, ${C.skyHorizon} 100%)`} camera={camera}>
      {/* Far plane (z = 1600): Living sunlit sky, moving sun + beams, wind-drifting clouds & distant peaks */}
      <Layer z={1600}>
        <At x={-760 + wind1} y={-810 + Math.sin(frame / 48) * 6}>
          <SkyCloud idPrefix="c10-cld1" opacity={0.8} scale={1.1} />
        </At>
        <At x={280 + wind2} y={-740 + Math.cos(frame / 54) * 6}>
          <SkyCloud idPrefix="c10-cld2" opacity={0.68} scale={0.88} />
        </At>

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="c10-ray" x1="0" x2="0.4" y1="0" y2="1">
              <stop offset="0" stopColor="#FFF7CC" stopOpacity="0.32" />
              <stop offset="0.7" stopColor="#FFF7CC" stopOpacity="0.06" />
              <stop offset="1" stopColor="#FFF7CC" stopOpacity="0" />
            </linearGradient>
            <SvgLit base={C.mtFar} id="c10-mt" strength={0.6} />
          </defs>
          <polygon fill="url(#c10-ray)" points={`${sunX - 95},${sunY} ${sunX + 115},${sunY} ${sunX + beamLean + 340},700 ${sunX + beamLean - 220},700`} />
          <path d="M-3200 300 L-2200 -140 L-1450 110 L-720 -180 L60 115 L880 -145 L1780 95 L3200 -80 L3200 1700 L-3200 1700 Z" fill="url(#c10-mt)" />
        </svg>

        <At x={sunX} y={sunY}>
          <div style={{background: 'radial-gradient(circle, rgba(255,250,214,.92) 0%, rgba(255,224,122,.36) 34%, transparent 70%)', borderRadius: '50%', height: 780, width: 780}} />
        </At>
        <At x={sunX} y={sunY}>
          <div style={{background: 'radial-gradient(circle at 36% 34%, #FFFDF0, #FFE07A 60%, #F0B232)', borderRadius: '50%', height: 195, width: 195}} />
        </At>
      </Layer>

      {/* Mid plane (z = 800): Rolling green hills & soft valley mist */}
      <Layer z={800}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hillMid} id="c10-hill" />
            <filter height="200%" id="c10-mist-blur" width="120%" x="-10%" y="-50%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>
          <path d="M-2400 315 Q-1300 110 -350 270 T 1400 225 T 2400 280 L2400 1500 L-2400 1500 Z" fill="url(#c10-hill)" />
          <ellipse cx={-600 + Math.sin(frame / 45) * 28} cy="270" fill="#ECF9FC" filter="url(#c10-mist-blur)" opacity="0.34" rx="950" ry="85" />
        </svg>
      </Layer>

      {/* Support plane (z = 260): Cozy small houses, small factory with smoke, trees & gliding birds */}
      <Layer z={260}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          {/* Distant gliding birds */}
          {[0, 1, 2].map((b) => {
            const bx = -980 + b * 52 + frame * 1.5;
            const by = -310 + b * 24 + Math.sin((frame + b * 14) / 14) * 8;
            const wing = Math.sin((frame + b * 8) / 5) * 6;
            return (
              <path
                d={`M${bx - 12} ${by + wing} Q${bx - 6} ${by - 6} ${bx} ${by} Q${bx + 6} ${by - 6} ${bx + 12} ${by + wing}`}
                fill="none"
                key={b}
                opacity="0.65"
                stroke="#1E3F5A"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
            );
          })}
          {/* Left village cluster (small houses + trees framing the 52m tower) */}
          <MidTree scale={1.1} x={-1140} y={248} />
          <SmallHouse roofColor="#C45A42" scale={0.95} x={-1020} y={250} />
          <MidTree scale={0.85} x={-915} y={250} />
          <SmallHouse roofColor="#3B7A9E" scale={0.82} x={-825} y={250} />
          {/* Right small factory & woodland cluster (gives realistic urban-rural scale) */}
          <MidTree scale={0.92} x={-65} y={250} />
          <SmallFactory frame={frame} scale={1.0} x={85} y={252} />
          <MidTree scale={1.05} x={235} y={250} />
          <SmallHouse roofColor="#C98936" scale={0.88} x={345} y={252} />
          <MidTree scale={0.95} x={450} y={250} />
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Full-width ground, road, Sculpted 2.5D Minar Tower & Geometry Overlay */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.36} width={220} x={BX} y={BY + 6} />

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="c10-ground" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5BB35B" />
              <stop offset="0.35" stopColor="#3E8245" />
              <stop offset="1" stopColor="#245230" />
            </linearGradient>
            <linearGradient id="c10-tower-lit" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#F2E2C9" />
              <stop offset="0.58" stopColor="#D6B892" />
              <stop offset="1" stopColor="#947452" />
            </linearGradient>
          </defs>

          {/* Full-width lawn, paved ground path & horizon */}
          <path d="M-1900 250 Q0 238 1900 250 L1900 1000 L-1900 1000 Z" fill="url(#c10-ground)" />
          <path d="M-1900 250 Q0 238 1900 250" fill="none" opacity="0.62" stroke="#A6EA96" strokeWidth="3.5" />
          {/* Subtle paved footpath along the base line */}
          <rect fill="#7D8C85" height="16" opacity="0.48" width="3800" x="-1900" y="252" />

          {/* === SCULPTED 2.5D MINAR / TOWER (Foot at B, Spire Top at A) === */}
          <g transform={`translate(${BX}, ${BY})`}>
            {/* Base pedestal */}
            <rect fill="#8C6D4D" height="32" rx="4" stroke="#5C442C" strokeWidth="2.5" width="112" x="-56" y="-32" />
            {/* Lower tapered shaft */}
            <polygon fill="url(#c10-tower-lit)" points="-44,-32 44,-32 34,-210 -34,-210" stroke="#6E5338" strokeWidth="2.5" />
            {/* Balcony cornice 1 */}
            <rect fill="#B5916B" height="16" rx="4" stroke="#6E5338" strokeWidth="2" width="84" x="-42" y="-224" />
            {/* Upper shaft */}
            <polygon fill="url(#c10-tower-lit)" points="-30,-224 30,-224 22,-365 -22,-365" stroke="#6E5338" strokeWidth="2.5" />
            {/* Balcony cornice 2 */}
            <rect fill="#B5916B" height="14" rx="4" stroke="#6E5338" strokeWidth="2" width="60" x="-30" y="-377" />
            {/* Dome + Golden Spire tip reaching exactly y = -435 (= AY - BY) */}
            <path d="M-22 -377 Q0 -424 22 -377 Z" fill="#D9B78C" stroke="#6E5338" strokeWidth="2.5" />
            <line stroke={C.gold} strokeLinecap="round" strokeWidth="5" x1="0" x2="0" y1="-408" y2="-435" />
            <circle cx="0" cy="-435" fill={C.gold} r="6" />
            {/* Arched tower windows */}
            {[-95, -165, -275, -330].map((wy) => (
              <path d={`M-7 ${wy} Q0 ${wy - 14} 7 ${wy} L7 ${wy + 16} L-7 ${wy + 16} Z`} fill="#4D3A28" key={wy} opacity="0.72" />
            ))}
          </g>

          {/* === GEOMETRY TRIANGLE ABC OVERLAY === */}
          {/* Right-angle shaded fill */}
          <polygon fill="rgba(76, 217, 255, 0.14)" opacity={sightP} points={`${AX},${AY} ${BX},${BY} ${CX},${CY}`} />
          {/* Vertical height segment AB */}
          <line stroke={ansP > 0.3 ? C.emerald : C.cyan} strokeWidth="5" x1={AX} x2={BX} y1={AY} y2={BY} />
          {/* Horizontal distance segment BC */}
          <line stroke={C.gold} strokeWidth="5" x1={BX} x2={CX} y1={BY} y2={CY} />
          {/* Right angle 90° box at B */}
          <path d={`M${BX} ${BY - 26} L${BX + 26} ${BY - 26} L${BX + 26} ${BY}`} fill="none" stroke="#FFFFFF" strokeWidth="3.5" />

          {/* Observer surveyor tripod / theodolite at C & 60° Angle of Elevation Arc */}
          <g transform={`translate(${CX}, ${CY})`}>
            <line stroke="#3B4D59" strokeWidth="3" x1="-10" x2="0" y1="0" y2="-24" />
            <line stroke="#3B4D59" strokeWidth="3" x1="10" x2="0" y1="0" y2="-24" />
            <rect fill="#F6C94E" height="10" rx="2" stroke="#5E4612" strokeWidth="1.5" width="14" x="-7" y="-32" />
          </g>
          <circle cx={CX} cy={CY} fill={C.coral} r="8" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d={`M${CX - 68} ${CY} A68 68 0 0 1 ${CX - 43} ${CY - 53}`} fill="none" opacity={sightP} stroke={C.coral} strokeWidth="5" />
          <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="26" fontWeight="700" opacity={sightP} x={CX - 118} y={CY - 16}>60°</text>

          {/* Vertex labels A, B, C */}
          <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="28" fontWeight="700" x={AX - 36} y={AY + 8}>A</text>
          <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="28" fontWeight="700" x={BX - 36} y={BY + 36}>B</text>
          <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="28" fontWeight="700" x={CX + 14} y={CY + 34}>C</text>

          {/* Distance label BC = 30 মিটার */}
          <rect fill="rgba(10, 30, 48, 0.85)" height="42" rx="12" stroke={C.gold} strokeWidth="2" width="154" x={(BX + CX) / 2 - 77} y={BY + 18} />
          <text fill={C.gold} fontFamily={font} fontSize="24" textAnchor="middle" x={(BX + CX) / 2} y={BY + 47}>৩০ মিটার</text>

          {/* Height badge on left of tower: starts as "h = ?" and lights up green "h = ৫১.৯৬ মি." once solved! */}
          <g transform={`translate(${BX - 185}, ${(AY + BY) / 2 - 24})`}>
            <rect
              fill="rgba(10, 30, 48, 0.88)"
              height="52"
              rx="14"
              stroke={ansP > 0.3 ? C.emerald : C.cyan}
              strokeWidth="2.5"
              width="162"
              x="0"
              y="0"
            />
            <text fill={ansP > 0.3 ? C.emerald : C.cyan} fontFamily={font} fontSize="25" textAnchor="middle" x="81" y="34">
              {ansP > 0.3 ? 'h ≈ ৫১.৯৬ মি.' : 'উচ্চতা h = ?'}
            </text>
          </g>
        </svg>

        {/* Animated dashed line-of-sight AC */}
        <FlowCurve color={C.coral} ctrl={{x: (AX + CX) / 2, y: (AY + CY) / 2}} dashed from={{x: CX, y: CY}} progress={sightP} to={{x: AX, y: AY}} width={5} />
      </Layer>

      {/* Camera-anchored Bangla Callouts glued to 2.5D tower geometry */}
      <Callout anchor={{x: AX, y: AY, z: 0}} color={C.cyan} dx={135} dy={-28} fontFamily={font} fontSize={28} progress={window01(frame, cue('problem') + 12, cue('step1') - 4, 18, 12)}>
        মিনারের শীর্ষবিন্দু (A)
      </Callout>
      <Callout anchor={{x: CX - 24, y: CY - 18, z: 0}} color={C.coral} dx={120} dy={-110} fontFamily={font} fontSize={28} progress={window01(frame, cue('problem') + 20, cue('step1') - 4, 18, 12)}>
        উন্নতি কোণ ∠ACB = ৬০°
      </Callout>
      <Callout anchor={{x: AX, y: AY + 14, z: 0}} color={C.emerald} dx={95} dy={-46} fontFamily={font} fontSize={28} progress={prog(frame, cue('answer') + 4, 20)}>
        মোট উচ্চতা ≈ ৫১.৯৬ মিটার
      </Callout>

      {/* Screen-space HUD: Title, Right Digital Whiteboard Full Solve & 4-Stage Bar */}
      <ScreenLayer>
        <CinemaGrade grain={0.03} vignette={0.28} warmBloom={0.12} />

        {/* Top-left Frosted Title */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 30, 50, 0.78)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 18,
            left: 48,
            padding: '12px 24px',
            position: 'absolute',
            top: 32,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 20, letterSpacing: 0.8}}>CLASS 10 MATH · ত্রিকোণমিতি (দূরত্ব ও উচ্চতা)</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 40, lineHeight: 1.2, marginTop: 2}}>মিনারের উচ্চতা নির্ণয় — সম্পূর্ণ সমাধান</div>
        </div>

        {/* === RIGHT-SIDE DIGITAL WHITEBOARD (Full Step-by-Step Solution) === */}
        {boardP > 0.01 ? (
          <div
            style={{
              backdropFilter: 'blur(16px)',
              background: 'rgba(8, 22, 38, 0.88)',
              border: '1.5px solid rgba(120, 200, 245, 0.35)',
              borderRadius: 24,
              boxShadow: '0 24px 60px rgba(2, 10, 22, 0.52)',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              gap: 15,
              opacity: boardP,
              padding: '24px 30px',
              position: 'absolute',
              right: 48,
              top: 34,
              transform: `translateX(${(1 - boardP) * 42}px)`,
              width: 810,
            }}
          >
            {/* Problem Statement Box */}
            <div style={{background: 'rgba(246, 201, 78, 0.14)', border: `1px solid ${C.gold}88`, borderRadius: 14, color: '#FFF5D1', fontFamily: font, fontSize: 22, lineHeight: 1.45, padding: '12px 18px'}}>
              <strong style={{color: C.gold}}>প্রশ্ন:</strong> একটি মিনারের পাদদেশ থেকে ৩০ মিটার দূরে ভূতলের একটি বিন্দুতে শীর্ষের উন্নতি কোণ ৬০°। মিনারটির উচ্চতা কত? (√3 ≈ 1.732)
            </div>

            {/* Step 1: Given values */}
            <div style={{background: s1 > 0 && s2 === 0 ? 'rgba(76, 217, 255, 0.14)' : 'transparent', borderRadius: 12, fontFamily: font, fontSize: 23, opacity: s1, padding: '8px 14px', transform: `translateY(${(1 - s1) * 14}px)`}}>
              <span style={{color: C.cyan}}>ধাপ ১:</span> ধরি, মিনারের উচ্চতা <span style={{color: C.cyan, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>AB = h</span> মি., দূরত্ব <span style={{color: C.gold, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>BC = 30</span> মি., <span style={{color: C.coral, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>∠ACB = 60°</span>
            </div>

            {/* Step 2: Trigonometric ratio formula */}
            <div style={{alignItems: 'center', background: s2 > 0 && s3 === 0 ? 'rgba(76, 217, 255, 0.14)' : 'transparent', borderRadius: 12, display: 'flex', fontFamily: font, fontSize: 24, opacity: s2, padding: '8px 14px', transform: `translateY(${(1 - s2) * 14}px)`}}>
              <span style={{color: C.cyan, marginRight: 10}}>ধাপ ২:</span> সমকোণী △ABC থেকে, &nbsp;
              <span style={{fontFamily: 'Arial, sans-serif', fontWeight: 700}}>tan 60° =</span>
              <Frac den="ভূমি (BC)" num="লম্ব (AB)" />
            </div>

            {/* Step 3: Substitute values */}
            <div style={{alignItems: 'center', background: s3 > 0 && s4 === 0 ? 'rgba(76, 217, 255, 0.14)' : 'transparent', borderRadius: 12, display: 'flex', fontFamily: font, fontSize: 25, opacity: s3, padding: '8px 14px', transform: `translateY(${(1 - s3) * 14}px)`}}>
              <span style={{color: C.cyan, marginRight: 10}}>ধাপ ৩:</span> মান বসিয়ে পাই,&nbsp;
              <span style={{color: C.gold, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>√3</span>
              <span style={{fontFamily: 'Arial, sans-serif', margin: '0 8px'}}>=</span>
              <Frac color={C.cyan} den={<span style={{color: C.gold, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>30</span>} num={<span style={{color: C.cyan, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>h</span>} />
              <span style={{color: '#9EC5E0', fontSize: 20, marginLeft: 14}}>(যেহেতু tan 60° = √3)</span>
            </div>

            {/* Step 4: Cross multiply */}
            <div style={{background: s4 > 0 && s5 === 0 ? 'rgba(76, 217, 255, 0.14)' : 'transparent', borderRadius: 12, fontFamily: font, fontSize: 25, opacity: s4, padding: '8px 14px', transform: `translateY(${(1 - s4) * 14}px)`}}>
              <span style={{color: C.cyan, marginRight: 10}}>ধাপ ৪:</span> বজ্রগুণন করে পাই,&nbsp;
              <span style={{color: '#FFFFFF', fontFamily: 'Arial, sans-serif', fontWeight: 700}}>h = 30√3</span>
            </div>

            {/* Step 5: Numerical evaluation */}
            <div style={{background: s5 > 0 && ansP === 0 ? 'rgba(76, 217, 255, 0.14)' : 'transparent', borderRadius: 12, fontFamily: font, fontSize: 25, opacity: s5, padding: '8px 14px', transform: `translateY(${(1 - s5) * 14}px)`}}>
              <span style={{color: C.cyan, marginRight: 10}}>ধাপ ৫:</span>
              <span style={{fontFamily: 'Arial, sans-serif', fontWeight: 700}}>h = 30 × 1.732 = </span>
              <span style={{color: C.emerald, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>51.96</span> মিটার (প্রায়)
            </div>

            {/* Final Answer Box */}
            <div
              style={{
                background: 'rgba(59, 227, 154, 0.18)',
                border: `2px solid ${C.emerald}`,
                borderRadius: 16,
                color: '#FFFFFF',
                fontFamily: font,
                fontSize: 27,
                opacity: ansP,
                padding: '13px 20px',
                textAlign: 'center',
                transform: `scale(${0.95 + ansP * 0.05})`,
              }}
            >
              <span style={{color: C.emerald}}>উত্তর:</span> মিনারটির উচ্চতা <span style={{color: C.emerald, fontFamily: 'Arial, sans-serif', fontWeight: 700}}>51.96</span> মিটার (প্রায়)।
            </div>
          </div>
        ) : null}

        {/* Single-line 4-stage live progress bar */}
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 22, 38, 0.86)',
            border: `1.5px solid ${ansP > 0.5 ? C.emerald : 'rgba(255,255,255,0.22)'}`,
            borderRadius: 999,
            bottom: 30,
            display: 'flex',
            gap: 14,
            left: '50%',
            opacity: prog(frame, 8, 18),
            padding: '9px 24px',
            position: 'absolute',
            transform: 'translateX(-50%)',
          }}
        >
          {['১. চিত্র ও তথ্য', '২. tan 60° সূত্র', '৩. ধাপে ধাপে সমাধান', '৪. উত্তর: ৫১.৯৬ মি.'].map((step, idx) => {
            const isActive = ansP > 0.5 || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(59, 227, 154, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(215, 232, 245, 0.56)', fontFamily: font, fontSize: 23, padding: '4px 14px', whiteSpace: 'nowrap'}}>
                  {step}
                </span>
                {idx < 3 ? <span style={{color: C.gold, fontSize: 20, opacity: 0.78}}>→</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      </ScreenLayer>
    </Stage>
  );
};
