import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  ContactShadow,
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
 * 14-second 2.5D Biology demo: পাতা → কোষ → ক্লোরোপ্লাস্ট জুম (Plant Cell Zoom).
 * Seamless multi-scale 2.5D dolly push-in: starts on a sculpted plant cell
 * wall, central vacuole, and nucleus, then pushes deep into a glowing
 * chloroplast showing stacked thylakoid grana absorbing golden photons!
 */
const CUES = {
  intro: 0.3,
  cellWall: 1.0,
  pushChloro: 4.0,
  chloro: 5.2,
  photons: 7.4,
  pullBack: 10.8,
  summary: 11.7,
  end: 13.8,
};

const C = {
  bgTop: '#0A2922',
  bgMid: '#13473A',
  bgLow: '#091F1B',
  wallOuter: '#2E7A4B',
  wallInner: '#59B06B',
  cyto: '#D8F2D6',
  vacuole: '#7CCEF5',
  nucleus: '#7D63B8',
  chloroOuter: '#267847',
  chloroInner: '#A8E09B',
  thylakoid: '#398F54',
  gold: '#F6CA4E',
};

export const PlantCellZoom25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 15, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('pushChloro'), cam: {x: -20, y: 15, dolly: 70}},
    {frame: cue('pushChloro') + 58, cam: {x: 195, y: -55, dolly: 560, roll: -1.3}},
    {frame: cue('pullBack'), cam: {x: 195, y: -55, dolly: 575, roll: -1.1}},
    {frame: cue('pullBack') + 54, cam: {x: 0, y: 15, dolly: 35, roll: 0}},
    {frame: cue('end'), cam: {dolly: 55}},
  ]);

  const organIdle = idle(frame, 3, 0.7, 110);
  const photonActive = window01(frame, cue('photons') - 12, cue('end') + 20, 18, 20);
  const activeStage = frame < cue('pushChloro') ? 0 : frame < cue('photons') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background={`radial-gradient(ellipse at 50% 42%, ${C.bgMid} 0%, ${C.bgLow} 64%, ${C.bgTop} 100%)`} camera={camera}>
      {/* Far plane (z = 1400): Neighboring translucent hexagonal leaf tissue cells */}
      <Layer blur z={1400}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          {[
            [-1150, -420],
            [1150, -420],
            [-1150, 480],
            [1150, 480],
            [0, -960],
            [0, 960],
          ].map(([hx, hy], i) => (
            <polygon
              fill="rgba(89, 176, 107, 0.12)"
              key={i}
              points={`${hx - 480},${hy - 260} ${hx + 480},${hy - 260} ${hx + 620},${hy} ${hx + 480},${hy + 260} ${hx - 480},${hy + 260} ${hx - 620},${hy}`}
              stroke="rgba(145, 224, 155, 0.2)"
              strokeWidth="8"
            />
          ))}
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Sculpted 2.5D Plant Cell + High-Detail Hero Chloroplast */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.42} width={980} x={0} y={320} />

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.wallOuter} id="pc25-wall" strength={0.9} />
            <SvgLit base={C.cyto} id="pc25-cyto" strength={0.5} />
            <SvgLit base={C.vacuole} id="pc25-vac" strength={0.85} />
            <SvgLit base={C.nucleus} id="pc25-nuc" strength={0.95} />
            <SvgLit base={C.chloroInner} id="pc25-chl" strength={0.85} />
          </defs>

          {/* Outer Rigid Cellulose Cell Wall (Hexagonal rounded 2.5D slab) */}
          <path
            d="M-380 -280 L380 -280 Q445 -280 475 -225 L540 -55 Q560 0 540 55 L475 225 Q445 280 380 280 L-380 280 Q-445 280 -475 225 L-540 55 Q-560 0 -540 -55 L-475 -225 Q-445 -280 -380 -280 Z"
            fill="url(#pc25-wall)"
            stroke="#1C5432"
            strokeWidth="10"
          />
          {/* Inner Cytoplasm Basin */}
          <path
            d="M-355 -242 L355 -242 Q408 -242 434 -195 L492 -48 Q508 0 492 48 L434 195 Q408 242 355 242 L-355 242 Q-408 242 -434 195 L-492 48 Q-508 0 -492 -48 L-434 -195 Q-408 -242 -355 -242 Z"
            fill="url(#pc25-cyto)"
            stroke={C.wallInner}
            strokeWidth="7"
          />

          {/* Large Central Vacuole (Left-Bottom, water storage) */}
          <path
            d="M-355 -60 Q-375 -165 -210 -165 Q-55 -165 -35 -45 Q-15 110 -120 175 Q-285 205 -355 115 Z"
            fill="url(#pc25-vac)"
            opacity="0.88"
            stroke="#42A2D6"
            strokeWidth="4"
          />
          <path d="M-315 -95 Q-250 -132 -165 -122" fill="none" opacity="0.55" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="8" />

          {/* Sculpted Nucleus (Bottom-Right) */}
          <g transform={`translate(220, 125) translate(0, ${organIdle.y * 0.4})`}>
            <circle cx="0" cy="0" fill="url(#pc25-nuc)" r="76" stroke="#4D3780" strokeWidth="5" />
            <circle cx="-12" cy="-8" fill="#462F7A" r="26" />
            <circle cx="-26" cy="-26" fill="#C7B8F0" opacity="0.45" r="10" />
          </g>

          {/* Secondary smaller background chloroplasts */}
          <g opacity="0.72" transform="translate(-225, -195) rotate(-14)">
            <ellipse cx="0" cy="0" fill="url(#pc25-chl)" rx="68" ry="34" stroke={C.chloroOuter} strokeWidth="5" />
          </g>
          <g opacity="0.72" transform="translate(20, 175) rotate(10)">
            <ellipse cx="0" cy="0" fill="url(#pc25-chl)" rx="64" ry="32" stroke={C.chloroOuter} strokeWidth="5" />
          </g>

          {/* === HERO HIGH-DETAIL CHLOROPLAST (Top-Right, target of the dolly push-in) === */}
          <g transform={`translate(195, -55) translate(0, ${organIdle.y * 0.5})`}>
            {/* Outer & Inner Double Membrane */}
            <ellipse cx="0" cy="0" fill="url(#pc25-chl)" rx="188" ry="108" stroke={C.chloroOuter} strokeWidth="9" />
            <ellipse cx="0" cy="0" fill="none" opacity="0.65" rx="168" ry="90" stroke="#53A868" strokeWidth="3.5" />

            {/* Stroma Lamellae (Connecting bridges between grana stacks) */}
            <line stroke="#3D8C54" strokeWidth="4" x1="-115" x2="115" y1="-8" y2="-8" />
            <line stroke="#3D8C54" strokeWidth="4" x1="-95" x2="95" y1="22" y2="22" />

            {/* 4 Stacked Thylakoid Grana (Coins) with chlorophyll glow */}
            {[
              [-105, -24],
              [-32, -38],
              [42, -18],
              [112, -30],
            ].map(([gx, gy], si) => (
              <g key={si} transform={`translate(${gx}, ${gy})`}>
                {[0, 1, 2, 3].map((disc) => (
                  <ellipse
                    cx="0"
                    cy={disc * 18}
                    fill={disc % 2 === 0 ? '#2F824B' : '#45A362'}
                    key={disc}
                    rx="28"
                    ry="10"
                    stroke="#1D5C34"
                    strokeWidth="2"
                  />
                ))}
              </g>
            ))}

            {/* Golden chlorophyll excitation glow when photons arrive */}
            <circle cx="42" cy="-5" fill={C.gold} opacity={photonActive * (0.35 + Math.sin(frame / 7) * 0.15)} r="48" />
          </g>
        </svg>

        {/* Incoming Sunlight Photons striking the Thylakoid Grana inside the Chloroplast */}
        <FlowDots
          active={photonActive}
          count={6}
          ctrl={{x: 420, y: -225}}
          fps={fps}
          frame={frame}
          from={{x: 640, y: -395}}
          render={() => (
            <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #FFE57F 60%, #F5A623)', borderRadius: '50%', boxShadow: '0 0 16px #FFE066', height: 15, width: 15}} />
          )}
          to={{x: 235, y: -62}}
          travelSeconds={1.5}
        />
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -365, y: -245, z: 0}} color="#8EE09C" dx={-140} dy={-75} fontFamily={font} progress={window01(frame, cue('cellWall'), cue('pushChloro') + 12, 20, 14)}>
        ১. কোষ প্রাচীর ও কোষ গহ্বর
      </Callout>
      <Callout anchor={{x: 195, y: -162, z: 0}} color="#A8E09B" dx={-230} dy={-85} fontFamily={font} progress={window01(frame, cue('chloro'), cue('photons') + 16, 20, 14)}>
        ২. ক্লোরোপ্লাস্ট — উদ্ভিদের খাদ্য কারখানা
      </Callout>
      <Callout anchor={{x: 235, y: -55, z: 0}} color={C.gold} dx={-195} dy={-195} fontFamily={font} progress={window01(frame, cue('photons'), cue('pullBack') + 10, 20, 14)}>
        ৩. থাইলাকয়েড — ক্লোরোফিল আলো শোষণ করে
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.32} warmBloom={0.12} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 32, 26, 0.78)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 18,
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · জীববিজ্ঞান</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>উদ্ভিদ কোষ ও ক্লোরোপ্লাস্ট</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 32, 26, 0.86)',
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
          {['১. উদ্ভিদ কোষ', '২. ক্লোরোপ্লাস্ট জুম', '৩. থাইলাকয়েড ও আলো', '৪. সালোকসংশ্লেষণ কেন্দ্র'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(168, 224, 155, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(218, 240, 225, 0.56)', fontFamily: font, fontSize: 24, padding: '4px 14px', whiteSpace: 'nowrap'}}>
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
