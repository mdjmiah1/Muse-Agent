import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  ContactShadow,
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
 * 16-second (480 frames @ 30 fps) 2.5D Math Visual Proof:
 * পিথাগোরাসের উপপাদ্য (Pythagorean Theorem: a² + b² = c²)
 *
 * Uses exact 3–4–5 right triangle geometry (U = 54 px):
 * - 9 cyan unit tiles (3×3 = a²) and 16 amber unit tiles (4×4 = b²)
 *   physically lift, rotate by +36.87°, and fly into the 25 slots of the
 *   5×5 hypotenuse square (c²), proving 9 + 16 = 25 visually!
 * - Continuous 2.5D dolly/pan/roll camera choreography + CinemaGrade.
 */
const CUES = {
  intro: 0.3,
  triangle: 0.9,
  squaresAB: 3.4,
  squareC: 6.8,
  transfer: 7.6,
  complete: 12.2,
  end: 15.8,
};

const U = 54; // 1 unit = 54 world px
// Right-angle vertex O, vertical leg a = 3U up to A, horizontal leg b = 4U right to B
const OX = -108;
const OY = 108;
const AX = OX;
const AY = OY - 3 * U; // -54
const BX = OX + 4 * U; // +108
const BY = OY;

// Unit vectors along hypotenuse A→B (length 5U = 270) and outward normal (up-right)
const UX = 0.8;
const UY = 0.6;
const NX = 0.6;
const NY = -0.8;
const HYP_DEG = (Math.atan2(3, 4) * 180) / Math.PI; // 36.8699°

type TileSpec = {
  id: string;
  kind: 'a' | 'b';
  srcX: number;
  srcY: number;
  dstX: number;
  dstY: number;
  order: number;
};

// Build exact 25 tile mappings: 9 from a² (cyan) + 16 from b² (amber) → 25 slots of c²
const TILES: TileSpec[] = (() => {
  const list: TileSpec[] = [];
  const dstAt = (idx: number) => {
    const col = idx % 5;
    const row = Math.floor(idx / 5);
    return {
      x: AX + (col + 0.5) * U * UX + (row + 0.5) * U * NX,
      y: AY + (col + 0.5) * U * UY + (row + 0.5) * U * NY,
    };
  };
  let slot = 0;
  // 9 tiles of a² (left of vertical leg OA: x from OX-3U to OX, y from AY to OY)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const dst = dstAt(slot);
      list.push({
        id: `a-${r}-${c}`,
        kind: 'a',
        srcX: OX - (3 - c - 0.5) * U,
        srcY: AY + (r + 0.5) * U,
        dstX: dst.x,
        dstY: dst.y,
        order: slot,
      });
      slot++;
    }
  }
  // 16 tiles of b² (below horizontal leg OB: x from OX to BX, y from OY to OY+4U)
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const dst = dstAt(slot);
      list.push({
        id: `b-${r}-${c}`,
        kind: 'b',
        srcX: OX + (c + 0.5) * U,
        srcY: OY + (r + 0.5) * U,
        dstX: dst.x,
        dstY: dst.y,
        order: slot,
      });
      slot++;
    }
  }
  return list;
})();

const C = {
  bgTop: '#071526',
  bgMid: '#0F2845',
  bgLow: '#06111F',
  cyan: '#38CEF5',
  cyanDark: '#1676A6',
  amber: '#F7B733',
  amberDark: '#B36B12',
  emerald: '#3BE39A',
  gold: '#F6C94E',
};

