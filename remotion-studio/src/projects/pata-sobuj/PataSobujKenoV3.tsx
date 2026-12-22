import React from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {PowersOfTenTunnelZoomTemplate} from '../../kit25d-templates/documentary-vox/PowersOfTenTunnelZoomTemplate';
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
  RealisticTree,
  ScreenLayer,
  Stage,
  SvgLit,
  useBanglaFont,
  VolumetricCloud,
  window01,
} from '../../kit25d';

/**
 * পাতা সবুজ কেন? — ক্লোরোফিলের গল্প (sample explainer, 1920x1080, 30fps)
 * Audio-first: cue seconds come from measured Muse-TTS sentence durations
 * (~/workspace/muse-agent-sample/timings.json). Total 40.89s = 1227 frames.
 */
export const PATA_V3_TOTAL_FRAMES = 1098;

// V3: user-supplied full VO (35.20s), offset +0.4s. Sentence spans from
// silencedetect; NO bridge sentence in supplied VO (8 sentences, s6/s7 split
// by pauses => 10 speech groups for captions).
const CUES = {
  s1: 0.51, s2: 3.42, s3: 7.6, s4: 13.07, s5: 16.94, s6: 20.33, s7: 25.62, s8: 30.83, end: 35.4,
};
const SENT_START = [0.51, 3.42, 7.6, 13.07, 16.94, 20.33, 23.55, 25.62, 29.16, 30.83];
const SENT_DUR = [2.3, 3.61, 4.91, 3.35, 2.84, 2.8, 1.47, 3.1, 1.14, 4.56];
const DOT_START = [0.51, 3.42, 7.6, 13.07, 16.94, 20.33, 25.62, 30.83];
/** Powers of Ten leaf tunnel zoom under chlorophyll sentence: 2.8s-7.6s. */
const ZOOM_FROM = 84;
const ZOOM_FRAMES = 144;

/** SKILL 08 caption cards: 2-6 words, <=34 chars, max 1 gold keyword per card. */
const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'পাতা সবুজ কেন,', kw: 'সবুজ'}, {text: 'কখনো ভেবেছ?'}],
  [{text: 'পাতার ভেতরে থাকে'}, {text: 'ক্লোরোফিল নামের', kw: 'ক্লোরোফিল'}, {text: 'সবুজ রঞ্জক।', kw: 'সবুজ'}],
  [{text: 'সূর্যের সাদা আলোতে'}, {text: 'লাল, নীল, সবুজসহ', kw: 'লাল'}, {text: 'অনেক রং মিশে থাকে।', kw: 'রং'}],
  [{text: 'ক্লোরোফিল লাল আর', kw: 'ক্লোরোফিল'}, {text: 'নীল আলো শুষে নিয়ে', kw: 'নীল'}, {text: 'খাবার বানায়।', kw: 'খাবার'}],
  [{text: 'কিন্তু সবুজ আলোটা', kw: 'সবুজ'}, {text: 'শোষণ না করে'}, {text: 'ফিরিয়ে দেয়।'}],
  [{text: 'সেই ফিরে আসা'}, {text: 'সবুজ আলোই আমাদের', kw: 'সবুজ'}, {text: 'চোখে পৌঁছায়,', kw: 'চোখে'}],
  [{text: 'তাই পাতা সবুজ দেখায়।', kw: 'সবুজ'}],
  [{text: 'শরতে ক্লোরোফিল', kw: 'ক্লোরোফিল'}, {text: 'ভেঙে গেলে পাতা'}, {text: 'হলুদ হয়ে যায়,', kw: 'হলুদ'}],
  [{text: 'ঠিক যেমনটা আমরা দেখি।'}],
  [{text: 'এক লাইনে মনে রাখো,'}, {text: 'পাতা সবুজ, কারণ', kw: 'সবুজ'}, {text: 'সবুজ আলোটাই', kw: 'সবুজ'}, {text: 'সে ফিরিয়ে দেয়।'}],
];

