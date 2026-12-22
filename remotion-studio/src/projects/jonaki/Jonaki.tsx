import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Callout, Layer, measureLabelText, prog, ScreenLayer, Stage, useBanglaFont, window01} from '../../kit25d';

/**
 * জোনাকি আলো জ্বালে কীভাবে? Top 100 #69 (1920x1080 + 1080x1920, 30fps)
 * Muse TTS bn sentence-wise (s1/s2/s7 faster for <=5s scenes). Template scan:
 * no firefly demo in Root.tsx — kit25d blocks + PrismLight glow pattern,
 * detailed night scenes built here, callout text-measured safe-zone clamp.
 */
export const JK_TOTAL_FRAMES = 1379; // 45.97s
const START = [0.4, 5.18, 10.02, 14.44, 18.76, 23.56, 28.42, 32.94, 37.74, 42.44];
const DUR = [4.28, 4.34, 3.92, 3.82, 4.3, 4.36, 4.02, 4.3, 4.2, 2.56];
const SCENE_START = [0, 4.93, 9.77, 14.19, 18.51, 23.31, 28.17, 32.69, 37.49, 42.19];
const TOTAL = 45.97;

const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'অন্ধকার রাতে ছোট্ট জোনাকি', kw: 'জোনাকি'}, {text: 'টিপটিপ করে আলো জ্বালে', kw: 'টিপটিপ'}, {text: 'কীভাবে —'}, {text: 'ওর পেটে কি বাল্ব আছে?', kw: 'বাল্ব'}],
  [{text: 'বাল্ব নয়,', kw: 'বাল্ব নয়'}, {text: 'ওর পেটের নিচে আছে', kw: 'পেটের নিচে'}, {text: 'একটা বিশেষ অংশ,', kw: 'বিশেষ অংশ'}, {text: 'যেখানে রাসায়নিক বিক্রিয়া হয়।', kw: 'রাসায়নিক বিক্রিয়া'}],
  [{text: 'লুসিফেরিন নামের', kw: 'লুসিফেরিন'}, {text: 'একটা পদার্থ'}, {text: 'অক্সিজেনের সঙ্গে মিশলেই', kw: 'অক্সিজেনের'}, {text: 'তৈরি হয় আলো।', kw: 'আলো'}],
  [{text: 'মজার ব্যাপার হলো,', kw: 'মজার'}, {text: 'এই আলোতে প্রায়'}, {text: 'কোনো তাপই হয় না —', kw: 'তাপই হয় না'}, {text: 'ঠান্ডা আলো।', kw: 'ঠান্ডা আলো'}],
  [{text: 'বাল্বে বেশির ভাগ শক্তি', kw: 'বাল্বে'}, {text: 'তাপ হয়ে নষ্ট হয়,', kw: 'তাপ'}, {text: 'জোনাকির আলোয়', kw: 'জোনাকির'}, {text: 'প্রায় পুরোটাই আলো।', kw: 'পুরোটাই আলো'}],
  [{text: 'কিন্তু জোনাকি', kw: 'জোনাকি'}, {text: 'আলো জ্বালে কেন?', kw: 'কেন'}, {text: 'এটা ওদের নিজেদের ভাষা —', kw: 'ভাষা'}, {text: 'সঙ্গীকে ডাকার সংকেত।', kw: 'সংকেত'}],
  [{text: 'প্রতিটা প্রজাতির', kw: 'প্রজাতির'}, {text: 'ঝলকের ছন্দ আলাদা,', kw: 'ছন্দ'}, {text: 'যেন একেকজনের', kw: 'একেকজনের'}, {text: 'নিজের নামের সুর।', kw: 'সুর'}],
  [{text: 'শহরের বেশি আলোতে', kw: 'শহরের'}, {text: 'এই সংকেত হারিয়ে যায়,', kw: 'হারিয়ে যায়'}, {text: 'তাই জোনাকি দিন দিন', kw: 'জোনাকি'}, {text: 'কমে যাচ্ছে।', kw: 'কমে'}],
  [{text: 'এক লাইনে মনে রাখো —', kw: 'মনে রাখো'}, {text: 'রাসায়নিক বিক্রিয়া,', kw: 'রাসায়নিক বিক্রিয়া'}, {text: 'ঠান্ডা আলো,', kw: 'ঠান্ডা আলো'}, {text: 'সঙ্গীকে ডাক।', kw: 'সঙ্গীকে ডাক'}],
  [{text: 'পরের ভিডিওটা পেতে'}, {text: 'সাবস্ক্রাইব আর ফলো', kw: 'সাবস্ক্রাইব'}, {text: 'করে রাখো।'}],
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
      if (t >= acc && t < acc + span + (i === cards.length - 1 ? 0.25 : 0)) { active = {...cards[i], local: t - acc}; break; }
      acc += span;
    }
    if (active) break;
  }
  if (!active) return null;
  const popScale = 0.92 + 0.08 * Math.min(1, active.local / 0.14);
  const parts = active.kw ? active.text.split(active.kw) : [active.text];
  return (
    <div style={{bottom: portrait ? 400 : 64, display: 'flex', justifyContent: 'center', left: 0, position: 'absolute', width: '100%'}}>
      <div style={{background: 'linear-gradient(180deg, rgba(10,16,38,0.92), rgba(6,10,26,0.94))', border: '1px solid rgba(212,175,55,0.55)', borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 42 : 46, lineHeight: 1.3, padding: '10px 34px 14px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`}}>
        {parts[0]}{active.kw ? <span style={{color: '#d4af37'}}>{active.kw}</span> : null}{parts[1] ?? ''}
      </div>
    </div>
  );
};
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>{children}</svg>
);
const Bg: React.FC<{background: string; opacity: number}> = ({background, opacity}) => (
  <div style={{background, inset: 0, opacity, position: 'absolute'}} />
);
const mixHex = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.min(1, Math.max(0, t))));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeIO = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };

const Pill: React.FC<{x: number; y: number; text: string; color: string; font: string; fontSize?: number; opacity?: number}> =
  ({x, y, text, color, font, fontSize = 40, opacity = 1}) => {
    const w = Math.ceil(measureLabelText(text, fontSize, font) + 56);
    const h = Math.round(fontSize * 1.65);
    return (
      <g opacity={opacity}>
        <rect fill="rgba(8,14,34,0.92)" height={h} rx={h / 2} stroke={color} strokeWidth="3" width={w} x={x - w / 2} y={y - h / 2} />
        <text fill="#FFFFFF" fontFamily={font} fontSize={fontSize} textAnchor="middle" x={x} y={y + fontSize * 0.36}>{text}</text>
      </g>
    );
  };

const Grain: React.FC<{opacity?: number; scale?: number}> = ({opacity = 0.055, scale = 240}) => (
  <div style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${scale}' height='${scale}'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.62' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='${scale}' height='${scale}' filter='url(%23n)'/%3E%3C/svg%3E")`,
    inset: 0, mixBlendMode: 'overlay', opacity, pointerEvents: 'none', position: 'absolute',
  }} />
);

