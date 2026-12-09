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
 * 15-second 2.5D Physics/Technology demo: সোলার প্যানেল কীভাবে কাজ করে (How Solar Panels Work).
 * Follows .claude/skills/muse-25d-explainer/SKILL.md:
 * - Sunlit daytime sky + warm volumetric sunbeams + distant mountains & mist
 * - Angled 2.5D rooftop photovoltaic panel + N-type / P-type silicon p-n junction cutaway
 * - Photons freeing cyan DC electrons → Inverter (DC to AC) → Glowing house interior lamp
 * - Single-line frosted 4-stage progress HUD & CinemaGrade finish
 */
const CUES = {
  intro: 0.3,
  photons: 1.0,
  pushSilicon: 3.6,
  silicon: 4.5,
  panHouse: 7.5,
  inverter: 8.2,
  pullBack: 11.4,
  summary: 12.4,
  end: 14.8,
};

const C = {
  skyTop: '#16609B',
  skyMid: '#3E95CC',
  skyLow: '#B6E1F2',
  skyHorizon: '#E8F5F7',
  mtFar: '#6C98B8',
  hillMid: '#4C8D73',
  ground: '#4F9A58',
  panelFrame: '#CBD8E3',
  panelCell: '#133C73',
  panelCellLit: '#1F5CA8',
  nSilicon: '#2E7AC4',
  pSilicon: '#C96B3B',
  electron: '#52E8FF',
  acPower: '#68F095',
  gold: '#F6C94E',
};