const Caption: React.FC<{frame: number; fps: number; font: string; portrait?: boolean}> = ({frame, fps, font, portrait}) => {
  const t = frame / fps;
  let active: {text: string; kw?: string; local: number} | null = null;
  for (let s = 0; s < SENT_START.length; s++) {
    const start = SENT_START[s];
    const dur = SENT_DUR[s];
    if (t < start || t > start + dur + 0.3) continue;
    const cards = CARDS[s];
    const weights = cards.map((c) => Math.max(4, c.text.length));
    const totalW = weights.reduce((a, b) => a + b, 0);
    let acc = start;
    for (let i = 0; i < cards.length; i++) {
      const span = (dur * weights[i]) / totalW;
      if (t >= acc && t < acc + span + (i === cards.length - 1 ? 0.3 : 0)) {
        active = {...cards[i], local: t - acc};
        break;
      }
      acc += span;
    }
    if (active) break;
  }
  if (!active) return null;
  const popScale = 0.92 + 0.08 * Math.min(1, active.local / 0.14);
  const parts = active.kw ? active.text.split(active.kw) : [active.text];
  return (
    <div style={{bottom: portrait ? 400 : 64 + 112 * (prog(frame, 78, 25) - prog(frame, 214, 25)), display: 'flex', justifyContent: 'center', left: 0, position: 'absolute', width: '100%'}}>
      <div
        style={{
          background: 'rgba(6, 26, 22, 0.82)',
          border: '1px solid rgba(255,255,255,0.25)',
          borderRadius: 18,
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          color: '#FFFFFF',
          fontFamily: font,
          fontSize: portrait ? 42 : 46,
          lineHeight: 1.3,
          padding: '10px 34px 14px',
          textShadow: '0 2px 6px rgba(0,0,0,0.6)',
          transform: `scale(${popScale})`,
        }}
      >
        {parts[0]}
        {active.kw ? <span style={{color: '#d4af37'}}>{active.kw}</span> : null}
        {parts[1] ?? ''}
      </div>
    </div>
  );
};

const SPECTRUM = ['#E63B2E', '#F07D1A', '#F6C94E', '#3FAE4A', '#2E7FD9', '#7A4FD0'];
const CHLORO_DOTS: [number, number, number][] = [
  [70, -120, 13], [130, -165, 16], [195, -205, 14], [255, -240, 12], [105, -95, 11],
  [175, -140, 15], [235, -180, 12], [300, -262, 10], [150, -105, 10], [215, -118, 11],
];

