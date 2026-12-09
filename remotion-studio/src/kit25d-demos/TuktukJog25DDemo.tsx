import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  cameraAt,
  CinemaGrade,
  ContactShadow,
  enterStyle,
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  SvgLit,
  useBanglaFont,
} from '../kit25d';

/**
 * 12-second (360 frames @ 30 fps) 2.5D Rigged Character Story Math Demo:
 * টুকটুকের যোগ শেখা — ২ + ২ = ৪ (2 + 2 = 4)
 *
 * Combines:
 * - Articulated 2.5D rigged bunny character "Tuktuk" (ears, blink, hop, wave, point, celebrate)
 * - 5-layer sunlit 2.5D apple orchard with wind-drifting clouds & foreground DoF grass
 * - User's exact whiteboard tally-stick & circled counting method (| | + | | -> ①②③④ -> 4)
 */
const CUES = {
  hopIn: 0.2,
  twoA: 2.0,
  twoB: 4.0,
  tally: 5.6,
  count: 7.0,
  answer: 9.3,
  end: 11.8,
};

const C = {
  skyTop: '#1A73B8',
  skyMid: '#52AEE0',
  skyLow: '#C8ECFA',
  hillFar: '#6AA3B5',
  hillMid: '#569E6B',
  meadow: '#62B35A',
  marker: '#1A6AC9',
  emerald: '#28A866',
  gold: '#F6C94E',
  apple: '#E63E3E',
};

/** Glossy 2.5D red apple with leaf. */
const Apple: React.FC<{x: number; y: number; scale?: number; opacity?: number}> = ({x, y, scale = 1, opacity = 1}) => {
  if (opacity <= 0.01) return null;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -18 C-18 -24 -26 -4 -20 14 C-14 26 -4 26 0 22 C4 26 14 26 20 14 C26 -4 18 -24 0 -18 Z" fill={C.apple} stroke="#961D1D" strokeWidth="2.5" />
      <ellipse cx="-8" cy="-6" fill="#FF9E9E" opacity="0.6" rx="5" ry="9" transform="rotate(-18 -8 -6)" />
      <path d="M0 -18 Q2 -28 8 -32" fill="none" stroke="#6B4423" strokeLinecap="round" strokeWidth="3.5" />
      <path d="M2 -24 Q16 -34 22 -22 Q12 -16 2 -24 Z" fill="#4EB857" stroke="#256E32" strokeWidth="1.8" />
    </g>
  );
};

/**
 * Articulated 2.5D Rigged Bunny Character ("Tuktuk").
 * Independent joints: body hop/squash, head nod, left/right floppy ears,
 * eye blink, left/right arms (wave / point / celebrate), legs, and cotton tail.
 */