const SkyCloud: React.FC<{scale?: number; idPrefix: string; opacity?: number}> = ({scale = 1, idPrefix, opacity = 0.8}) => (
  <svg height={140 * scale} style={{opacity, overflow: 'visible'}} viewBox="0 0 340 140" width={340 * scale}>
    <defs>
      <linearGradient id={`${idPrefix}-c`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#D6EAF5" />
      </linearGradient>
    </defs>
    <ellipse cx="170" cy="100" fill={`url(#${idPrefix}-c)`} rx="125" ry="24" />
    <ellipse cx="100" cy="84" fill={`url(#${idPrefix}-c)`} rx="58" ry="34" />
    <ellipse cx="175" cy="64" fill={`url(#${idPrefix}-c)`} rx="72" ry="46" />
    <ellipse cx="246" cy="84" fill={`url(#${idPrefix}-c)`} rx="52" ry="32" />
  </svg>
);

export const SolarPanel25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 20, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('pushSilicon'), cam: {x: -40, y: 20, dolly: 65}},
    {frame: cue('pushSilicon') + 52, cam: {x: -235, y: 55, dolly: 420, roll: -1.1}},
    {frame: cue('panHouse'), cam: {x: -230, y: 55, dolly: 420, roll: -0.9}},
    {frame: cue('panHouse') + 52, cam: {x: 245, y: 55, dolly: 405, roll: 0.9}},
    {frame: cue('pullBack'), cam: {x: 240, y: 55, dolly: 395, roll: 0.7}},
    {frame: cue('pullBack') + 52, cam: {x: 0, y: 20, dolly: 35, roll: 0}},
    {frame: cue('end'), cam: {dolly: 55}},
  ]);

  const photonActive = window01(frame, cue('photons'), cue('end') + 20, 18, 20);
  const dcActive = window01(frame, cue('silicon') - 14, cue('end') + 20, 20, 20);
  const acActive = window01(frame, cue('inverter') - 12, cue('end') + 20, 20, 20);
  const lampOn = prog(frame, cue('inverter'), 26);
  const sunX = interpolate(frame, [0, 450], [-1180, -760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sunY = -860 - Math.sin(interpolate(frame, [0, 450], [0, Math.PI], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * 75;
  const wind1 = frame * 1.25;
  const wind2 = frame * 0.85;
  const foliageSway = idle(frame, 3, 0.7, 120);
  const activeStage = frame < cue('pushSilicon') ? 0 : frame < cue('panHouse') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background={`linear-gradient(180deg, ${C.skyTop} 0%, ${C.skyMid} 48%, ${C.skyLow} 78%, ${C.skyHorizon} 100%)`} camera={camera}>
      {/* Far plane (z = 1600): Sunlit daytime sky, arcing sun + sunbeams, wind-drifting clouds & distant hills */}
      <Layer z={1600}>
        <At x={180 + wind1} y={-840 + Math.sin(frame / 46) * 7}>
          <SkyCloud idPrefix="sp25-cld1" opacity={0.78} scale={1.15} />
        </At>
        <At x={980 + wind2} y={-760 + Math.cos(frame / 52) * 6}>
          <SkyCloud idPrefix="sp25-cld2" opacity={0.65} scale={0.85} />
        </At>

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="sp25-ray" x1="0" x2="0.45" y1="0" y2="1">
              <stop offset="0" stopColor="#FFF7CC" stopOpacity="0.36" />
              <stop offset="0.65" stopColor="#FFF7CC" stopOpacity="0.1" />
              <stop offset="1" stopColor="#FFF7CC" stopOpacity="0" />
            </linearGradient>
            <SvgLit base={C.mtFar} id="sp25-mt-far" strength={0.6} />
          </defs>
          <polygon fill="url(#sp25-ray)" points={`${sunX - 100},${sunY} ${sunX + 120},${sunY} ${sunX + 800},680 ${sunX + 220},680`} />
          <polygon fill="url(#sp25-ray)" opacity="0.7" points={`${sunX + 20},${sunY} ${sunX + 220},${sunY} ${sunX + 1200},680 ${sunX + 700},680`} />
          <path
            d="M-3200 300 L-2300 -140 L-1620 110 L-880 -195 L-180 120 L560 -165 L1380 95 L2260 -150 L3200 80 L3200 1700 L-3200 1700 Z"
            fill="url(#sp25-mt-far)"
          />
        </svg>

        <At x={sunX} y={sunY}>
          <div
            style={{
              background: 'radial-gradient(circle, rgba(255,250,214,.94) 0%, rgba(255,224,122,.4) 34%, transparent 70%)',
              borderRadius: '50%',
              height: 840,
              transform: `scale(${1 + Math.sin(frame / 26) * 0.03})`,
              width: 840,
            }}
          />
        </At>
        <At x={sunX} y={sunY}>
          <div style={{background: 'radial-gradient(circle at 36% 34%, #FFFDF0, #FFE07A 60%, #F0B232)', borderRadius: '50%', height: 215, width: 215}} />
        </At>
      </Layer>

      {/* Mid plane (z = 820): Rolling green hills & soft blurred mist */}
      <Layer z={820}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base={C.hillMid} id="sp25-hill" />
            <linearGradient id="sp25-mist" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ECF9FC" stopOpacity="0" />
              <stop offset="0.52" stopColor="#ECF9FC" stopOpacity="0.42" />
              <stop offset="1" stopColor="#ECF9FC" stopOpacity="0" />
            </linearGradient>
            <filter height="200%" id="sp25-mist-blur" width="120%" x="-10%" y="-50%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          <path d="M-2400 320 Q-1450 85 -520 275 T 1180 220 T 2400 280 L2400 1500 L-2400 1500 Z" fill="url(#sp25-hill)" />
          <g filter="url(#sp25-mist-blur)">
            <ellipse cx={-720 + Math.sin(frame / 44) * 28} cy="270" fill="url(#sp25-mist)" rx="860" ry="95" />
            <ellipse cx={740 - Math.sin(frame / 48) * 28} cy="260" fill="url(#sp25-mist)" rx="880" ry="95" />
          </g>
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Full-width ground, Solar Panel + Silicon Cutaway, Inverter & Lit House */}
      <Layer blur z={0}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="sp25-ground" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5EB45E" />
              <stop offset="0.35" stopColor="#428749" />
              <stop offset="1" stopColor="#265432" />
            </linearGradient>
            <linearGradient id="sp25-panel" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor={C.panelCellLit} />
              <stop offset="1" stopColor={C.panelCell} />
            </linearGradient>
            <SvgLit base="#EDF3F7" id="sp25-wall" strength={0.55} />
            <SvgLit base="#334E68" id="sp25-inv" strength={0.85} />
            <radialGradient id="sp25-lamp-glow" cx="50%" cy="35%" r="65%">
              <stop offset="0" stopColor="#FFF7B8" stopOpacity={0.9 * lampOn} />
              <stop offset="0.55" stopColor="#FFE17D" stopOpacity={0.32 * lampOn} />
              <stop offset="1" stopColor="#FFE17D" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Full-width sunlit lawn ground */}
          <path d="M-1700 285 Q0 268 1700 285 L1700 1000 L-1700 1000 Z" fill="url(#sp25-ground)" />
          <path d="M-1700 285 Q0 268 1700 285" fill="none" opacity="0.6" stroke="#A2E892" strokeWidth="3.5" />

          {/* === 1. ANGLED 2.5D SOLAR PANEL ARRAY ON ROOF STAND (Left) === */}
          {/* Steel support mounting legs */}
          <line stroke="#5A6E7F" strokeLinecap="round" strokeWidth="12" x1="-470" x2="-470" y1="-20" y2="95" />
          <line stroke="#5A6E7F" strokeLinecap="round" strokeWidth="12" x1="-150" x2="-150" y1="-95" y2="95" />
          {/* Sculpted 2.5D tilted solar panel */}
          <g transform="translate(-310, -85) rotate(-14)">
            {/* Back thickness rim */}
            <rect fill="#7E93A6" height="162" rx="14" width="388" x="-190" y="-76" />
            {/* Aluminum front frame */}
            <rect fill={C.panelFrame} height="156" rx="12" stroke="#4D657A" strokeWidth="3" width="382" x="-194" y="-82" />
            {/* Deep blue silicon PV cell matrix */}
            <rect fill="url(#sp25-panel)" height="136" rx="6" width="362" x="-184" y="-72" />
            {/* Grid busbars */}
            {[-120, -60, 0, 60, 120].map((gx) => (
              <line key={`gx-${gx}`} stroke="#9CC6EB" strokeOpacity="0.6" strokeWidth="2.5" x1={gx} x2={gx} y1="-72" y2="64" />
            ))}
            {[-26, 20].map((gy) => (
              <line key={`gy-${gy}`} stroke="#9CC6EB" strokeOpacity="0.6" strokeWidth="2.5" x1="-184" x2="178" y1={gy} y2={gy} />
            ))}
            {/* Diagonal glass reflection sheen */}
            <polygon fill="#FFFFFF" opacity="0.14" points="-160,-72 -65,-72 -135,64 -184,64" />
          </g>

          {/* === 2. SILICON P-N JUNCTION CUTAWAY PANEL (Below Solar Array, Left-Center) === */}
          <g transform="translate(-295, 165)">
            <rect fill="#0F2233" height="184" rx="20" stroke="#7EB8DE" strokeWidth="3.5" width="360" x="-180" y="-92" />
            {/* N-Type Silicon Layer (Top — negative/extra electrons) */}
            <rect fill={C.nSilicon} height="56" rx="8" width="328" x="-164" y="-68" />
            <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700" textAnchor="middle" x="0" y="-33">N-Type Silicon (−)</text>
            {/* Depletion / P-N Junction glow seam */}
            <rect fill="#FFE88A" height="8" opacity={0.45 + dcActive * 0.55} width="328" x="-164" y="-12" />
            {/* P-Type Silicon Layer (Bottom — positive holes) */}
            <rect fill={C.pSilicon} height="56" rx="8" width="328" x="-164" y="-4" />
            <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700" textAnchor="middle" x="0" y="31">P-Type Silicon (+)</text>
            <text fill="#B6DDF5" fontFamily={font} fontSize="18" textAnchor="middle" x="0" y="76">ফোটোইলেকট্রিক প্রভাব · DC উৎপাদন</text>
          </g>

          {/* === DC CABLE (Silicon Cutaway → Inverter) === */}
          <path d="M-115 165 L-18 165" fill="none" stroke="#2D8CC4" strokeLinecap="round" strokeWidth="10" />

          {/* === 3. INVERTER UNIT (Center, converts DC → AC) === */}
          <g transform="translate(55, 165)">
            <rect fill="url(#sp25-inv)" height="164" rx="18" stroke="#7EAAC9" strokeWidth="3.5" width="146" x="-73" y="-82" />
            {/* Digital status screen */}
            <rect fill="#0A1B2A" height="58" rx="10" width="112" x="-56" y="-56" />
            <text fill={C.electron} fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700" textAnchor="middle" x="-26" y="-22">DC</text>
            <text fill="#F6C94E" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700" textAnchor="middle" x="0" y="-22">→</text>
            <text fill={C.acPower} fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700" textAnchor="middle" x="28" y="-22">AC</text>
            {/* Animated AC sine wave inside screen */}
            <path d="M-38 22 Q-20 4 0 22 T 38 22" fill="none" opacity={0.35 + acActive * 0.65} stroke={C.acPower} strokeLinecap="round" strokeWidth="4" />
            <text fill="#DCEEFB" fontFamily={font} fontSize="19" textAnchor="middle" x="0" y="64">ইনভার্টার</text>
          </g>

          {/* === AC POWER CABLE (Inverter → House Ceiling Lamp) === */}
          <path d="M128 165 L205 165 Q225 165 225 145 L225 -65 Q225 -85 245 -85 L378 -85 L378 -48" fill="none" stroke="#39B86A" strokeLinecap="round" strokeWidth="9" />

          {/* === 4. MODERN HOUSE INTERIOR CUTAWAY (Right) === */}
          <g transform="translate(380, 65)">
            {/* House outer walls */}
            <rect fill="url(#sp25-wall)" height="245" rx="10" stroke="#7A93A8" strokeWidth="4" width="315" x="-158" y="-110" />
            {/* Pitched roof */}
            <polygon fill="#C4573D" points="-182,-106 0,-212 182,-106" stroke="#8C3824" strokeWidth="4" />
            {/* Interior living room cutaway backdrop */}
            <rect fill="#1E2D3D" height="198" rx="8" width="268" x="-134" y="-86" />
            {/* Warm golden lamp illumination flooding the room when AC arrives */}
            <rect fill="url(#sp25-lamp-glow)" height="198" rx="8" width="268" x="-134" y="-86" />
            {/* Hanging Ceiling Lamp */}
            <line stroke="#9EB4C4" strokeWidth="4" x1="0" x2="0" y1="-86" y2="-45" />
            <path d="M-24 -45 L24 -45 L32 -28 L-32 -28 Z" fill="#D9A84E" />
            <circle cx="0" cy="-22" fill={lampOn > 0.2 ? '#FFFBE0' : '#7C8E9E'} r="13" />
            {/* Minimal cozy room furniture (table + books) */}
            <rect fill="#7D5436" height="12" rx="4" width="120" x="-60" y="68" />
            <rect fill="#5E3D26" height="32" width="10" x="-48" y="80" />
            <rect fill="#5E3D26" height="32" width="10" x="38" y="80" />
            <rect fill="#4D96C9" height="22" rx="3" width="38" x="-20" y="46" />
          </g>
        </svg>

        <ContactShadow opacity={0.34} width={420} x={380} y={308} />

        {/* 1. Golden Sunlight Photons striking the Solar Panel */}
        {[0, 1].map((lane) => (
          <FlowDots
            active={photonActive}
            count={5}
            ctrl={{x: -510 + lane * 80, y: -255}}
            fps={fps}
            frame={frame + lane * 11}
            from={{x: -690 + lane * 70, y: -420}}
            key={lane}
            render={() => (
              <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #FFE47A 60%, #F2A524)', borderRadius: '50%', boxShadow: '0 0 16px #FFE066', height: 15, width: 15}} />
            )}
            to={{x: -360 + lane * 95, y: -95}}
            travelSeconds={1.5}
          />
        ))}

        {/* 2. Cyan DC Electrons flowing from Silicon Junction → Inverter */}
        <FlowDots
          active={dcActive}
          count={5}
          ctrl={{x: -65, y: 165}}
          fps={fps}
          frame={frame}
          from={{x: -135, y: 165}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #52E8FF 60%, #1484B8)', borderRadius: '50%', boxShadow: '0 0 12px #52E8FF', height: 14, width: 14}} />}
          to={{x: -18, y: 165}}
          travelSeconds={1.3}
        />

        {/* 3. Green-Gold AC Current flowing from Inverter → House Lamp */}
        <FlowDots
          active={acActive}
          count={6}
          ctrl={{x: 225, y: -85}}
          fps={fps}
          frame={frame}
          from={{x: 130, y: 165}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #68F095 60%, #1C964B)', borderRadius: '50%', boxShadow: '0 0 14px #68F095', height: 14, width: 14}} />}
          to={{x: 378, y: -52}}
          travelSeconds={1.7}
        />
      </Layer>

      {/* Foreground plane (z = -320): Out-of-focus meadow foliage */}
      <Layer blur z={-320}>
        {[
          {x: -760, y: 365, s: 1.05},
          {x: 785, y: 375, s: 1.15},
        ].map((g, i) => (
          <At anchor="bottom" key={i} style={{transform: `translate(-50%, -100%) scale(${g.s})`}} x={g.x} y={g.y}>
            <svg height={230} viewBox="0 0 240 230" width={240}>
              {[0, 1, 2, 3, 4].map((b) => (
                <path
                  d={`M${56 + b * 32} 230 Q${48 + b * 34} ${120 - b * 6} ${28 + b * 42 + foliageSway.y} ${22 + (b % 2) * 30}`}
                  fill="none"
                  key={b}
                  stroke={b % 2 ? '#23693D' : '#164A2B'}
                  strokeLinecap="round"
                  strokeWidth="13"
                />
              ))}
            </svg>
          </At>
        ))}
      </Layer>

      {/* Camera-anchored Bangla callouts (all safely inside margins) */}
      <Callout anchor={{x: -310, y: -115, z: 0}} color={C.gold} dx={155} dy={-110} fontFamily={font} progress={window01(frame, cue('photons') + 8, cue('pushSilicon') + 12, 20, 14)}>
        ১. সূর্যের ফোটন সোলার প্যানেলে আঘাত করে
      </Callout>
      <Callout anchor={{x: -295, y: 155, z: 0}} color={C.electron} dx={175} dy={-145} fontFamily={font} progress={window01(frame, cue('silicon'), cue('panHouse') + 12, 20, 14)}>
        ২. সিলিকন স্তর থেকে ইলেকট্রন মুক্ত হয়ে DC বিদ্যুৎ তৈরি হয়
      </Callout>
      <Callout anchor={{x: 245, y: 120, z: 0}} color={C.acPower} dx={-215} dy={-185} fontFamily={font} progress={window01(frame, cue('inverter'), cue('pullBack') + 10, 20, 14)}>
        ৩. ইনভার্টার DC-কে AC বিদ্যুতে বদলে ঘরে পাঠায়
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.28} warmBloom={0.14} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 32, 52, 0.74)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 18,
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · পদার্থ ও প্রযুক্তি</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>সোলার প্যানেল কীভাবে কাজ করে</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 32, 52, 0.86)',
            border: `1.5px solid ${frame >= cue('summary') ? C.gold : 'rgba(255,255,255,0.24)'}`,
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
          {['১. সূর্যালোক', '২. সিলিকন কোষ (DC)', '৩. ইনভার্টার (AC)', '৪. ঘরের বিদ্যুৎ'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(246, 201, 78, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(218, 238, 248, 0.56)', fontFamily: font, fontSize: 24, padding: '4px 14px', whiteSpace: 'nowrap'}}>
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