const PataV3: React.FC<{portrait?: boolean}> = ({portrait}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);
  const t = frame / fps;

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 10, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('s2') - 20, cam: {x: 30, y: -30, dolly: 60}},
    {frame: cue('s2') + 30, cam: {x: 90, y: -90, dolly: 240}},
    {frame: cue('s3'), cam: {x: 90, y: -90, dolly: 240}},
    {frame: cue('s4'), cam: {x: 110, y: -100, dolly: 290}},
    {frame: cue('s6'), cam: {x: -60, y: -60, dolly: 170}},
    {frame: cue('s7'), cam: {x: 40, y: -40, dolly: 150}},
    {frame: cue('s8'), cam: {x: 0, y: 0, dolly: 30}},
    {frame: cue('end'), cam: {x: 0, y: 0, dolly: 0}},
  ]);

  const camFinal = portrait ? {...camera, zoom: camera.zoom * 0.86, y: camera.y - 60} : camera;
  const sway = idle(frame, 1, 1);
  const sway2 = idle(frame, 4, 0.85);
  const chloroP = prog(frame, cue('s3') - 6, 40);
  const spectrumP = window01(frame, cue('s3') + 10, cue('s4') + 6, 24, 18);
  const absorbP = window01(frame, cue('s4'), cue('s5') + 4, 18, 16);
  const reflectP = window01(frame, cue('s5'), cue('s7'), 18, 20);
  const eyeP = prog(frame, cue('s6') + 8, 30);
  const autumnP = Math.max(0, prog(frame, cue('s7') + 25, 70) - prog(frame, cue('s8') + 5, 45));
  const titleP = window01(frame, 4, cue('s2') - 6, 18, 16);
  const ruleP = prog(frame, cue('s8') + 20, 30);
  const sentIdx = DOT_START.reduce((acc, s, i) => (t >= s ? i : acc), 0);

  return (
    <Stage
      background="linear-gradient(180deg, #155C94 0%, #3F96CC 46%, #BBE4F2 78%, #E7F4F5 100%)"
      camera={camFinal}
    >
      {/* Far: sun, clouds, mountains */}
      <Layer z={1500}>
        <At x={-1050 + frame * 0.55} y={-720}>
          <VolumetricCloud scale={1.15} />
        </At>
        <At x={-150 + frame * 0.4} y={-800}>
          <VolumetricCloud scale={0.85} />
        </At>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <path
            d="M-3000 300 L-2200 -60 L-1750 -210 L-1300 30 L-850 -150 L-400 70 L60 -110 L520 80 L1050 -190 L1520 -60 L2050 -220 L2620 30 L3000 -60 L3000 1500 L-3000 1500 Z"
            fill="#6C98B8"
            opacity="0.85"
          />
        </svg>
        <At x={1250} y={-780}>
          <div style={{background: 'radial-gradient(circle, rgba(255,248,205,.95) 0%, rgba(248,207,101,.4) 36%, transparent 70%)', borderRadius: '50%', height: 780, width: 780}} />
        </At>
        <At x={1250} y={-780}>
          <div style={{background: 'radial-gradient(circle at 38% 35%, #FFFDF0, #FFE07A 60%, #EDAE34)', borderRadius: '50%', height: 200, width: 200}} />
        </At>
      </Layer>

      {/* Mid: hills + flanking trees (kit25d props) */}
      <Layer z={700}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base="#4A8972" id="psk-hill" />
          </defs>
          <path d="M-2300 330 Q-1400 70 -500 280 T 1200 230 T 2300 280 L2300 1500 L-2300 1500 Z" fill="url(#psk-hill)" />
        </svg>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <RealisticTree scale={0.95} x={portrait ? -450 : -760} y={300} />
          <RealisticTree flip scale={0.9} x={portrait ? 460 : 820} y={305} />
        </svg>
      </Layer>

      {/* Hero: ground, plant, big leaf, light events */}
      <Layer blur z={0}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="psk-turf" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#67B85B" />
              <stop offset="1" stopColor="#3B7E3E" />
            </linearGradient>
            <linearGradient id="psk-soil" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#734B2D" />
              <stop offset="1" stopColor="#3A2314" />
            </linearGradient>
            <SvgLit base="#5AB664" id="psk-leaf" strength={0.95} />
            <SvgLit base="#E8A33D" id="psk-leaf-autumn" strength={0.9} />
            <SvgLit base="#2E7D4B" id="psk-stem" strength={0.75} />
          </defs>

          {/* ground + soil cross-section */}
          <path d="M-1600 315 Q0 295 1600 315 L1600 1000 L-1600 1000 Z" fill="url(#psk-soil)" />
          <path d="M-1600 308 Q0 288 1600 308 L1600 338 Q0 322 -1600 338 Z" fill="url(#psk-turf)" />

          {/* roots */}
          <g fill="none" opacity="0.9" stroke="#F1DCAC" strokeLinecap="round">
            <path d="M-160 318 C-165 380 -180 440 -175 505" strokeWidth="10" />
            <path d="M-162 345 C-230 375 -300 405 -375 430" strokeWidth="7" />
            <path d="M-158 348 C-95 380 -30 408 40 432" strokeWidth="7" />
            <path d="M-168 405 C-215 445 -255 482 -295 515" strokeWidth="5" />
            <path d="M-170 410 C-125 452 -85 488 -50 518" strokeWidth="5" />
          </g>

          {/* stem */}
          <path d="M-160 320 C-150 190 -90 60 -20 -45" fill="none" stroke="url(#psk-stem)" strokeLinecap="round" strokeWidth="24" />
          <path d="M-168 316 C-158 190 -100 62 -30 -40" fill="none" opacity="0.45" stroke="#A6E8A2" strokeLinecap="round" strokeWidth="4" />

          {/* lower-left leaf */}
          <g transform={`rotate(${sway2.rot} -120 120)`}>
            <path d="M-120 120 C-185 45 -300 18 -385 42 C-365 125 -240 168 -120 158 Z" fill="url(#psk-leaf)" stroke="#23613A" strokeWidth="4" />
            <path d="M-122 128 Q-250 75 -372 47" fill="none" stroke="#DCF5C2" strokeLinecap="round" strokeWidth="3.5" />
          </g>
          {/* small right leaf */}
          <g transform={`rotate(${-sway2.rot * 0.8} -95 190)`}>
            <path d="M-95 190 C-50 145 25 128 78 140 C64 190 -15 216 -95 205 Z" fill="url(#psk-leaf)" stroke="#23613A" strokeWidth="3.5" />
          </g>

          {/* HERO big leaf (green, crossfades to autumn) */}
          <g transform={`rotate(${sway.rot} -20 -45)`}>
            <path d="M-20 -45 C45 -190 215 -285 385 -300 C365 -165 185 -55 -20 -30 Z" fill="url(#psk-leaf)" opacity={1 - autumnP} stroke="#23613A" strokeWidth="5" />
            <path d="M-20 -45 C45 -190 215 -285 385 -300 C365 -165 185 -55 -20 -30 Z" fill="url(#psk-leaf-autumn)" opacity={autumnP} stroke="#8A5A1D" strokeWidth="5" />
            <path d="M-14 -42 Q180 -185 372 -292" fill="none" stroke="#E0F7C7" strokeLinecap="round" strokeWidth="4" />
            <path d="M60 -105 L88 -168 M135 -152 L163 -212 M212 -196 L238 -250 M78 -112 L130 -104 M155 -160 L205 -156" fill="none" opacity="0.6" stroke="#E0F7C7" strokeLinecap="round" strokeWidth="2.5" />
            {/* chlorophyll pigment dots */}
            <g opacity={chloroP * (1 - autumnP * 0.85)}>
              {CHLORO_DOTS.map(([cx, cy, r], i) => (
                <circle cx={cx} cy={cy} fill="#1E7A34" key={i} opacity="0.85" r={r * Math.min(1, chloroP * 1.6)} stroke="#BFF0B0" strokeWidth="2.5" />
              ))}
            </g>
          </g>

          {/* spectrum beams (s3) */}
          <g opacity={spectrumP}>
            {SPECTRUM.map((col, i) => (
              <line
                key={col}
                opacity="0.75"
                stroke={col}
                strokeLinecap="round"
                strokeWidth="11"
                x1={portrait ? 470 : 575}
                x2={330 - i * 26}
                y1={-445 + i * 28}
                y2={-265 + i * 22}
              />
            ))}
          </g>

          {/* falling autumn leaves (s7) */}
          {autumnP > 0.15
            ? [0, 1, 2, 3, 4].map((i) => {
                const fall = ((frame * (1.1 + i * 0.23) + i * 130) % 420) / 420;
                const lx = 60 + i * 85 + Math.sin((frame + i * 40) / 22) * 34;
                const ly = -260 + fall * 540;
                return (
                  <ellipse
                    cx={lx}
                    cy={ly}
                    fill={i % 2 ? '#E8A33D' : '#D97B2B'}
                    key={i}
                    opacity={Math.min(1, autumnP * 1.4) * (1 - fall * 0.25)}
                    rx="26"
                    ry="14"
                    transform={`rotate(${frame * 1.4 + i * 50} ${lx} ${ly})`}
                  />
                );
              })
            : null}
        </svg>

        <ContactShadow opacity={0.32} width={210} x={-160} y={318} />

        {/* red + blue absorption dots (s4) */}
        <FlowDots
          active={absorbP}
          count={5}
          ctrl={{x: 520, y: -430}}
          fps={fps}
          frame={frame}
          from={{x: 700, y: -460}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFD9D2, #E63B2E 65%)', borderRadius: '50%', boxShadow: '0 0 14px rgba(230,59,46,.9)', height: 17, width: 17}} />}
          to={{x: 240, y: -215}}
          travelSeconds={1.5}
        />
        <FlowDots
          active={absorbP}
          count={5}
          ctrl={{x: 540, y: -300}}
          fps={fps}
          frame={frame + 12}
          from={{x: 720, y: -300}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #D6EBFF, #2E7FD9 65%)', borderRadius: '50%', boxShadow: '0 0 14px rgba(46,127,217,.9)', height: 17, width: 17}} />}
          to={{x: 205, y: -160}}
          travelSeconds={1.5}
        />

        {/* green reflection ray + dots to eye (s5-s6) */}
        <FlowCurve color="#3FAE4A" ctrl={{x: portrait ? -150 : -260, y: -330}} dashed from={{x: 210, y: -205}} progress={reflectP} to={{x: portrait ? -370 : -585, y: -215}} width={8} />
        <FlowDots
          active={reflectP}
          count={6}
          ctrl={{x: portrait ? -150 : -260, y: -330}}
          fps={fps}
          frame={frame}
          from={{x: 210, y: -205}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #E4FFD9, #3FAE4A 65%)', borderRadius: '50%', boxShadow: '0 0 16px rgba(63,174,74,.95)', height: 18, width: 18}} />}
          to={{x: portrait ? -370 : -585, y: -215}}
          travelSeconds={1.7}
        />

        {/* eye icon (s6) */}
        <At x={portrait ? -395 : -610} y={-215}>
          <svg height={130} style={{opacity: eyeP * (1 - prog(frame, cue('s7'), 24)), overflow: 'visible', transform: `scale(${0.7 + 0.3 * eyeP})`}} viewBox="0 0 220 130" width={220}>
            <path d="M8 65 Q110 -32 212 65 Q110 162 8 65 Z" fill="#FFFFFF" stroke="#17384A" strokeWidth="7" />
            <circle cx="110" cy="65" fill="#3FAE4A" r="34" />
            <circle cx="110" cy="65" fill="#10222B" r="16" />
            <circle cx="122" cy="52" fill="#FFFFFF" r="7" />
          </svg>
        </At>
      </Layer>

      {/* foreground grass blades */}
      <Layer blur z={-320}>
        {[{x: portrait ? -440 : -800, y: 300}, {x: portrait ? 450 : 830, y: 305}].map((g, i) => (
          <At anchor="bottom" key={i} x={g.x} y={g.y}>
            <svg height={220} viewBox="0 0 240 220" width={240}>
              {[0, 1, 2, 3, 4].map((b) => (
                <path
                  d={`M${60 + b * 30} 220 Q${50 + b * 34} ${120 - b * 6} ${30 + b * 42 + Math.sin((frame + b * 9) / 20) * 6} ${22 + (b % 2) * 28}`}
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

      {/* callouts */}
      <Callout anchor={{x: 470, y: -360, z: 0}} color="#F6C94E" dx={portrait ? -190 : -300} dy={-150} fontFamily={font} progress={window01(frame, cue('s3') + 16, cue('s4') + 4, 22, 14)}>
        সূর্যের আলো = অনেক রং
      </Callout>
      <Callout anchor={{x: 230, y: -190, z: 0}} color="#F2A49B" dx={portrait ? -60 : 230} dy={portrait ? 150 : 70} fontFamily={font} progress={window01(frame, cue('s4') + 14, cue('s5') + 4, 22, 14)}>
        লাল + নীল শোষণ
      </Callout>
      <Callout anchor={{x: -180, y: -300, z: 0}} color="#7CE38B" dx={-60} dy={-150} fontFamily={font} progress={window01(frame, cue('s5') + 12, cue('s6') + 20, 22, 14)}>
        সবুজ প্রতিফলন
      </Callout>
      <Callout anchor={{x: 200, y: -200, z: 0}} color="#F6C94E" dx={portrait ? -40 : 210} dy={portrait ? 140 : -60} fontFamily={font} progress={window01(frame, cue('s7') + 40, cue('s8') + 4, 22, 14)}>
        ক্লোরোফিল ভাঙলেই হলুদ
      </Callout>

      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.26} warmBloom={0.14} />

        {/* hook title (s1) */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 34, 40, 0.78)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderLeft: '8px solid #d4af37',
            borderRadius: 18,
            left: portrait ? 48 : 96,
            opacity: titleP,
            padding: '18px 34px 22px',
            position: 'absolute',
            top: portrait ? 270 : 108,
            transform: `translateY(${(1 - titleP) * -18}px)`,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>বিজ্ঞান · উদ্ভিদ</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 56 : 62, lineHeight: 1.2}}>পাতা সবুজ কেন?</div>
          <div style={{color: '#D9F2DC', fontFamily: font, fontSize: 32}}>ক্লোরোফিলের গল্প</div>
        </div>

        {/* progress dots top-right */}
        <div style={{display: 'flex', gap: 12, position: 'absolute', right: portrait ? undefined : 96, left: portrait ? 48 : undefined, top: portrait ? 500 : 52}}>
          {DOT_START.map((_, i) => (
            <div
              key={i}
              style={{
                background: i <= sentIdx ? '#d4af37' : 'rgba(255,255,255,0.4)',
                borderRadius: '50%',
                height: 14,
                width: 14,
              }}
            />
          ))}
        </div>

        {/* one-line rule card (s8) */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 34, 40, 0.85)',
            border: '2px solid #d4af37',
            borderRadius: 20,
            left: '50%',
            opacity: ruleP,
            padding: portrait ? '18px 24px 22px' : '20px 44px 24px', width: portrait ? 920 : undefined,
            position: 'absolute',
            textAlign: 'center',
            top: portrait ? 270 : 120,
            transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>এক লাইনে মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 38 : 44, lineHeight: 1.3}}>
            সবুজ আলোটাই পাতা <span style={{color: '#7CE38B'}}>ফিরিয়ে দেয়</span>
          </div>
        </div>

        {/* Powers of Ten leaf tunnel zoom (bridge + chlorophyll sentence) */}
        <Sequence durationInFrames={ZOOM_FRAMES} from={ZOOM_FROM}>
          <div style={portrait
            ? {background: '#04080b', inset: 0, opacity: window01(frame, ZOOM_FROM, ZOOM_FROM + ZOOM_FRAMES, 14, 16), position: 'absolute'}
            : {inset: 0, opacity: window01(frame, ZOOM_FROM, ZOOM_FROM + ZOOM_FRAMES, 14, 16), position: 'absolute'}}>
            <PowersOfTenTunnelZoomTemplate holdEnd={27} holdStart={12} subject="leaf" zoomFrames={105} />
          </div>
        </Sequence>

        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const PataSobujKenoV3: React.FC = () => <PataV3 />;
export const PataSobujKenoShorts: React.FC = () => <PataV3 portrait />;