const RiggedTuktuk: React.FC<{
  x: number;
  y: number;
  frame: number;
  pose: 'hop' | 'wave' | 'point' | 'celebrate';
}> = ({x, y, frame, pose}) => {
  const isHop = pose === 'hop';
  const isCelebrate = pose === 'celebrate';
  const hopCycle = isHop ? Math.abs(Math.sin(frame / 4.5)) : isCelebrate ? Math.abs(Math.sin(frame / 5.5)) : 0;
  const jumpY = isHop ? -hopCycle * 34 : isCelebrate ? -hopCycle * 48 : 0;
  const scaleY = isHop || isCelebrate ? 1 + hopCycle * 0.07 - (1 - hopCycle) * 0.04 : 1 + Math.sin(frame / 18) * 0.015;
  const scaleX = 1 / Math.sqrt(scaleY);

  const earL = -14 + Math.sin(frame / 8) * (isCelebrate ? 14 : 6) - hopCycle * 10;
  const earR = 14 - Math.sin(frame / 8 + 0.6) * (isCelebrate ? 14 : 6) + hopCycle * 10;
  const blink = frame % 92 < 4;
  const headTilt = pose === 'point' ? -6 + Math.sin(frame / 10) * 3 : isCelebrate ? Math.sin(frame / 6) * 7 : Math.sin(frame / 20) * 2;

  const armLRot = pose === 'wave' ? -125 + Math.sin(frame / 3.5) * 24 : isCelebrate ? -145 + Math.sin(frame / 5) * 14 : -18;
  const armRRot = pose === 'point' ? -72 + Math.sin(frame / 8) * 6 : isCelebrate ? -145 - Math.sin(frame / 5) * 14 : 18;

  return (
    <g transform={`translate(${x}, ${y + jumpY}) scale(${scaleX}, ${scaleY})`}>
      {/* Fluffy cotton tail */}
      <circle cx="-48" cy="-58" fill="#FFFFFF" r="20" stroke="#C5D1DB" strokeWidth="2.5" />

      {/* Back & Front Legs */}
      <ellipse cx="-22" cy="-14" fill="#EBF1F5" rx="22" ry="13" stroke="#9FB2C2" strokeWidth="2.5" />
      <ellipse cx="24" cy="-14" fill="#FFFFFF" rx="24" ry="13" stroke="#9FB2C2" strokeWidth="2.5" />

      {/* Left Arm (back) */}
      <g transform={`translate(-34, -92) rotate(${armLRot})`}>
        <rect fill="#F2F6FA" height="54" rx="12" stroke="#9FB2C2" strokeWidth="2.5" width="22" x="-11" y="-6" />
      </g>

      {/* Rounded Torso + Blue Overalls */}
      <ellipse cx="0" cy="-76" fill="#FFFFFF" rx="46" ry="56" stroke="#9FB2C2" strokeWidth="3" />
      <path d="M-38 -74 L38 -74 L42 -30 Q0 -14 -42 -30 Z" fill="#3B8AD9" stroke="#225B94" strokeWidth="2.5" />
      <rect fill="#3B8AD9" height="32" rx="5" width="12" x="-26" y="-102" />
      <rect fill="#3B8AD9" height="32" rx="5" width="12" x="14" y="-102" />
      <circle cx="-20" cy="-74" fill="#F6C94E" r="5" />
      <circle cx="20" cy="-74" fill="#F6C94E" r="5" />

      {/* Right Arm (front — points at board or celebrates!) */}
      <g transform={`translate(34, -92) rotate(${armRRot})`}>
        <rect fill="#FFFFFF" height="56" rx="12" stroke="#9FB2C2" strokeWidth="2.5" width="22" x="-11" y="-6" />
      </g>

      {/* Articulated Head + Floppy Ears */}
      <g transform={`translate(0, -148) rotate(${headTilt})`}>
        {/* Left Ear */}
        <g transform={`translate(-22, -34) rotate(${earL})`}>
          <ellipse cx="0" cy="-42" fill="#FFFFFF" rx="17" ry="48" stroke="#9FB2C2" strokeWidth="3" />
          <ellipse cx="0" cy="-40" fill="#FFB8C6" rx="9" ry="34" />
        </g>
        {/* Right Ear */}
        <g transform={`translate(22, -34) rotate(${earR})`}>
          <ellipse cx="0" cy="-42" fill="#FFFFFF" rx="17" ry="48" stroke="#9FB2C2" strokeWidth="3" />
          <ellipse cx="0" cy="-40" fill="#FFB8C6" rx="9" ry="34" />
        </g>

        {/* Head Circle */}
        <ellipse cx="0" cy="0" fill="#FFFFFF" rx="52" ry="46" stroke="#9FB2C2" strokeWidth="3" />
        {/* Rosy Cheeks */}
        <ellipse cx="-28" cy="10" fill="#FF9EB2" opacity="0.55" rx="11" ry="7" />
        <ellipse cx="28" cy="10" fill="#FF9EB2" opacity="0.55" rx="11" ry="7" />

        {/* Expressive Blinking Eyes */}
        {blink ? (
          <>
            <path d="M-24 -6 Q-16 -12 -8 -6" fill="none" stroke="#1E2D3D" strokeLinecap="round" strokeWidth="3.5" />
            <path d="M8 -6 Q16 -12 24 -6" fill="none" stroke="#1E2D3D" strokeLinecap="round" strokeWidth="3.5" />
          </>
        ) : (
          <>
            <circle cx="-16" cy="-6" fill="#1E2D3D" r="7.5" />
            <circle cx="-18" cy="-9" fill="#FFFFFF" r="2.6" />
            <circle cx="16" cy="-6" fill="#1E2D3D" r="7.5" />
            <circle cx="14" cy="-9" fill="#FFFFFF" r="2.6" />
          </>
        )}

        {/* Cute pink nose & happy smile */}
        <ellipse cx="0" cy="5" fill="#FF7B96" rx="6" ry="4.5" />
        <path
          d={isCelebrate ? 'M-14 14 Q0 28 14 14 Z' : 'M-12 14 Q0 24 12 14'}
          fill={isCelebrate ? '#FF7B96' : 'none'}
          stroke="#1E2D3D"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </g>
    </g>
  );
};

