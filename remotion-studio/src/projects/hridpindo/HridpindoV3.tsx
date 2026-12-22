import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At, Callout, CinemaGrade, ContactShadow, FlowCurve, FlowDots, GlidingBirds, idle,
  Layer, prog, RealisticTree, ScreenLayer, Stage, SvgLit, toBanglaNum, useBanglaFont,
  VolumetricCloud, window01,
} from '../../kit25d';

/**
 * হৃৎপিণ্ড রক্ত পাম্প করে কীভাবে? (1920x1080 + 1080x1920, 30fps)
 * Audio-first from measured Muse-TTS timings
 * (~/workspace/muse-agent-sample/hridpindo/timings.json).
 * Template scan: HumanHeart25DDemo (4-chamber heart, blue/red FlowDots,
 * callouts), PowersOfTenTunnelZoomTemplate body (hook zoom idea),
 * kit25d Stage/camera/Callout/FlowDots/CinemaGrade.
 * 9 scenes, 4.20-4.78s each, environment changes every sentence.
 */
export const HRIDPINDO_V3_TOTAL_FRAMES = 1338;
const START = [0.35, 5.67, 11.12, 15.69, 20.25, 24.57, 29.38, 33.64, 38.40, 43.29];
const DUR = [4.45, 5.11, 4.19, 4.20, 4.05, 4.59, 3.98, 4.46, 4.62, 0.69];
const TOTAL = 44.60;
const GOLD = '#d4af37';

const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'বুকে হাত রাখলেই'}, {text: 'ধুকপুক শোনো —', kw: 'ধুকপুক'}, {text: 'ভেতরে আসলে', kw: 'ভেতরে'}, {text: 'হচ্ছেটা কী?'}],
  [{text: 'হৃৎপিণ্ড তোমার', kw: 'হৃৎপিণ্ড'}, {text: 'মুঠোর মতো ছোট,'}, {text: 'কিন্তু দিনে প্রায়'}, {text: 'এক লক্ষ বার', kw: 'এক লক্ষ'}, {text: 'ধুকপুক করে।', kw: 'ধুকপুক'}],
  [{text: 'সারা শরীর থেকে'}, {text: 'কার্বন ডাই-অক্সাইড', kw: 'কার্বন'}, {text: 'ভরা রক্ত প্রথমে'}, {text: 'আসে ডান দিকে।', kw: 'ডান দিকে'}],
  [{text: 'ডান দিক সেই রক্ত', kw: 'ডান দিক'}, {text: 'পাঠিয়ে দেয় ফুসফুসে,', kw: 'ফুসফুসে'}, {text: 'সেখানে অক্সিজেন', kw: 'অক্সিজেন'}, {text: 'ভরে নেয়।'}],
  [{text: 'অক্সিজেন ভরা', kw: 'অক্সিজেন'}, {text: 'টাটকা রক্ত এবার'}, {text: 'ফিরে আসে'}, {text: 'হৃৎপিণ্ডের বাম দিকে।', kw: 'বাম দিকে'}],
  [{text: 'বাম দিক জোরে', kw: 'বাম দিক'}, {text: 'চাপ দিয়ে রক্ত'}, {text: 'ছুড়ে দেয় মহাধমনি', kw: 'মহাধমনি'}, {text: 'দিয়ে সারা শরীরে।'}],
  [{text: 'দৌড়ালে ধুকপুক', kw: 'ধুকপুক'}, {text: 'বেড়ে যায়, কারণ'}, {text: 'পেশির তখন বেশি', kw: 'পেশির'}, {text: 'অক্সিজেন লাগে।', kw: 'অক্সিজেন'}],
  [{text: 'মানে হৃৎপিণ্ড', kw: 'হৃৎপিণ্ড'}, {text: 'একটা পাম্প, যেটা', kw: 'পাম্প'}, {text: 'ঘুমের মধ্যেও'}, {text: 'এক সেকেন্ড থামে না।', kw: 'থামে না'}],
  [{text: 'এক লাইনে মনে রাখো —'}, {text: 'ডান দিক ফুসফুসে', kw: 'ডান দিক'}, {text: 'পাঠায়, বাম দিক', kw: 'বাম দিক'}, {text: 'শরীরে ছড়ায়।'}],
  [{text: 'সাবস্ক্রাইব করো!', kw: 'সাবস্ক্রাইব'}],
];

