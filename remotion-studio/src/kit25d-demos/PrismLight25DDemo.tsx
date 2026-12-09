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
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  useBanglaFont,
  window01,
} from '../kit25d';

/**
 * 14-second 2.5D Physics demo: প্রিজমে আলোর বিচ্ছুরণ (Prism Light Dispersion).
 * Dark optical lab environment with volumetric white incident beam, sculpted
 * glass triangular prism with internal refraction, glowing VIBGYOR 7-color
 * spectrum fanning onto a screen, moving photon FlowDots, and CinemaGrade.
 */
const CUES = {
  intro: 0.3,
  beam: 1.0,
  pushPrism: 3.6,
  refract: 4.5,
  panSpectrum: 7.4,
  spectrum: 8.2,
  pullBack: 10.8,
  summary: 11.7,
  end: 13.8,
};

const SPECTRUM = [
  {name: 'লাল (Red)', color: '#FF3B3B', yOut: -96, yScreen: -210},
  {name: 'কমলা (Orange)', color: '#FF8C24', yOut: -64, yScreen: -140},
  {name: 'হলুদ (Yellow)', color: '#FFE033', yOut: -32, yScreen: -70},
  {name: 'সবুজ (Green)', color: '#38D96B', yOut: 0, yScreen: 0},
  {name: 'নীল (Blue)', color: '#2FA4FF', yOut: 32, yScreen: 70},
  {name: 'আসমানি (Indigo)', color: '#5D5CFF', yOut: 64, yScreen: 140},
  {name: 'বেগুনি (Violet)', color: '#B84DFF', yOut: 96, yScreen: 210},
];

