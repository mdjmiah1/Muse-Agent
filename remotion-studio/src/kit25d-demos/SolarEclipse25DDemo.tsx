import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  enterStyle,
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  useBanglaFont,
  window01,
} from '../kit25d';

/**
 * 14-second 2.5D Astronomy demo: সৌরজগৎ ও সূর্যগ্রহণ (Solar System & Solar Eclipse).
 * Deep multi-layer starfield parallax, radiant solar corona, animated Moon
 * aligning between Sun and Earth, conical umbra & penumbra shadow rays casting
 * onto Earth's sunlit hemisphere, dolly focus moves, and CinemaGrade finish.
 */
const CUES = {
  intro: 0.3,
  sun: 1.0,
  alignMoon: 3.2,
  pushShadow: 5.8,
  umbra: 6.6,
  pullBack: 10.6,
  summary: 11.6,
  end: 13.8,
};

const STARS = [
  [-1520, -820, 3], [-1180, -640, 2], [-860, -900, 3.5], [-420, -760, 2], [120, -880, 3],
  [540, -720, 2.5], [960, -860, 3], [1420, -620, 2], [-1460, 480, 2.5], [-980, 620, 3],
  [-520, 540, 2], [280, 660, 3.5], [820, 520, 2], [1340, 680, 3], [1640, -140, 2.5],
];