const Caption: React.FC<{frame: number; fps: number; font: string; portrait?: boolean}> = ({frame, fps, font, portrait}) => {
  const t = frame / fps;
  let active: {text: string; kw?: string; local: number} | null = null;
  for (let s = 0; s < START.length; s++) {
    if (t < START[s] || t > START[s] + DUR[s] + 0.25) continue;
    const cards = CARDS[s];
    const weights = cards.map((c) => Math.max(4, c.text.length));
    const totalW = weights.reduce((a, b) => a + b, 0);
    let acc = START[s];
    for (let i = 0; i < cards.length; i++) {
      const span = (DUR[s] * weights[i]) / totalW;
      if (t >= acc && t < acc + span + (i === cards.length - 1 ? 0.25 : 0)) {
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
    <div style={{bottom: portrait ? 400 : 64, display: 'flex', justifyContent: 'center', left: 0, position: 'absolute', width: '100%'}}>
      <div style={{
        background: 'rgba(24, 6, 14, 0.86)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 18,
        boxShadow: '0 10px 30px rgba(0,0,0,0.4)', color: '#FFFFFF', fontFamily: font,
        fontSize: portrait ? 42 : 46, lineHeight: 1.3, padding: '10px 34px 14px',
        textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`,
      }}>
        {parts[0]}
        {active.kw ? <span style={{color: GOLD}}>{active.kw}</span> : null}
        {parts[1] ?? ''}
      </div>
    </div>
  );
};

/* ---------- shared bits ---------- */
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>{children}</svg>
);
const Bg: React.FC<{background: string; opacity: number}> = ({background, opacity}) => (
  <div style={{background, inset: 0, opacity, position: 'absolute'}} />
);
const beatScale = (frame: number, bpm = 72) => {
  const period = (60 / bpm) * 30;
  const ph = (frame % period) / period;
  return 1 + Math.exp(-Math.pow((ph - 0.18) / 0.07, 2)) * 0.045 + Math.exp(-Math.pow((ph - 0.38) / 0.06, 2)) * 0.026;
};

/** 4-chamber heart adapted from HumanHeart25DDemo. blue/red = flow activity 0..1 */
const Heart: React.FC<{
  x: number; y: number; scale?: number; frame: number; fps: number;
  blue?: number; red?: number; bpm?: number; valveOpen?: number; idp: string;
}> = ({x, y, scale = 1, frame, fps, blue = 0, red = 0, bpm = 72, valveOpen = 0.5, idp}) => {
  const s = scale * beatScale(frame, bpm);
  const v = valveOpen * 14;
  return (
    <div style={{left: 0, position: 'absolute', top: 0, transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: '0 0'}}>
      <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
        <defs>
          <SvgLit base="#D94B5C" id={`${idp}-myo`} strength={1.0} />
          <SvgLit base="#3D82D6" id={`${idp}-vein`} strength={0.9} />
          <SvgLit base="#F24957" id={`${idp}-aorta`} strength={0.95} />
          <linearGradient id={`${idp}-chb`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#2A5894" /><stop offset="1" stopColor="#17335C" />
          </linearGradient>
          <linearGradient id={`${idp}-chr`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#9E1F32" /><stop offset="1" stopColor="#5C0E1B" />
          </linearGradient>
        </defs>
        <path d="M-165 -315 L-112 -315 L-106 -115 L-168 -115 Z" fill={`url(#${idp}-vein)`} stroke="#214A7D" strokeWidth="4" />
        <path d="M-160 170 L-112 170 L-112 310 L-160 310 Z" fill={`url(#${idp}-vein)`} stroke="#214A7D" strokeWidth="4" />
        <path d="M-32 -85 C-32 -195 25 -230 120 -225 L120 -180 C48 -182 14 -158 14 -85 Z" fill={`url(#${idp}-vein)`} stroke="#214A7D" strokeWidth="4" />
        <path d="M25 -105 C25 -275 -115 -295 -118 -195 L-70 -195 C-68 -238 -18 -225 -18 -105 Z" fill={`url(#${idp}-aorta)`} stroke="#8A1A28" strokeWidth="4" />
        <rect fill={`url(#${idp}-aorta)`} height="58" rx="10" width="22" x="-78" y="-318" />
        <rect fill={`url(#${idp}-aorta)`} height="62" rx="10" width="22" x="-42" y="-324" />
        <rect fill={`url(#${idp}-aorta)`} height="54" rx="10" width="22" x="-6" y="-312" />
        <path d="M-218 -75 C-235 -180 -120 -225 -20 -150 C65 -220 225 -180 225 -55 C225 110 105 240 -10 305 C-125 245 -202 125 -218 -75 Z"
          fill={`url(#${idp}-myo)`} stroke="#6B1426" strokeWidth="7" />
        <path d="M-185 -110 C-170 -165 -110 -182 -65 -158" fill="none" opacity="0.35" stroke="#FFB8C0" strokeLinecap="round" strokeWidth="10" />
        <path d="M-180 -95 C-185 -152 -102 -162 -46 -112 L-46 -22 L-168 -18 Z" fill={`url(#${idp}-chb)`} stroke="#70B5F5" strokeWidth="3" />
        <path d="M-162 12 L-42 8 L-28 228 C-102 185 -152 108 -162 12 Z" fill={`url(#${idp}-chb)`} stroke="#70B5F5" strokeWidth="3" />
        <path d="M46 -112 C108 -160 185 -142 182 -78 L168 -18 L46 -20 Z" fill={`url(#${idp}-chr)`} stroke="#FF949E" strokeWidth="3" />
        <path d="M44 10 L162 14 C146 118 92 195 22 238 L44 10 Z" fill={`url(#${idp}-chr)`} stroke="#FF949E" strokeWidth="3" />
        <path d="M-26 -118 L26 -118 L18 258 L-22 252 Z" fill="#A6283C" stroke="#78182A" strokeWidth="4" />
        <path d={`M-148 -14 L${-108 - v} ${10 + v} M-58 -12 L${-96 + v} ${10 + v}`} fill="none" stroke="#F6E5E8" strokeLinecap="round" strokeWidth="5" />
        <path d={`M62 -12 L${96 - v} ${10 + v} M148 -12 L${110 + v} ${10 + v}`} fill="none" stroke="#F6E5E8" strokeLinecap="round" strokeWidth="5" />
      </svg>
      {blue > 0.02 ? (
        <>
          <FlowCurve color="#7CC0FF" ctrl={{x: -115, y: 120}} dashed from={{x: -138, y: -280}} progress={blue} to={{x: 92, y: -202}} width={5} />
          <FlowDots active={blue} count={7} ctrl={{x: -120, y: 120}} fps={fps} frame={frame}
            from={{x: -138, y: -275}}
            render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #7CC0FF 60%, #2468BD)', borderRadius: '50%', boxShadow: '0 0 12px #5FA8F5', height: 16, width: 16}} />}
            to={{x: 95, y: -202}} travelSeconds={1.9} />
        </>
      ) : null}
      {red > 0.02 ? (
        <>
          <FlowCurve color="#FF9AA2" ctrl={{x: 112, y: 145}} dashed from={{x: 158, y: -88}} progress={red} to={{x: -60, y: -290}} width={5} />
          <FlowDots active={red} count={7} ctrl={{x: 112, y: 145}} fps={fps} frame={frame + 10}
            from={{x: 158, y: -88}}
            render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)', borderRadius: '50%', boxShadow: '0 0 12px #FF6675', height: 16, width: 16}} />}
            to={{x: -60, y: -290}} travelSeconds={1.9} />
        </>
      ) : null}
    </div>
  );
};

/** Detailed boy: standing (hand on chest) / running / sleeping variants. */
const Boy: React.FC<{x: number; y: number; scale?: number; pose: 'stand' | 'run' | 'sleep'; frame: number}> = ({x, y, scale = 1, pose, frame}) => {
  const run = pose === 'run';
  const swing = run ? Math.sin(frame / 3.2) * 34 : 0;
  const bob = run ? Math.abs(Math.sin(frame / 3.2)) * -14 : Math.sin(frame / 26) * 3;
  if (pose === 'sleep') {
    return (
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx="0" cy="86" fill="rgba(0,0,0,0.35)" rx="330" ry="26" />
        <rect fill="#5A4632" height="120" rx="14" width="640" x="-320" y="-30" />
        <rect fill="#E8E2D4" height="86" rx="16" width="600" x="-300" y="-58" />
        <rect fill="#DCE6F2" height="64" rx="18" width="170" x="-292" y="-78" />
        <path d="M-140 -62 Q120 -96 296 -52 L296 26 Q60 44 -140 22 Z" fill="#2E5E8C" />
        <path d="M-140 -62 Q120 -96 296 -52" fill="none" stroke="#7FB2DC" strokeWidth="7" />
        <circle cx="-208" cy="-66" fill="#C68863" r="52" />
        <path d="M-262 -78 Q-252 -132 -196 -126 Q-150 -120 -156 -72 Q-196 -104 -262 -78 Z" fill="#241A14" />
        <path d="M-228 -62 Q-214 -54 -200 -62" fill="none" stroke="#5A3A26" strokeLinecap="round" strokeWidth="5" />
        <circle cx="-186" cy="-44" fill="#B87A56" r="9" />
        <path d="M-150 -34 Q-96 -52 -58 -30" fill="none" stroke="#C68863" strokeLinecap="round" strokeWidth="24" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
      <ellipse cx="0" cy="352" fill="rgba(0,0,0,0.32)" rx="120" ry="18" />
      {/* legs */}
      <path d={`M-26 150 L${-34 + swing} 268 L${-40 + swing * 1.2} 344`} fill="none" stroke="#2C3E5E" strokeLinecap="round" strokeWidth="40" />
      <path d={`M28 150 L${36 - swing} 268 L${44 - swing * 1.2} 344`} fill="none" stroke="#35497A" strokeLinecap="round" strokeWidth="40" />
      <ellipse cx={-34 + swing * 1.2} cy="352" fill="#E8E8E8" rx="34" ry="13" />
      <ellipse cx={52 - swing * 1.2} cy="352" fill="#FFFFFF" rx="34" ry="13" />
      {/* torso shirt */}
      <path d="M-72 -58 Q0 -86 72 -58 L60 158 Q0 176 -60 158 Z" fill={run ? '#E4572E' : '#2E7D6B'} />
      <path d="M-72 -58 Q0 -86 72 -58 L68 -18 Q0 -42 -68 -18 Z" fill="rgba(255,255,255,0.22)" />
      <rect fill="rgba(255,255,255,0.85)" height="12" width="104" x="-52" y="118" />
      {/* arms */}
      {run ? (
        <>
          <path d={`M-64 -44 L${-104 + swing} 34 L${-64 + swing * 1.3} 86`} fill="none" stroke="#C68863" strokeLinecap="round" strokeWidth="30" />
          <path d={`M64 -44 L${104 - swing} 34 L${64 - swing * 1.3} 86`} fill="none" stroke="#B87A56" strokeLinecap="round" strokeWidth="30" />
        </>
      ) : (
        <>
          <path d="M-64 -44 L-104 70 L-88 150" fill="none" stroke="#C68863" strokeLinecap="round" strokeWidth="30" />
          <path d="M64 -44 L96 34 L26 22" fill="none" stroke="#C68863" strokeLinecap="round" strokeWidth="30" />
          <circle cx="18" cy="20" fill="#D69A72" r="21" />
        </>
      )}
      {/* head */}
      <circle cx="0" cy="-128" fill="#C68863" r="62" />
      <circle cx="-60" cy="-122" fill="#B87A56" r="13" />
      <circle cx="60" cy="-122" fill="#B87A56" r="13" />
      <path d="M-64 -140 Q-58 -206 4 -204 Q66 -202 62 -138 Q44 -172 0 -170 Q-46 -168 -64 -140 Z" fill="#241A14" />
      <circle cx="-22" cy="-126" fill="#241A14" r="6" />
      <circle cx="24" cy="-126" fill="#241A14" r="6" />
      <path d="M-34 -146 Q-22 -152 -10 -146 M12 -146 Q24 -152 36 -146" fill="none" stroke="#3A2A1E" strokeLinecap="round" strokeWidth="5" />
      <path d="M2 -118 Q8 -104 0 -98" fill="none" stroke="#A06A44" strokeLinecap="round" strokeWidth="4" />
      <path d={run ? 'M-16 -82 Q2 -68 20 -82' : 'M-14 -84 Q2 -74 18 -84'} fill="none" stroke="#7A4630" strokeLinecap="round" strokeWidth="5" />
      <circle cx="-40" cy="-100" fill="rgba(232,120,110,0.45)" r="11" />
      <circle cx="42" cy="-100" fill="rgba(232,120,110,0.45)" r="11" />
    </g>
  );
};

const Cells: React.FC<{frame: number; color?: string; n?: number}> = ({frame, color = '232,76,96', n = 16}) => (
  <Layer blur z={1400}>
    {Array.from({length: n}, (_, i) => {
      const cx = -980 + ((i * 397) % 1960) + Math.sin((frame + i * 30) / 42) * 30;
      const cy = -520 + ((i * 263) % 980) + Math.cos((frame + i * 24) / 38) * 24;
      const r = 46 + (i % 4) * 22;
      return (
        <At key={i} x={cx} y={cy}>
          <div style={{background: `radial-gradient(circle at 38% 36%, rgba(${color},0.20), rgba(${color},0.05) 70%, transparent 100%)`, borderRadius: '50%', height: r * 2, width: r * 2}} />
        </At>
      );
    })}
  </Layer>
);

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};

/* S1 evening room, boy hand on chest, glowing heart */
const Scene1: React.FC<SceneProps> = ({frame, fps, portrait, p, opacity}) => {
  const bx = portrait ? -120 : -330;
  const pulse = beatScale(frame, 72);
  return (
    <>
      <Bg background="linear-gradient(180deg,#3A2A4A 0%,#5E3A52 46%,#8A5A52 78%,#6B463E 100%)" opacity={opacity} />
      <Layer z={1200}>
        <Svg>
          {/* window with sunset */}
          <rect fill="#2A1E38" height="470" rx="16" width="430" x={portrait ? 60 : 330} y="-470" />
          <rect fill="url(#hr1-win)" height="430" rx="10" width="390" x={portrait ? 80 : 350} y="-450" />
          <defs>
            <linearGradient id="hr1-win" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3E4A8C" /><stop offset="0.55" stopColor="#C45E6E" /><stop offset="1" stopColor="#F2A65A" />
            </linearGradient>
          </defs>
          <circle cx={portrait ? 275 : 545} cy="-150" fill="#FFD9A0" r="58" />
          <path d={`M${portrait ? 80 : 350} -60 L${portrait ? 200 : 470} -150 L${portrait ? 330 : 600} -70 L${portrait ? 470 : 740} -140 L${portrait ? 470 : 740} -20 L${portrait ? 80 : 350} -20 Z`} fill="#3A2A4A" opacity="0.85" />
          <rect fill="#2A1E38" height="430" width="16" x={portrait ? 267 : 537} y="-450" />
          <rect fill="#2A1E38" height="16" width="390" x={portrait ? 80 : 350} y="-243" />
          {/* picture frame + shelf + lamp */}
          <rect fill="#241830" height="190" rx="10" width="250" x={portrait ? -560 : -700} y="-430" />
          <rect fill="#7FB2DC" height="158" width="218" x={portrait ? -544 : -684} y="-414" />
          <circle cx={portrait ? -480 : -620} cy="-360" fill="#FFE9A8" r="30" />
          <path d={`M${portrait ? -544 : -684} -300 L${portrait ? -450 : -590} -380 L${portrait ? -380 : -520} -320 L${portrait ? -326 : -466} -300 L${portrait ? -326 : -466} -256 L${portrait ? -544 : -684} -256 Z`} fill="#3E7D5E" />
          <rect fill="#4A3428" height="18" width="360" x={portrait ? -580 : -720} y="-180" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect fill={['#C44E3E', '#2E7D6B', '#E8A33D', '#3D82D6', '#8A5AA8'][i]} height={86 - (i % 3) * 10} key={i} width="34"
              x={(portrait ? -560 : -700) + i * 42} y={-266 + (i % 3) * 10} />
          ))}
          {/* floor */}
          <path d="M-2600 330 L2600 330 L2600 1700 L-2600 1700 Z" fill="#4A3428" />
          {[-900, -540, -180, 180, 540, 900].map((x) => (
            <line key={x} opacity="0.4" stroke="#2E1F18" strokeWidth="6" x1={x} x2={x * 1.5} y1="330" y2="760" />
          ))}
          <ellipse cx={bx} cy="368" fill="#7A3A4A" rx="430" ry="58" />
          <ellipse cx={bx} cy="368" fill="none" opacity="0.6" rx="360" ry="44" stroke="#E8A33D" strokeWidth="5" />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg><Boy frame={frame} pose="stand" scale={1.12} x={bx} y={-10} /></Svg>
        <At x={bx + 8} y={14}>
          <div style={{background: 'radial-gradient(circle, rgba(255,90,110,0.75) 0%, rgba(255,90,110,0.18) 55%, transparent 72%)', borderRadius: '50%', height: 260, transform: `scale(${pulse})`, width: 260}} />
        </At>
        <Heart blue={0.55} frame={frame} fps={fps} idp="hr1" red={0.55} scale={0.27} x={bx + 8} y={22} />
        {/* shot B (split, >5s scene): heart close-up push after speech pause */}
        <div style={{opacity: prog(frame, 87, 18)}}>
          <Heart blue={0.9} frame={frame} fps={fps} idp="hr1b" red={0.9} scale={0.62} x={portrait ? 250 : 560} y={30} />
        </div>
        {/* sound rings */}
        {[0, 1, 2].map((i) => {
          const rp = ((frame / 30 + i * 0.33) % 1);
          return (
            <At key={i} x={bx + 8} y={18}>
              <div style={{border: '5px solid rgba(255,170,180,0.8)', borderRadius: '50%', height: 200, opacity: (1 - rp) * 0.75, transform: `scale(${0.6 + rp * 1.7})`, width: 200}} />
            </At>
          );
        })}
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* S2 hero heart + fist + counter */
const Scene2: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const count = Math.round(interpolate(p, [0.12, 0.92], [0, 100000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const hx = portrait ? -60 : -260;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 42% 42%, #2D1429 0%, #1C0E20 58%, #120818 100%)" opacity={opacity} />
      <Cells frame={frame} />
      <Layer z={650}>
        <At x={hx} y={0}>
          <div style={{background: 'radial-gradient(circle, rgba(242,73,87,0.20) 0%, transparent 66%)', borderRadius: '50%', height: 980, transform: `scale(${beatScale(frame)})`, width: 980}} />
        </At>
      </Layer>
      <Layer blur z={0}>
        <ContactShadow opacity={0.42} width={520} x={hx} y={352} />
        <Heart blue={0.8} frame={frame} fps={fps} idp="hr2" red={0.8} scale={1.02} x={hx} y={6} />
        {/* fist comparison */}
        <Svg>
          <g transform={`translate(${portrait ? 330 : 430} 60)`}>
            <ellipse cx="0" cy="238" fill="rgba(0,0,0,0.35)" rx="150" ry="20" />
            <path d="M-58 96 L-66 238 L66 238 L58 96 Z" fill="#B87A56" />
            <path d="M-96 -60 Q-104 70 -58 108 L58 108 Q104 70 96 -60 Q60 -104 0 -104 Q-60 -104 -96 -60 Z" fill="#C68863" />
            {[-66, -22, 22, 66].map((fx, i) => (
              <g key={fx}>
                <rect fill={i % 2 ? '#D69A72' : '#CE8F66'} height="118" rx="30" width="52" x={fx - 26} y="-128" />
                <ellipse cx={fx} cy="-104" fill="#E8C4A8" rx="17" ry="12" />
              </g>
            ))}
            <path d="M-96 -6 Q-140 44 -104 96 Q-76 118 -52 92 L-58 20 Z" fill="#B87A56" />
            <path d="M-70 44 Q0 66 70 44" fill="none" opacity="0.5" stroke="#8A5A3A" strokeWidth="6" />
          </g>
          <line opacity="0.55" stroke="#F6C94E" strokeDasharray="10 12" strokeWidth="5" x1={hx + 250} x2={portrait ? 215 : 315} y1="-40" y2="10" />
        </Svg>
      </Layer>
      {/* shot B (split, >5s scene): pulsing zoom rings on hero heart */}
      <Layer z={600}>
        {[0,1,2].map((i)=>{const rp=((frame/30+i*0.33)%1);return(
          <At key={i} x={hx} y={0}><div style={{border:'6px solid rgba(246,201,78,0.85)',borderRadius:'50%',height:760,opacity:prog(frame,232,18)*(1-rp)*0.8,transform:`scale(${0.55+rp*0.75})`,width:760}}/></At>);})}
      </Layer>
      <Callout anchor={{x: portrait ? 330 : 430, y: -90, z: 0}} color="#F6C94E" dx={portrait ? -150 : -120} dy={-230} fontFamily={font}
        progress={window01(frame, START[1] * fps + 26, START[2] * fps + 4, 20, 14)}>
        তোমার মুঠোর মতোই ছোট
      </Callout>
      <ScreenLayer>
        <div style={{
          background: 'rgba(26,10,22,0.85)', border: '2px solid #F6C94E', borderRadius: 20,
          bottom: portrait ? 520 : 196, fontFamily: font, left: portrait ? '50%' : '63%', opacity: prog(frame, START[1] * fps + 40, 24),
          padding: '14px 44px 18px', position: 'absolute', textAlign: 'center', transform: 'translateX(-50%)',
        }}>
          <div style={{color: '#FFFFFF', fontSize: portrait ? 62 : 72, lineHeight: 1.15}}>{count.toLocaleString('en-IN').replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])}</div>
          <div style={{color: '#FFD9A8', fontSize: 30}}>বার ধুকপুক প্রতিদিন</div>
        </div>
      </ScreenLayer>
    </>
  );
};

/* S3 vein tunnel, blue flow to right side */
const Scene3: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const hx = portrait ? 300 : 520;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 68% 46%, #1C2E52 0%, #101C38 55%, #070E20 100%)" opacity={opacity} />
      <Cells color="90,150,240" frame={frame} n={12} />
      <Layer z={900}>
        <Svg>
          {/* tunnel rings */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const rp = ((p * 1.6 + i / 6) % 1);
            const r = 90 + rp * 620;
            return <ellipse cx={portrait ? -160 : -420} cy="0" fill="none" key={i} opacity={0.75 * (1 - rp) + 0.12} rx={r * 0.72} ry={r} stroke="#3D82D6" strokeWidth={10 - rp * 5} />;
          })}
          <path d={`M-2600 -560 Q${portrait ? -300 : -500} -330 ${hx - 190} -210 L${hx - 190} 250 Q${portrait ? -300 : -500} 380 -2600 560 Z`} fill="rgba(61,130,214,0.13)" />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Heart blue={1} frame={frame} fps={fps} idp="hr3" red={0.12} scale={0.92} x={hx} y={10} />
        <FlowDots active={1} count={11} ctrl={{x: portrait ? -60 : -140, y: 130}} fps={fps} frame={frame}
          from={{x: portrait ? -640 : -980, y: -60}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #EAF6FF, #7CC0FF 58%, #2468BD)', borderRadius: '50%', boxShadow: '0 0 16px #5FA8F5', height: 30, width: 30}} />}
          to={{x: hx - 135, y: -120}} travelSeconds={1.7} />
        <FlowDots active={1} count={8} ctrl={{x: portrait ? -40 : -120, y: -160}} fps={fps} frame={frame + 14}
          from={{x: portrait ? -640 : -980, y: 190}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #EAF6FF, #5FA8F5 58%, #1B4E8C)', borderRadius: '50%', boxShadow: '0 0 14px #5FA8F5', height: 24, width: 24}} />}
          to={{x: hx - 140, y: 130}} travelSeconds={2.0} />
        <Svg>
          {['CO₂', 'CO₂', 'CO₂'].map((s, i) => (
            <text fill="#BFE2FF" fontFamily={font} fontSize="44" fontWeight="700" key={i} opacity="0.9"
              x={(portrait ? -560 : -880) + ((frame * 4 + i * 300) % (portrait ? 620 : 900))} y={-190 + i * 170}>{s}</text>
          ))}
        </Svg>
      </Layer>
      <Callout anchor={{x: hx - 120, y: 60, z: 0}} color="#7CC0FF" dx={portrait ? -240 : -300} dy={-300} fontFamily={font}
        progress={window01(frame, START[2] * fps + 44, START[3] * fps + 4, 20, 14)}>
        ডান অলিন্দ ও নিলয়
      </Callout>
    </>
  );
};