/** Hand-drawn animated stroke helper using strokeDasharray/offset. */
const DrawPath: React.FC<{d: string; progress: number; color?: string; width?: number; length?: number}> = ({
  d,
  progress,
  color = C.marker,
  width = 8,
  length = 420,
}) => {
  if (progress <= 0.005) return null;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeDasharray={length}
      strokeDashoffset={length * (1 - progress)}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={width}
    />
  );
};

export const TuktukJog25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  // Dynamic 2.5D camera: establish orchard -> follow Tuktuk -> push in on whiteboard -> pull back for celebration
  const baseCam = cameraAt(frame, [
    {frame: 0, cam: {x: -80, y: 15, zoom: 0.96, dolly: -40, roll: -0.8, focusZ: 0}},
    {frame: cue('twoA'), cam: {x: -40, y: 15, zoom: 1.0, dolly: 80, roll: 0.4}},
    {frame: cue('tally'), cam: {x: 85, y: -15, zoom: 1.02, dolly: 210, roll: -0.6}},
    {frame: cue('answer'), cam: {x: 95, y: -10, zoom: 1.02, dolly: 225, roll: 0.4}},
    {frame: cue('end'), cam: {x: 0, y: 10, zoom: 0.96, dolly: 20, roll: 0}},
  ]);
  const camera = {
    ...baseCam,
    x: baseCam.x + Math.sin(frame / 34) * 6,
    y: baseCam.y + Math.cos(frame / 30) * 4,
  };

  // Tuktuk hops in from left (-820 -> -345) during 0.2s–2.0s
  const hopP = prog(frame, cue('hopIn'), 50, Easing.out(Easing.cubic));
  const tuktukX = interpolate(hopP, [0, 1], [-820, -355]);
  const tuktukPose: 'hop' | 'wave' | 'point' | 'celebrate' =
    hopP < 0.98 ? 'hop' : frame < cue('tally') ? 'wave' : frame < cue('answer') ? 'point' : 'celebrate';

  // Board writing & tally counting timings
  const p2a = prog(frame, cue('twoA'), 18);
  const p2b = prog(frame, cue('twoB'), 18);
  const pLineA = prog(frame, cue('tally'), 18);
  const pTallyA = prog(frame, cue('tally') + 12, 16);
  const pLineB = prog(frame, cue('tally') + 22, 18);
  const pTallyB = prog(frame, cue('tally') + 34, 16);
  const pCount1 = prog(frame, cue('count'), 12);
  const pCount2 = prog(frame, cue('count') + 14, 12);
  const pCount3 = prog(frame, cue('count') + 28, 12);
  const pCount4 = prog(frame, cue('count') + 42, 12);
  const pAns = prog(frame, cue('answer'), 20);

  const wind1 = frame * 1.4;
  const wind2 = frame * 0.95;
  const activeStage = frame < cue('twoB') ? 0 : frame < cue('count') ? 1 : frame < cue('answer') ? 2 : 3;

  return (
    <Stage background={`linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 52%, ${C.skyLow} 100%)`} camera={camera}>
      {/* Far plane (z = 1600): Cheerful sunlit sky, sun, wind-drifting clouds & soft hills */}
      <Layer z={1600}>
        <At x={-1250 + wind1} y={-760 + Math.sin(frame / 45) * 6}>
          <svg height="120" viewBox="0 0 320 120" width="320">
            <ellipse cx="160" cy="82" fill="#FFFFFF" opacity="0.88" rx="115" ry="24" />
            <ellipse cx="105" cy="64" fill="#FFFFFF" opacity="0.92" rx="56" ry="34" />
            <ellipse cx="185" cy="54" fill="#FFFFFF" opacity="0.92" rx="70" ry="44" />
          </svg>
        </At>
        <At x={240 + wind2} y={-820 + Math.cos(frame / 50) * 6}>
          <svg height="110" viewBox="0 0 300 110" width="300">
            <ellipse cx="150" cy="76" fill="#FFFFFF" opacity="0.8" rx="100" ry="22" />
            <ellipse cx="135" cy="54" fill="#FFFFFF" opacity="0.86" rx="64" ry="38" />
          </svg>
        </At>
        <At x={-980} y={-840}>
          <div style={{background: 'radial-gradient(circle, rgba(255,250,210,.94) 0%, rgba(255,224,122,.36) 36%, transparent 72%)', borderRadius: '50%', height: 760, width: 760}} />
        </At>
        <At x={-980} y={-840}>
          <div style={{background: 'radial-gradient(circle at 36% 34%, #FFFDF0, #FFE07A 60%, #F0B232)', borderRadius: '50%', height: 195, width: 195}} />
        </At>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hillFar} id="tk25-far" strength={0.55} />
          </defs>
          <path d="M-3000 300 Q-1800 -60 -600 220 T 1400 160 T 3000 240 L3000 1600 L-3000 1600 Z" fill="url(#tk25-far)" />
        </svg>
      </Layer>

      {/* Mid plane (z = 780): Rolling green orchard hills */}
      <Layer z={780}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hillMid} id="tk25-mid" />
          </defs>
          <path d="M-2400 320 Q-1200 110 -200 270 T 1400 210 T 2400 280 L2400 1500 L-2400 1500 Z" fill="url(#tk25-mid)" />
        </svg>
      </Layer>

      {/* Support plane (z = 260): Apple trees framing the sunny orchard */}
      <Layer z={260}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          {[-760, 740].map((tx, ti) => (
            <g key={ti} transform={`translate(${tx}, 268) scale(${ti === 0 ? 1.15 : 1.05})`}>
              <rect fill="#6B482F" height="175" rx="8" width="38" x="-19" y="-175" />
              <circle cx="-58" cy="-215" fill="#2F7A42" r="68" />
              <circle cx="56" cy="-210" fill="#296E3B" r="66" />
              <circle cx="0" cy="-272" fill="#46A150" r="82" />
              <circle cx="-22" cy="-290" fill="#68C466" opacity="0.85" r="52" />
              <Apple scale={0.55} x={-45} y={-215} />
              <Apple scale={0.55} x={32} y={-245} />
              <Apple scale={0.55} x={-5} y={-185} />
            </g>
          ))}
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Meadow, Rigged Tuktuk Bunny, Apples & Orchard Whiteboard */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.34} width={170} x={tuktukX} y={272} />
        <ContactShadow opacity={0.3} width={640} x={190} y={278} />

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="tk25-ground" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#69BF5E" />
              <stop offset="0.35" stopColor="#489448" />
              <stop offset="1" stopColor="#2B6131" />
            </linearGradient>
          </defs>

          {/* Full-width sunlit grassy meadow */}
          <path d="M-1900 264 Q0 248 1900 264 L1900 1000 L-1900 1000 Z" fill="url(#tk25-ground)" />
          <path d="M-1900 264 Q0 248 1900 264" fill="none" opacity="0.65" stroke="#B4F0A0" strokeWidth="4" />

          {/* === WOODEN ORCHARD WHITEBOARD (Right-Center, user's marker-tally style!) === */}
          <g transform="translate(190, -20)">
            {/* Wooden stand posts */}
            <rect fill="#7A4F2F" height="120" rx="6" stroke="#4D301A" strokeWidth="3" width="24" x="-220" y="185" />
            <rect fill="#7A4F2F" height="120" rx="6" stroke="#4D301A" strokeWidth="3" width="24" x="196" y="185" />
            {/* Wooden frame + warm clean whiteboard surface */}
            <rect fill="#8C5B36" height="408" rx="26" stroke="#54341C" strokeWidth="5" width="668" x="-334" y="-204" />
            <rect fill="#FDFCF7" height="376" rx="18" width="636" x="-318" y="-188" />

            {/* === LEFT SIDE OF BOARD: Vertical 2 + 2 = 4 in Blue Marker === */}
            <text fill={C.marker} fontFamily="Arial, sans-serif" fontSize="92" fontWeight="700" opacity={p2a} textAnchor="middle" x="-168" y="-62">2</text>
            <text fill={C.marker} fontFamily="Arial, sans-serif" fontSize="78" fontWeight="700" opacity={p2b} textAnchor="middle" x="-242" y="42">+</text>
            <text fill={C.marker} fontFamily="Arial, sans-serif" fontSize="92" fontWeight="700" opacity={p2b} textAnchor="middle" x="-168" y="46">2</text>
            {/* Hand-drawn thick marker underline */}
            <DrawPath d="M-268 74 Q-188 68 -108 74" length={170} progress={p2b} width={10} />

            {/* Final Answer "4" drawn in glowing emerald marker */}
            <text
              fill={C.emerald}
              fontFamily="Arial, sans-serif"
              fontSize="102"
              fontWeight="700"
              opacity={pAns}
              textAnchor="middle"
              transform={`translate(-168, 166) scale(${0.8 + pAns * 0.2})`}
              x="0"
              y="0"
            >
              4
            </text>

            {/* === RIGHT SIDE OF BOARD: Curved pointer lines + Tally Sticks | | | | + Circled ①②③④ === */}
            {/* Curved connector from top "2" to first 2 tally sticks */}
            <DrawPath d="M-126 -96 Q-35 -126 38 -88" length={220} progress={pLineA} width={6} />
            {/* 2 Tally sticks for top "2" */}
            <DrawPath d="M62 -106 L62 -28" length={90} progress={pTallyA} width={8} />
            <DrawPath d="M112 -106 L112 -28" length={90} progress={Math.max(0, pTallyA * 2 - 0.5)} width={8} />

            {/* Curved connector from bottom "2" to next 2 tally sticks */}
            <DrawPath d="M-126 14 Q-15 16 142 -28" length={320} progress={pLineB} width={6} />
            {/* 2 Tally sticks for bottom "2" */}
            <DrawPath d="M168 -106 L168 -28" length={90} progress={pTallyB} width={8} />
            <DrawPath d="M218 -106 L218 -28" length={90} progress={Math.max(0, pTallyB * 2 - 0.5)} width={8} />

            {/* Circled Counting Numbers ① ② ③ ④ popping one-by-one above each tally stick! */}
            {[
              {x: 62, n: '১', p: pCount1},
              {x: 112, n: '২', p: pCount2},
              {x: 168, n: '৩', p: pCount3},
              {x: 218, n: '৪', p: pCount4},
            ].map((item) =>
              item.p > 0.02 ? (
                <g key={item.n} opacity={item.p} transform={`translate(${item.x}, -142) scale(${0.65 + item.p * 0.35})`}>
                  <circle cx="0" cy="0" fill="#E6F4FF" r="22" stroke={C.marker} strokeWidth="3.5" />
                  <text fill={C.marker} fontFamily={font} fontSize="26" textAnchor="middle" x="0" y="9">{item.n}</text>
                </g>
              ) : null
            )}

            {/* Story apples right below the tally sticks on the board */}
            <Apple opacity={p2a} scale={0.92} x={56} y={76} />
            <Apple opacity={p2a} scale={0.92} x={112} y={76} />
            <Apple opacity={p2b} scale={0.92} x={174} y={76} />
            <Apple opacity={p2b} scale={0.92} x={230} y={76} />

            {/* Celebration badge inside board when 2 + 2 = 4 completes */}
            {pAns > 0.05 ? (
              <g opacity={pAns} transform="translate(142, 148)">
                <rect fill="#E6F9EE" height="48" rx="24" stroke={C.emerald} strokeWidth="3" width="246" x="-123" y="-24" />
                <text fill="#14693E" fontFamily={font} fontSize="26" textAnchor="middle" x="0" y="9">২ + ২ = ৪ টি আপেল!</text>
              </g>
            ) : null}
          </g>

          {/* === RIGGED BUNNY CHARACTER: TUKTUK === */}
          <RiggedTuktuk frame={frame} pose={tuktukPose} x={tuktukX} y={268} />

          {/* Celebration sparkles around Tuktuk when answer is solved */}
          {pAns > 0.1 ? (
            <g opacity={pAns}>
              {[-68, -22, 34, 72].map((dx, si) => (
                <circle
                  cx={tuktukX + dx}
                  cy={35 - si * 18 + Math.sin((frame + si * 9) / 6) * 14}
                  fill={si % 2 ? C.gold : '#5CE1FF'}
                  key={si}
                  r={7}
                />
              ))}
            </g>
          ) : null}
        </svg>
      </Layer>

      {/* Foreground plane (z = -320): Out-of-focus meadow grass blades */}
      <Layer blur z={-320}>
        {[
          {x: -760, y: 360, s: 1.05},
          {x: 780, y: 365, s: 1.15},
        ].map((g, i) => (
          <At anchor="bottom" key={i} style={{transform: `translate(-50%, -100%) scale(${g.s})`}} x={g.x} y={g.y}>
            <svg height={220} viewBox="0 0 240 220" width={240}>
              {[0, 1, 2, 3, 4].map((b) => (
                <path
                  d={`M${54 + b * 32} 220 Q${46 + b * 34} ${118 - b * 6} ${26 + b * 42 + Math.sin((frame + b * 10) / 18) * 6} ${22 + (b % 2) * 28}`}
                  fill="none"
                  key={b}
                  stroke={b % 2 ? '#2B7D42' : '#1B5A2E'}
                  strokeLinecap="round"
                  strokeWidth="13"
                />
              ))}
            </svg>
          </At>
        ))}
      </Layer>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.03} vignette={0.24} warmBloom={0.12} />

        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(12, 36, 56, 0.74)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 18,
            left: 48,
            padding: '12px 24px',
            position: 'absolute',
            top: 32,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 20}}>MUSE 2.5D STORY DEMO · ছোটদের গণিত</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 42, lineHeight: 1.2, marginTop: 2}}>টুকটুকের যোগ শেখা — ২ + ২ = ৪</div>
        </div>

        {/* Single-line 4-stage live progress pill */}
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(12, 36, 56, 0.86)',
            border: `1.5px solid ${pAns > 0.5 ? C.emerald : 'rgba(255,255,255,0.22)'}`,
            borderRadius: 999,
            bottom: 28,
            display: 'flex',
            gap: 12,
            left: '50%',
            opacity: prog(frame, 8, 18),
            padding: '8px 24px',
            position: 'absolute',
            transform: 'translateX(-50%)',
          }}
        >
          {['১. ২টি আপেল', '২. আরও ২টি যোগ', '৩. দাগ গুনে ①②③④', '৪. মোট ৪টি!'].map((step, idx) => {
            const isActive = pAns > 0.5 || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(40, 168, 102, 0.28)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(218, 238, 248, 0.56)', fontFamily: font, fontSize: 23, padding: '4px 14px', whiteSpace: 'nowrap'}}>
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
