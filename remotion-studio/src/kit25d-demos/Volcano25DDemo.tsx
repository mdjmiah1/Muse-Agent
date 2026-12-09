import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  enterStyle,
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
 * 14-second 2.5D Geography demo: আগ্নেয়গিরি ও পৃথিবীর স্তর (Volcano & Earth Cutaway).
 * Features full-width underground crust/mantle/magma chamber cutaway, serrated
 * basalt volcanic cone, glowing magma conduit, erupting lava & ash plume,
 * multi-layer parallax volcanic ridges, and CinemaGrade finish.
 */
const CUES = {
  intro: 0.3,
  chamber: 1.0,
  pushConduit: 3.4,
  conduit: 4.3,
  panCrater: 7.0,
  erupt: 7.7,
  pullBack: 10.6,
  summary: 11.6,
  end: 13.8,
};

const C = {
  skyTop: '#1A2B45',
  skyMid: '#4A556E',
  skyLow: '#C97B59',
  skyHorizon: '#F2B880',
  mtFar: '#3A465C',
  mtMid: '#3C3A47',
  basaltLit: '#5A555C',
  basaltShade: '#2A262D',
  crustTop: '#6B4E38',
  crustDeep: '#4B3426',
  mantle: '#7A2E1D',
  magmaCore: '#FFF08A',
  magmaMid: '#FF7B24',
  magmaDeep: '#C92A14',
  ash: '#4A4750',
  gold: '#F6C94E',
};