type Pose = 'shield' | 'point' | 'wonder' | 'open' | 'think';
/** Detailed boy, origin at feet centre, height ~478. Pose + silhouette variants. */
const Boy: React.FC<{frame: number; pose?: Pose; dark?: number}> = ({frame, pose = 'open', dark = 0}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const blink = frame % 118 < 4 ? 0.12 : 1;
  const bob = Math.sin(frame / 17) * 3;
  const c = (hex: string) => mixHex(hex, '#0B1026', dark);
  const skin = c('#C98A5A'); const skinHi = c('#E0A878'); const skinLo = c('#A96F42');
  const shirt = c('#E8A33D'); const shirtHi = c('#F6C05C'); const shirtLo = c('#C47F26');
  const pants = c('#2E4A6B');
  const headTilt = pose === 'shield' || pose === 'wonder' ? -9 : pose === 'point' ? -6 : 0;
  const lookUp = pose === 'shield' || pose === 'wonder' || pose === 'point' ? -3.4 : 0;
  const arms: Record<Pose, {l: string; lf: string; r: string; rf: string; lh: [number, number]; rh: [number, number]}> = {
    shield: {l: 'M-50 -326 Q-88 -284 -90 -236', lf: 'M-90 -242 Q-92 -210 -78 -190', lh: [-76, -184],
             r: 'M50 -326 Q108 -352 116 -404', rf: 'M114 -398 Q96 -440 52 -452', rh: [36, -454]},
    point: {l: 'M-50 -326 Q-88 -284 -90 -236', lf: 'M-90 -242 Q-92 -210 -78 -190', lh: [-76, -184],
            r: 'M50 -326 Q112 -372 152 -428', rf: 'M146 -420 Q176 -458 206 -478', rh: [214, -482]},
    wonder: {l: 'M-50 -326 Q-112 -366 -138 -430', lf: 'M-134 -424 Q-152 -466 -146 -500', lh: [-144, -508],
             r: 'M50 -326 Q112 -366 138 -430', rf: 'M134 -424 Q152 -466 146 -500', rh: [144, -508]},
    open: {l: 'M-50 -326 Q-104 -320 -140 -282', lf: 'M-136 -286 Q-162 -258 -172 -228', lh: [-174, -220],
           r: 'M50 -326 Q104 -320 140 -282', rf: 'M136 -286 Q162 -258 172 -228', rh: [174, -220]},
    think: {l: 'M-50 -326 Q-88 -284 -90 -236', lf: 'M-90 -242 Q-92 -210 -78 -190', lh: [-76, -184],
            r: 'M50 -326 Q96 -300 92 -256', rf: 'M92 -262 Q84 -316 44 -348', rh: [36, -352]},
  };
  const A = arms[pose];
  const hand = (hx: number, hy: number, flip: number, rot = 0) => (
    <g transform={`translate(${hx} ${hy}) rotate(${rot}) scale(${flip} 1)`}>
      <ellipse cx="0" cy="0" fill={skin} rx="16" ry="19" />
      {[-11, -4, 4, 11].map((fx, i) => (
        <path d={`M${fx} -12 Q${fx} -27 ${fx - 2} -34`} fill="none" key={i} stroke={skin} strokeLinecap="round" strokeWidth="7.5" />
      ))}
      <path d="M14 0 Q25 -5 23 -16" fill="none" stroke={skin} strokeLinecap="round" strokeWidth="7.5" />
      <ellipse cx="-4" cy="-4" fill={skinHi} opacity="0.7" rx="8" ry="11" />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`by${raw}s`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={shirtHi} /><stop offset="0.55" stopColor={shirt} /><stop offset="1" stopColor={shirtLo} />
        </linearGradient>
        <linearGradient id={`by${raw}p`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={c('#3D6391')} /><stop offset="0.55" stopColor={pants} /><stop offset="1" stopColor={c('#1E3249')} />
        </linearGradient>
        <radialGradient cx="0.4" cy="0.34" id={`by${raw}f`} r="0.9">
          <stop offset="0" stopColor={skinHi} /><stop offset="0.65" stopColor={skin} /><stop offset="1" stopColor={skinLo} />
        </radialGradient>
      </defs>
      <ellipse cx="14" cy="8" fill="#0A1420" opacity={0.42 - dark * 0.2} rx="112" ry="17" />
      <ellipse cx="10" cy="6" fill="#0A1420" opacity={0.3 - dark * 0.14} rx="72" ry="11" />
      <path d="M-38 -178 L-44 -26 L-10 -26 L0 -128 L14 -26 L48 -26 L40 -178 Z" fill={`url(#by${raw}p)`} />
      <path d="M-38 -178 L-44 -26 L-30 -26 L-24 -178 Z" fill="#FFFFFF" opacity={0.13 * (1 - dark)} />
      <rect fill={c('#22364E')} height="15" width="38" x="-46" y="-40" /><rect fill={c('#22364E')} height="15" width="38" x="12" y="-40" />
      <path d="M0 -128 L2 -178" stroke={c('#16283C')} strokeWidth="5" />
      <path d="M-48 -26 L-8 -26 L-4 -6 Q-26 2 -50 -4 Z" fill={c('#7A3E2E')} />
      <path d="M10 -26 L50 -26 L58 -6 Q34 3 12 -4 Z" fill={c('#8A4634')} />
      <rect fill={c('#F2E4C4')} height="8" rx="4" width="46" x="-50" y="-10" /><rect fill={c('#F2E4C4')} height="8" rx="4" width="48" x="11" y="-10" />
      <path d="M-40 -20 L-18 -20 M20 -20 L42 -20" stroke={c('#F2E4C4')} strokeLinecap="round" strokeWidth="4" />
      <rect fill={c('#22364E')} height="18" width="92" x="-44" y="-192" />
      <rect fill={c('#D8B25C')} height="13" rx="3" width="20" x="-10" y="-190" />
      <g transform={`translate(0 ${bob})`}>
        {/* arms behind torso for wonder/open spread */}
        <path d={A.l} fill="none" stroke={`url(#by${raw}s)`} strokeLinecap="round" strokeWidth="40" />
        <path d={A.lf} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="27" />
        <path d={A.r} fill="none" stroke={`url(#by${raw}s)`} strokeLinecap="round" strokeWidth="40" />
        <path d={A.rf} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="27" />
        {/* torso */}
        <path d="M-54 -336 Q0 -360 54 -336 L64 -184 Q0 -168 -64 -184 Z" fill={`url(#by${raw}s)`} />
        <path d="M30 -348 Q54 -340 56 -330 L64 -184 Q46 -178 34 -180 Z" fill={c('#8A5A1A')} opacity="0.35" />
        <path d="M-54 -336 Q-30 -352 0 -354 L0 -176 Q-34 -176 -64 -184 Z" fill="#FFFFFF" opacity={0.14 * (1 - dark)} />
        <path d="M-26 -352 L0 -322 L26 -352 L36 -338 L0 -300 L-36 -338 Z" fill={c('#B97A24')} />
        <path d="M-20 -350 L0 -326 L20 -350 L0 -334 Z" fill={skinLo} />
        <line stroke={c('#A96F24')} strokeWidth="4" x1="0" x2="0" y1="-318" y2="-188" />
        {[-292, -258, -224].map((by, i) => <circle cx="0" cy={by} fill={c('#7A4A16')} key={i} r="5" />)}
        <rect fill={c('#D8942E')} height="42" rx="6" stroke={c('#A96F24')} strokeWidth="3.4" width="40" x="-50" y="-282" />
        <path d="M-50 -268 L-10 -268" stroke={c('#A96F24')} strokeWidth="3.4" />
        {[-40, -16, 18, 42].map((fx, i) => (
          <path d={`M${fx} -300 Q${fx + (i % 2 ? 7 : -7)} -248 ${fx} -196`} fill="none" key={i} opacity="0.4"
            stroke={c('#A96F24')} strokeLinecap="round" strokeWidth="4" />
        ))}
        <rect fill={shirtLo} height="13" width="128" x="-64" y="-196" />
        {hand(A.lh[0], A.lh[1], -1, pose === 'wonder' ? -14 : pose === 'open' ? 128 : 168)}
        {hand(A.rh[0], A.rh[1], 1, pose === 'shield' ? 96 : pose === 'point' ? 38 : pose === 'wonder' ? 14 : pose === 'open' ? -128 : 150)}
        {/* head */}
        <g transform={`rotate(${headTilt} 0 -372)`}>
          <rect fill={c('#B97A4E')} height="34" rx="10" width="34" x="-17" y="-372" />
          <ellipse cx="-54" cy="-398" fill={skin} rx="12" ry="17" />
          <ellipse cx="54" cy="-398" fill={c('#B97A4E')} rx="12" ry="17" />
          <ellipse cx="-54" cy="-398" fill={skinLo} rx="6" ry="10" />
          <circle cx="0" cy="-402" fill={`url(#by${raw}f)`} r="57" />
          <ellipse cx="-30" cy="-372" fill={c('#E88A6A')} opacity="0.5" rx="15" ry="9" />
          <ellipse cx="36" cy="-372" fill={c('#E88A6A')} opacity="0.45" rx="14" ry="9" />
          {[-24, 26].map((ex, i) => (
            <g key={i} transform={`translate(${ex} -404) scale(1 ${blink})`}>
              <ellipse cx="0" cy="0" fill={c('#FFFFFF')} rx="11.5" ry="13" />
              <circle cx="2.5" cy={1 + lookUp} fill={c('#4A2E1A')} r="6.4" />
              <circle cx="2.5" cy={1 + lookUp} fill={c('#140C06')} r="3.2" />
              <circle cx="5" cy={-2.5 + lookUp} fill="#FFFFFF" opacity={1 - dark} r="2.2" />
            </g>
          ))}
          <path d={pose === 'shield' || pose === 'wonder'
            ? 'M-38 -434 Q-24 -444 -10 -436 M12 -436 Q27 -445 40 -435'
            : 'M-38 -428 Q-24 -436 -10 -429 M12 -429 Q27 -437 40 -428'}
            fill="none" stroke={c('#241A12')} strokeLinecap="round" strokeWidth="6.5" />
          <path d="M4 -398 Q10 -384 2 -378 Q-3 -375 -8 -378" fill="none" stroke={c('#9A6238')} strokeLinecap="round" strokeWidth="4.6" />
          {pose === 'shield' || pose === 'wonder' ? (
            <ellipse cx="4" cy="-358" fill={c('#6E3420')} rx="11" ry="14" />
          ) : pose === 'think' ? (
            <path d="M-10 -360 Q6 -366 20 -359" fill="none" stroke={c('#7A3E22')} strokeLinecap="round" strokeWidth="6" />
          ) : (
            <>
              <path d="M-16 -362 Q4 -346 26 -363" fill="none" stroke={c('#7A3E22')} strokeLinecap="round" strokeWidth="6" />
              <path d="M-8 -356 Q6 -348 18 -357 Q6 -351 -8 -356 Z" fill={c('#FFFFFF')} opacity="0.9" />
            </>
          )}
          <path d="M-58 -408 Q-64 -472 -6 -478 Q58 -476 58 -410 Q52 -444 30 -438 Q44 -458 18 -452 Q-2 -466 -22 -450 Q-48 -452 -50 -428 Q-56 -420 -58 -408 Z" fill={c('#1E1A16')} />
          <path d="M-58 -408 Q-56 -380 -48 -366 L-40 -404 Q-48 -420 -58 -408 Z" fill={c('#1E1A16')} />
          <path d="M58 -410 Q56 -382 48 -368 L41 -406 Q49 -422 58 -410 Z" fill={c('#171310')} />
          {[-38, -18, 4, 26, 42].map((hx, i) => (
            <path d={`M${hx} -462 Q${hx + 11} -450 ${hx + 5} -442`} fill="none" key={i} opacity="0.42"
              stroke={c(i % 2 ? '#4A3A2A' : '#5E4A36')} strokeLinecap="round" strokeWidth="4.2" />
          ))}
          <path d="M-44 -456 Q-10 -472 30 -464" fill="none" opacity="0.4" stroke={c('#7A6248')} strokeLinecap="round" strokeWidth="5.4" />
        </g>
      </g>
    </g>
  );
};


type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};
const BY = (portrait?: boolean) => (portrait ? 640 : 420);

/** Blink envelope 0..1: smooth pulses with per-firefly phase/period. */
const blink = (frame: number, phase = 0, period = 74) => {
  const ph = ((frame + phase) % period) / period;
  return Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 3);
};

/** Detailed firefly, side profile, origin at body centre, head left, glowing
 *  abdomen tip right. glow 0..1 drives the lantern + volumetric halo. */