export const PrismLight25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 15, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('pushPrism'), cam: {x: -60, y: 15, dolly: 80}},
    {frame: cue('pushPrism') + 50, cam: {x: -5, y: 10, dolly: 410, roll: -1.1}},
    {frame: cue('panSpectrum'), cam: {x: -5, y: 10, dolly: 410, roll: -0.9}},
    {frame: cue('panSpectrum') + 48, cam: {x: 245, y: 10, dolly: 380, roll: 0.9}},
    {frame: cue('pullBack'), cam: {x: 240, y: 10, dolly: 375, roll: 0.7}},
    {frame: cue('pullBack') + 50, cam: {x: 0, y: 15, dolly: 35, roll: 0}},
    {frame: cue('end'), cam: {dolly: 55}},
  ]);

  const beamP = prog(frame, cue('beam'), 28);
  const refractP = prog(frame, cue('refract') - 12, 34);
  const activeStage = frame < cue('pushPrism') ? 0 : frame < cue('panSpectrum') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background="radial-gradient(ellipse at 45% 42%, #131B2E 0%, #090E1A 60%, #04070D 100%)" camera={camera}>
      {/* Far plane (z = 1400): Subtle dark optical bench grid & ambient dust */}
      <Layer z={1400}>
        {[
          [-920, -420, 4],
          [-450, -560, 3],
          [380, -490, 4],
          [920, -340, 3],
          [-680, 380, 3],
          [780, 420, 4],
        ].map(([dx, dy, r], i) => (
          <At key={i} x={dx + Math.sin((frame + i * 20) / 36) * 20} y={dy + Math.cos((frame + i * 16) / 32) * 16}>
            <div style={{background: '#DCEEFF', borderRadius: '50%', height: r * 2, opacity: 0.22, width: r * 2}} />
          </At>
        ))}
      </Layer>

      {/* Support plane (z = 220): Optical lab bench surface */}
      <Layer z={220}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <linearGradient id="pr25-table" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#1B263B" />
              <stop offset="1" stopColor="#0A101C" />
            </linearGradient>
          </defs>
          <path d="M-1900 220 L1900 220 L1900 1000 L-1900 1000 Z" fill="url(#pr25-table)" />
          <line stroke="rgba(160, 210, 255, 0.22)" strokeWidth="2" x1="-1900" x2="1900" y1="220" y2="220" />
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): White Beam, 2.5D Glass Prism, 7-Color Spectrum & Screen */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.55} width={440} x={0} y={208} />

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <filter height="240%" id="pr25-beam-glow" width="240%" x="-70%" y="-70%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
            <linearGradient id="pr25-glass" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#E6F5FF" stopOpacity="0.44" />
              <stop offset="0.45" stopColor="#8CC8F0" stopOpacity="0.18" />
              <stop offset="1" stopColor="#3D6B99" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="pr25-white-beam" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* White Light Emitter housing on far left */}
          <rect fill="#2A3852" height="72" rx="12" stroke="#6284B5" strokeWidth="3" width="110" x="-790" y="-12" />
          <ellipse cx="-680" cy="24" fill="#FFFDF2" filter="url(#pr25-beam-glow)" opacity="0.9" rx="14" ry="26" />

          {/* Incident White Beam striking left face of prism (-112, 16) */}
          <line
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="26"
            filter="url(#pr25-beam-glow)"
            x1="-680"
            x2={interpolate(beamP, [0, 1], [-680, -108])}
            y1="24"
            y2={interpolate(beamP, [0, 1], [24, 14])}
          />
          <line
            stroke="url(#pr25-white-beam)"
            strokeLinecap="round"
            strokeWidth="12"
            x1="-680"
            x2={interpolate(beamP, [0, 1], [-680, -108])}
            y1="24"
            y2={interpolate(beamP, [0, 1], [24, 14])}
          />

          {/* Internal dispersion fan inside the glass prism */}
          {refractP > 0.02 ? (
            <g opacity={refractP}>
              {SPECTRUM.map((band) => (
                <polygon
                  fill={band.color}
                  key={`in-${band.color}`}
                  opacity="0.48"
                  points={`-108,14 96,${band.yOut - 10} 96,${band.yOut + 10}`}
                />
              ))}
            </g>
          ) : null}

          {/* Emergent 7-Color Spectrum Rays fanning out to the observation screen */}
          {refractP > 0.02 ? (
            <g opacity={refractP}>
              {SPECTRUM.map((band) => {
                const ex = interpolate(refractP, [0, 1], [96, 610]);
                const ey = interpolate(refractP, [0, 1], [band.yOut, band.yScreen]);
                return (
                  <React.Fragment key={band.color}>
                    <line filter="url(#pr25-beam-glow)" stroke={band.color} strokeOpacity="0.52" strokeWidth="26" x1="96" x2={ex} y1={band.yOut} y2={ey} />
                    <line stroke={band.color} strokeLinecap="round" strokeWidth="14" x1="96" x2={ex} y1={band.yOut} y2={ey} />
                  </React.Fragment>
                );
              })}
            </g>
          ) : null}

          {/* Observation Screen on the right showing crisp rainbow band */}
          <g transform="translate(610, 0)">
            <rect fill="#182236" height="470" rx="14" stroke="#536B94" strokeWidth="3" width="38" x="0" y="-235" />
            {refractP > 0.5 ? (
              <g opacity={(refractP - 0.5) * 2}>
                {SPECTRUM.map((band, idx) => (
                  <rect fill={band.color} height="60" key={band.color} rx="4" width="16" x="4" y={-210 + idx * 60} />
                ))}
              </g>
            ) : null}
          </g>

          {/* === SCULPTED 2.5D GLASS TRIANGULAR PRISM === */}
          {/* Subtle back 3D depth facet */}
          <polygon fill="#3E6791" opacity="0.28" points="28,-220 226,184 -176,184" />
          {/* Main front crystal triangle */}
          <polygon fill="url(#pr25-glass)" points="0,-205 198,198 -198,198" stroke="#CFEAFF" strokeLinejoin="round" strokeWidth="4" />
          {/* Specular glass edge catchlights */}
          <line opacity="0.72" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="4" x1="-186" x2="-6" y1="186" y2="-192" />
          <line opacity="0.32" stroke="#A6DCFF" strokeLinecap="round" strokeWidth="3" x1="6" x2="184" y1="-192" y2="184" />
        </svg>

        {/* Moving white light photons along incident beam */}
        <FlowDots
          active={beamP}
          count={6}
          ctrl={{x: -390, y: 19}}
          fps={fps}
          frame={frame}
          from={{x: -675, y: 24}}
          render={() => <div style={{background: '#FFFFFF', borderRadius: '50%', boxShadow: '0 0 16px #FFFFFF', height: 14, width: 14}} />}
          to={{x: -110, y: 14}}
          travelSeconds={1.4}
        />

        {/* Moving colored photons along Red, Green, Violet rays */}
        {[SPECTRUM[0], SPECTRUM[3], SPECTRUM[6]].map((band, bi) => (
          <FlowDots
            active={refractP}
            count={4}
            ctrl={{x: 350, y: (band.yOut + band.yScreen) / 2}}
            fps={fps}
            frame={frame + bi * 8}
            from={{x: 98, y: band.yOut}}
            key={band.color}
            render={() => <div style={{background: '#FFFFFF', borderRadius: '50%', boxShadow: `0 0 16px ${band.color}`, height: 12, width: 12}} />}
            to={{x: 605, y: band.yScreen}}
            travelSeconds={1.5}
          />
        ))}
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -410, y: 18, z: 0}} color="#FFFFFF" dx={-140} dy={-145} fontFamily={font} progress={window01(frame, cue('beam') + 8, cue('pushPrism') + 12, 20, 14)}>
        ১. সাদা আলো — ৭টি রঙের সমষ্টি
      </Callout>
      <Callout anchor={{x: 0, y: -125, z: 0}} color="#8AD8FF" dx={-215} dy={-90} fontFamily={font} progress={window01(frame, cue('refract'), cue('panSpectrum') + 10, 20, 14)}>
        ২. কাঁচের প্রিজম — প্রতিসরণে আলো ভেঙে যায়
      </Callout>
      <Callout anchor={{x: 560, y: -155, z: 0}} color="#FFE033" dx={-240} dy={-85} fontFamily={font} progress={window01(frame, cue('spectrum'), cue('pullBack') + 10, 20, 14)}>
        ৩. বর্ণালী (VIBGYOR) — লাল কম, বেগুনি বেশি বাঁকে
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.34} warmBloom={0.08} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 16, 30, 0.78)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 18,
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: '#FFE033', fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · পদার্থবিজ্ঞান</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>প্রিজমে আলোর বিচ্ছুরণ</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 16, 30, 0.86)',
            border: `1.5px solid ${frame >= cue('summary') ? '#FFE033' : 'rgba(255,255,255,0.22)'}`,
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
          {['১. সাদা আলো', '২. প্রিজমে প্রতিসরণ', '৩. ৭ রঙের বর্ণালী', '৪. তরঙ্গদৈর্ঘ্য পার্থক্য'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(255, 224, 51, 0.22)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(215, 226, 245, 0.56)', fontFamily: font, fontSize: 24, padding: '4px 14px', whiteSpace: 'nowrap'}}>
                  {step}
                </span>
                {idx < 3 ? <span style={{color: '#FFE033', fontSize: 22, opacity: 0.75}}>→</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      </ScreenLayer>
    </Stage>
  );
};