export const Pythagoras25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  // Continuous dynamic 2.5D camera movement across all 4 proof beats
  const baseCam = cameraAt(frame, [
    {frame: 0, cam: {x: -30, y: 40, zoom: 0.92, dolly: -80, roll: -1.1, focusZ: 0}},
    {frame: cue('squaresAB'), cam: {x: 0, y: 55, zoom: 0.96, dolly: 120, roll: 0.5}},
    {frame: cue('squareC'), cam: {x: -35, y: 120, zoom: 0.95, dolly: 140, roll: -0.9}},
    {frame: cue('transfer') + 50, cam: {x: 85, y: -55, zoom: 0.98, dolly: 180, roll: 1.0}},
    {frame: cue('complete'), cam: {x: 70, y: -85, zoom: 0.95, dolly: 110, roll: -0.6}},
    {frame: cue('end'), cam: {x: 20, y: 15, zoom: 0.88, dolly: -40, roll: 0}},
  ]);
  const camera = {
    ...baseCam,
    x: baseCam.x + Math.sin(frame / 32) * 8,
    y: baseCam.y + Math.cos(frame / 28) * 6,
  };

  const triP = prog(frame, cue('triangle'), 28);
  const sqAP = prog(frame, cue('squaresAB'), 26);
  const sqBP = prog(frame, cue('squaresAB') + 18, 26);
  const sqCP = prog(frame, cue('squareC'), 28);
  const doneP = prog(frame, cue('complete'), 24);
  const activeStage = frame < cue('squaresAB') ? 0 : frame < cue('transfer') ? 1 : frame < cue('complete') ? 2 : 3;

  // 4 corners of c² square
  const c1x = AX + 5 * U * NX;
  const c1y = AY + 5 * U * NY;
  const c2x = BX + 5 * U * NX;
  const c2y = BY + 5 * U * NY;

  return (
    <Stage background={`radial-gradient(ellipse at 50% 42%, ${C.bgMid} 0%, ${C.bgLow} 65%, ${C.bgTop} 100%)`} camera={camera}>
      {/* Far plane (z = 1400): Architectural drafting blueprint grid */}
      <Layer z={1400}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          {Array.from({length: 29}, (_, i) => {
            const x = -2800 + i * 200;
            return <line key={`vx-${i}`} stroke="#4EA8DE" strokeOpacity="0.09" strokeWidth="2" x1={x} x2={x} y1={-1600} y2={1600} />;
          })}
          {Array.from({length: 19}, (_, i) => {
            const y = -1600 + i * 200;
            return <line key={`hy-${i}`} stroke="#4EA8DE" strokeOpacity="0.09" strokeWidth="2" x1={-2800} x2={2800} y1={y} y2={y} />;
          })}
        </svg>
      </Layer>

      {/* Mid plane (z = 650): Soft glowing mathematical halo behind the proof */}
      <Layer z={650}>
        <At x={40} y={-20}>
          <div style={{background: 'radial-gradient(circle, rgba(56,206,245,0.16) 0%, transparent 64%)', borderRadius: '50%', height: 1100, width: 1100}} />
        </At>
      </Layer>

      {/* Hero Subject plane (z = 0): 3-4-5 Right Triangle, a²/b²/c² Grids & Flying Proof Tiles */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.42} width={540} x={0} y={350} />

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="py25-tri" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#264C73" />
              <stop offset="1" stopColor="#142C47" />
            </linearGradient>
            <filter height="220%" id="py25-glow" width="220%" x="-60%" y="-60%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>

          {/* Ghost base frames for a² (left) and b² (bottom) so students always see where tiles came from */}
          <g opacity={sqAP}>
            <rect fill="rgba(56,206,245,0.12)" height={3 * U} rx="6" stroke={C.cyan} strokeDasharray="8 6" strokeWidth="3" width={3 * U} x={OX - 3 * U} y={AY} />
            <text fill={C.cyan} fontFamily="Arial, sans-serif" fontSize="28" fontWeight="700" textAnchor="middle" x={OX - 1.5 * U} y={AY - 16}>a² = 9</text>
          </g>
          <g opacity={sqBP}>
            <rect fill="rgba(247,183,51,0.12)" height={4 * U} rx="6" stroke={C.amber} strokeDasharray="8 6" strokeWidth="3" width={4 * U} x={OX} y={OY} />
            <text fill={C.amber} fontFamily="Arial, sans-serif" fontSize="28" fontWeight="700" textAnchor="middle" x={OX + 2 * U} y={OY + 4 * U + 36}>b² = 16</text>
          </g>

          {/* Target c² 5×5 grid frame along the hypotenuse */}
          <g opacity={sqCP}>
            {doneP > 0.1 ? (
              <polygon fill={C.emerald} filter="url(#py25-glow)" opacity={doneP * 0.35} points={`${AX},${AY} ${BX},${BY} ${c2x},${c2y} ${c1x},${c1y}`} />
            ) : null}
            <polygon
              fill="rgba(59,227,154,0.1)"
              points={`${AX},${AY} ${BX},${BY} ${c2x},${c2y} ${c1x},${c1y}`}
              stroke={C.emerald}
              strokeWidth="4"
            />
            {/* Internal 5×5 grid guide lines */}
            {[1, 2, 3, 4].map((k) => (
              <React.Fragment key={k}>
                <line
                  stroke={C.emerald}
                  strokeOpacity="0.32"
                  strokeWidth="2"
                  x1={AX + k * U * UX}
                  x2={c1x + k * U * UX}
                  y1={AY + k * U * UY}
                  y2={c1y + k * U * UY}
                />
                <line
                  stroke={C.emerald}
                  strokeOpacity="0.32"
                  strokeWidth="2"
                  x1={AX + k * U * NX}
                  x2={BX + k * U * NX}
                  y1={AY + k * U * NY}
                  y2={BY + k * U * NY}
                />
              </React.Fragment>
            ))}
            <text
              fill={C.emerald}
              fontFamily="Arial, sans-serif"
              fontSize="30"
              fontWeight="700"
              textAnchor="middle"
              x={(c1x + c2x) / 2 + 28}
              y={(c1y + c2y) / 2 - 22}
            >
              c² = 25
            </text>
          </g>

          {/* === HERO 3–4–5 RIGHT TRIANGLE === */}
          <g opacity={triP}>
            <polygon fill="url(#py25-tri)" points={`${OX},${OY} ${AX},${AY} ${BX},${BY}`} stroke="#FFFFFF" strokeLinejoin="round" strokeWidth="5" />
            {/* 90° Right-Angle Square Marker at vertex O */}
            <path d={`M${OX} ${OY - 26} L${OX + 26} ${OY - 26} L${OX + 26} ${OY}`} fill="none" stroke={C.gold} strokeWidth="4" />
            <text fill={C.gold} fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" x={OX + 34} y={OY - 10}>90°</text>
            {/* Side labels inside triangle edges */}
            <text fill={C.cyan} fontFamily="Arial, sans-serif" fontSize="24" fontWeight="700" x={OX + 12} y={(OY + AY) / 2 + 6}>a = 3</text>
            <text fill={C.amber} fontFamily="Arial, sans-serif" fontSize="24" fontWeight="700" textAnchor="middle" x={(OX + BX) / 2} y={OY - 12}>b = 4</text>
            <text fill={C.emerald} fontFamily="Arial, sans-serif" fontSize="24" fontWeight="700" textAnchor="middle" transform={`rotate(${HYP_DEG} ${(AX + BX) / 2 + 6} ${(AY + BY) / 2 + 12})`} x={(AX + BX) / 2 + 6} y={(AY + BY) / 2 + 22}>c = 5</text>
          </g>

          {/* === 25 ANIMATED UNIT TILES FLYING FROM a² & b² INTO c² === */}
          {TILES.map((tile) => {
            const appearStart = tile.kind === 'a' ? cue('squaresAB') + tile.order * 1.5 : cue('squaresAB') + 18 + (tile.order - 9) * 1.2;
            const appearP = prog(frame, appearStart, 14);
            if (appearP <= 0.01) return null;

            const flyStart = cue('transfer') + tile.order * 4.2;
            const flyP = prog(frame, flyStart, 28, Easing.bezier(0.22, 1, 0.36, 1));
            // Smooth parabolic lift arc during flight
            const arcLift = Math.sin(flyP * Math.PI) * 58;
            const cx = interpolate(flyP, [0, 1], [tile.srcX, tile.dstX]);
            const cy = interpolate(flyP, [0, 1], [tile.srcY, tile.dstY]) - arcLift;
            const rot = interpolate(flyP, [0, 1], [0, HYP_DEG]);
            const sc = appearP * (1 + Math.sin(flyP * Math.PI) * 0.12);

            const fill = tile.kind === 'a' ? C.cyan : C.amber;
            const stroke = tile.kind === 'a' ? C.cyanDark : C.amberDark;

            return (
              <g key={tile.id} opacity={appearP} transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${sc})`}>
                <rect fill={fill} height={U - 6} rx="6" stroke={stroke} strokeWidth="2.5" width={U - 6} x={-(U - 6) / 2} y={-(U - 6) / 2} />
                {/* Specular top-left highlight bevel on every 2.5D tile */}
                <rect fill="#FFFFFF" height="7" opacity="0.34" rx="3" width={U - 16} x={-(U - 16) / 2} y={-(U - 6) / 2 + 4} />
              </g>
            );
          })}
        </svg>
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: OX, y: OY, z: 0}} color={C.gold} dx={-215} dy={-165} fontFamily={font} progress={window01(frame, cue('triangle') + 8, cue('squaresAB') + 10, 18, 14)}>
        ১. সমকোণী ত্রিভুজ — কোণ ৯০° (বাহু ৩, ৪, ৫)
      </Callout>
      <Callout anchor={{x: OX - 1.5 * U, y: AY + 1.5 * U, z: 0}} color={C.cyan} dx={-195} dy={-135} fontFamily={font} progress={window01(frame, cue('squaresAB') + 14, cue('squareC') + 8, 18, 14)}>
        ২. দুই বাহুর বর্গ: a² = ৯ এবং b² = ১৬
      </Callout>
      <Callout anchor={{x: (c1x + c2x) / 2 - 40, y: (c1y + c2y) / 2 + 60, z: 0}} color={C.emerald} dx={190} dy={-65} fontFamily={font} progress={window01(frame, cue('transfer') + 26, cue('complete') + 12, 18, 14)}>
        ৩. ৯ + ১৬ = ২৫ টি টাইল হুবহু c² পূর্ণ করে!
      </Callout>

      {/* Screen-space HUD: Title, Final Equation Banner, Active 4-Stage Bar + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.32} warmBloom={0.1} />

        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 22, 40, 0.78)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 18,
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · গণিত (জ্যামিতি)</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>পিথাগোরাসের উপপাদ্য</div>
        </div>

        {/* Final Equation Reveal Card */}
        {doneP > 0.02 ? (
          <div
            style={{
              backdropFilter: 'blur(12px)',
              background: 'rgba(8, 26, 44, 0.88)',
              border: `2px solid ${C.emerald}`,
              borderRadius: 20,
              boxShadow: '0 18px 46px rgba(0, 12, 24, 0.5)',
              color: '#FFFFFF',
              opacity: doneP,
              padding: '16px 34px',
              position: 'absolute',
              right: 56,
              top: 42,
              transform: `translateY(${(1 - doneP) * 18}px)`,
            }}
          >
            <div style={{color: C.emerald, fontFamily: font, fontSize: 20}}>প্রমাণিত সূত্র</div>
            <div style={{fontFamily: 'Arial, sans-serif', fontSize: 38, fontWeight: 700, marginTop: 4}}>
              <span style={{color: C.cyan}}>a²</span> + <span style={{color: C.amber}}>b²</span> = <span style={{color: C.emerald}}>c²</span>
            </div>
            <div style={{color: '#CFE6F7', fontFamily: 'Arial, sans-serif', fontSize: 22, marginTop: 4}}>3² + 4² = 5²  →  9 + 16 = 25</div>
          </div>
        ) : null}

        {/* Single-line 4-stage live progress bar */}
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 22, 40, 0.86)',
            border: `1.5px solid ${doneP > 0.5 ? C.emerald : 'rgba(255,255,255,0.22)'}`,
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
          {['১. সমকোণী ত্রিভুজ', '২. a² ও b² বর্গ', '৩. টাইল স্থানান্তর', '৪. a² + b² = c²'].map((step, idx) => {
            const isActive = doneP > 0.5 || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(59, 227, 154, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(215, 232, 245, 0.56)', fontFamily: font, fontSize: 24, padding: '4px 14px', whiteSpace: 'nowrap'}}>
                  {step}
                </span>
                {idx < 3 ? <span style={{color: C.gold, fontSize: 22, opacity: 0.78}}>→</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      </ScreenLayer>
    </Stage>
  );
};