const Firefly: React.FC<{frame: number; s?: number; glow?: number; flip?: boolean; wing?: number}> =
  ({frame, s = 1, glow = 1, flip, wing = 0}) => {
    const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const flap = Math.sin(frame / 2.1) * (10 + wing * 26);
    const legSwing = Math.sin(frame / 6) * 5;
    return (
      <g transform={`scale(${(flip ? -1 : 1) * s} ${s})`}>
        <defs>
          <radialGradient cx="0.5" cy="0.5" id={`fg${raw}`} r="0.5">
            <stop offset="0" stopColor="#FFF6B8" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#FFE95E" stopOpacity="0.55" />
            <stop offset="0.7" stopColor="#C8E84E" stopOpacity="0.18" />
            <stop offset="1" stopColor="#C8E84E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`fb${raw}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#6E4A2E" /><stop offset="0.5" stopColor="#4A2E1C" /><stop offset="1" stopColor="#2E1C10" />
          </linearGradient>
          <linearGradient id={`fe${raw}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#8A5A34" /><stop offset="0.55" stopColor="#5E3A20" /><stop offset="1" stopColor="#3A2412" />
          </linearGradient>
        </defs>
        {/* volumetric glow halo */}
        <circle cx="118" cy="34" fill={`url(#fg${raw})`} opacity={0.25 + glow * 0.75} r={150 + glow * 90} />
        <circle cx="118" cy="34" fill="#FFF2A0" opacity={glow * 0.35} r={58 + glow * 30} />
        {/* far legs */}
        {[-52, -6, 42].map((lx, i) => (
          <path d={`M${lx} 34 Q${lx - 16} 78 ${lx - 34 + legSwing * (i % 2 ? 1 : -1)} 112`} fill="none" key={`fl${i}`}
            opacity="0.55" stroke="#241408" strokeLinecap="round" strokeWidth="10" />
        ))}
        {/* far wing */}
        <g opacity="0.5" transform={`rotate(${-14 - flap * 0.6} -30 -34)`}>
          <path d="M-30 -34 Q60 -128 168 -104 Q96 -44 8 -22 Z" fill="#C8D8E8" opacity="0.55" stroke="#8AA4BC" strokeWidth="3" />
        </g>
        {/* abdomen segments (under wing cases, tip glows) */}
        {[0, 1, 2, 3].map((i) => (
          <ellipse cx={58 + i * 30} cy={26 + i * 5} fill={i >= 2 ? mixHex('#8A7A3A', '#FFE95E', glow) : '#5E4A2E'}
            key={i} rx="34" ry={40 - i * 4} stroke="#2E1C10" strokeWidth="4" />
        ))}
        <ellipse cx="122" cy="38" fill="#FFF8C8" opacity={0.35 + glow * 0.65} rx="26" ry="24" />
        <ellipse cx="116" cy="30" fill="#FFFFFF" opacity={glow * 0.9} rx="11" ry="9" />
        {/* thorax */}
        <ellipse cx="-18" cy="6" fill={`url(#fb${raw})`} rx="62" ry="52" />
        {/* wing cases (elytra) with stripes */}
        <path d="M-64 -34 Q30 -74 128 -30 Q146 2 118 22 Q30 44 -52 22 Q-78 -4 -64 -34 Z" fill={`url(#fe${raw})`} stroke="#241408" strokeWidth="4" />
        {[-34, -6, 24, 54, 84].map((lx, i) => (
          <path d={`M${lx} -52 Q${lx + 14} -16 ${lx + 4} 24`} fill="none" key={i} opacity="0.55" stroke="#2E1C10" strokeLinecap="round" strokeWidth="6" />
        ))}
        <path d="M-58 -30 Q30 -62 116 -26" fill="none" opacity="0.5" stroke="#C89A62" strokeLinecap="round" strokeWidth="7" />
        {/* near wing, translucent, flapping */}
        <g transform={`rotate(${-6 - flap} -34 -30)`}>
          <path d="M-34 -30 Q52 -142 176 -118 Q104 -48 2 -18 Z" fill="#DCEAF6" opacity="0.42" stroke="#A8C4DC" strokeWidth="3.5" />
          <path d="M-20 -34 Q70 -108 158 -106 M-6 -26 Q76 -72 140 -84" fill="none" opacity="0.6" stroke="#A8C4DC" strokeWidth="3" />
        </g>
        {/* pronotum shield with pink centre */}
        <path d="M-118 -38 Q-118 -78 -72 -80 Q-30 -78 -28 -40 Q-30 -2 -74 0 Q-116 -2 -118 -38 Z" fill="#E8B8A8" stroke="#8A5A44" strokeWidth="4" />
        <ellipse cx="-73" cy="-40" fill="#C86A5E" opacity="0.85" rx="26" ry="24" />
        <ellipse cx="-80" cy="-50" fill="#F2D8CC" opacity="0.8" rx="12" ry="9" />
        {/* head + big eyes */}
        <circle cx="-126" cy="-16" fill="#2E1C10" r="34" />
        <ellipse cx="-140" cy="-24" fill="#140C06" rx="17" ry="21" />
        <ellipse cx="-112" cy="-30" fill="#1E1208" rx="13" ry="16" />
        <circle cx="-146" cy="-32" fill="#FFE95E" opacity={0.5 + glow * 0.5} r="5" />
        <circle cx="-117" cy="-37" fill="#FFFFFF" opacity="0.85" r="3.4" />
        {/* antennae */}
        <path d={`M-138 -46 Q-176 -92 -214 -96`} fill="none" stroke="#241408" strokeLinecap="round" strokeWidth="7" />
        <path d={`M-118 -48 Q-140 -102 -172 -118`} fill="none" stroke="#241408" strokeLinecap="round" strokeWidth="7" />
        {[-214, -172].map((ax, i) => <circle cx={ax} cy={i ? -118 : -96} fill="#4A2E1C" key={i} r="8" />)}
        {/* mouth palps */}
        <path d="M-152 8 Q-168 22 -162 36 M-132 14 Q-140 30 -130 40" fill="none" stroke="#241408" strokeLinecap="round" strokeWidth="6" />
        {/* near legs, jointed */}
        {[-58, -10, 40].map((lx, i) => (
          <g key={i}>
            <path d={`M${lx} 40 Q${lx - 6} 84 ${lx - 30 + legSwing * (i % 2 ? -1 : 1)} 118`} fill="none"
              stroke="#2E1C10" strokeLinecap="round" strokeWidth="12" />
            <path d={`M${lx - 30 + legSwing * (i % 2 ? -1 : 1)} 118 l-16 12 M${lx - 30 + legSwing * (i % 2 ? -1 : 1)} 118 l4 16`}
              fill="none" stroke="#2E1C10" strokeLinecap="round" strokeWidth="6" />
          </g>
        ))}
      </g>
    );
  };

/** Small distant fireflies drifting + blinking. */
const Swarm: React.FC<{frame: number; portrait?: boolean; n?: number; dim?: number; seed?: number}> =
  ({frame, portrait, n = 26, dim = 1, seed = 0}) => {
    const W = portrait ? 560 : 920;
    return (
      <g>
        {Array.from({length: n}, (_, i) => {
          const x = (rnd(i * 3 + seed) - 0.5) * W * 2 + Math.sin(frame / (26 + rnd(i) * 22) + i * 2.1) * 56;
          const y = (portrait ? -700 : -380) + rnd(i * 7 + seed) * (portrait ? 1250 : 680) + Math.cos(frame / (31 + rnd(i * 5) * 20) + i) * 40;
          const g = blink(frame, i * 37 + seed * 13, 66 + (i % 5) * 17);
          return (
            <g key={i} opacity={dim}>
              <circle cx={x} cy={y} fill="#FFE95E" opacity={g * 0.32} r={17 + g * 15} />
              <circle cx={x} cy={y} fill="#FFF6B8" opacity={0.25 + g * 0.75} r={4.6 + g * 2.6} />
              <ellipse cx={x - 5} cy={y - 4} fill="#1E1408" opacity={0.35 + g * 0.4} rx="6" ry="4.4" transform={`rotate(-24 ${x - 5} ${y - 4})`} />
            </g>
          );
        })}
      </g>
    );
  };

/** Night field backdrop: moon, stars, layered hills, tree silhouettes, grass, mist. */
const NightField: React.FC<{portrait?: boolean; frame: number; moon?: boolean}> = ({portrait, frame, moon = true}) => {
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  const horizon = portrait ? 330 : 215;
  return (
    <g>
      {Array.from({length: 110}, (_, i) => {
        const x = -W + rnd(i * 3 + 1) * W * 2; const y = top + rnd(i * 7 + 2) * (horizon - top - 60);
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 23 + i * 1.7));
        return <circle cx={x} cy={y} fill="#EAF2FF" key={i} opacity={tw * (0.3 + rnd(i) * 0.7)} r={1.6 + rnd(i * 5) * 2.6} />;
      })}
      {moon ? (
        <g transform={`translate(${portrait ? 330 : 720} ${portrait ? -790 : -425})`}>
          <circle cx="0" cy="0" fill="#F2E8C8" opacity="0.16" r="150" />
          <circle cx="0" cy="0" fill="#F6EFD2" opacity="0.28" r="108" />
          <circle cx="0" cy="0" fill="#FBF4DC" r="72" />
          <circle cx="-24" cy="-18" fill="#E4D8B4" opacity="0.8" r="15" />
          <circle cx="26" cy="22" fill="#E8DCBC" opacity="0.75" r="11" />
          <circle cx="34" cy="-30" fill="#EFE4C4" opacity="0.7" r="8" />
          <circle cx="-6" cy="38" fill="#E4D8B4" opacity="0.6" r="9" />
        </g>
      ) : null}
      {/* far hill + tree line */}
      <path d={`M${-W - 100} ${horizon} Q${-W * 0.45} ${horizon - 200} 40 ${horizon - 110} Q${W * 0.55} ${horizon - 215} ${W + 100} ${horizon - 70} L${W + 100} ${bot} L${-W - 100} ${bot} Z`} fill="#16264A" />
      {Array.from({length: portrait ? 9 : 15}, (_, i) => {
        const x = -W + 40 + i * ((W * 2 - 80) / (portrait ? 8 : 14)) + rnd(i * 3) * 40;
        const h = 120 + rnd(i * 7) * 130; const y = horizon - 60 - rnd(i * 5) * 70;
        return (
          <g key={i} opacity="0.92">
            <rect fill="#0E1A34" height={h * 0.42} width="15" x={x - 7} y={y - h * 0.42} />
            <circle cx={x} cy={y - h * 0.72} fill="#122242" r={h * 0.34} />
            <circle cx={x - h * 0.26} cy={y - h * 0.52} fill="#16294E" r={h * 0.26} />
            <circle cx={x + h * 0.26} cy={y - h * 0.55} fill="#101F3E" r={h * 0.27} />
          </g>
        );
      })}
      {/* mid meadow */}
      <path d={`M${-W - 100} ${horizon + 120} Q0 ${horizon - 6} ${W + 100} ${horizon + 100} L${W + 100} ${bot} L${-W - 100} ${bot} Z`} fill="#1C3A34" />
      <path d={`M${-W - 100} ${horizon + 120} Q0 ${horizon - 6} ${W + 100} ${horizon + 100} L${W + 100} ${horizon + 150} Q0 ${horizon + 44} ${-W - 100} ${horizon + 170} Z`} fill="#26504A" opacity="0.8" />
      {/* near trees framing */}
      {[[-1, portrait ? 500 : 900], [1, portrait ? 520 : 930]].map(([side, ax], i) => (
        <g key={i} transform={`translate(${side * ax} ${horizon + 190}) scale(${side} 1)`}>
          <path d="M-26 320 Q-16 60 -44 -190 L30 -190 Q16 60 30 320 Z" fill="#0C1626" />
          <path d="M-14 -120 Q-130 -190 -196 -290 M8 -160 Q110 -230 168 -330" fill="none" stroke="#0C1626" strokeLinecap="round" strokeWidth="30" />
          {[[-180, -330, 128], [-30, -410, 158], [130, -350, 124], [-90, -290, 104], [60, -300, 108]].map(([cx, cy, r], j) => (
            <circle cx={cx} cy={cy} fill={j % 2 ? '#14304A' : '#1A3A54'} key={j} opacity="0.97" r={r} />
          ))}
          {[[-130, -370], [30, -440], [120, -380]].map(([cx, cy], j) => (
            <circle cx={cx} cy={cy} fill="#26506E" key={j} opacity="0.55" r="46" />
          ))}
        </g>
      ))}
      {/* mist bands */}
      {[0, 1, 2].map((i) => (
        <ellipse cx={Math.sin(frame / 60 + i * 2) * 90} cy={horizon + 90 + i * 95} fill="#B8CCE8"
          key={i} opacity={0.07 + i * 0.02} rx={W * 0.95} ry={30 + i * 12} />
      ))}
      {/* grass foreground */}
      {Array.from({length: 90}, (_, i) => {
        const x = -W + rnd(i * 3 + 9) * W * 2;
        const y = horizon + 250 + rnd(i * 7 + 4) * (bot - horizon - 260);
        const h = 42 + rnd(i * 5) * 62; const sway = Math.sin(frame / 17 + i * 1.3) * 7;
        return <path d={`M${x} ${y} Q${x + sway} ${y - h * 0.6} ${x + sway * 1.7} ${y - h}`} fill="none" key={i}
          opacity="0.85" stroke={i % 3 ? '#2E6E52' : '#4E9E6E'} strokeLinecap="round" strokeWidth="6.5" />;
      })}
      {Array.from({length: 16}, (_, i) => {
        const x = -W + rnd(i * 11 + 6) * W * 2; const y = horizon + 300 + rnd(i * 13 + 2) * (bot - horizon - 330);
        return <g key={i}><circle cx={x} cy={y} fill={['#C8B8E8', '#E8D8F2', '#F2E8B8'][i % 3]} opacity="0.85" r="8" />
          <circle cx={x} cy={y} fill="#F2C94E" r="3.4" /></g>;
      })}
    </g>
  );
};

