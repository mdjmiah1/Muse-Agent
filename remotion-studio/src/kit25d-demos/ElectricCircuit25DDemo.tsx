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
  SvgLit,
  useBanglaFont,
  window01,
} from '../kit25d';

/**
 * 14-second 2.5D Physics demo: তড়িৎ বর্তনী ও ইলেকট্রন প্রবাহ (Electric Circuit).
 * Demonstrates a sculpted 2.5D lab board with DC battery, animated closing
 * switch, resistor, glowing tungsten bulb, multi-segment FlowDots electron
 * current, dolly focus moves, and CinemaGrade finish.
 */
const CUES = {
  intro: 0.3,
  battery: 1.0,
  closeSwitch: 3.4,
  pushBulb: 6.2,
  bulb: 7.0,
  pullBack: 10.6,
  summary: 11.6,
  end: 13.8,
};

const C = {
  bgTop: '#0A1929',
  bgMid: '#122940',
  bgLow: '#091522',
  board: '#1B334B',
  copper: '#D98C4A',
  electron: '#52E5FF',
  bulbGlow: '#FFE67A',
  gold: '#F6C94E',
};

export const ElectricCircuit25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 15, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('closeSwitch') - 12, cam: {x: -110, y: 20, dolly: 180}},
    {frame: cue('closeSwitch') + 36, cam: {x: -20, y: 165, dolly: 360, roll: -1.0}},
    {frame: cue('pushBulb'), cam: {x: -20, y: 160, dolly: 360, roll: -0.8}},
    {frame: cue('pushBulb') + 48, cam: {x: 160, y: -115, dolly: 420, roll: 1.0}},
    {frame: cue('pullBack'), cam: {x: 155, y: -110, dolly: 410, roll: 0.8}},
    {frame: cue('pullBack') + 50, cam: {x: 0, y: 15, dolly: 30, roll: 0}},
    {frame: cue('end'), cam: {dolly: 50}},
  ]);

  const switchClosed = prog(frame, cue('closeSwitch'), 20);
  const switchAngle = interpolate(switchClosed, [0, 1], [-34, 0]);
  const currentOn = prog(frame, cue('closeSwitch') + 14, 18);
  const bulbPulse = 0.92 + Math.sin(frame / 7) * 0.08;
  const activeStage = frame < cue('closeSwitch') ? 0 : frame < cue('pushBulb') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background={`radial-gradient(ellipse at 50% 42%, ${C.bgMid} 0%, ${C.bgLow} 65%, ${C.bgTop} 100%)`} camera={camera}>
      {/* Far plane (z = 1400): Subtle blueprint schematic grid */}
      <Layer z={1400}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          {Array.from({length: 25}, (_, i) => {
            const x = -2400 + i * 200;
            return <line key={`vx-${i}`} stroke="#4EA8DE" strokeOpacity="0.08" strokeWidth="2" x1={x} x2={x} y1={-1500} y2={1500} />;
          })}
          {Array.from({length: 17}, (_, i) => {
            const y = -1500 + i * 200;
            return <line key={`hy-${i}`} stroke="#4EA8DE" strokeOpacity="0.08" strokeWidth="2" x1={-2400} x2={2400} y1={y} y2={y} />;
          })}
        </svg>
      </Layer>

      {/* Support plane (z = 180): 2.5D Lab Workbench Slab */}
      <Layer z={180}>
        <At x={0} y={30}>
          <div
            style={{
              background: 'linear-gradient(145deg, #1E3B56 0%, #13283D 65%, #0D1C2C 100%)',
              border: '2px solid rgba(110, 185, 235, 0.25)',
              borderRadius: 36,
              boxShadow: '0 36px 80px rgba(2, 8, 16, 0.65)',
              height: 620,
              width: 1180,
            }}
          />
        </At>
      </Layer>

      {/* Hero Subject plane (z = 0): DC Battery, Copper Wiring, Switch, Resistor, Glowing Bulb */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.42} width={220} x={-360} y={70} />
        <ContactShadow opacity={0.42} width={240} x={190} y={-20} />

        {/* Radiant warm glow around the bulb when circuit closes */}
        <At x={190} y={-155}>
          <div
            style={{
              background: 'radial-gradient(circle, rgba(255,244,170,0.92) 0%, rgba(255,204,77,0.38) 38%, transparent 72%)',
              borderRadius: '50%',
              height: 540,
              opacity: currentOn * bulbPulse,
              width: 540,
            }}
          />
        </At>

        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base="#264C6E" id="ec25-batt" strength={0.9} />
            <SvgLit base="#D95D39" id="ec25-batt-top" strength={0.85} />
            <SvgLit base="#C78A52" id="ec25-res" strength={0.85} />
            <radialGradient id="ec25-glass" cx="38%" cy="35%" r="65%">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.35 + currentOn * 0.6} />
              <stop offset="0.55" stopColor={currentOn > 0.2 ? '#FFE37A' : '#8FBAD4'} stopOpacity={0.28 + currentOn * 0.55} />
              <stop offset="1" stopColor="#3B698A" stopOpacity="0.32" />
            </radialGradient>
          </defs>

          {/* Copper Wire Loop (rectangular rounded bus) */}
          {/* Top branch: Battery (+) → Bulb → Right corner */}
          <path
            d="M-360 -90 L-360 -170 Q-360 -195 -335 -195 L90 -195"
            fill="none"
            stroke={C.copper}
            strokeLinecap="round"
            strokeWidth="12"
          />
          <path
            d="M290 -195 L380 -195 Q405 -195 405 -170 L405 160 Q405 185 380 185 L95 185"
            fill="none"
            stroke={C.copper}
            strokeLinecap="round"
            strokeWidth="12"
          />
          {/* Bottom branch: Switch → Battery (-) */}
          <path
            d="M-95 185 L-335 185 Q-360 185 -360 160 L-360 80"
            fill="none"
            stroke={C.copper}
            strokeLinecap="round"
            strokeWidth="12"
          />

          {/* === DC BATTERY (Left) === */}
          <rect fill="url(#ec25-batt)" height="170" rx="18" stroke="#6299C7" strokeWidth="3" width="116" x="-418" y="-85" />
          <rect fill="url(#ec25-batt-top)" height="44" rx="12" width="116" x="-418" y="-85" />
          <rect fill="#E8C27A" height="16" rx="5" width="44" x="-382" y="-100" />
          <text fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="28" fontWeight="700" textAnchor="middle" x="-360" y="-54">+</text>
          <text fill="#A8D4F5" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="700" textAnchor="middle" x="-360" y="66">−</text>
          <text fill="#E6F4FF" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle" x="-360" y="14">9V DC</text>

          {/* === ANIMATED KNIFE SWITCH (Bottom Center) === */}
          <circle cx="-95" cy="185" fill="#F2C86B" r="14" stroke="#6E4E1F" strokeWidth="3" />
          <circle cx="95" cy="185" fill="#F2C86B" r="14" stroke="#6E4E1F" strokeWidth="3" />
          <g transform={`rotate(${switchAngle} -95 185)`}>
            <line stroke="#FFE294" strokeLinecap="round" strokeWidth="11" x1="-95" x2="95" y1="185" y2="185" />
            <circle cx="88" cy="185" fill="#E05A47" r="11" />
          </g>

          {/* === RESISTOR (Right vertical leg) === */}
          <rect fill="url(#ec25-res)" height="128" rx="18" stroke="#754925" strokeWidth="3" width="46" x="382" y="-65" />
          <rect fill="#E04F4F" height="12" width="46" x="382" y="-42" />
          <rect fill="#3B82F6" height="12" width="46" x="382" y="-12" />
          <rect fill="#F5C443" height="12" width="46" x="382" y="18" />

          {/* === 2.5D INCANDESCENT BULB (Top Right) === */}
          {/* Metal screw base */}
          <rect fill="#8B9BA8" height="44" rx="8" stroke="#4D5C69" strokeWidth="3" width="66" x="157" y="-92" />
          <line stroke="#526270" strokeWidth="3" x1="160" x2="220" y1="-78" y2="-78" />
          <line stroke="#526270" strokeWidth="3" x1="160" x2="220" y1="-64" y2="-64" />
          {/* Leads into socket */}
          <line stroke={C.copper} strokeWidth="10" x1="90" x2="157" y1="-195" y2="-72" />
          <line stroke={C.copper} strokeWidth="10" x1="290" x2="223" y1="-195" y2="-72" />
          {/* Glass bulb envelope */}
          <circle cx="190" cy="-165" fill="url(#ec25-glass)" r="78" stroke="#B6DDF5" strokeWidth="3.5" />
          {/* Tungsten filament */}
          <path
            d="M172 -92 L176 -152 L183 -168 L190 -152 L197 -168 L204 -152 L208 -92"
            fill="none"
            stroke={currentOn > 0.2 ? '#FFF9C4' : '#7C93A6'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={currentOn > 0.2 ? 5.5 : 3.5}
          />
        </svg>

        {/* Continuous Electron FlowDots around the closed loop */}
        {[
          {from: {x: -360, y: -195}, ctrl: {x: -135, y: -195}, to: {x: 90, y: -195}},
          {from: {x: 290, y: -195}, ctrl: {x: 405, y: -195}, to: {x: 405, y: 185}},
          {from: {x: 405, y: 185}, ctrl: {x: 0, y: 185}, to: {x: -360, y: 185}},
        ].map((seg, idx) => (
          <FlowDots
            active={currentOn}
            count={6}
            ctrl={seg.ctrl}
            fps={fps}
            frame={frame + idx * 7}
            from={seg.from}
            key={idx}
            render={() => (
              <div
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #52E5FF 60%, #0E86B8)',
                  borderRadius: '50%',
                  boxShadow: '0 0 14px #52E5FF',
                  height: 15,
                  width: 15,
                }}
              />
            )}
            to={seg.to}
            travelSeconds={1.9}
          />
        ))}
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -360, y: -10, z: 0}} color={C.gold} dx={155} dy={-85} fontFamily={font} progress={window01(frame, cue('battery'), cue('closeSwitch') + 10, 20, 14)}>
        ১. ব্যাটারি — বিভব পার্থক্য (৯ ভোল্ট) তৈরি করে
      </Callout>
      <Callout anchor={{x: 0, y: 185, z: 0}} color={C.electron} dx={-180} dy={-110} fontFamily={font} progress={window01(frame, cue('closeSwitch') + 8, cue('pushBulb') + 10, 20, 14)}>
        ২. সুইচ বন্ধ হতেই পূর্ণ বর্তনীতে তড়িৎ প্রবাহ শুরু
      </Callout>
      <Callout anchor={{x: 190, y: -165, z: 0}} color={C.bulbGlow} dx={-245} dy={-95} fontFamily={font} progress={window01(frame, cue('bulb'), cue('pullBack') + 12, 20, 14)}>
        ৩. বাল্ব — তড়িৎ শক্তি আলো ও তাপে রূপান্তরিত হয়
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.32} warmBloom={0.1} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 22, 36, 0.78)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 18,
            left: 56,
            padding: '14px 26px',
            position: 'absolute',
            top: 38,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: C.gold, fontFamily: font, fontSize: 22, letterSpacing: 1}}>MUSE 2.5D DEMO · পদার্থবিজ্ঞান</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>তড়িৎ বর্তনী ও ইলেকট্রন প্রবাহ</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(8, 22, 36, 0.86)',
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
          {['১. উৎস (ব্যাটারি)', '২. সুইচ বন্ধ', '৩. তড়িৎ প্রবাহ', '৪. আলোক শক্তি'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(82, 229, 255, 0.24)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(210, 232, 245, 0.56)', fontFamily: font, fontSize: 25, padding: '4px 16px'}}>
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