export const SolarEclipse25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 0, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('alignMoon'), cam: {x: -60, y: 0, dolly: 70}},
    {frame: cue('pushShadow'), cam: {x: 110, y: 0, dolly: 260, roll: -0.9}},
    {frame: cue('pushShadow') + 50, cam: {x: 340, y: 0, dolly: 440, roll: 0.8}},
    {frame: cue('pullBack'), cam: {x: 335, y: 0, dolly: 435, roll: 0.6}},
    {frame: cue('pullBack') + 52, cam: {x: 0, y: 0, dolly: 30, roll: 0}},
    {frame: cue('end'), cam: {dolly: 50}},
  ]);

  // Moon moves smoothly from slightly above the Sun-Earth axis into exact eclipse alignment
  const alignP = prog(frame, cue('alignMoon'), 62);
  const moonY = interpolate(alignP, [0, 1], [-165, 0]);
  const coronaPulse = 1 + Math.sin(frame / 18) * 0.03;
  const activeStage = frame < cue('alignMoon') ? 0 : frame < cue('pushShadow') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background="radial-gradient(ellipse at 24% 48%, #101A36 0%, #070C1C 58%, #03050C 100%)" camera={camera}>
      {/* Far plane (z = 1600): Deep starfield + subtle nebula glow */}
      <Layer z={1600}>
        <At x={620} y={-240}>
          <div style={{background: 'radial-gradient(circle, rgba(66,115,214,0.16) 0%, transparent 65%)', borderRadius: '50%', height: 1400, width: 1400}} />
        </At>
        {STARS.map(([sx, sy, sr], i) => (
          <At key={i} x={sx} y={sy}>
            <div style={{background: '#FFFFFF', borderRadius: '50%', height: sr * 2, opacity: 0.45 + Math.sin((frame + i * 19) / 20) * 0.3, width: sr * 2}} />
          </At>
        ))}
      </Layer>

      {/* Mid plane (z = 650): Orbital path ellipse rings */}
      <Layer z={650}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <ellipse cx="520" cy="0" fill="none" stroke="rgba(160, 205, 255, 0.22)" strokeDasharray="10 12" strokeWidth="2.5" rx="340" ry="265" />
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Sun, Moon, Umbra/Penumbra Shadow Cones & Earth */}
      <Layer blur z={0}>
        {/* Radiant Sun Halo */}
        <At x={-560} y={0}>
          <div
            style={{
              background: 'radial-gradient(circle, rgba(255,244,185,0.95) 0%, rgba(255,174,52,0.42) 34%, rgba(255,112,24,0.12) 58%, transparent 72%)',
              borderRadius: '50%',
              height: 760,
              transform: `scale(${coronaPulse})`,
              width: 760,
            }}
          />
        </At>

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <radialGradient id="se25-sun" cx="42%" cy="38%" r="60%">
              <stop offset="0" stopColor="#FFFDF0" />
              <stop offset="0.5" stopColor="#FFCF54" />
              <stop offset="1" stopColor="#F2791B" />
            </radialGradient>
            <radialGradient id="se25-moon" cx="28%" cy="42%" r="68%">
              <stop offset="0" stopColor="#E6E9F0" />
              <stop offset="0.52" stopColor="#8E98A8" />
              <stop offset="1" stopColor="#262D3B" />
            </radialGradient>
            <radialGradient id="se25-earth" cx="28%" cy="42%" r="68%">
              <stop offset="0" stopColor="#4BC3FA" />
              <stop offset="0.52" stopColor="#1B6EC2" />
              <stop offset="1" stopColor="#091C3B" />
            </radialGradient>
            <filter height="200%" id="se25-blur" width="200%" x="-50%" y="-50%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>

          {/* Sunlight tangent rays & Penumbra/Umbra shadow cones when Moon aligns */}
          <g opacity={0.18 + alignP * 0.72}>
            {/* Penumbra (outer partial shadow cone) */}
            <polygon fill="#0A1024" opacity="0.52" points={`120,${moonY - 46} 580,${moonY - 118} 580,${moonY + 118} 120,${moonY + 46}`} />
            {/* Umbra (inner dark total-eclipse cone reaching Earth's surface) */}
            <polygon fill="#02040A" opacity="0.82" points={`120,${moonY - 44} 428,${moonY} 120,${moonY + 44}`} />
            {/* Subtle tangent guide lines from Sun edges */}
            <line stroke="#FFE28A" strokeDasharray="8 10" strokeOpacity="0.45" strokeWidth="2.5" x1="-560" x2="432" y1="-190" y2={moonY} />
            <line stroke="#FFE28A" strokeDasharray="8 10" strokeOpacity="0.45" strokeWidth="2.5" x1="-560" x2="432" y1="190" y2={moonY} />
          </g>

          {/* === THE SUN (Left) === */}
          <circle cx="-560" cy="0" fill="url(#se25-sun)" r="190" />

          {/* === THE EARTH (Right) === */}
          <g transform="translate(520, 0)">
            {/* Atmospheric blue rim glow */}
            <circle cx="0" cy="0" fill="#4BC3FA" filter="url(#se25-blur)" opacity="0.34" r="142" />
            <circle cx="0" cy="0" fill="url(#se25-earth)" r="132" />
            {/* Stylized continents on sunlit side */}
            <path d="M-85 -68 Q-45 -85 -12 -52 Q-2 -18 -38 8 Q-72 22 -92 -18 Z" fill="#46A662" opacity="0.85" />
            <path d="M-45 32 Q12 24 44 58 Q28 96 -26 98 Q-68 78 -45 32 Z" fill="#3D9458" opacity="0.8" />
            {/* Soft wispy cloud bands */}
            <ellipse cx="-35" cy="-35" fill="#FFFFFF" opacity="0.35" rx="46" ry="10" />
            <ellipse cx="-10" cy="48" fill="#FFFFFF" opacity="0.28" rx="54" ry="9" />
            {/* Dark Eclipse Umbra Spot falling on Earth's surface! */}
            <ellipse cx="-92" cy={moonY * 0.45} fill="#02040A" filter="url(#se25-blur)" opacity={alignP * 0.9} rx="22" ry="34" />
          </g>

          {/* === THE MOON (Center-Right, sliding into eclipse alignment) === */}
          <g transform={`translate(120, ${moonY})`}>
            <circle cx="0" cy="0" fill="url(#se25-moon)" r="46" />
            {/* Subtle lunar craters */}
            <circle cx="-12" cy="-10" fill="#636D7D" opacity="0.5" r="8" />
            <circle cx="8" cy="14" fill="#454E5E" opacity="0.55" r="6" />
            <circle cx="-16" cy="14" fill="#717C8C" opacity="0.4" r="5" />
          </g>
        </svg>
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -440, y: -135, z: 0}} color="#FFCF54" dx={145} dy={-95} fontFamily={font} progress={window01(frame, cue('sun'), cue('alignMoon') + 12, 20, 14)}>
        ১. সূর্য — আলোর মূল উৎস
      </Callout>
      <Callout anchor={{x: 120, y: moonY - 46, z: 0}} color="#D6E2F0" dx={-195} dy={-110} fontFamily={font} progress={window01(frame, cue('alignMoon') + 18, cue('pushShadow') + 20, 20, 14)}>
        ২. চাঁদ — সূর্য ও পৃথিবীর ঠিক মাঝে আসে
      </Callout>
      <Callout anchor={{x: 428, y: 0, z: 0}} color="#68C8FF" dx={-225} dy={145} fontFamily={font} progress={window01(frame, cue('umbra'), cue('pullBack') + 10, 20, 14)}>
        ৩. প্রচ্ছায়া (Umbra) — পৃথিবীতে পূর্ণগ্রাস সূর্যগ্রহণ
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.34} warmBloom={0.1} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 14, 30, 0.78)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 18,
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: '#FFCF54', fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · জ্যোতির্বিজ্ঞান</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>সৌরজগৎ ও সূর্যগ্রহণ</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 14, 30, 0.86)',
            border: `1.5px solid ${frame >= cue('summary') ? '#FFCF54' : 'rgba(255,255,255,0.22)'}`,
            borderRadius: 999,
            bottom: 38,
            display: 'flex',
            gap: 14,
            left: '50%',
            opacity: prog(frame, 10, 20),
            padding: '10px 26px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${interpolate(prog(frame, 10, 20), [0, 1], [14, 0])}px)`,
          }}
        >
          {['১. সূর্যের আলো', '২. চাঁদের অবস্থান', '৩. প্রচ্ছায়া ও উপচ্ছায়া', '৪. সূর্যগ্রহণ'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(255, 207, 84, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(215, 228, 248, 0.56)', fontFamily: font, fontSize: 25, padding: '4px 16px'}}>
                  {step}
                </span>
                {idx < 3 ? <span style={{color: '#FFCF54', fontSize: 22, opacity: 0.75}}>→</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      </ScreenLayer>
    </Stage>
  );
};