/** Deep-night void for molecule/diagram scenes: particles + soft glow pools. */
const VoidBg: React.FC<{portrait?: boolean; frame: number}> = ({portrait, frame}) => {
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  return (
    <g>
      <circle cx={portrait ? -260 : -620} cy={portrait ? -560 : -320} fill="#2E5E8A" opacity="0.2" r="420" />
      <circle cx={portrait ? 300 : 660} cy={portrait ? 420 : 260} fill="#3E7E5E" opacity="0.16" r="460" />
      <circle cx="0" cy={portrait ? -140 : -70} fill="#FFE95E" opacity="0.07" r={portrait ? 480 : 560} />
      {Array.from({length: 80}, (_, i) => {
        const x = -W + rnd(i * 3 + 21) * W * 2;
        const y = top + ((rnd(i * 7 + 3) * (bot - top) + frame * (0.3 + rnd(i) * 0.6)) % (bot - top));
        return <circle cx={x + Math.sin(frame / 15 + i) * 16} cy={y} fill={i % 4 ? '#B8CCE8' : '#FFE95E'} key={i}
          opacity={0.18 + rnd(i * 5) * 0.5} r={2 + rnd(i * 9) * 5} />;
      })}
    </g>
  );
};

/** Glowing bulb, origin at glass centre. heat 0..1. */
const Bulb: React.FC<{frame: number; s?: number; heat?: number}> = ({frame, s = 1, heat = 1}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const flick = 0.92 + Math.sin(frame / 3.1) * 0.05 + Math.sin(frame / 1.7) * 0.03;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient cx="0.5" cy="0.46" id={`bg${raw}`} r="0.55">
          <stop offset="0" stopColor="#FFF6D8" /><stop offset="0.45" stopColor="#FFE9A8" />
          <stop offset="0.8" stopColor="#F6C05C" /><stop offset="1" stopColor="#E88A2E" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" fill="#F6A83E" opacity={0.3 * heat * flick} r={250} />
      <circle cx="0" cy="0" fill="#FFC86E" opacity={0.32 * heat * flick} r={175} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + frame / 240;
        const r1 = 168; const r2 = 208 + Math.sin(frame / 5 + i * 2) * 14;
        return <line key={i} opacity={0.55 * heat} stroke="#FFD88A" strokeLinecap="round" strokeWidth="11"
          x1={Math.cos(a) * r1} x2={Math.cos(a) * r2} y1={Math.sin(a) * r1} y2={Math.sin(a) * r2} />;
      })}
      {/* heat waves */}
      {[0, 1, 2].map((i) => {
        const ph = ((frame * 0.02 + i * 0.33) % 1);
        return <path d={`M${-70 + i * 70} ${-190 - ph * 130} q22 -34 0 -68 q-22 -34 0 -68`} fill="none" key={i}
          opacity={Math.sin(ph * Math.PI) * 0.75 * heat} stroke="#F28A5E" strokeLinecap="round" strokeWidth="11" />;
      })}
      <path d="M0 -148 Q118 -148 132 -34 Q140 52 66 108 L52 148 L-52 148 L-66 108 Q-140 52 -132 -34 Q-118 -148 0 -148 Z"
        fill={`url(#bg${raw})`} opacity={0.55 + heat * 0.45} stroke="#C87A2E" strokeWidth="6" />
      <ellipse cx="-52" cy="-62" fill="#FFFFFF" opacity="0.75" rx="30" ry="52" transform="rotate(-22 -52 -62)" />
      {/* filament */}
      <path d="M-30 148 L-22 44 M30 148 L22 44" stroke="#8A6A4A" strokeWidth="8" />
      <path d="M-34 44 L-20 8 L-6 44 L8 8 L22 44 L34 12" fill="none" opacity={flick}
        stroke={heat > 0.4 ? '#FF7A2E' : '#8A6A4A'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="11" />
      <path d="M-34 44 L-20 8 L-6 44 L8 8 L22 44 L34 12" fill="none" opacity={0.55 * heat * flick}
        stroke="#FFE95E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
      {/* screw base */}
      <rect fill="#9AA6B2" height="34" rx="9" width="112" x="-56" y="148" />
      <rect fill="#7E8A96" height="30" rx="9" width="104" x="-52" y="182" />
      <rect fill="#646E7A" height="28" rx="9" width="92" x="-46" y="212" />
      <path d="M-30 240 L30 240 L14 272 L-14 272 Z" fill="#4A545E" />
      {[-1, 0, 1].map((i) => <line key={i} opacity="0.5" stroke="#E8EEF2" strokeWidth="5" x1="-46" x2="46" y1={158 + i * 30} y2={158 + i * 30} />)}
    </g>
  );
};

/** Thermometer, origin at bulb centre, level 0..1, colour by level. */
const Thermometer: React.FC<{level: number; s?: number}> = ({level, s = 1}) => {
  const col = level > 0.6 ? '#F04438' : level > 0.3 ? '#F2A03E' : '#4EC8E8';
  const h = 30 + level * 250;
  return (
    <g transform={`scale(${s})`}>
      <rect fill="rgba(230,242,250,0.92)" height="330" rx="30" stroke="#8AA4BC" strokeWidth="6" width="60" x="-30" y="-330" />
      <rect fill={col} height={h} rx="20" width="34" x="-17" y={-h + 6} />
      <circle cx="0" cy="0" fill={col} r="52" stroke="#8AA4BC" strokeWidth="6" />
      <ellipse cx="-18" cy="-18" fill="#FFFFFF" opacity="0.65" rx="15" ry="22" transform="rotate(-24 -18 -18)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} stroke="#5E7E96" strokeLinecap="round" strokeWidth="6" x1="34" x2={i % 2 ? 58 : 72} y1={-40 - i * 66} y2={-40 - i * 66} />
      ))}
    </g>
  );
};

