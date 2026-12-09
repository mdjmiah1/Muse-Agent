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
 * 14-second 2.5D Biology demo: মানব হৃৎপিণ্ড ও রক্ত সঞ্চালন (Human Heart & Blood Flow).
 * Demonstrates 4-chamber cutaway anatomy, rhythmic realistic heartbeat pulse,
 * deoxygenated (blue) vs oxygenated (crimson) FlowDots circulation, parallax
 * cellular background, dolly push-ins, and CinemaGrade finish.
 */
const CUES = {
  intro: 0.3,
  rightSide: 1.2,
  pushLeft: 4.4,
  leftSide: 5.2,
  panAorta: 8.2,
  aorta: 9.0,
  pullBack: 11.2,
  summary: 12.1,
  end: 13.8,
};

const C = {
  bgTop: '#160B18',
  bgMid: '#2D1429',
  bgLow: '#1C0E20',
  muscleLit: '#D94B5C',
  muscleMid: '#A6283C',
  muscleDeep: '#6B1426',
  veinBlue: '#3D82D6',
  veinLight: '#7CC0FF',
  arteryRed: '#F24957',
  arteryGlow: '#FF9AA2',
  gold: '#F6C94E',
};

export const HumanHeart25DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: 10, zoom: 1, dolly: 0, roll: 0, focusZ: 0}},
    {frame: cue('pushLeft'), cam: {x: -55, y: 20, dolly: 180}},
    {frame: cue('pushLeft') + 48, cam: {x: 80, y: 25, dolly: 360, roll: -1.2}},
    {frame: cue('panAorta'), cam: {x: 80, y: 25, dolly: 360, roll: -1.0}},
    {frame: cue('panAorta') + 45, cam: {x: 15, y: -150, dolly: 410, roll: 0.8}},
    {frame: cue('pullBack'), cam: {x: 15, y: -145, dolly: 400, roll: 0.6}},
    {frame: cue('pullBack') + 48, cam: {x: 0, y: 10, dolly: 30, roll: 0}},
    {frame: cue('end'), cam: {dolly: 50}},
  ]);

  // Double-beat lub-dub heartbeat curve (~72 bpm)
  const beatPhase = (frame % 25) / 25;
  const lub = Math.exp(-Math.pow((beatPhase - 0.18) / 0.07, 2)) * 0.038;
  const dub = Math.exp(-Math.pow((beatPhase - 0.36) / 0.06, 2)) * 0.022;
  const heartScale = 1 + lub + dub;

  const blueActive = window01(frame, cue('rightSide'), cue('end') + 20, 18, 20);
  const redActive = window01(frame, cue('leftSide') - 18, cue('end') + 20, 18, 20);
  const activeStage = frame < cue('pushLeft') ? 0 : frame < cue('panAorta') ? 1 : frame < cue('pullBack') ? 2 : 3;

  return (
    <Stage background={`radial-gradient(ellipse at 48% 42%, ${C.bgMid} 0%, ${C.bgLow} 58%, ${C.bgTop} 100%)`} camera={camera}>
      {/* Far plane (z = 1400): Soft blurred floating erythrocytes in depth */}
      <Layer blur z={1400}>
        {[
          [-920, -480, 95],
          [880, -420, 110],
          [-760, 420, 120],
          [940, 380, 90],
        ].map(([cx, cy, r], i) => (
          <At key={i} x={cx + Math.sin((frame + i * 30) / 40) * 28} y={cy + Math.cos((frame + i * 24) / 36) * 22}>
            <div style={{background: 'radial-gradient(circle at 38% 36%, rgba(232,76,96,0.22), rgba(110,20,38,0.08) 70%, transparent 100%)', borderRadius: '50%', height: r * 2, width: r * 2}} />
          </At>
        ))}
      </Layer>

      {/* Mid plane (z = 650): Subtle anatomical chest halo & ECG pulse line */}
      <Layer z={650}>
        <At x={0} y={10}>
          <div style={{background: 'radial-gradient(circle, rgba(242,73,87,0.18) 0%, transparent 66%)', borderRadius: '50%', height: 920, transform: `scale(${heartScale})`, width: 920}} />
        </At>
      </Layer>

      {/* Hero Subject plane (z = 0): Sculpted 2.5D 4-Chamber Heart Cutaway & Blood Flows */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.42} width={520} x={0} y={345} />
        <div style={{left: 0, position: 'absolute', top: 0, transform: `scale(${heartScale})`, transformOrigin: '0 0'}}>
          <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
            <defs>
              <SvgLit base={C.muscleLit} id="hrt25-myo" strength={1.0} />
              <SvgLit base={C.veinBlue} id="hrt25-vein" strength={0.9} />
              <SvgLit base={C.arteryRed} id="hrt25-aorta" strength={0.95} />
              <linearGradient id="hrt25-ch-blue" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#2A5894" />
                <stop offset="1" stopColor="#17335C" />
              </linearGradient>
              <linearGradient id="hrt25-ch-red" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#9E1F32" />
                <stop offset="1" stopColor="#5C0E1B" />
              </linearGradient>
            </defs>

            {/* Superior & Inferior Vena Cava (Deoxygenated entry, left of viewer = anatomical right) */}
            <path d="M-165 -315 L-112 -315 L-106 -115 L-168 -115 Z" fill="url(#hrt25-vein)" stroke="#214A7D" strokeWidth="4" />
            <path d="M-160 170 L-112 170 L-112 310 L-160 310 Z" fill="url(#hrt25-vein)" stroke="#214A7D" strokeWidth="4" />

            {/* Pulmonary Artery arch */}
            <path d="M-32 -85 C-32 -195 25 -230 120 -225 L120 -180 C48 -182 14 -158 14 -85 Z" fill="url(#hrt25-vein)" stroke="#214A7D" strokeWidth="4" />

            {/* Aortic Arch (Oxygenated exit) */}
            <path
              d="M25 -105 C25 -275 -115 -295 -118 -195 L-70 -195 C-68 -238 -18 -225 -18 -105 Z"
              fill="url(#hrt25-aorta)"
              stroke="#8A1A28"
              strokeWidth="4"
            />
            {/* Aortic branches */}
            <rect fill="url(#hrt25-aorta)" height="58" rx="10" width="22" x="-78" y="-318" />
            <rect fill="url(#hrt25-aorta)" height="62" rx="10" width="22" x="-42" y="-324" />
            <rect fill="url(#hrt25-aorta)" height="54" rx="10" width="22" x="-6" y="-312" />

            {/* Outer Myocardium (Heart muscle body) */}
            <path
              d="M-218 -75 C-235 -180 -120 -225 -20 -150 C65 -220 225 -180 225 -55 C225 110 105 240 -10 305 C-125 245 -202 125 -218 -75 Z"
              fill="url(#hrt25-myo)"
              stroke="#6B1426"
              strokeWidth="7"
            />
            {/* Sunlit top-left specular highlight on muscle */}
            <path d="M-185 -110 C-170 -165 -110 -182 -65 -158" fill="none" opacity="0.35" stroke="#FFB8C0" strokeLinecap="round" strokeWidth="10" />

            {/* Right Atrium & Right Ventricle (Viewer's left — blue) */}
            <path d="M-180 -95 C-185 -152 -102 -162 -46 -112 L-46 -22 L-168 -18 Z" fill="url(#hrt25-ch-blue)" stroke="#70B5F5" strokeWidth="3" />
            <path d="M-162 12 L-42 8 L-28 228 C-102 185 -152 108 -162 12 Z" fill="url(#hrt25-ch-blue)" stroke="#70B5F5" strokeWidth="3" />

            {/* Left Atrium & Left Ventricle (Viewer's right — crimson, thicker muscular wall) */}
            <path d="M46 -112 C108 -160 185 -142 182 -78 L168 -18 L46 -20 Z" fill="url(#hrt25-ch-red)" stroke="#FF949E" strokeWidth="3" />
            <path d="M44 10 L162 14 C146 118 92 195 22 238 L44 10 Z" fill="url(#hrt25-ch-red)" stroke="#FF949E" strokeWidth="3" />

            {/* Central Septum dividing oxygenated and deoxygenated blood */}
            <path d="M-26 -118 L26 -118 L18 258 L-22 252 Z" fill={C.muscleMid} stroke="#78182A" strokeWidth="4" />

            {/* Valve leaflets (Tricuspid & Mitral) */}
            <path d="M-148 -14 L-108 10 M-58 -12 L-96 10" fill="none" stroke="#F6E5E8" strokeLinecap="round" strokeWidth="5" />
            <path d="M62 -12 L96 10 M148 -12 L110 10" fill="none" stroke="#F6E5E8" strokeLinecap="round" strokeWidth="5" />
          </svg>

          {/* Deoxygenated (CO2-rich, blue) flow through Right Atrium → Right Ventricle → Pulmonary Artery */}
          <FlowCurve color={C.veinLight} ctrl={{x: -115, y: 120}} dashed from={{x: -138, y: -280}} progress={prog(frame, cue('rightSide'), 34)} to={{x: 92, y: -202}} width={5} />
          <FlowDots
            active={blueActive}
            count={6}
            ctrl={{x: -120, y: 120}}
            fps={fps}
            frame={frame}
            from={{x: -138, y: -275}}
            render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #7CC0FF 60%, #2468BD)', borderRadius: '50%', boxShadow: '0 0 12px #5FA8F5', height: 15, width: 15}} />}
            to={{x: 95, y: -202}}
            travelSeconds={2.1}
          />

          {/* Oxygenated (O2-rich, crimson) flow through Left Atrium → Left Ventricle → Aorta */}
          <FlowCurve color={C.arteryGlow} ctrl={{x: 112, y: 145}} dashed from={{x: 158, y: -88}} progress={prog(frame, cue('leftSide') - 14, 34)} to={{x: -60, y: -290}} width={5} />
          <FlowDots
            active={redActive}
            count={6}
            ctrl={{x: 112, y: 145}}
            fps={fps}
            frame={frame + 10}
            from={{x: 158, y: -88}}
            render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)', borderRadius: '50%', boxShadow: '0 0 12px #FF6675', height: 15, width: 15}} />}
            to={{x: -60, y: -290}}
            travelSeconds={2.1}
          />
        </div>
      </Layer>

      {/* Camera-anchored Bangla callouts */}
      <Callout anchor={{x: -125, y: 65, z: 0}} color={C.veinLight} dx={-220} dy={-40} fontFamily={font} progress={window01(frame, cue('rightSide') + 8, cue('pushLeft') + 14, 20, 14)}>
        ১. ডান অলিন্দ ও নিলয় — CO₂-যুক্ত রক্ত ফুসফুসে পাঠায়
      </Callout>
      <Callout anchor={{x: 120, y: 75, z: 0}} color={C.arteryGlow} dx={-210} dy={-145} fontFamily={font} progress={window01(frame, cue('leftSide'), cue('panAorta') + 12, 20, 14)}>
        ২. বাম প্রকোষ্ঠ — O₂-যুক্ত রক্ত পাম্প করে
      </Callout>
      <Callout anchor={{x: -45, y: -245, z: 0}} color={C.gold} dx={205} dy={-65} fontFamily={font} progress={window01(frame, cue('aorta'), cue('pullBack') + 10, 20, 14)}>
        ৩. মহাধমনি (Aorta) — সারা দেহে রক্ত পৌঁছায়
      </Callout>

      {/* Screen-space HUD + CinemaGrade */}
      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.34} warmBloom={0.1} />
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(26, 10, 22, 0.76)',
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
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 48, lineHeight: 1.2, marginTop: 2}}>মানব হৃৎপিণ্ড ও রক্ত সঞ্চালন</div>
        </div>

        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(26, 10, 22, 0.86)',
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
          {['১. ডান প্রকোষ্ঠ (CO₂)', '২. বাম প্রকোষ্ঠ (O₂)', '৩. মহাধমনি', '৪. দ্বিচক্রী সঞ্চালন'].map((step, idx) => {
            const isActive = frame >= cue('summary') || idx === activeStage;
            return (
              <React.Fragment key={step}>
                <span style={{background: isActive ? 'rgba(242, 73, 87, 0.28)' : 'transparent', borderRadius: 999, color: isActive ? '#FFFFFF' : 'rgba(235, 220, 228, 0.56)', fontFamily: font, fontSize: 24, padding: '4px 14px', whiteSpace: 'nowrap'}}>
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