export const Volcano25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 40, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('pushConduit'), cam: {x: 0, y: 120, dolly: 90}},
    {frame: cue('pushConduit') + 52, cam: {x: 15, y: 80, dolly: 420, roll: -1.0}},
    {frame: cue('panCrater'), cam: {x: 15, y: 60, dolly: 420, roll: -0.8}},
    {frame: cue('panCrater') + 48, cam: {x: 10, y: -205, dolly: 470, roll: 1.0}},
    {frame: cue('pullBack'), cam: {x: 10, y: -200, dolly: 460, roll: 0.8}},
    {frame: cue('pullBack') + 52, cam: {x: 0, y: 35, dolly: 35, roll: 0}},
    {frame: cue('end'), cam: {dolly: 55}},
  ]);

  const pulse = 0.88 + Math.sin(frame / 10) * 0.12;
  const eruptP = prog(frame, cue('erupt'), 32);
  const magmaActive = window01(frame, cue('chamber'), cue('end') + 20, 20, 20);
  const ashFloat = idle(frame, 3, 1.1, 100);
  const activeStage = frame < cue('pushConduit') ? 0 : frame < cue('panCrater') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background={`linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 42%, ${C.skyLow} 76%, ${C.skyHorizon} 100%)`} camera={camera}>
      {/* Far plane (z = 1600): Dusk volcanic horizon & distant jagged silhouettes */}
      <Layer z={1600}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.mtFar} id="vol25-far" strength={0.55} />
          </defs>
          <path
            d="M-3200 300 L-2400 -40 L-1850 110 L-1240 -140 L-620 120 L20 -110 L760 115 L1480 -160 L2160 80 L3200 -60 L3200 1700 L-3200 1700 Z"
            fill="url(#vol25-far)"
          />
        </svg>
      </Layer>

      {/* Midground (z = 820): Volcanic ridges & warm blurred atmospheric haze */}
      <Layer z={820}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.mtMid} id="vol25-mid" strength={0.75} />
            <linearGradient id="vol25-haze" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#F4B284" stopOpacity="0" />
              <stop offset="0.5" stopColor="#F4B284" stopOpacity="0.34" />
              <stop offset="1" stopColor="#F4B284" stopOpacity="0" />
            </linearGradient>
            <filter height="200%" id="vol25-blur" width="120%" x="-10%" y="-50%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          <path d="M-2500 320 L-1680 95 L-980 235 L-340 120 L480 240 L1260 65 L2500 280 L2500 1600 L-2500 1600 Z" fill="url(#vol25-mid)" />
          <g filter="url(#vol25-blur)">
            <ellipse cx={-750 + Math.sin(frame / 45) * 30} cy="255" fill="url(#vol25-haze)" rx="900" ry="95" />
            <ellipse cx={760 - Math.sin(frame / 48) * 30} cy="245" fill="url(#vol25-haze)" rx="900" ry="95" />
          </g>
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Full-width Earth Cutaway + Sculpted Volcano + Magma + Eruption */}
      <Layer blur z={0}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="vol25-cone-lit" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#726A73" />
              <stop offset="0.55" stopColor={C.basaltLit} />
              <stop offset="1" stopColor="#3B353F" />
            </linearGradient>
            <linearGradient id="vol25-cone-shade" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#3B3540" />
              <stop offset="1" stopColor={C.basaltShade} />
            </linearGradient>
            <linearGradient id="vol25-crust" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={C.crustTop} />
              <stop offset="1" stopColor={C.crustDeep} />
            </linearGradient>
            <linearGradient id="vol25-mantle" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={C.mantle} />
              <stop offset="1" stopColor="#4A170D" />
            </linearGradient>
            <radialGradient id="vol25-magma-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0" stopColor={C.magmaCore} />
              <stop offset="0.45" stopColor={C.magmaMid} />
              <stop offset="1" stopColor={C.magmaDeep} />
            </radialGradient>
            <filter height="220%" id="vol25-glow-blur" width="220%" x="-60%" y="-60%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          {/* Ash & smoke plume billowing from crater */}
          <g opacity={0.35 + eruptP * 0.65} transform={`translate(${ashFloat.y * 1.4}, ${-eruptP * 28})`}>
            <ellipse cx="-18" cy="-355" fill="#3E3B45" filter="url(#vol25-glow-blur)" opacity="0.7" rx="145" ry="72" />
            <ellipse cx="-55" cy="-320" fill="#524E59" rx="95" ry="52" />
            <ellipse cx="42" cy="-335" fill="#46424D" rx="105" ry="58" />
            <ellipse cx="0" cy="-395" fill="#5D5864" rx="130" ry="62" />
            {/* Warm orange under-glow inside the ash cloud from crater */}
            <ellipse cx="0" cy="-275" fill="#FF7B24" filter="url(#vol25-glow-blur)" opacity={0.55 * pulse} rx="115" ry="42" />
          </g>

          {/* === FULL-WIDTH UNDERGROUND EARTH LAYERS (y >= 225) === */}
          {/* Crust layer */}
          <path d="M-1600 225 Q-600 214 0 225 T 1600 225 L1600 385 Q600 400 0 385 T -1600 390 Z" fill="url(#vol25-crust)" />
          {/* Upper Mantle layer */}
          <path d="M-1600 385 Q-600 374 0 385 T 1600 385 L1600 1000 L-1600 1000 Z" fill="url(#vol25-mantle)" />
          {/* Surface volcanic rock lip */}
          <path d="M-1600 222 Q-600 210 0 222 T 1600 222 L1600 242 Q600 232 0 242 T -1600 242 Z" fill="#4E4239" />

          {/* Underground rock strata & boulders */}
          {[
            [-740, 290, 24, 10],
            [-490, 340, 18, 8],
            [-280, 280, 14, 7],
            [310, 315, 22, 9],
            [580, 275, 19, 8],
            [790, 345, 25, 10],
          ].map(([rx, ry, rw, rh], i) => (
            <ellipse cx={rx} cy={ry} fill="#36241B" key={i} opacity="0.55" rx={rw} ry={rh} />
          ))}

          {/* === SCULPTED SERRATED VOLCANO CONE === */}
          {/* Left lit basalt slope */}
          <path
            d="M-560 230 L-360 120 L-220 10 L-130 -95 L-68 -212 L0 -202 L68 -212 L135 -92 L235 18 L370 125 L560 230 Z"
            fill="url(#vol25-cone-lit)"
          />
          {/* Right shaded basalt slope */}
          <path d="M0 -202 L68 -212 L135 -92 L235 18 L370 125 L560 230 L28 230 L16 -80 Z" fill="url(#vol25-cone-shade)" />
          {/* Lit rocky ridge highlight on left flank */}
          <path d="M-220 10 L-130 -95 L-68 -212" fill="none" opacity="0.5" stroke="#B8A9A8" strokeLinecap="round" strokeWidth="3.5" />

          {/* === MAGMA CHAMBER + CENTRAL CONDUIT + SIDE VENT === */}
          {/* Outer heat aura */}
          <ellipse cx="0" cy="435" fill="#FF6B1A" filter="url(#vol25-glow-blur)" opacity={0.45 * pulse} rx="290" ry="105" />
          {/* Glowing Magma Chamber */}
          <path
            d="M-235 450 Q-250 375 -115 352 Q-45 340 -34 310 L34 310 Q45 340 122 354 Q255 378 235 452 Q185 520 0 525 Q-185 520 -235 450 Z"
            fill="url(#vol25-magma-glow)"
          />
          {/* Main Central Conduit (Pipe) from chamber up to crater */}
          <path d="M-34 345 C-28 210 -26 60 -22 -208 L22 -208 C26 60 28 210 34 345 Z" fill="url(#vol25-magma-glow)" />
          {/* Hot white-yellow core inside conduit */}
          <path d="M-10 355 C-8 210 -7 60 -6 -204 L6 -204 C7 60 8 210 10 355 Z" fill={C.magmaCore} opacity={0.75 * pulse} />
          {/* Side branch dike */}
          <path d="M18 95 Q105 45 152 -25 L164 -15 Q116 62 22 118 Z" fill="url(#vol25-magma-glow)" opacity="0.88" />

          {/* Flowing surface lava streams spilling down both flanks during eruption */}
          <path
            d="M-56 -208 Q-95 -140 -128 -70 T -215 65"
            fill="none"
            opacity={eruptP}
            stroke={C.magmaMid}
            strokeLinecap="round"
            strokeWidth="12"
          />
          <path
            d="M-56 -208 Q-95 -140 -128 -70 T -215 65"
            fill="none"
            opacity={eruptP * 0.85}
            stroke={C.magmaCore}
            strokeDasharray="14 24"
            strokeDashoffset={-frame * 2.5}
            strokeLinecap="round"
            strokeWidth="4.5"
          />
          <path
            d="M52 -208 Q102 -135 148 -58 T 235 72"
            fill="none"
            opacity={eruptP}
            stroke={C.magmaMid}
            strokeLinecap="round"
            strokeWidth="11"
          />
        </svg>

        {/* Rising glowing magma bubbles inside the conduit */}
        <FlowDots
          active={magmaActive}
          count={7}
          ctrl={{x: 0, y: 80}}
          fps={fps}
          frame={frame}
          from={{x: 0, y: 420}}
          render={(i) => (
            <div
              style={{
                background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #FFE97D 58%, #FF6A1A)',
                borderRadius: '50%',
                boxShadow: '0 0 16px #FF8C24',
                height: 15 + (i % 3) * 4,
                width: 15 + (i % 3) * 4,
              }}
            />
          )}
          to={{x: 0, y: -215}}
          travelSeconds={2.2}
        />

        {/* Erupting lava bombs arcing left & right from the crater */}
        <FlowDots
          active={eruptP}
          count={5}
          ctrl={{x: -115, y: -390}}
          fps={fps}
          frame={frame}
          from={{x: -10, y: -212}}
          render={() => <div style={{background: '#FFF199', borderRadius: '50%', boxShadow: '0 0 14px #FF5E14', height: 14, width: 14}} />}
          to={{x: -245, y: -45}}
          travelSeconds={1.4}
        />
        <FlowDots
          active={eruptP}
          count={5}
          ctrl={{x: 120, y: -385}}
          fps={fps}
          frame={frame + 12}
          from={{x: 10, y: -212}}
          render={() => <div style={{background: '#FFF199', borderRadius: '50%', boxShadow: '0 0 14px #FF5E14', height: 14, width: 14}} />}
          to={{x: 255, y: -35}}
          travelSeconds={1.4}
        />
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -120, y: 430, z: 0}} color={C.magmaMid} dx={-210} dy={-45} fontFamily={font} progress={window01(frame, cue('chamber'), cue('pushConduit') + 14, 20, 14)}>
        ১. ম্যাগমা চেম্বার — উত্তপ্ত গলিত শিলা
      </Callout>
      <Callout anchor={{x: 18, y: 40, z: 0}} color={C.gold} dx={195} dy={-55} fontFamily={font} progress={window01(frame, cue('conduit'), cue('panCrater') + 12, 20, 14)}>
        ২. নালিপথ (Conduit) — চাপে ম্যাগমা ওপরে ওঠে
      </Callout>
      <Callout anchor={{x: 42, y: -215, z: 0}} color="#FF8E42" dx={195} dy={-95} fontFamily={font} progress={window01(frame, cue('erupt'), cue('pullBack') + 12, 20, 14)}>
        ৩. জ্বালামুখ ও লাভা উদ্‌গিরণ
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.32} warmBloom={0.12} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(18, 22, 34, 0.74)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 18,
            boxShadow: '0 14px 36px rgba(4, 8, 16, 0.34)',
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · ভূগোল</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>আগ্নেয়গিরি ও পৃথিবীর স্তর</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(18, 22, 34, 0.86)',
            border: `1.5px solid ${frame >= cue('summary') ? C.gold : 'rgba(255,255,255,0.22)'}`,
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
          {['১. ম্যাগমা চেম্বার', '২. নালিপথ', '৩. অগ্ন্যুৎপাত', '৪. ভূ-স্তর'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(255, 123, 36, 0.28)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(225, 232, 240, 0.56)', fontFamily: font, fontSize: 25, padding: '4px 16px'}}>
                  {step}
                </span>
                {idx < 3 ? <span style={{color: C.gold, fontSize: 22, opacity: 0.75}}>→</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      </ScreenLayer>
    </Stage>
  );
};