/** O2 molecule: two red O atoms. */
const O2: React.FC<{frame: number; s?: number; font: string}> = ({frame, s = 1, font}) => {
  const vib = Math.sin(frame / 2.4) * 5;
  return (
    <g transform={`scale(${s})`}>
      <line stroke="#EAF2FA" strokeLinecap="round" strokeWidth="34" x1={-78 - vib} x2={78 + vib} y1="26" y2="-26" />
      {[[-86 - vib, 30], [86 + vib, -30]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} fill="#E83A2E" r="82" />
          <circle cx={x} cy={y} fill="none" opacity="0.5" r="82" stroke="#8E1E16" strokeWidth="7" />
          <ellipse cx={x - 30} cy={y - 34} fill="#FFFFFF" opacity="0.55" rx="34" ry="21" transform={`rotate(-32 ${x - 30} ${y - 34})`} />
          <text fill="#FFFFFF" fontFamily={font} fontSize="64" textAnchor="middle" x={x} y={y + 23}>O</text>
        </g>
      ))}
    </g>
  );
};

/** Luciferin cluster: golden molecule-ish blob of bonded atoms. */
const Luciferin: React.FC<{frame: number; s?: number}> = ({frame, s = 1}) => {
  const atoms: [number, number, number, string][] = [
    [0, 0, 62, '#F2C94E'], [-96, -44, 46, '#F6D86E'], [92, -52, 48, '#E8B83E'], [-78, 62, 44, '#F2C94E'],
    [84, 58, 46, '#F6D86E'], [0, -104, 40, '#FFE95E'], [-140, 8, 36, '#E8B83E'], [142, 2, 38, '#F2C94E'],
  ];
  return (
    <g transform={`scale(${s}) rotate(${Math.sin(frame / 30) * 6})`}>
      {atoms.slice(1).map(([x, y], i) => (
        <line key={i} opacity="0.85" stroke="#FBE8B0" strokeLinecap="round" strokeWidth="22" x1="0" x2={x} y1="0" y2={y} />
      ))}
      {atoms.map(([x, y, r, c], i) => (
        <g key={i}>
          <circle cx={x + Math.sin(frame / 9 + i * 2) * 4} cy={y + Math.cos(frame / 11 + i) * 4} fill={c} r={r} stroke="#B87E1E" strokeWidth="5" />
          <ellipse cx={x - r * 0.34} cy={y - r * 0.38} fill="#FFFFFF" opacity="0.6" rx={r * 0.36} ry={r * 0.22} transform={`rotate(-30 ${x - r * 0.34} ${y - r * 0.38})`} />
        </g>
      ))}
    </g>
  );
};

/** Pulsing heart, origin centre. */
const Heart: React.FC<{frame: number; s?: number}> = ({frame, s = 1}) => {
  const beat = 1 + Math.pow(Math.max(0, Math.sin(frame / 7.5)), 4) * 0.16;
  return (
    <g transform={`scale(${s * beat})`}>
      <circle cx="0" cy="0" fill="#F28AB2" opacity="0.22" r="120" />
      <path d="M0 84 Q-118 -6 -104 -66 Q-94 -118 -40 -116 Q-8 -114 0 -84 Q8 -114 40 -116 Q94 -118 104 -66 Q118 -6 0 84 Z"
        fill="#F0446E" stroke="#B81E44" strokeWidth="6" />
      <ellipse cx="-44" cy="-62" fill="#FFFFFF" opacity="0.55" rx="28" ry="17" transform="rotate(-28 -44 -62)" />
    </g>
  );
};

/** Music note, origin at note head. */
const Note: React.FC<{s?: number; color?: string; opacity?: number}> = ({s = 1, color = '#F6C94E', opacity = 1}) => (
  <g opacity={opacity} transform={`scale(${s})`}>
    <ellipse cx="0" cy="0" fill={color} rx="30" ry="22" transform="rotate(-18)" />
    <rect fill={color} height="118" width="11" x="22" y="-118" />
    <path d="M33 -118 Q84 -104 78 -52 Q66 -88 33 -92 Z" fill={color} />
  </g>
);

const Shell: React.FC<{portrait?: boolean; frame: number; opacity: number; bg: string; kind: 'field' | 'void' | 'city'; children: React.ReactNode}> =
  ({portrait, frame, opacity, bg, kind, children}) => (
    <>
      <Bg background={bg} opacity={opacity} />
      <Layer z={350}><Svg>
        {kind === 'field' ? <NightField frame={frame} portrait={portrait} /> : null}
        {kind === 'void' ? <VoidBg frame={frame} portrait={portrait} /> : null}
        {kind === 'city' ? <CityBg frame={frame} portrait={portrait} /> : null}
      </Svg></Layer>
      {children}
    </>
  );

/** City skyline at night: lit windows, streetlight glare. */
const CityBg: React.FC<{portrait?: boolean; frame: number}> = ({portrait, frame}) => {
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  const ground = portrait ? 470 : 330;
  const buildings = Array.from({length: portrait ? 7 : 11}, (_, i) => {
    const bw = (W * 2) / (portrait ? 7 : 11);
    return {x: -W + i * bw, w: bw - 14, h: 380 + rnd(i * 7 + 3) * (portrait ? 620 : 460), seed: i};
  });
  return (
    <g>
      {Array.from({length: 40}, (_, i) => (
        <circle cx={-W + rnd(i * 3 + 31) * W * 2} cy={top + rnd(i * 7 + 5) * (ground - top - 500)} fill="#EAF2FF"
          key={i} opacity={0.12 + rnd(i) * 0.3} r={1.6 + rnd(i * 5) * 2} />
      ))}
      <circle cx={portrait ? -330 : -740} cy={portrait ? -800 : -440} fill="#F6EFD2" opacity="0.5" r="52" />
      <ellipse cx="0" cy={ground - 330} fill="#F6C05C" opacity="0.13" rx={W * 1.05} ry="330" />
      {buildings.map((b, i) => (
        <g key={i}>
          <rect fill={i % 2 ? '#141E36' : '#101830'} height={b.h} width={b.w} x={b.x} y={ground - b.h} />
          <rect fill="#0A1224" height="16" width={b.w + 10} x={b.x - 5} y={ground - b.h - 8} />
          {Array.from({length: 40}, (_, k) => {
            const cols = Math.max(2, Math.floor(b.w / 52)); const rows = Math.floor(b.h / 62);
            const cx = b.x + 26 + (k % cols) * 52; const cy = ground - b.h + 42 + Math.floor(k / cols) * 62;
            if (Math.floor(k / cols) >= rows) return null;
            const lit = rnd(b.seed * 40 + k * 3) > 0.42;
            const flick = lit && rnd(k + b.seed) > 0.9 ? 0.5 + 0.5 * Math.sin(frame / 4 + k) : 1;
            return <rect fill={lit ? '#FFD88A' : '#1E2C4A'} height="30" key={k} opacity={lit ? 0.92 * flick : 0.8} rx="4" width="30" x={cx} y={cy} />;
          })}
        </g>
      ))}
      <rect fill="#0E1830" height={bot - ground} width={W * 2 + 200} x={-W - 100} y={ground} />
      <rect fill="#F6C05C" height="8" opacity="0.35" width={W * 2 + 200} x={-W - 100} y={ground} />
      {/* streetlights with glare cones */}
      {(portrait ? [-360, 0, 360] : [-700, -240, 240, 700]).map((x, i) => (
        <g key={i}>
          <polygon fill="#FFE9A8" opacity="0.16" points={`${x - 16},${ground - 318} ${x + 16},${ground - 318} ${x + 190},${ground + 30} ${x - 190},${ground + 30}`} />
          <rect fill="#2A3648" height="320" width="17" x={x - 8} y={ground - 320} />
          <path d={`M${x} ${ground - 320} Q${x} ${ground - 356} ${x + 44} ${ground - 356}`} fill="none" stroke="#2A3648" strokeLinecap="round" strokeWidth="15" />
          <circle cx={x + 52} cy={ground - 348} fill="#FFF2C8" r="21" />
          <circle cx={x + 52} cy={ground - 348} fill="#FFE9A8" opacity="0.4" r="52" />
          <ellipse cx={x + 40} cy={ground + 26} fill="#FFE9A8" opacity="0.22" rx="170" ry="26" />
        </g>
      ))}
      {/* lone grass patch foreground */}
      {Array.from({length: 34}, (_, i) => {
        const x = -W + rnd(i * 3 + 41) * W * 2; const y = ground + 130 + rnd(i * 7 + 8) * (bot - ground - 160);
        const sway = Math.sin(frame / 17 + i) * 6;
        return <path d={`M${x} ${y} Q${x + sway} ${y - 34} ${x + sway * 1.6} ${y - 54}`} fill="none" key={i}
          opacity="0.7" stroke="#2E5E4A" strokeLinecap="round" strokeWidth="6" />;
      })}
    </g>
  );
};

/* S1 hook: night field, boy wonder, hero firefly + swarm, "?" (push at p .5) */
const Scene0: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const push = 1 + easeIO(Math.max(0, p - 0.45) * 1.8) * 0.18;
  const fx = portrait ? -110 : -300; const fy = portrait ? -330 : -90;
  const g = 0.25 + blink(frame, 0, 68) * 0.75;
  return (
    <Shell bg="linear-gradient(180deg,#0A1430,#16324A 55%,#1C3A34)" frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Swarm frame={frame} n={30} portrait={portrait} seed={3} />
        <g transform={`translate(${fx + Math.sin(frame / 24) * 26} ${fy + Math.cos(frame / 19) * 20}) scale(${push})`}>
          <Firefly frame={frame} glow={g} s={portrait ? 1.5 : 1.65} wing={0.6} />
        </g>
        <text fill="#F6C94E" fontFamily={font} fontSize={portrait ? 220 : 200} opacity={easeIO(p * 3)}
          stroke="#7A4A16" strokeWidth="7" textAnchor="middle"
          transform={`rotate(${Math.sin(frame / 9) * 5} ${portrait ? 80 : 240} ${portrait ? -660 : -360})`}
          x={portrait ? 80 : 240} y={portrait ? -560 : -270}>?</text>
        <g transform={`translate(${portrait ? 320 : 620} ${BY(portrait)}) scale(${portrait ? 1.02 : 1})`}>
          <Boy dark={0.18} frame={frame} pose="wonder" />
        </g>
        {/* warm light pool on grass under hero firefly */}
        <ellipse cx={fx + 130} cy={portrait ? 330 : 300} fill="#FFE95E" opacity={0.1 + g * 0.13} rx="300" ry="46" />
      </Svg></Layer>
      <Callout anchor={{x: fx + 150, y: fy + 40, z: 0}} color="#FFE95E" dx={portrait ? 210 : 400} dy={portrait ? 150 : 120}
        fontFamily={font} fontSize={37} progress={prog(frame, SCENE_START[0] * 30 + 74, 22)}>পেটে কি বাল্ব আছে?</Callout>
    </Shell>
  );
};