/* S4 lungs, blue turns red */
const Scene4: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const redP = prog(frame, START[3] * fps + 52, 56);
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 40%, #3A1E34 0%, #241228 58%, #140818 100%)" opacity={opacity} />
      <Cells frame={frame} n={10} />
      <Layer blur z={0}>
        <Svg>
          <defs>
            <linearGradient id="hr4-lung" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#E88AA0" /><stop offset="1" stopColor="#A84A66" />
            </linearGradient>
          </defs>
          {/* trachea + bronchi */}
          <rect fill="#D9C8BE" height="250" rx="26" width="64" x="-32" y="-520" />
          {[0, 1, 2, 3, 4].map((i) => <rect fill="#B89A8A" height="10" key={i} width="64" x="-32" y={-490 + i * 46} />)}
          <path d="M0 -290 Q-190 -230 -300 -90" fill="none" stroke="#D9C8BE" strokeLinecap="round" strokeWidth="44" />
          <path d="M0 -290 Q190 -230 300 -90" fill="none" stroke="#D9C8BE" strokeLinecap="round" strokeWidth="44" />
          {/* lungs */}
          <path d="M-120 -240 Q-470 -300 -560 -40 Q-620 240 -430 330 Q-230 400 -130 300 Q-70 60 -120 -240 Z" fill="url(#hr4-lung)" stroke="#7A3049" strokeWidth="6" />
          <path d="M120 -240 Q470 -300 560 -40 Q620 240 430 330 Q230 400 130 300 Q70 60 120 -240 Z" fill="url(#hr4-lung)" stroke="#7A3049" strokeWidth="6" />
          {/* alveoli clusters */}
          {Array.from({length: 34}, (_, i) => {
            const side = i % 2 ? 1 : -1;
            const cx = side * (180 + ((i * 131) % 330));
            const cy = -170 + ((i * 97) % 430);
            const r = 24 + (i % 4) * 9 + Math.sin(frame / 16 + i) * 3;
            return <circle cx={cx} cy={cy} fill="rgba(255,214,224,0.5)" key={i} r={r} stroke="rgba(255,240,244,0.75)" strokeWidth="3" />;
          })}
          {/* vessels */}
          <path d="M-90 330 Q-300 160 -380 -60" fill="none" opacity="0.85" stroke="#3D82D6" strokeLinecap="round" strokeWidth="26" />
          <path d="M90 330 Q300 160 380 -60" fill="none" opacity="0.85" stroke="#3D82D6" strokeLinecap="round" strokeWidth="26" />
          <path d="M-60 350 Q-240 220 -300 20" fill="none" opacity={redP} stroke="#F24957" strokeLinecap="round" strokeWidth="24" />
          <path d="M60 350 Q240 220 300 20" fill="none" opacity={redP} stroke="#F24957" strokeLinecap="round" strokeWidth="24" />
          {['O₂', 'O₂', 'O₂', 'O₂'].map((s, i) => (
            <text fill="#FFE9A8" fontFamily={font} fontSize="52" fontWeight="700" key={i} opacity={0.35 + redP * 0.65}
              x={-430 + i * 260} y={-300 + Math.sin(frame / 14 + i * 2) * 16}>{s}</text>
          ))}
        </Svg>
        <FlowDots active={1} count={9} ctrl={{x: -330, y: 120}} fps={fps} frame={frame}
          from={{x: -80, y: 360}}
          render={() => <div style={{background: redP > 0.5 ? 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)' : 'radial-gradient(circle at 35% 35%, #EAF6FF, #7CC0FF 58%, #2468BD)', borderRadius: '50%', height: 26, width: 26}} />}
          to={{x: -380, y: -80}} travelSeconds={1.8} />
        <FlowDots active={1} count={9} ctrl={{x: 330, y: 120}} fps={fps} frame={frame + 12}
          from={{x: 80, y: 360}}
          render={() => <div style={{background: redP > 0.5 ? 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)' : 'radial-gradient(circle at 35% 35%, #EAF6FF, #7CC0FF 58%, #2468BD)', borderRadius: '50%', height: 26, width: 26}} />}
          to={{x: 380, y: -80}} travelSeconds={1.8} />
        {/* mini heart at bottom centre */}
        <Heart blue={0.7} frame={frame} fps={fps} idp="hr4" red={redP} scale={0.36} x={0} y={272} />
      </Layer>
      <Callout anchor={{x: portrait ? -300 : -380, y: -60, z: 0}} color="#FFD9A8" dx={portrait ? -60 : -190} dy={-330} fontFamily={font}
        progress={window01(frame, START[3] * fps + 58, START[4] * fps + 4, 20, 14)}>
        ফুসফুসে অক্সিজেন ভরে
      </Callout>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* S5 left side close-up, valve */
const Scene5: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const valve = 0.5 + Math.sin(frame / 7.5) * 0.5;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 56% 44%, #38162A 0%, #200E20 58%, #120818 100%)" opacity={opacity} />
      <Cells frame={frame} />
      <Layer z={650}>
        <At x={portrait ? 40 : 130} y={0}>
          <div style={{background: 'radial-gradient(circle, rgba(242,73,87,0.22) 0%, transparent 66%)', borderRadius: '50%', height: 1050, transform: `scale(${beatScale(frame)})`, width: 1050}} />
        </At>
      </Layer>
      <Layer blur z={0}>
        <Heart blue={0.25} frame={frame} fps={fps} idp="hr5" red={1} scale={1.22} valveOpen={valve} x={portrait ? -40 : -90} y={16} />
        <FlowDots active={1} count={9} ctrl={{x: portrait ? 330 : 520, y: -160}} fps={fps} frame={frame}
          from={{x: portrait ? 620 : 980, y: -240}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)', borderRadius: '50%', boxShadow: '0 0 16px #FF6675', height: 28, width: 28}} />}
          to={{x: portrait ? 120 : 80, y: -120}} travelSeconds={1.6} />
        <Svg>
          <text fill="#FFD9A8" fontFamily={font} fontSize="54" fontWeight="700" opacity="0.95" x={portrait ? 300 : 560} y="-320">O₂ ভরা রক্ত</text>
        </Svg>
      </Layer>
      <Callout anchor={{x: portrait ? 130 : 70, y: 90, z: 0}} color="#FF9AA2" dx={portrait ? 90 : 250} dy={-60} fontFamily={font}
        progress={window01(frame, START[4] * fps + 40, START[5] * fps + 4, 20, 14)}>
        বাম অলিন্দ ও নিলয়
      </Callout>
    </>
  );
};

/* S6 aorta highway + body outline */
const Scene6: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const spread = prog(frame, START[5] * fps + 36, 70);
  const bx = portrait ? 330 : 600;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 38% 44%, #33142A 0%, #1E0E22 58%, #100818 100%)" opacity={opacity} />
      <Cells frame={frame} n={12} />
      <Layer blur z={0}>
        <Heart blue={0.3} frame={frame} fps={fps} idp="hr6" red={1} scale={0.88} x={portrait ? -330 : -560} y={30} />
        <Svg>
          {/* aorta highway */}
          <path d={`M${portrait ? -400 : -640} -240 Q${portrait ? -60 : -160} -360 ${bx - 190} -190`} fill="none" opacity="0.35" stroke="#F24957" strokeLinecap="round" strokeWidth="64" />
          <path d={`M${portrait ? -400 : -640} -240 Q${portrait ? -60 : -160} -360 ${bx - 190} -190`} fill="none" stroke="#FFD9DE" strokeDasharray="34 30" strokeLinecap="round" strokeWidth="9" />
          {/* body outline */}
          <g opacity="0.95" transform={`translate(${bx} 0)`}>
            <circle cx="0" cy="-330" fill="#5E2436" r="72" stroke="#FFD9DE" strokeWidth="9" /><path d="M-58 -250 Q0 -276 58 -250 L44 70 Q0 92 -44 70 Z" fill="#5E2436" stroke="#FFD9DE" strokeWidth="7" />
            <path d="M0 -258 L0 60 M0 -190 L-150 -60 M0 -190 L150 -60 M0 60 L-95 330 M0 60 L95 330" fill="none" stroke="#FFD9DE" strokeLinecap="round" strokeWidth="30" />
            <path d="M0 -258 L0 60 M0 -190 L-150 -60 M0 -190 L150 -60 M0 60 L-95 330 M0 60 L95 330" fill="none" opacity={spread} stroke="#F24957" strokeLinecap="round" strokeWidth="13" />
            <circle cx="0" cy="-330" fill="rgba(242,73,87,0.35)" opacity={spread} r="58" />
            {[-150, 150].map((hx2) => <circle cx={hx2} cy="-60" fill="#FF6675" key={hx2} opacity={spread} r="24" />)}
            {[-95, 95].map((fx) => <circle cx={fx} cy="330" fill="#FF6675" key={fx} opacity={spread} r="24" />)}
          </g>
        </Svg>
        <FlowDots active={1} count={12} ctrl={{x: portrait ? -60 : -160, y: -360}} fps={fps} frame={frame}
          from={{x: portrait ? -400 : -640, y: -240}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)', borderRadius: '50%', boxShadow: '0 0 16px #FF6675', height: 27, width: 27}} />}
          to={{x: bx - 10, y: -190}} travelSeconds={1.25} />
      </Layer>
      <Callout anchor={{x: portrait ? -160 : -330, y: -300, z: 0}} color="#F6C94E" dx={portrait ? -40 : -150} dy={-210} fontFamily={font}
        progress={window01(frame, START[5] * fps + 30, START[6] * fps + 4, 20, 14)}>
        মহাধমনি (Aorta)
      </Callout>
    </>
  );
};

/* S7 morning field run + BPM meter */
const Scene7: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const bpm = Math.round(interpolate(p, [0.08, 0.85], [70, 140], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const bx = portrait ? -140 : -300;
  const scroll = (frame * 9) % 260;
  return (
    <>
      <Bg background="linear-gradient(180deg,#2E8FD6 0%,#7FC4EE 44%,#DFF4FB 72%,#F6E8C8 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-900 + frame * 0.7} y={-690}><VolumetricCloud scale={1.0} /></At>
        <At x={300 + frame * 0.5} y={-760}><VolumetricCloud scale={0.8} /></At>
        <Svg>
          <circle cx={portrait ? 430 : 700} cy="-420" fill="#FFE07A" r="86" />
          <circle cx={portrait ? 430 : 700} cy="-420" fill="rgba(255,224,122,0.35)" r="150" />
          <path d="M-3000 300 L-2100 40 L-1500 -90 L-800 90 L-100 -60 L700 80 L1500 -110 L2300 30 L3000 -60 L3000 1200 L-3000 1200 Z" fill="#6FA8C8" opacity="0.8" />
        </Svg>
        <GlidingBirds count={4} frame={frame} startX={-850} y={-470} />
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2600 330 Q0 270 2600 330 L2600 1500 L-2600 1500 Z" fill="#5DA85A" />
          {Array.from({length: 9}, (_, i) => (
            <RealisticTree flip={i % 2 === 0} key={i} scale={0.92} x={-1250 + i * 310 - scroll * 1.4} y={322} />
          ))}
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <path d="M-2600 420 L2600 420 L2600 1700 L-2600 1700 Z" fill="#C8A878" />
          {Array.from({length: 12}, (_, i) => (
            <rect fill="#FFFFFF" height="16" key={i} opacity="0.9" width="150" x={-1400 + i * 260 - scroll} y="560" />
          ))}
          <Boy frame={frame} pose="run" scale={1.08} x={bx} y={6} />
        </Svg>
        <At x={bx + 6} y={16}>
          <div style={{background: 'radial-gradient(circle, rgba(255,90,110,0.8) 0%, rgba(255,90,110,0.2) 55%, transparent 72%)', borderRadius: '50%', height: 250, transform: `scale(${beatScale(frame, bpm)})`, width: 250}} />
        </At>
        <Heart blue={0.6} bpm={bpm} frame={frame} fps={fps} idp="hr7" red={0.9} scale={0.32} x={bx + 6} y={20} />
      </Layer>
      <ScreenLayer>
        <div style={{
          background: 'rgba(10,26,40,0.86)', border: '2px solid #FF6675', borderRadius: 20, fontFamily: font,
          padding: '16px 36px 20px', position: 'absolute', right: portrait ? 48 : 96, textAlign: 'center', top: portrait ? 300 : 110,
        }}>
          <div style={{color: '#FF9AA2', fontSize: 28}}>ধুকপুক গতি</div>
          <div style={{color: '#FFFFFF', fontSize: portrait ? 64 : 76, lineHeight: 1.15}}>{toBanglaNum(bpm)}</div>
          <div style={{color: '#FFD9A8', fontSize: 28}}>বার প্রতি মিনিটে</div>
          <svg height="54" style={{overflow: 'visible'}} width="260">
            <polyline fill="none" points={Array.from({length: 25}, (_, i) => {
              const ph = ((frame / 30) * (bpm / 60) + i / 6) % 1;
              const y = 42 - Math.exp(-Math.pow((ph - 0.2) / 0.06, 2)) * 38;
              return `${i * 10.5},${y}`;
            }).join(' ')} stroke="#FF6675" strokeWidth="5" />
          </svg>
        </div>
      </ScreenLayer>
    </>
  );
};

/* S8 night room sleeping */
const Scene8: React.FC<SceneProps> = ({frame, fps, portrait, opacity}) => {
  const pulse = beatScale(frame, 58);
  const bx = portrait ? -40 : -180;
  return (
    <>
      <Bg background="linear-gradient(180deg,#141C3E 0%,#232A52 48%,#2E2A52 78%,#1C1A38 100%)" opacity={opacity} />
      <Layer z={1200}>
        <Svg>
          {Array.from({length: 40}, (_, i) => (
            <circle cx={-1000 + ((i * 293) % 2000)} cy={-540 + ((i * 149) % 620)} fill="#FFFFFF" key={i}
              opacity={0.35 + 0.55 * Math.abs(Math.sin(frame / 22 + i * 1.7))} r={2.4 + (i % 3)} />
          ))}
          <rect fill="#10162E" height="460" rx="16" width="420" x={portrait ? 90 : 420} y="-480" />
          <rect fill="#1B2650" height="420" rx="10" width="380" x={portrait ? 110 : 440} y="-460" />
          <circle cx={portrait ? 380 : 710} cy="-350" fill="#F6EFD8" r="56" />
          <circle cx={portrait ? 356 : 686} cy="-366" fill="#1B2650" r="50" />
          <rect fill="#10162E" height="420" width="15" x={portrait ? 292 : 622} y="-460" />
          <rect fill="#10162E" height="15" width="380" x={portrait ? 110 : 440} y="-257" />
          {/* wall clock + poster */}
          <circle cx={portrait ? -430 : -760} cy="-350" fill="#EDE6D6" r="74" stroke="#4A3428" strokeWidth="10" />
          <line stroke="#2A2A3A" strokeLinecap="round" strokeWidth="8" x1={portrait ? -430 : -760} x2={portrait ? -430 : -760} y1="-350" y2="-404" />
          <line stroke="#2A2A3A" strokeLinecap="round" strokeWidth="6" x1={portrait ? -430 : -760} x2={(portrait ? -430 : -760) + 38} y1="-350" y2="-326" />
          <path d="M-2600 400 L2600 400 L2600 1700 L-2600 1700 Z" fill="#2A2438" />
          <ellipse cx={bx} cy="352" fill="#3A2E52" rx="560" ry="54" />
          {/* bedside lamp */}
          <rect fill="#4A3428" height="150" width="130" x={portrait ? 330 : 660} y="250" />
          <path d={`M${portrait ? 352 : 682} 250 L${portrait ? 376 : 706} 168 L${portrait ? 420 : 750} 168 L${portrait ? 444 : 774} 250 Z`} fill="#F2C46B" opacity="0.92" />
          <circle cx={portrait ? 398 : 728} cy="212" fill="rgba(242,196,107,0.35)" r="95" />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg><Boy frame={frame} pose="sleep" scale={1.25} x={bx} y={196} /></Svg>
        <At x={bx - 96} y={148}>
          <div style={{background: 'radial-gradient(circle, rgba(255,90,110,0.7) 0%, rgba(255,90,110,0.16) 55%, transparent 72%)', borderRadius: '50%', height: 230, transform: `scale(${pulse})`, width: 230}} />
        </At>
        <Heart blue={0.5} bpm={58} frame={frame} fps={fps} idp="hr8" red={0.6} scale={0.3} x={bx - 96} y={152} />
        <Svg>
          {['Z', 'Z', 'Z'].map((s, i) => {
            const zp = ((frame / 42 + i / 3) % 1);
            return (
              <text fill="#BFD4FF" fontFamily="sans-serif" fontSize={44 + zp * 36} fontWeight="700" key={i} opacity={0.9 * (1 - zp)}
                x={bx - 330 + zp * 90} y={46 - zp * 190}>{s}</text>
            );
          })}
        </Svg>
      </Layer>
    </>
  );
};

/* S9 split heart rule */
const Scene9: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const sway = idle(frame, 2, 1);
  return (
    <>
      <Bg background={portrait
        ? 'linear-gradient(180deg,#14264E 0%,#1E3A6E 36%,#5E1E30 66%,#8C2438 100%)'
        : 'linear-gradient(90deg,#14264E 0%,#1E3A6E 38%,#6E2438 64%,#8C2438 100%)'} opacity={opacity} />
      <Cells frame={frame} n={14} />
      <Layer blur z={0}>
        <Heart blue={1} frame={frame} fps={fps} idp="hr9" red={1} scale={portrait ? 0.92 : 1.0} x={0} y={portrait ? 40 : 26} />
        <Svg>
          <g transform={`rotate(${sway.rot} 0 0)`}>
            <path d={`M${portrait ? -300 : -560} -190 Q${portrait ? -330 : -640} 40 ${portrait ? -250 : -500} 250`} fill="none" opacity="0.8" stroke="#7CC0FF" strokeLinecap="round" strokeWidth="16" />
            <path d={`M${portrait ? 300 : 560} -190 Q${portrait ? 330 : 640} 40 ${portrait ? 250 : 500} 250`} fill="none" opacity="0.85" stroke="#FF6675" strokeLinecap="round" strokeWidth="16" />
          </g>
          <text fill="#BFE2FF" fontFamily={font} fontSize={portrait ? 52 : 60} fontWeight="700" textAnchor="middle" x={portrait ? 0 : -560} y={portrait ? -430 : -330}>ডান দিক</text>
          <text fill="#FFE3E6" fontFamily={font} fontSize={portrait ? 52 : 60} fontWeight="700" textAnchor="middle" x={portrait ? 0 : 560} y={portrait ? 452 : -330}>বাম দিক</text>
        </Svg>
        <FlowDots active={1} count={8} ctrl={{x: portrait ? -330 : -640, y: 40}} fps={fps} frame={frame}
          from={{x: portrait ? -300 : -560, y: -190}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #EAF6FF, #7CC0FF 58%, #2468BD)', borderRadius: '50%', height: 24, width: 24}} />}
          to={{x: portrait ? -250 : -500, y: 250}} travelSeconds={1.7} />
        <FlowDots active={1} count={8} ctrl={{x: portrait ? 330 : 640, y: 40}} fps={fps} frame={frame + 10}
          from={{x: portrait ? 300 : 560, y: -190}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF2F2, #FF6675 58%, #C4182B)', borderRadius: '50%', height: 24, width: 24}} />}
          to={{x: portrait ? 250 : 500, y: 250}} travelSeconds={1.7} />
      </Layer>
    </>
  );
};

const Scene10: React.FC<SceneProps> = (props) => {
  const pop = 0.85 + 0.15 * prog(props.frame, START[9] * props.fps, 12);
  return (
    <>
      <Scene9 {...props} />
      <ScreenLayer>
        <div style={{bottom: props.portrait ? 650 : 210, left: '50%', position: 'absolute', transform: `translateX(-50%) scale(${pop})`}}>
          <div style={{background: '#E62117', border: '3px solid #FFFFFF', borderRadius: 999, boxShadow: '0 14px 40px rgba(0,0,0,0.5)', color: '#FFFFFF', fontFamily: props.font, fontSize: props.portrait ? 58 : 64, padding: '18px 64px 24px'}}>
            ▶ সাবস্ক্রাইব করো
          </div>
        </div>
      </ScreenLayer>
    </>
  );
};

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10];

const Hridpindo: React.FC<{portrait?: boolean}> = ({portrait}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const t = frame / fps;
  const sceneIdx = START.reduce((acc, s, i) => (t >= s - 0.001 ? i : acc), 0);
  const sceneStart = sceneIdx === 0 ? 0 : START[sceneIdx];
  const sceneEnd = sceneIdx < 9 ? START[sceneIdx + 1] : TOTAL;
  const p = Math.min(1, Math.max(0, (t - sceneStart) / (sceneEnd - sceneStart)));
  const fadeIn = sceneIdx === 0 ? 1 : Math.min(1, (t - sceneStart) / 0.34 + 1);
  const prevOpacity = sceneIdx === 0 ? 0 : Math.max(0, 1 - (t - sceneStart + 0.34) / 0.34);
  const camera = {
    x: -50 + 100 * p,
    y: (portrait ? -46 : 6) - 24 * p,
    zoom: portrait ? 0.86 : 1,
    dolly: 140 * p,
    roll: Math.sin(p * Math.PI) * 0.6,
    focusZ: 0,
  };
  const titleP = window01(frame, 4, START[1] * fps - 8, 18, 16);
  const ruleP = prog(frame, START[8] * fps + 14, 30);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - START[i]} opacity={opacity} p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#1C0E20" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.28} warmBloom={0.12} />
        <div style={{
          backdropFilter: 'blur(10px)', background: 'rgba(30, 8, 20, 0.82)', border: '1px solid rgba(255,255,255,0.25)',
          borderLeft: `8px solid ${GOLD}`, borderRadius: 18, left: portrait ? 48 : 96, opacity: titleP,
          padding: '18px 34px 22px', position: 'absolute', top: portrait ? 270 : 104,
          transform: `translateY(${(1 - titleP) * -18}px)`,
        }}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>বিজ্ঞান · মানবদেহ</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 56 : 64, lineHeight: 1.2}}>ধুকপুক কেন?</div>
          <div style={{color: '#FFD9DE', fontFamily: font, fontSize: 34}}>হৃৎপিণ্ডের গোপন পাম্প</div>
        </div>
        <div style={{display: 'flex', gap: 12, left: portrait ? 48 : undefined, position: 'absolute', right: portrait ? undefined : 96, top: portrait ? 540 : 52}}>
          {START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? GOLD : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 14, width: 14}} />
          ))}
        </div>
        <div style={{
          backdropFilter: 'blur(10px)', background: 'rgba(28, 8, 20, 0.88)', border: `2px solid ${GOLD}`, borderRadius: 20,
          left: '50%', opacity: ruleP, padding: portrait ? '18px 24px 22px' : '20px 46px 24px', position: 'absolute',
          textAlign: 'center', top: portrait ? 300 : 104,
          transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
          width: portrait ? 920 : undefined,
        }}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>এক লাইনে মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 40 : 46, lineHeight: 1.35}}>
            <span style={{color: '#8FD4FF'}}>ডান দিক ফুসফুসে</span> পাঠায়,{' '}
            <span style={{color: '#FF9AA2'}}>বাম দিক শরীরে</span> ছড়ায়
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const HridpindoV3Video: React.FC = () => <Hridpindo />;
export const HridpindoV3Shorts: React.FC = () => <Hridpindo portrait />;