/* S2 close-up: giant firefly, glowing abdomen segment highlighted */
const Scene1: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const fx = portrait ? -40 : -300; const fy = portrait ? -300 : -110;
  const g = 0.35 + blink(frame, 20, 80) * 0.65;
  const ring = 1 + Math.sin(frame / 7) * 0.07;
  return (
    <Shell bg="linear-gradient(180deg,#0A1430,#14304A 55%,#1C3A34)" frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Swarm frame={frame} n={18} portrait={portrait} seed={11} />
        {/* big leaf perch */}
        <g transform={`translate(${fx + 20} ${fy + (portrait ? 330 : 300)}) rotate(-7)`}>
          <path d="M-560 0 Q-260 -150 240 -120 Q520 -100 580 0 Q300 130 -220 110 Q-500 90 -560 0 Z" fill="#1E5E42" />
          <path d="M-560 0 Q-260 -150 240 -120 Q480 -104 560 -18 Q120 -70 -300 -34 Q-500 -16 -560 0 Z" fill="#2E7E56" />
          <path d="M-560 0 Q0 -44 580 0" fill="none" stroke="#16402E" strokeLinecap="round" strokeWidth="13" />
          {[-380, -220, -60, 110, 280].map((lx, i) => (
            <path d={`M${lx} -14 Q${lx + 70} -74 ${lx + 140} -92`} fill="none" key={i} opacity="0.65" stroke="#16402E" strokeLinecap="round" strokeWidth="8" />
          ))}
          {Array.from({length: 12}, (_, i) => (
            <circle cx={-460 + rnd(i * 3 + 5) * 920} cy={-70 + rnd(i * 7) * 130} fill="#BFE8FA" key={i} opacity="0.5" r={5 + rnd(i) * 7} />
          ))}
        </g>
        <g transform={`translate(${fx} ${fy + Math.sin(frame / 21) * 10})`}>
          <Firefly frame={frame} glow={g} s={portrait ? 1.9 : 2.15} wing={0.25} />
        </g>
        {/* highlight ring on light organ */}
        <g opacity={easeIO((p - 0.3) * 3)}>
          <circle cx={fx + (portrait ? 228 : 258)} cy={fy + (portrait ? 72 : 82)} fill="none" opacity="0.9"
            r={92 * ring} stroke="#FFE95E" strokeDasharray="16 13" strokeLinecap="round" strokeWidth="8"
            transform={`rotate(${frame * 0.7} ${fx + (portrait ? 228 : 258)} ${fy + (portrait ? 72 : 82)})`} />
        </g>
        <Pill color="#F28A5E" font={font} fontSize={48} opacity={easeIO(p * 3.2)} text="বাল্ব নয়!" x={portrait ? -250 : -560} y={portrait ? -720 : -430} />
        <g transform={`translate(${portrait ? 300 : 600} ${BY(portrait)}) scale(${portrait ? 0.96 : 0.94})`}>
          <Boy dark={0.18} frame={frame} pose="point" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: fx + (portrait ? 228 : 258), y: fy + (portrait ? 72 : 82), z: 0}} color="#FFE95E"
        dx={portrait ? 190 : 430} dy={portrait ? -210 : -190}
        fontFamily={font} fontSize={37} progress={prog(frame, SCENE_START[1] * 30 + 52, 22)}>আলোর বিশেষ অংশ</Callout>
    </Shell>
  );
};

/* S3 reaction: luciferin + oxygen -> light */
const Scene2: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const join = easeIO(p * 1.5);
  const burst = easeIO((p - 0.42) * 2.6);
  const lx = portrait ? -250 : -560; const ox = portrait ? 250 : -60; const rx = portrait ? 0 : 560;
  const cy = portrait ? -430 : -120;
  const rayA = frame / 160;
  return (
    <Shell bg="linear-gradient(180deg,#081226,#10283E 60%,#14342E)" frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${lx + join * (portrait ? 60 : 90)} ${cy + Math.sin(frame / 17) * 14})`}>
          <Luciferin frame={frame} s={portrait ? 0.92 : 1.05} />
        </g>
        <Pill color="#F2C94E" font={font} fontSize={44} text="লুসিফেরিন" x={lx} y={cy + (portrait ? 240 : 255)} />
        <text fill="#FFFFFF" fontFamily={font} fontSize="84" textAnchor="middle" x={portrait ? 0 : -310} y={cy + 30}>+</text>
        <g transform={`translate(${ox - join * (portrait ? 60 : 90)} ${cy + Math.cos(frame / 15) * 14})`}>
          <O2 font={font} frame={frame} s={portrait ? 0.85 : 0.98} />
        </g>
        <Pill color="#F28A5E" font={font} fontSize={44} text="অক্সিজেন" x={ox} y={cy + (portrait ? 240 : 255)} />
        {/* arrow */}
        <g opacity={easeIO((p - 0.25) * 3)}>
          {portrait ? (
            <g transform="translate(0 60)">
              <rect fill="#FFE95E" height="86" rx="16" width="34" x="-17" y="-70" />
              <polygon fill="#FFE95E" points="-52,8 52,8 0,86" />
            </g>
          ) : (
            <g transform="translate(250 -120)">
              <rect fill="#FFE95E" height="34" rx="16" width="150" x="-110" y="-17" />
              <polygon fill="#FFE95E" points="32,-52 32,52 118,0" />
            </g>
          )}
        </g>
        {/* light burst + firefly result */}
        <g opacity={burst} transform={`translate(${rx} ${portrait ? 330 : cy})`}>
          {Array.from({length: 16}, (_, i) => {
            const a = (i / 16) * Math.PI * 2 + rayA;
            const r1 = 215; const r2 = 285 + Math.sin(frame / 4.5 + i * 2.2) * 26;
            return <line key={i} opacity="0.75" stroke="#FFE95E" strokeLinecap="round" strokeWidth="13"
              x1={Math.cos(a) * r1} x2={Math.cos(a) * r2} y1={Math.sin(a) * r1} y2={Math.sin(a) * r2} />;
          })}
          <Firefly frame={frame} glow={0.45 + blink(frame, 8, 62) * 0.55} s={portrait ? 1.25 : 1.4} wing={0.8} />
        </g>
        <Pill color="#FFE95E" font={font} fontSize={48} opacity={burst} text="তৈরি হয় আলো!" x={rx} y={portrait ? 620 : cy + 275} />
        <Pill color="#7AC2F2" font={font} fontSize={46} text="রাসায়নিক বিক্রিয়া" x={portrait ? 0 : -310} y={portrait ? -800 : -430} />
      </Svg></Layer>
    </Shell>
  );
};

/* S4 split: cold firefly light vs hot bulb + thermometers */
const Scene3: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const lx = portrait ? -265 : -470; const rx = portrait ? 265 : 470;
  const cy = portrait ? -260 : -110;
  const g = 0.3 + blink(frame, 14, 70) * 0.7;
  return (
    <Shell bg="linear-gradient(180deg,#0A1A34,#14304A 55%,#1C3A34)" frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <rect fill="rgba(78,200,232,0.1)" height={portrait ? 1250 : 830} rx="42" width={portrait ? 500 : 830} x={lx - (portrait ? 250 : 415)} y={portrait ? -760 : -475} />
        <rect fill="rgba(246,160,62,0.12)" height={portrait ? 1250 : 830} rx="42" width={portrait ? 500 : 830} x={rx - (portrait ? 250 : 415)} y={portrait ? -760 : -475} />
        <Swarm frame={frame} n={14} portrait={portrait} seed={23} />
        {/* cool snow sparkles left */}
        {Array.from({length: 18}, (_, i) => {
          const x = lx - 330 + rnd(i * 3 + 7) * 660; const y = cy - 300 + ((rnd(i * 7) * 560 + frame * 0.9) % 560);
          return <g key={i} opacity="0.8"><circle cx={x} cy={y} fill="#C8F0FA" r="5" />
            <path d={`M${x - 13} ${y} L${x + 13} ${y} M${x} ${y - 13} L${x} ${y + 13}`} opacity="0.7" stroke="#C8F0FA" strokeLinecap="round" strokeWidth="3.6" /></g>;
        })}
        <g transform={`translate(${lx - (portrait ? 5 : 60)} ${cy + Math.sin(frame / 20) * 16})`}>
          <Firefly frame={frame} glow={g} s={portrait ? 1.02 : 1.5} wing={0.5} />
        </g>
        <g transform={`translate(${lx + (portrait ? 150 : 270)} ${cy + (portrait ? 250 : 235)})`}>
          <Thermometer level={0.08 + easeIO(p) * 0.05} s={portrait ? 0.78 : 0.9} />
        </g>
        <Pill color="#4EC8E8" font={font} fontSize={portrait ? 42 : 48} text="ঠান্ডা আলো" x={lx} y={portrait ? -720 : -430} />
        <Pill color="#4EC8E8" font={font} fontSize={40} opacity={easeIO((p - 0.35) * 3)} text="তাপ প্রায় নেই" x={lx} y={portrait ? 330 : 330} />
        <g transform={`translate(${rx - (portrait ? 40 : 70)} ${cy + (portrait ? 25 : -30)})`}>
          <Bulb frame={frame} heat={1} s={portrait ? 0.95 : 1.12} />
        </g>
        <g transform={`translate(${rx + (portrait ? 140 : 270)} ${cy + (portrait ? 250 : 235)})`}>
          <Thermometer level={0.25 + easeIO(p * 1.4) * 0.68} s={portrait ? 0.78 : 0.9} />
        </g>
        <Pill color="#F28A5E" font={font} fontSize={portrait ? 42 : 48} text="গরম বাল্ব" x={rx} y={portrait ? -720 : -430} />
        <Pill color="#F28A5E" font={font} fontSize={40} opacity={easeIO((p - 0.35) * 3)} text="তাপ অনেক বেশি" x={rx} y={portrait ? 330 : 330} />
        <circle cx="0" cy={portrait ? -560 : -110} fill="rgba(8,14,34,0.92)" r={portrait ? 62 : 72} stroke="#d4af37" strokeWidth="4" />
        <text fill="#FFFFFF" fontFamily={font} fontSize={portrait ? 44 : 52} textAnchor="middle" x="0" y={(portrait ? -560 : -110) + 19}>বনাম</text>
      </Svg></Layer>
    </Shell>
  );
};

/* S5 energy bars: bulb wastes heat, firefly almost all light */
const Scene4: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const grow = easeIO(p * 1.6);
  const bx = portrait ? -130 : -180; const bw = portrait ? 470 : 720;
  const rows: {label: string; light: number; heat: number; y: number}[] = [
    {label: 'বাল্ব', light: 0.1, heat: 0.9, y: portrait ? -330 : -230},
    {label: 'জোনাকি', light: 0.96, heat: 0.04, y: portrait ? 130 : 90},
  ];
  return (
    <Shell bg="linear-gradient(180deg,#081226,#10283E 60%,#14342E)" frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Pill color="#F6C94E" font={font} fontSize={48} text="শক্তি কোথায় যায়?" x={portrait ? 0 : -60} y={portrait ? -800 : -430} />
        {rows.map((r, i) => (
          <g key={i}>
            {i === 0 ? (
              <g transform={`translate(${portrait ? -340 : -660} ${r.y + 30}) scale(0.62)`}><Bulb frame={frame} heat={0.9} /></g>
            ) : (
              <g transform={`translate(${portrait ? -340 : -660} ${r.y + 40})`}>
                <Firefly frame={frame} glow={0.4 + blink(frame, 6, 64) * 0.6} s={0.95} wing={0.5} />
              </g>
            )}
            <text fill="#FFFFFF" fontFamily={font} fontSize="46" textAnchor="middle" x={portrait ? -340 : -660} y={r.y + (i === 0 ? 245 : 215)}>{r.label}</text>
            {/* light bar */}
            <rect fill="rgba(255,255,255,0.14)" height="74" rx="37" width={bw} x={bx} y={r.y - 84} />
            <rect fill="#FFE95E" height="74" rx="37" width={Math.max(74, bw * r.light * grow)} x={bx} y={r.y - 84} />
            <text fill="#0A1430" fontFamily={font} fontSize="40" x={bx + 30} y={r.y - 33}>আলো</text>
            <text fill="#FFE95E" fontFamily={font} fontSize="42" textAnchor="end" x={bx + bw} y={r.y - 108}>
              {i === 0 ? 'মাত্র একটু' : 'প্রায় পুরোটাই!'}
            </text>
            {/* heat bar */}
            <rect fill="rgba(255,255,255,0.14)" height="74" rx="37" width={bw} x={bx} y={r.y + 16} />
            <rect fill="#F2603E" height="74" rx="37" width={Math.max(74, bw * r.heat * grow)} x={bx} y={r.y + 16} />
            <text fill="#FFFFFF" fontFamily={font} fontSize="40" x={bx + 30} y={r.y + 67}>তাপ</text>
            <text fill="#F28A5E" fontFamily={font} fontSize="42" textAnchor="end" x={bx + bw} y={r.y + 138}>
              {i === 0 ? 'বেশির ভাগ নষ্ট' : 'প্রায় নেই'}
            </text>
          </g>
        ))}
        <g transform={`translate(${portrait ? 350 : 700} ${BY(portrait)}) scale(${portrait ? 0.82 : 0.88})`}>
          <Boy dark={0.15} frame={frame} pose="point" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S6 two fireflies talking in flashes, heart signal */
const Scene5: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const lx = portrait ? -250 : -470; const rx = portrait ? 250 : 470;
  const cy = portrait ? -240 : -120;
  const gL = 0.2 + blink(frame, 0, 84) * 0.8;
  const gR = 0.2 + blink(frame, 42, 84) * 0.8;
  return (
    <Shell bg="linear-gradient(180deg,#0A1430,#16324A 55%,#1C3A34)" frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Swarm frame={frame} n={22} portrait={portrait} seed={31} />
        {/* signal arcs */}
        {[0, 1, 2].map((i) => {
          const ph = ((frame * 0.014 + i * 0.33) % 1);
          return <circle cx={lx + 190} cy={cy + 40} fill="none" key={i} opacity={(1 - ph) * 0.65}
            r={60 + ph * (portrait ? 260 : 430)} stroke="#FFE95E" strokeDasharray="10 16" strokeWidth="7" />;
        })}
        {[0, 1, 2].map((i) => {
          const ph = ((frame * 0.014 + 0.5 + i * 0.33) % 1);
          return <circle cx={rx - 190} cy={cy + 40} fill="none" key={`r${i}`} opacity={(1 - ph) * 0.65}
            r={60 + ph * (portrait ? 260 : 430)} stroke="#F28AB2" strokeDasharray="10 16" strokeWidth="7" />;
        })}
        <g transform={`translate(${lx} ${cy + Math.sin(frame / 18) * 22})`}>
          <Firefly frame={frame} glow={gL} s={portrait ? 1.15 : 1.45} wing={0.7} />
        </g>
        <g transform={`translate(${rx} ${cy + Math.cos(frame / 16) * 22})`}>
          <Firefly flip frame={frame} glow={gR} s={portrait ? 1.15 : 1.45} wing={0.7} />
        </g>
        <g opacity={easeIO((p - 0.3) * 3)} transform={`translate(0 ${cy - (portrait ? 300 : 185)})`}>
          <Heart frame={frame} s={portrait ? 0.95 : 1.1} />
        </g>
        <Pill color="#F28AB2" font={font} fontSize={48} opacity={easeIO((p - 0.4) * 3)} text="সঙ্গীকে ডাকার সংকেত" x={0} y={portrait ? 300 : 300} />
        <Pill color="#FFE95E" font={font} fontSize={46} text="ঝলকেই কথা বলে" x={portrait ? 0 : -60} y={portrait ? -800 : -430} />
      </Svg></Layer>
    </Shell>
  );
};

/* S7 flash rhythm patterns per species + music notes */
const Scene6: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const patterns = [
    {label: 'প্রজাতি ১', dots: [1, 0, 1, 0, 1, 0, 1, 0], col: '#FFE95E', period: 46},
    {label: 'প্রজাতি ২', dots: [1, 1, 0, 0, 1, 1, 0, 0], col: '#A8E84E', period: 92},
    {label: 'প্রজাতি ৩', dots: [1, 0, 0, 1, 1, 0, 1, 0], col: '#4EC8E8', period: 68},
  ];
  const rowY = portrait ? [-480, -150, 180] : [-285, -50, 185];
  const dotX0 = portrait ? -60 : -330; const dotGap = portrait ? 74 : 96;
  return (
    <Shell bg="linear-gradient(180deg,#081226,#10283E 60%,#14342E)" frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Pill color="#F6C94E" font={font} fontSize={48} text="প্রতিটা প্রজাতির নিজের ছন্দ" x={portrait ? 0 : -60} y={portrait ? -800 : -430} />
        {patterns.map((pat, r) => {
          const appear = easeIO((p * 1.3 - r * 0.2) * 3);
          const active = Math.floor(frame / (pat.period / 2)) % 8;
          return (
            <g key={r} opacity={appear}>
              <rect fill="rgba(10,20,48,0.72)" height={portrait ? 270 : 200} rx="36" stroke={pat.col} strokeWidth="3.5"
                width={portrait ? 980 : 1560} x={portrait ? -490 : -780} y={rowY[r] - (portrait ? 135 : 100)} />
              <g transform={`translate(${portrait ? -330 : -590} ${rowY[r] + 6})`}>
                <Firefly frame={frame} glow={pat.dots[active] ? 0.95 : 0.12} s={0.78} wing={0.5} />
              </g>
              <text fill="#FFFFFF" fontFamily={font} fontSize="40" textAnchor="middle"
                x={portrait ? -330 : -590} y={rowY[r] + (portrait ? 112 : 88)}>{pat.label}</text>
              {pat.dots.map((d, i) => {
                const x = dotX0 + i * dotGap; const isActive = i === active;
                return (
                  <g key={i}>
                    {d ? <circle cx={x} cy={rowY[r] - 18} fill={pat.col} opacity={isActive ? 0.4 : 0.14} r={isActive ? 46 : 30} /> : null}
                    <circle cx={x} cy={rowY[r] - 18} fill={d ? pat.col : 'rgba(255,255,255,0.16)'}
                      opacity={d ? (isActive ? 1 : 0.55) : 1} r={d ? (isActive ? 27 : 21) : 13} />
                  </g>
                );
              })}
              {/* rhythm ticks under dots */}
              <line opacity="0.4" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="5"
                x1={dotX0 - 30} x2={dotX0 + 7 * dotGap + 30} y1={rowY[r] + 52} y2={rowY[r] + 52} />
              {pat.dots.map((d, i) => (
                <line key={i} opacity={d ? 0.9 : 0.35} stroke={pat.col} strokeLinecap="round" strokeWidth="7"
                  x1={dotX0 + i * dotGap} x2={dotX0 + i * dotGap} y1={rowY[r] + 52} y2={rowY[r] + (d ? 92 : 70)} />
              ))}
              <g transform={`translate(${portrait ? 400 : 660} ${rowY[r] + 30 + Math.sin(frame / 12 + r * 2) * 12})`}>
                <Note color={pat.col} s={0.85} />
              </g>
            </g>
          );
        })}
      </Svg></Layer>
    </Shell>
  );
};

/* S8 city lights drown the signal, fireflies fade */
const Scene7: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const fade = 1 - easeIO(p) * 0.78;
  return (
    <Shell bg="linear-gradient(180deg,#0C1428,#1A2440 55%,#2A2E44)" frame={frame} kind="city" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Swarm dim={fade} frame={frame} n={26} portrait={portrait} seed={43} />
        <g opacity={0.35 + fade * 0.65} transform={`translate(${portrait ? -150 : -420} ${portrait ? -330 : -170 + Math.sin(frame / 22) * 14})`}>
          <Firefly frame={frame} glow={(0.25 + blink(frame, 30, 96) * 0.6) * fade} s={portrait ? 1.2 : 1.4} wing={0.4} />
        </g>
        <g opacity={fade} transform={`translate(${portrait ? 240 : 330} ${portrait ? 60 : 90})`}>
          <Firefly flip frame={frame} glow={0.2 + blink(frame, 55, 110) * 0.55} s={0.85} wing={0.4} />
        </g>
        <Pill color="#F28A5E" font={font} fontSize={48} text="শহরের আলোয় সংকেত হারায়" x={portrait ? 0 : -60} y={portrait ? -800 : -430} />
        <Pill color="#F04438" font={font} fontSize={44} opacity={easeIO((p - 0.45) * 3)} text="জোনাকি কমে যাচ্ছে" x={portrait ? -60 : -60} y={portrait ? 400 : 330} />
        <g transform={`translate(${portrait ? 330 : 680} ${BY(portrait)}) scale(${portrait ? 0.94 : 0.92})`}>
          <Boy dark={0.22} frame={frame} pose="think" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S9 rule card: three steps */
const Scene8: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const steps: [string, string][] = [['রাসায়নিক বিক্রিয়া', '#F2C94E'], ['ঠান্ডা আলো', '#4EC8E8'], ['সঙ্গীকে ডাক', '#F28AB2']];
  return (
    <Shell bg="linear-gradient(180deg,#0A1430,#16324A 55%,#1C3A34)" frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Swarm frame={frame} n={24} portrait={portrait} seed={53} />
        <g transform={`translate(${portrait ? -250 : -560} ${portrait ? -520 : -150 + Math.sin(frame / 19) * 16})`}>
          <Firefly frame={frame} glow={0.35 + blink(frame, 4, 66) * 0.65} s={portrait ? 1.25 : 1.5} wing={0.6} />
        </g>
        <Pill color="#d4af37" font={font} fontSize={48} text="এক লাইনে মনে রাখো" x={portrait ? 60 : 120} y={portrait ? -800 : -430} />
        {steps.map(([label, col], i) => {
          const appear = easeIO((p * 1.25 - i * 0.18) * 3);
          const x = portrait ? 0 : 120;
          const y = portrait ? -390 + i * 250 : -250 + i * 185;
          const w = portrait ? 680 : 780;
          return (
            <g key={i} opacity={appear} transform={`translate(${x} ${y + (1 - appear) * 36})`}>
              <rect fill="rgba(8,14,34,0.94)" height="138" rx="34" stroke={col} strokeWidth="5" width={w} x={-w / 2} y="-69" />
              <circle cx={-w / 2 + 78} cy="0" fill={col} r="40" />
              <text fill="#0A1430" fontFamily={font} fontSize="50" textAnchor="middle" x={-w / 2 + 78} y="18">{['১', '২', '৩'][i]}</text>
              <text fill="#FFFFFF" fontFamily={font} fontSize={portrait ? 52 : 56} textAnchor="middle" x={44} y="21">{label}</text>
              {i !== 2 ? <path d="M-20 84 L20 84 L0 122 Z" fill="#FFE95E" /> : null}
            </g>
          );
        })}
        <g transform={`translate(${portrait ? 370 : 720} ${BY(portrait)}) scale(${portrait ? 0.88 : 0.92})`}>
          <Boy dark={0.18} frame={frame} pose="open" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S10 CTA end card */
const Scene9: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const appear = prog(frame, START[9] * fps + 2, 20);
  const pulse = 1 + 0.055 * Math.sin(frame / 5.2);
  const bellSwing = Math.sin(frame / 4.4) * 16 * Math.min(1, p * 3);
  const btn = (bg: string, label: string, icon: React.ReactNode, scale: number) => (
    <div style={{alignItems: 'center', background: bg, borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,0.5)',
      color: '#FFFFFF', display: 'flex', fontFamily: font, fontSize: portrait ? 40 : 50, gap: 16, lineHeight: 1.25,
      padding: portrait ? '15px 30px 19px' : '17px 48px 21px', transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {icon}{label}
    </div>
  );
  return (
    <Shell bg="linear-gradient(180deg,#0A1430,#16324A 55%,#1C3A34)" frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <Swarm frame={frame} n={30} portrait={portrait} seed={61} />
        <g transform={`translate(${portrait ? -170 : -470} ${portrait ? -260 : -110 + Math.sin(frame / 18) * 18})`}>
          <Firefly frame={frame} glow={0.4 + blink(frame, 0, 60) * 0.6} s={portrait ? 1.5 : 1.75} wing={0.8} />
        </g>
        <g transform={`translate(${portrait ? 320 : 620} ${BY(portrait)}) scale(${portrait ? 1.05 : 1})`}>
          <Boy dark={0.15} frame={frame} pose="open" />
        </g>
        <Pill color="#F6C94E" font={font} fontSize={46} text="পরের ভিডিওটা পেতে" x={portrait ? 0 : 60} y={portrait ? -700 : -450} />
      </Svg></Layer>
      <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 24 : 32, left: '50%',
        maxWidth: portrait ? 920 : 1500, opacity: appear, position: 'absolute', top: portrait ? 1080 : 620,
        transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`, width: 'max-content'}}>
        {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
          <span style={{borderBottom: '14px solid transparent', borderLeft: '24px solid #FFFFFF', borderTop: '14px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
        {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
        <div style={{alignItems: 'center', background: 'rgba(8,14,34,0.92)', border: '2px solid #F6C94E',
          borderRadius: '50%', display: 'flex', height: portrait ? 96 : 104, justifyContent: 'center',
          transform: `rotate(${bellSwing}deg)`, transformOrigin: '50% 12%', width: portrait ? 96 : 104}}>
          <svg height="56" viewBox="0 0 24 24" width="56">
            <path d="M12 3a6 6 0 0 1 6 6c0 4 1.4 5.6 2.4 6.6.3.3.1.9-.4.9H4c-.5 0-.7-.6-.4-.9C4.6 14.6 6 13 6 9a6 6 0 0 1 6-6Z" fill="#F6C94E" />
            <circle cx="12" cy="19.4" fill="#F6C94E" r="2.1" />
          </svg>
        </div>
      </div>
    </Shell>
  );
};

const Grade: React.FC = () => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    <div style={{background: 'radial-gradient(circle at 50% 32%, rgba(255,233,94,0.1) 0%, transparent 52%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(90,130,220,0.06) 0%, transparent 34%, transparent 68%, rgba(4,8,24,0.22) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 54%, rgba(3,6,20,0.48) 100%)', inset: 0, position: 'absolute'}} />
    <Grain opacity={0.05} scale={240} />
  </div>
);

const SCENES = [Scene0, Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];
const CAM = SCENES.map((_, i) => ({
  dx: (i % 2 ? -1 : 1) * (56 + (i % 3) * 28), dy: (i % 3 - 1) * 20,
  roll: (i % 2 ? -0.5 : 0.5), dolly: i === 0 || i === 1 ? 200 : 110 + (i % 4) * 24,
}));

const JK: React.FC<{portrait?: boolean}> = ({portrait}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const t = frame / fps;
  const sceneIdx = SCENE_START.reduce((acc, s, i) => (t >= s - 0.001 ? i : acc), 0);
  const sceneStart = SCENE_START[sceneIdx];
  const sceneEnd = sceneIdx < SCENE_START.length - 1 ? SCENE_START[sceneIdx + 1] : TOTAL;
  const p = Math.min(1, Math.max(0, (t - sceneStart) / (sceneEnd - sceneStart)));
  const fadeIn = sceneIdx === 0 ? 1 : Math.min(1, (t - sceneStart) / 0.34 + 1);
  const prevOpacity = sceneIdx === 0 ? 0 : Math.max(0, 1 - (t - sceneStart + 0.34) / 0.34);
  const cam = CAM[sceneIdx];
  const camera = {
    x: -cam.dx / 2 + cam.dx * p,
    y: (portrait ? -40 : 0) + cam.dy * p,
    zoom: portrait ? 0.92 : 1.0,
    dolly: cam.dolly * p,
    roll: Math.sin(p * Math.PI) * cam.roll,
    focusZ: 0,
  };
  const titleP = window01(frame, 4, 4.7 * fps, 18, 16);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - SCENE_START[i]} opacity={opacity}
      p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#081226" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <Grade />
        <div style={{background: 'rgba(8,14,34,0.85)', border: '1px solid rgba(255,255,255,0.25)',
          borderLeft: '8px solid #d4af37', borderRadius: 18, left: portrait ? 56 : 96, opacity: titleP,
          padding: '14px 28px 17px', position: 'absolute', top: portrait ? 262 : 104,
          transform: `translateY(${(1 - titleP) * -18}px)`}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>টপ ১০০ বিজ্ঞান · জোনাকি</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 56 : 52, lineHeight: 1.2}}>জোনাকির আলো কীভাবে?</div>
          <div style={{color: '#FBE8B0', fontFamily: font, fontSize: portrait ? 34 : 29}}>পেটে কি সত্যিই বাল্ব আছে?</div>
        </div>
        <div style={{background: 'rgba(8,14,34,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999,
          display: 'flex', gap: 8, padding: '10px 15px', position: 'absolute', left: portrait ? 56 : 96, bottom: portrait ? 575 : 195}}>
          {SCENE_START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 12, width: 12}} />
          ))}
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const Jonaki: React.FC = () => <JK />;
export const JonakiShorts: React.FC = () => <JK portrait />;
