import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {At, Callout, Layer, measureLabelText, prog, ScreenLayer, Stage, useBanglaFont, window01} from '../../kit25d';

/**
 * প্রেশার কুকারে খাবার তাড়াতাড়ি সেদ্ধ হয় কেন? (1920x1080 + 1080x1920, 30fps)
 * User VO: 1.mp3 (48.0s) + 2.wav (14.32s) + 3.wav (6.64s) joined in order,
 * silence-envelope sentence segmentation, no time-stretch. Template scan of
 * Root.tsx (157 comps): no kitchen/pressure/heat demo exists — built on
 * kit25d + Agneogiri/PanirChokro studio pattern (textured layered kitchen,
 * detailed boy, callout text-measured safe-zone clamp, CTA end card).
 * Scenes 3-5s split-shots, environment changes per line.
 */
export const PC_TOTAL_FRAMES = 2079; // 69.3s
const START = [0.06, 7.66, 10.30, 17.22, 21.60, 24.54, 28.14, 32.56, 35.34, 39.84, 45.38, 54.94, 62.46];
const DUR = [7.18, 2.20, 6.60, 4.14, 2.46, 3.38, 4.14, 2.52, 4.28, 5.08, 8.64, 7.22, 6.32];
const SCENE_START = [0, 3.72, 7.45, 10.08, 13.55, 17.05, 21.48, 24.30, 28.03, 32.42, 35.21, 39.73, 45.15, 49.70, 54.48, 58.60, 62.31];
const TOTAL = 69.3;

const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'খোলা পাত্রে যে মাংস', kw: 'মাংস'}, {text: 'সেদ্ধ হতে এক ঘণ্টা লাগে,', kw: 'এক ঘণ্টা'}, {text: 'প্রেশার কুকারে সেটা', kw: 'প্রেশার কুকারে'}, {text: 'মাত্র পনেরো মিনিটে', kw: 'পনেরো মিনিটে'}, {text: 'কীভাবে হয়ে যায়?'}],
  [{text: 'চলুন, এর পেছনের'}, {text: 'সায়েন্সটা জানি!', kw: 'সায়েন্সটা'}],
  [{text: 'দেখুন, সাধারণ খোলা পাত্রে', kw: 'খোলা পাত্রে'}, {text: 'যখন আমরা জল ফোটাই,', kw: 'জল ফোটাই'}, {text: 'তখন জল একশো ডিগ্রি', kw: 'একশো ডিগ্রি'}, {text: 'সেলসিয়াসে গিয়ে'}, {text: 'ফুটতে শুরু করে।', kw: 'ফুটতে'}],
  [{text: 'এর চেয়ে বেশি'}, {text: 'জল গরম হয় না—', kw: 'গরম হয় না'}, {text: 'বাকি তাপটা বাষ্প হয়ে', kw: 'বাষ্প'}, {text: 'উড়ে যায়।'}],
  [{text: 'তাই খাবার সেদ্ধ হতে'}, {text: 'সময় বেশি লাগে।', kw: 'সময় বেশি'}],
  [{text: 'কিন্তু প্রেশার কুকারের', kw: 'প্রেশার কুকারের'}, {text: 'ঢাকনা থাকে'}, {text: 'একদম এয়ারটাইট।', kw: 'এয়ারটাইট'}],
  [{text: 'ভেতরে জল গরম হয়ে'}, {text: 'যে বাষ্প তৈরি হয়,', kw: 'বাষ্প'}, {text: 'সেটা বাইরে'}, {text: 'বেরোতে পারে না।', kw: 'পারে না'}],
  [{text: 'ফলে ভেতরে প্রচণ্ড'}, {text: 'প্রেশার তৈরি হয়।', kw: 'প্রেশার'}],
  [{text: 'আর সায়েন্সের নিয়ম অনুযায়ী,'}, {text: 'প্রেশার বাড়লে জলের', kw: 'প্রেশার'}, {text: 'বয়েলিং পয়েন্টও', kw: 'বয়েলিং পয়েন্টও'}, {text: 'বেড়ে যায়!'}],
  [{text: 'তাই কুকারের ভেতরে জল'}, {text: 'একশো ডিগ্রির বদলে', kw: 'একশো'}, {text: 'প্রায় একশো কুড়ি ডিগ্রি', kw: 'একশো কুড়ি'}, {text: 'সেলসিয়াসে ফোটে।', kw: 'ফোটে'}],
  [{text: 'এই একশো কুড়ি ডিগ্রির', kw: 'একশো কুড়ি'}, {text: 'হাই টেম্পারেচার আর', kw: 'টেম্পারেচার'}, {text: 'গরম বাষ্পের চাপে', kw: 'চাপে'}, {text: 'খাবারের ভেতরে তাপ', kw: 'তাপ'}, {text: 'খুব তাড়াতাড়ি ঢুকে যায়,', kw: 'তাড়াতাড়ি'}, {text: 'আর খাবার চট করে'}, {text: 'নরম হয়ে যায়।', kw: 'নরম'}],
  [{text: 'আর ভেতরে প্রেশার', kw: 'প্রেশার'}, {text: 'বেশি হয়ে গেলে,'}, {text: 'ওপরের হুইসেল বা', kw: 'হুইসেল'}, {text: 'সেফটি ভালভ', kw: 'সেফটি ভালভ'}, {text: 'বাড়তি বাষ্প বের করে', kw: 'বাষ্প'}, {text: 'কুকারকে ব্লাস্ট হওয়া', kw: 'ব্লাস্ট'}, {text: 'থেকে বাঁচায়।'}],
  [{text: 'এরকম ডেইলি লাইফের'}, {text: 'দারুণ সায়েন্স ফ্যাক্টস জানতে', kw: 'সায়েন্স ফ্যাক্টস'}, {text: 'ভিডিওটা লাইক করুন,', kw: 'লাইক'}, {text: 'আর চ্যানেলটা সাবস্ক্রাইব', kw: 'সাবস্ক্রাইব'}, {text: 'করতে ভুলবেন না!'}],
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
      <div style={{background: 'linear-gradient(180deg, rgba(30,20,14,0.92), rgba(16,10,8,0.94))', border: '1px solid rgba(212,175,55,0.55)', borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.45)', color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 42 : 46, lineHeight: 1.3, padding: '10px 34px 14px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`}}>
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
        <rect fill="rgba(10,22,34,0.92)" height={h} rx={h / 2} stroke={color} strokeWidth="3" width={w} x={x - w / 2} y={y - h / 2} />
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

/** Layered textured kitchen: tiled wall, window light, shelf jars, hanging
 *  utensils, stone counter, cabinets, floor. tone shifts per scene. */
const Kitchen: React.FC<{portrait?: boolean; frame: number; tone?: number}> = ({portrait, frame, tone = 0}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  const counterY = portrait ? 470 : 330;
  const wall = mixHex('#F2DFC4', '#BCD8DC', tone); const wallLo = mixHex('#E3C39C', '#8FB4BC', tone);
  const tile = mixHex('#EAD3AE', '#A8C8CE', tone);
  const tiles = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) {
    tiles.push(<rect fill={(r + c) % 2 ? tile : wall} height="86" key={`${r}-${c}`} opacity="0.85" rx="6"
      stroke="rgba(120,90,60,0.35)" strokeWidth="2" width="146" x={-W - 40 + c * 152 + (r % 2) * 76} y={counterY - 800 + r * 92} />);
  }
  const jars: [number, string, number][] = [[-720, '#C96F3B', 92], [-600, '#7A9E5A', 116], [-478, '#B84A4A', 84], [520, '#D8A03C', 104], [645, '#5A7E9E', 88], [758, '#8A5A7E', 112]];
  return (
    <g>
      <defs>
        <linearGradient id={`k${raw}w`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={wall} /><stop offset="1" stopColor={wallLo} />
        </linearGradient>
        <linearGradient id={`k${raw}c`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8A6A52" /><stop offset="0.12" stopColor="#6E5240" /><stop offset="1" stopColor="#4E382A" />
        </linearGradient>
        <radialGradient cx="0.5" cy="0.4" id={`k${raw}l`} r="0.8">
          <stop offset="0" stopColor="#FFF3D0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF3D0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect fill={`url(#k${raw}w)`} height={bot - top} width={W * 2 + 200} x={-W - 100} y={top} />
      {tiles}
      {/* window with daylight + plant */}
      <g transform={`translate(${portrait ? 360 : 830} ${portrait ? -800 : -470})`}>
        <rect fill="#7A5A3E" height="430" rx="18" width="360" x="-180" y="-215" />
        <rect fill="#CDEAF2" height="392" rx="10" width="322" x="-161" y="-196" />
        <rect fill="#A8D8E8" height="392" opacity="0.55" width="150" x="-161" y="-196" />
        <circle cx="86" cy="-118" fill="#FFE9A8" r="46" />
        <ellipse cx="-70" cy="-90" fill="#FFFFFF" opacity="0.85" rx="72" ry="26" />
        <ellipse cx="40" cy="-58" fill="#FFFFFF" opacity="0.7" rx="58" ry="20" />
        <path d="M-161 120 Q-60 60 40 104 Q120 140 161 108 L161 196 L-161 196 Z" fill="#7AB87A" />
        <rect fill="#7A5A3E" height="392" width="14" x="-7" y="-196" />
        <rect fill="#7A5A3E" height="14" width="322" x="-161" y="-7" />
        <path d="M-190 215 L190 215 L172 248 L-172 248 Z" fill="#8A6A4A" />
        <g transform="translate(-96 196)">
          <path d="M-34 0 L34 0 L26 44 L-26 44 Z" fill="#B85A3A" />
          {[-26, -8, 12, 28].map((lx, i) => (
            <path d={`M0 0 Q${lx} -52 ${lx * 1.7} -86`} fill="none" key={i} stroke="#4E7E3E" strokeLinecap="round" strokeWidth="7" />
          ))}
          {[-44, -14, 20, 48].map((lx, i) => <ellipse cx={lx} cy={-88 - (i % 2) * 16} fill="#5E9E4A" key={i} rx="20" ry="11" transform={`rotate(${lx} ${lx} -88)`} />)}
        </g>
      </g>
      <ellipse cx={portrait ? 260 : 560} cy={portrait ? -520 : -300} fill={`url(#k${raw}l)`} rx="720" ry="520" />
      {/* shelf + jars */}
      <g>
        <rect fill="#7A5A3E" height="22" rx="6" width={portrait ? 980 : 1760} x={portrait ? -490 : -880} y={counterY - 890} />
        <rect fill="#5E4430" height="10" width={portrait ? 980 : 1760} x={portrait ? -490 : -880} y={counterY - 868} />
        {jars.filter(([jx]) => !portrait || Math.abs(jx) < 470).map(([jx, col, jh], i) => (
          <g key={i} transform={`translate(${jx} ${counterY - 890})`}>
            <path d={`M-40 0 L-40 ${-jh + 22} Q-40 ${-jh} -16 ${-jh} L16 ${-jh} Q40 ${-jh} 40 ${-jh + 22} L40 0 Z`} fill={col} opacity="0.92" />
            <rect fill="#FFFFFF" height={jh - 30} opacity="0.22" rx="8" width="16" x="-30" y={-jh + 14} />
            <rect fill="#4E382A" height="16" rx="5" width="56" x="-28" y={-jh - 14} />
            <rect fill="#F6ECD8" height="34" rx="5" width="52" x="-26" y={-jh * 0.58} />
          </g>
        ))}
      </g>
      {/* hanging utensils */}
      <g opacity="0.9">
        <rect fill="#5E4430" height="12" rx="6" width="520" x={portrait ? -500 : -920} y={counterY - 770} />
        {[0, 1, 2, 3].map((i) => {
          const ux = (portrait ? -450 : -870) + i * 128; const sway = Math.sin(frame / 26 + i * 1.7) * 3;
          return (
            <g key={i} transform={`translate(${ux} ${counterY - 758}) rotate(${sway})`}>
              <line stroke="#8A8A8A" strokeWidth="5" x1="0" x2="0" y1="0" y2="26" />
              {i % 2 === 0 ? (
                <g><rect fill="#3A3A42" height="150" rx="10" width="17" x="-8" y="26" />
                <ellipse cx="0" cy="216" fill="#9AA4AE" rx="42" ry="52" /><ellipse cx="0" cy="210" fill="#C6CED6" rx="32" ry="42" /></g>
              ) : (
                <g><rect fill="#8A5A34" height="140" rx="9" width="16" x="-8" y="26" />
                <path d="M-30 166 L30 166 L24 252 Q0 266 -24 252 Z" fill="#C98A4E" />
                <path d="M-22 182 L22 182 M-20 208 L20 208 M-18 234 L18 234" stroke="#A96F38" strokeWidth="5" /></g>
              )}
            </g>
          );
        })}
      </g>
      {/* counter + cabinets + floor */}
      <rect fill={`url(#k${raw}c)`} height="46" width={W * 2 + 200} x={-W - 100} y={counterY} />
      <rect fill="#FFFFFF" height="7" opacity="0.28" width={W * 2 + 200} x={-W - 100} y={counterY} />
      {Array.from({length: portrait ? 4 : 7}, (_, i) => {
        const cx = -W + 30 + i * ((W * 2 - 60) / (portrait ? 4 : 7));
        const cw = (W * 2 - 60) / (portrait ? 4 : 7) - 22;
        return (
          <g key={i}>
            <rect fill={mixHex('#5E7E72', '#3E5E6E', tone)} height={portrait ? 430 : 250} rx="14" stroke="rgba(0,0,0,0.3)" strokeWidth="3" width={cw} x={cx} y={counterY + 62} />
            <rect fill="none" height={portrait ? 368 : 190} rx="10" stroke="rgba(255,255,255,0.22)" strokeWidth="4" width={cw - 36} x={cx + 18} y={counterY + 92} />
            <rect fill="#D8B25C" height="13" rx="6" width="74" x={cx + cw / 2 - 37} y={counterY + 80} />
          </g>
        );
      })}
      <rect fill={mixHex('#9A7A5E', '#6E7E84', tone)} height={bot - counterY - (portrait ? 512 : 330)} width={W * 2 + 200} x={-W - 100} y={counterY + (portrait ? 512 : 330)} />
      {Array.from({length: 10}, (_, i) => (
        <line key={i} opacity="0.3" stroke="#4E382A" strokeWidth="4"
          x1={-W + i * (W * 2 / 9)} x2={-W - 160 + i * (W * 2 / 9 + 36)} y1={counterY + (portrait ? 512 : 330)} y2={bot} />
      ))}
    </g>
  );
};

/** Gas stove top with animated flame ring. Origin at burner centre. */
const Stove: React.FC<{frame: number; flame?: number; w?: number}> = ({frame, flame = 1, w = 560}) => (
  <g>
    <ellipse cx="0" cy="26" fill="#14181E" opacity="0.4" rx={w * 0.52} ry="30" />
    <rect fill="#2A3038" height="42" rx="14" width={w} x={-w / 2} y="-8" />
    <rect fill="#3E4652" height="12" rx="6" width={w} x={-w / 2} y="-8" />
    <ellipse cx="0" cy="-10" fill="#1A1E24" rx={w * 0.34} ry="26" />
    {flame > 0.02 ? Array.from({length: 18}, (_, i) => {
      const a = (i / 18) * Math.PI * 2; const fx = Math.cos(a) * w * 0.27; const fy = -12 + Math.sin(a) * 17;
      const fh = (34 + rnd(i * 3 + Math.floor(frame / 4)) * 26) * flame;
      return <path d={`M${fx - 13} ${fy} Q${fx} ${fy - fh} ${fx + 13} ${fy} Q${fx} ${fy + 8} ${fx - 13} ${fy} Z`}
        fill={i % 3 ? '#3E8FE0' : '#7AC2F2'} key={i} opacity="0.92" />;
    }) : null}
    {flame > 0.02 ? <ellipse cx="0" cy="-16" fill="#BFE2FA" opacity={0.5 * flame} rx={w * 0.2} ry="13" /> : null}
    {[-0.3, -0.1, 0.1, 0.3].map((fx, i) => (
      <rect fill="#14181E" height="15" rx="6" key={i} width={w * 0.16} x={fx * w - w * 0.08} y="-30" />
    ))}
    <circle cx={-w * 0.4} cy="16" fill="#C62828" r="13" /><circle cx={w * 0.4} cy="16" fill="#4A5560" r="13" />
  </g>
);

/** Rising steam wisps. Origin at source, height h. */
const Steam: React.FC<{frame: number; h?: number; n?: number; spread?: number; opacity?: number; drift?: number}> =
  ({frame, h = 320, n = 7, spread = 150, opacity = 0.75, drift = 30}) => (
    <g opacity={opacity}>
      {Array.from({length: n}, (_, i) => {
        const ph = ((frame * (0.011 + rnd(i) * 0.008) + rnd(i * 7)) % 1);
        const x = (rnd(i * 13) - 0.5) * spread + Math.sin(ph * 9 + i * 2.4) * 26 + drift * ph;
        const y = -ph * h; const r = 22 + ph * 64;
        return <ellipse cx={x} cy={y} fill="#E6EFF3" key={i} opacity={Math.sin(ph * Math.PI) * 0.72} stroke="rgba(130,165,185,0.4)" strokeWidth="3" rx={r} ry={r * 0.72} />;
      })}
    </g>
  );

/** Meat chunks (origin centre of chunk). */
const Meat: React.FC<{x: number; y: number; s?: number; soft?: number; seed?: number}> = ({x, y, s = 1, soft = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${seed * 37 % 40 - 20})`}>
    <path d="M-58 -34 Q-66 22 -34 46 Q14 66 52 38 Q74 2 52 -36 Q12 -62 -30 -52 Q-54 -48 -58 -34 Z"
      fill={mixHex('#A83E3E', '#7E4A34', soft)} />
    <path d="M-58 -34 Q-30 -56 18 -52 Q-6 -30 -34 -8 Q-56 -20 -58 -34 Z" fill="#FFFFFF" opacity="0.2" />
    <path d="M-36 30 Q-6 8 34 22 M-28 -18 Q4 -34 36 -16" fill="none" opacity="0.55"
      stroke={mixHex('#E8A8A0', '#C98A6A', soft)} strokeLinecap="round" strokeWidth="9" />
    <ellipse cx="8" cy="2" fill="#F2E4D8" opacity="0.85" rx="15" ry="10" transform="rotate(-18 8 2)" />
    {soft > 0.4 ? <path d="M-40 44 Q0 62 44 40" fill="none" opacity={soft} stroke="#5E3424" strokeLinecap="round" strokeWidth="6" /> : null}
  </g>
);

/** Open cooking pot with boiling water + meat. Origin at base centre. */
const OpenPot: React.FC<{frame: number; boil?: number; meat?: number; w?: number}> = ({frame, boil = 0.7, meat = 3, w = 520}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const h = w * 0.72;
  return (
    <g>
      <defs>
        <linearGradient id={`p${raw}s`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8A949E" /><stop offset="0.22" stopColor="#E8EEF2" /><stop offset="0.5" stopColor="#B8C2CA" />
          <stop offset="0.78" stopColor="#F2F6F8" /><stop offset="1" stopColor="#78828C" />
        </linearGradient>
        <radialGradient cx="0.42" cy="0.4" id={`p${raw}w`} r="0.85">
          <stop offset="0" stopColor="#BFE4F2" /><stop offset="0.7" stopColor="#6EB4D8" /><stop offset="1" stopColor="#3E82AC" />
        </radialGradient>
      </defs>
      <ellipse cx="10" cy="8" fill="#14181E" opacity="0.38" rx={w * 0.52} ry="26" />
      <path d={`M${-w / 2} ${-h} L${-w * 0.44} -26 Q${-w * 0.42} 0 ${-w * 0.34} 0 L${w * 0.34} 0 Q${w * 0.42} 0 ${w * 0.44} -26 L${w / 2} ${-h} Z`} fill={`url(#p${raw}s)`} />
      <path d={`M${w * 0.3} ${-h} L${w * 0.44} -26 Q${w * 0.42} 0 ${w * 0.34} 0 L${w * 0.2} 0 Z`} fill="#3E4A54" opacity="0.28" />
      <rect fill="#FFFFFF" height={h - 70} opacity="0.35" rx="16" width="34" x={-w * 0.36} y={-h + 36} />
      {[-0.28, 0, 0.28].map((fx, i) => (
        <line key={i} opacity="0.25" stroke="#5E6A74" strokeWidth="4" x1={fx * w} x2={fx * w * 0.9} y1={-h + 60} y2="-52" />
      ))}
      <path d={`M${-w / 2 - 6} ${-h + 26} Q${-w / 2 - 92} ${-h + 6} ${-w / 2 - 84} ${-h + 86} Q${-w / 2 - 76} ${-h + 128} ${-w * 0.46} ${-h + 116}`}
        fill="none" stroke="#2E343C" strokeLinecap="round" strokeWidth="26" />
      <path d={`M${w / 2 + 6} ${-h + 26} Q${w / 2 + 92} ${-h + 6} ${w / 2 + 84} ${-h + 86} Q${w / 2 + 76} ${-h + 128} ${w * 0.46} ${-h + 116}`}
        fill="none" stroke="#2E343C" strokeLinecap="round" strokeWidth="26" />
      <ellipse cx="0" cy={-h} fill="#5E6A74" rx={w / 2 + 8} ry={w * 0.085} />
      <ellipse cx="0" cy={-h - 4} fill={`url(#p${raw}w)`} rx={w / 2 - 14} ry={w * 0.072} />
      {Array.from({length: Math.round(16 * boil)}, (_, i) => {
        const ph = ((frame * 0.03 * (0.6 + rnd(i)) + rnd(i * 5)) % 1);
        const bx = (rnd(i * 11) - 0.5) * w * 0.82; const by = -h - 6 - Math.sin(ph * Math.PI) * (10 + boil * 26);
        return <circle cx={bx} cy={by} fill="#EAF6FC" key={i} opacity={0.55 + ph * 0.4} r={5 + rnd(i * 3) * 11 * boil} stroke="#FFFFFF" strokeWidth="2" />;
      })}
      {Array.from({length: meat}, (_, i) => (
        <Meat key={i} s={0.92} seed={i + 1} x={(i - (meat - 1) / 2) * w * 0.27} y={-h - 16 + Math.sin(frame / 9 + i * 2.2) * 5 * boil} />
      ))}
      <ellipse cx="0" cy={-h} fill="none" rx={w / 2 + 8} ry={w * 0.085} stroke="#E8EEF2" strokeWidth="7" />
    </g>
  );
};

/** Pressure cooker. Origin at base centre. cutaway shows interior;
 *  whistleJet 0..1 steam release; shake adds vibration. */
const Cooker: React.FC<{frame: number; w?: number; cutaway?: number; whistleJet?: number; pressure?: number; lidLift?: number}> =
  ({frame, w = 540, cutaway = 0, whistleJet = 0, pressure = 0.5, lidLift = 0}) => {
    const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const h = w * 0.78; const lidY = -h - lidLift * 90;
    const shake = pressure > 0.75 ? Math.sin(frame * 2.6) * 2.4 * (pressure - 0.75) * 4 : 0;
    return (
      <g transform={`translate(${shake} 0)`}>
        <defs>
          <linearGradient id={`c${raw}s`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#7E8892" /><stop offset="0.2" stopColor="#EDF2F5" /><stop offset="0.48" stopColor="#AEB9C2" />
            <stop offset="0.76" stopColor="#F6FAFC" /><stop offset="1" stopColor="#6E7882" />
          </linearGradient>
          <linearGradient id={`c${raw}l`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#6E7882" /><stop offset="0.3" stopColor="#DDE6EC" /><stop offset="0.62" stopColor="#9AA6B0" /><stop offset="1" stopColor="#5E6872" />
          </linearGradient>
          <radialGradient cx="0.45" cy="0.35" id={`c${raw}i`} r="0.9">
            <stop offset="0" stopColor="#FFE2B8" /><stop offset="0.6" stopColor="#E8A85E" /><stop offset="1" stopColor="#9E5A2E" />
          </radialGradient>
        </defs>
        <ellipse cx="12" cy="10" fill="#14181E" opacity="0.4" rx={w * 0.54} ry="28" />
        {/* side handles */}
        <path d={`M${-w * 0.46} ${-h + 96} Q${-w * 0.72} ${-h + 116} ${-w * 0.68} ${-h + 196} Q${-w * 0.64} ${-h + 240} ${-w * 0.44} ${-h + 226}`}
          fill="none" stroke="#22262E" strokeLinecap="round" strokeWidth="34" />
        <path d={`M${w * 0.46} ${-h + 96} Q${w * 0.72} ${-h + 116} ${w * 0.68} ${-h + 196} Q${w * 0.64} ${-h + 240} ${w * 0.44} ${-h + 226}`}
          fill="none" stroke="#22262E" strokeLinecap="round" strokeWidth="34" />
        {/* body */}
        <path d={`M${-w / 2} ${-h + 40} Q${-w / 2} ${-h} ${-w * 0.4} ${-h} L${w * 0.4} ${-h} Q${w / 2} ${-h} ${w / 2} ${-h + 40} L${w * 0.45} -30 Q${w * 0.43} 0 ${w * 0.34} 0 L${-w * 0.34} 0 Q${-w * 0.43} 0 ${-w * 0.45} -30 Z`}
          fill={`url(#c${raw}s)`} />
        {cutaway > 0.02 ? (
          <g opacity={cutaway}>
            <path d={`M${-w * 0.4} ${-h + 34} L${w * 0.4} ${-h + 34} L${w * 0.37} -34 Q0 -14 ${-w * 0.37} -34 Z`} fill={`url(#c${raw}i)`} />
            <path d={`M${-w * 0.4} ${-h * 0.42} Q0 ${-h * 0.42 - 26} ${w * 0.4} ${-h * 0.42} L${w * 0.37} -34 Q0 -14 ${-w * 0.37} -34 Z`} fill="#C97E3E" opacity="0.9" />
            {Array.from({length: 14}, (_, i) => {
              const ph = ((frame * 0.035 * (0.5 + pressure) + rnd(i * 3)) % 1);
              return <circle cx={(rnd(i * 9) - 0.5) * w * 0.66} cy={-30 - ph * h * 0.34} fill="#FFF3DC" key={i}
                opacity={0.85 - ph * 0.4} r={5 + rnd(i) * 10} />;
            })}
            <Meat s={1.05} seed={2} soft={0.5} x={-w * 0.17} y={-h * 0.3} />
            <Meat s={0.95} seed={5} soft={0.5} x={w * 0.16} y={-h * 0.26} />
            {Array.from({length: 6}, (_, i) => {
              const ax = (i - 2.5) * w * 0.13; const bounce = Math.abs(Math.sin(frame / 7 + i * 1.9)) * 26 * pressure;
              return (
                <g key={i} opacity={0.55 + pressure * 0.45} transform={`translate(${ax} ${-h + 92 + bounce})`}>
                  <path d="M0 34 L0 -16" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="9" />
                  <polygon fill="#FFFFFF" points="-15,-12 15,-12 0,-38" />
                </g>
              );
            })}
            <path d={`M${-w * 0.4} ${-h + 34} L${w * 0.4} ${-h + 34} L${w * 0.37} -34 Q0 -14 ${-w * 0.37} -34 Z`}
              fill="none" stroke="#F6C94E" strokeDasharray="14 10" strokeWidth="6" />
          </g>
        ) : (
          <g>
            <rect fill="#FFFFFF" height={h - 130} opacity="0.4" rx="18" width="40" x={-w * 0.37} y={-h + 70} />
            <path d={`M${w * 0.31} ${-h + 30} L${w * 0.45} -30 Q${w * 0.43} 0 ${w * 0.34} 0 L${w * 0.2} 0 Z`} fill="#3E4A54" opacity="0.26" />
            <rect fill="#B84A3A" height="58" rx="12" width="168" x="-84" y={-h * 0.52} />
            <rect fill="#F6ECD8" height="8" rx="4" width="128" x="-64" y={-h * 0.52 + 16} />
            <rect fill="#F6ECD8" height="8" rx="4" opacity="0.7" width="92" x="-46" y={-h * 0.52 + 34} />
            {[-0.3, 0.3].map((fx, i) => <circle cx={fx * w} cy={-h + 66} fill="#5E6872" key={i} r="11" />)}
          </g>
        )}
        {/* gasket seal line */}
        <rect fill="#2E343C" height="17" rx="8" width={w * 0.94} x={-w * 0.47} y={lidY + 26} />
        <rect fill="#E85E3A" height="6" opacity={0.35 + pressure * 0.65} rx="3" width={w * 0.94} x={-w * 0.47} y={lidY + 31} />
        {/* lid dome */}
        <path d={`M${-w * 0.47} ${lidY + 30} Q${-w * 0.45} ${lidY - 66} ${-w * 0.24} ${lidY - 92} Q0 ${lidY - 112} ${w * 0.24} ${lidY - 92} Q${w * 0.45} ${lidY - 66} ${w * 0.47} ${lidY + 30} Z`}
          fill={`url(#c${raw}l)`} />
        <path d={`M${-w * 0.36} ${lidY - 34} Q${-w * 0.2} ${lidY - 84} ${w * 0.08} ${lidY - 92}`} fill="none" opacity="0.65"
          stroke="#FFFFFF" strokeLinecap="round" strokeWidth="17" />
        {/* top handle */}
        <path d={`M${-w * 0.2} ${lidY - 88} Q0 ${lidY - 168} ${w * 0.2} ${lidY - 88}`} fill="none" stroke="#22262E" strokeLinecap="round" strokeWidth="30" />
        {/* whistle weight */}
        <g transform={`translate(${w * 0.27} ${lidY - 84})`}>
          <rect fill="#3E4652" height="30" rx="7" width="26" x="-13" y="-26" />
          <path d="M-30 4 L30 4 L22 -40 Q0 -54 -22 -40 Z" fill="#22262E" />
          <ellipse cx="-9" cy="-30" fill="#FFFFFF" opacity="0.35" rx="8" ry="14" />
          {whistleJet > 0.02 ? (
            <g opacity={whistleJet}>
              {Array.from({length: 12}, (_, i) => {
                const ph = ((frame * 0.05 + rnd(i * 4)) % 1);
                return <ellipse cx={ph * 190 + Math.sin(ph * 8 + i) * 18} cy={-52 - ph * 300} fill="#FFFFFF" key={i}
                  opacity={(1 - ph) * 0.85} rx={20 + ph * 92} ry={15 + ph * 64} stroke="rgba(130,165,185,0.45)" strokeWidth="3" />;
              })}
              <path d="M0 -48 Q60 -190 150 -300" fill="none" opacity="0.75" stroke="#D7E6EE" strokeLinecap="round" strokeWidth="30" />
            </g>
          ) : null}
        </g>
        {/* safety valve */}
        <g transform={`translate(${-w * 0.27} ${lidY - 80})`}>
          <rect fill="#8A6A2E" height="34" rx="8" width="30" x="-15" y="-30" />
          <circle cx="0" cy="-40" fill="#C62828" r="17" />
          <circle cx="-5" cy="-46" fill="#FFFFFF" opacity="0.6" r="5" />
        </g>
      </g>
    );
  };

/** Thermometer, origin at bulb centre, value in °C (0-130 scale). */
const Thermometer: React.FC<{value: number; font: string; h?: number}> = ({value, font, h = 460}) => {
  const frac = Math.min(1, value / 130); const tubeTop = -h; const fillY = -30 - frac * (h - 70);
  return (
    <g>
      <rect fill="rgba(240,248,252,0.92)" height={h + 56} rx="46" stroke="#5E7E8E" strokeWidth="6" width="92" x="-46" y={tubeTop - 34} />
      <rect fill="#E8F2F6" height={h - 40} rx="17" width="34" x="-17" y={tubeTop} />
      <rect fill={value > 105 ? '#E83A2E' : '#F2762E'} height={-30 - fillY} rx="15" width="30" x="-15" y={fillY} />
      <circle cx="0" cy="0" fill={value > 105 ? '#E83A2E' : '#F2762E'} r="44" stroke="#5E7E8E" strokeWidth="6" />
      <ellipse cx="-15" cy="-16" fill="#FFFFFF" opacity="0.55" rx="13" ry="19" />
      {[0, 50, 100, 120].map((tv) => {
        const ty = -30 - (tv / 130) * (h - 70);
        return (
          <g key={tv}>
            <line stroke="#33505E" strokeWidth={tv >= 100 ? 6 : 4} x1="20" x2={tv >= 100 ? 62 : 48} y1={ty} y2={ty} />
            <text fill={tv >= 100 ? '#C62828' : '#33505E'} fontFamily={font} fontSize={tv >= 100 ? 44 : 34} textAnchor="start" x="70" y={ty + 14}>
              {tv === 0 ? '০°' : tv === 50 ? '৫০°' : tv === 100 ? '১০০°' : '১২০°'}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Wall clock, origin centre. minutes = hand position, spin = extra rotation. */
const Clock: React.FC<{r?: number; minutes: number; color?: string}> = ({r = 130, minutes, color = '#2E7DE0'}) => {
  const ma = ((minutes % 60) / 60) * Math.PI * 2 - Math.PI / 2;
  const ha = (((minutes / 60) % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return (
    <g>
      <circle cx="6" cy="10" fill="#14181E" opacity="0.3" r={r} />
      <circle cx="0" cy="0" fill="#FFF8EC" r={r} stroke={color} strokeWidth="17" />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} stroke="#33505E" strokeLinecap="round" strokeWidth={i % 3 ? 5 : 9}
          x1={Math.cos(a) * r * 0.8} x2={Math.cos(a) * r * 0.92} y1={Math.sin(a) * r * 0.8} y2={Math.sin(a) * r * 0.92} />;
      })}
      <line stroke="#22303A" strokeLinecap="round" strokeWidth="15" x1="0" x2={Math.cos(ha) * r * 0.52} y1="0" y2={Math.sin(ha) * r * 0.52} />
      <line stroke={color} strokeLinecap="round" strokeWidth="10" x1="0" x2={Math.cos(ma) * r * 0.78} y1="0" y2={Math.sin(ma) * r * 0.78} />
      <circle cx="0" cy="0" fill="#C62828" r="13" />
    </g>
  );
};

/** Pressure gauge dial, origin centre, p 0..1. */
const Gauge: React.FC<{p: number; font: string; r?: number}> = ({p, font, r = 190}) => {
  const ang = Math.PI * (0.85 + p * 1.3); // sweep
  const arc = (a0: number, a1: number, col: string, wdt: number) => {
    const pts = Array.from({length: 25}, (_, i) => {
      const a = a0 + (a1 - a0) * (i / 24);
      return `${Math.cos(a) * r * 0.78},${Math.sin(a) * r * 0.78}`;
    }).join(' ');
    return <polyline fill="none" points={pts} stroke={col} strokeLinecap="round" strokeWidth={wdt} />;
  };
  return (
    <g>
      <circle cx="8" cy="12" fill="#14181E" opacity="0.32" r={r} />
      <circle cx="0" cy="0" fill="#FFF8EC" r={r} stroke="#33505E" strokeWidth="16" />
      {arc(Math.PI * 0.85, Math.PI * 1.55, '#7AB87A', 30)}
      {arc(Math.PI * 1.55, Math.PI * 1.92, '#F2B03E', 30)}
      {arc(Math.PI * 1.92, Math.PI * 2.15, '#E83A2E', 30)}
      {Array.from({length: 11}, (_, i) => {
        const a = Math.PI * (0.85 + (i / 10) * 1.3);
        return <line key={i} stroke="#22303A" strokeLinecap="round" strokeWidth={i % 5 ? 5 : 9}
          x1={Math.cos(a) * r * 0.6} x2={Math.cos(a) * r * 0.7} y1={Math.sin(a) * r * 0.6} y2={Math.sin(a) * r * 0.7} />;
      })}
      <line stroke="#C62828" strokeLinecap="round" strokeWidth="13" x1={Math.cos(ang + Math.PI) * r * 0.16}
        x2={Math.cos(ang) * r * 0.66} y1={Math.sin(ang + Math.PI) * r * 0.16} y2={Math.sin(ang) * r * 0.66} />
      <circle cx="0" cy="0" fill="#22303A" r="20" /><circle cx="-6" cy="-6" fill="#FFFFFF" opacity="0.5" r="6" />
      <text fill="#33505E" fontFamily={font} fontSize="40" textAnchor="middle" x="0" y={r * 0.52}>প্রেশার</text>
    </g>
  );
};

/** Foreground drifting steam motes for parallax. */
const Motes: React.FC<{frame: number; portrait?: boolean}> = ({frame, portrait}) => (
  <Svg>
    {Array.from({length: 22}, (_, i) => {
      const x = (rnd(i * 3) - 0.5) * (portrait ? 1150 : 2050) + Math.sin(frame / 40 + i * 2) * 30;
      const y = (rnd(i * 7) - 0.5) * (portrait ? 1750 : 950) - ((frame * (0.25 + rnd(i) * 0.4) + i * 90) % 260) + 130;
      return <circle cx={x} cy={y} fill="#FFFFFF" key={i} opacity={0.05 + rnd(i * 5) * 0.1} r={9 + rnd(i * 11) * 26} />;
    })}
  </Svg>
);

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};
const CY = (portrait?: boolean) => (portrait ? 350 : 245); // hero base (counter) world y
const BY = (portrait?: boolean) => (portrait ? 640 : 420); // boy feet

const Shell: React.FC<{portrait?: boolean; frame: number; opacity: number; tone?: number; bg: string; children: React.ReactNode}> =
  ({portrait, frame, opacity, tone = 0, bg, children}) => (
    <>
      <Bg background={bg} opacity={opacity} />
      <Layer z={350}><Svg><Kitchen frame={frame} portrait={portrait} tone={tone} /></Svg></Layer>
      {children}
      <Layer blur z={-220}><Motes frame={frame} portrait={portrait} /></Layer>
    </>
  );

/* S1a hook: open pot, meat, 1-hour clock */
const Scene0: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -40 : -230; const boil = 0.35 + p * 0.5;
  return (
    <Shell bg="linear-gradient(180deg,#F6E3C4,#E8C898)" frame={frame} opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={0.9} frame={frame} w={portrait ? 600 : 640} />
          <g transform="translate(0 -34)"><OpenPot boil={boil} frame={frame} w={portrait ? 500 : 540} /></g>
          <g transform={`translate(0 ${portrait ? -520 : -500})`}><Steam drift={46} frame={frame} h={300} n={8} opacity={0.8} spread={260} /></g>
        </g>
        <g transform={`translate(${portrait ? 330 : 400} ${portrait ? -560 : -240}) scale(${portrait ? 1.05 : 1})`}>
          <Clock color="#B84A3A" minutes={p * 60} r={128} />
        </g>
        <Pill color="#B84A3A" font={font} fontSize={46} text="১ ঘণ্টা!" x={portrait ? 330 : 400} y={portrait ? -360 : -60} />
        <g transform={`translate(${portrait ? 320 : 640} ${BY(portrait)}) scale(${portrait ? 1.02 : 0.92})`}>
          <Boy frame={frame} pose="think" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx, y: CY(portrait) - 430, z: 0}} color="#F2B03E" dx={portrait ? -230 : -340} dy={230}
        fontFamily={font} fontSize={36} progress={prog(frame, 26, 22)}>খোলা পাত্রে মাংস</Callout>
    </Shell>
  );
};

/* S1b hook payoff: pressure cooker, 15-min clock, boy wonder */
const Scene1: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -30 : -210; const jet = p > 0.55 ? Math.min(1, (p - 0.55) * 4) : 0;
  return (
    <Shell bg="linear-gradient(180deg,#F2D8B8,#DFB184)" frame={frame} opacity={opacity} portrait={portrait} tone={0.25}>
      <Layer blur z={0}><Svg>
        <ellipse cx={hx} cy={CY(portrait) - 300} fill="#FFE9A8" opacity={0.35 + Math.sin(frame / 8) * 0.08} rx="430" ry="360" />
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1} frame={frame} w={portrait ? 620 : 660} />
          <g transform="translate(0 -34)"><Cooker frame={frame} pressure={0.55 + p * 0.4} w={portrait ? 520 : 560} whistleJet={jet} /></g>
        </g>
        <g transform={`translate(${portrait ? 320 : 370} ${portrait ? -560 : -240})`}>
          <Clock color="#2E9E5A" minutes={15 + p * 45} r={128} />
        </g>
        <Pill color="#2E9E5A" font={font} fontSize={46} text="মাত্র ১৫ মিনিট!" x={portrait ? 310 : 370} y={portrait ? -360 : -60} />
        <g transform={`translate(${portrait ? 320 : 660} ${BY(portrait)}) scale(${portrait ? 1.02 : 0.92})`}>
          <Boy frame={frame} pose="wonder" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx + 150, y: CY(portrait) - 560, z: 0}} color="#7AC2F2" dx={portrait ? -250 : -360} dy={230}
        fontFamily={font} fontSize={36} progress={prog(frame, SCENE_START[1] * 30 + 20, 22)}>প্রেশার কুকার</Callout>
    </Shell>
  );
};

/* S2 চলুন science: boy point at glowing cooker + atom sparkles */
const Scene2: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? 60 : 300;
  return (
    <Shell bg="linear-gradient(180deg,#D8E8E4,#B8D4CC)" frame={frame} opacity={opacity} portrait={portrait} tone={0.7}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={0.8} frame={frame} w={600} />
          <g transform="translate(0 -34)"><Cooker cutaway={easeIO(p)} frame={frame} pressure={0.6} w={portrait ? 500 : 540} /></g>
        </g>
        {Array.from({length: 14}, (_, i) => {
          const a = frame / 22 + i * 2.4; const rr = 330 + Math.sin(frame / 13 + i) * 36;
          return <circle cx={hx + Math.cos(a) * rr} cy={CY(portrait) - 330 + Math.sin(a) * rr * 0.72} fill="#F6C94E" key={i}
            opacity={0.5 + Math.sin(frame / 6 + i * 2) * 0.4} r={7 + rnd(i) * 8} />;
        })}
        <g transform={`translate(${portrait ? -300 : -620} ${BY(portrait)}) scale(${portrait ? 1.05 : 0.98})`}>
          <Boy frame={frame} pose="point" />
        </g>
        <Pill color="#F6C94E" font={font} fontSize={48} opacity={easeIO(p * 1.6)} text="এর পেছনের সায়েন্স" x={portrait ? 0 : 60} y={portrait ? -615 : -430} />
      </Svg></Layer>
    </Shell>
  );
};

/* S3a open pot heating */
const Scene3: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? 0 : -160;
  return (
    <Shell bg="linear-gradient(180deg,#F6E3C4,#E8C898)" frame={frame} opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={0.55 + p * 0.55} frame={frame} w={portrait ? 640 : 700} />
          <g transform="translate(0 -34)"><OpenPot boil={0.25 + p * 0.75} frame={frame} meat={0} w={portrait ? 540 : 600} /></g>
          <g transform="translate(0 -470)"><Steam drift={30} frame={frame} h={280} n={6} opacity={0.35 + p * 0.5} spread={300} /></g>
        </g>
        <g transform={`translate(${portrait ? 320 : 620} ${BY(portrait)}) scale(${portrait ? 0.95 : 0.9})`}>
          <Boy frame={frame} pose="open" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx, y: CY(portrait) - 420, z: 0}} color="#7AC2F2" dx={portrait ? -240 : -400} dy={-110}
        fontFamily={font} fontSize={36} progress={prog(frame, SCENE_START[3] * 30 + 18, 22)}>খোলা পাত্রে জল ফোটে</Callout>
    </Shell>
  );
};

/* S3b thermometer hits 100 */
const Scene4: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -150 : -330; const val = 62 + easeIO(Math.min(1, p * 1.25)) * 38;
  return (
    <Shell bg="linear-gradient(180deg,#F2DCC0,#E2BC90)" frame={frame} opacity={opacity} portrait={portrait} tone={0.15}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1} frame={frame} w={portrait ? 560 : 620} />
          <g transform="translate(0 -34)"><OpenPot boil={1} frame={frame} meat={2} w={portrait ? 480 : 530} /></g>
          <g transform="translate(0 -450)"><Steam drift={40} frame={frame} h={320} n={9} opacity={0.9} spread={280} /></g>
        </g>
        <g transform={`translate(${portrait ? 265 : 430} ${portrait ? 60 : 130}) scale(${portrait ? 1.05 : 1})`}>
          <Thermometer font={font} h={portrait ? 560 : 500} value={val} />
        </g>
        <Pill color="#E83A2E" font={font} fontSize={50} opacity={easeIO((p - 0.45) * 3)} text="১০০° সেলসিয়াস"
          x={portrait ? 250 : 420} y={portrait ? -640 : -425} />
      </Svg></Layer>
    </Shell>
  );
};

/* S4 steam escapes, temp capped */
const Scene5: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -60 : -260;
  return (
    <Shell bg="linear-gradient(180deg,#E4E4DC,#C4CFC8)" frame={frame} opacity={opacity} portrait={portrait} tone={0.55}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1.1} frame={frame} w={portrait ? 600 : 660} />
          <g transform="translate(0 -34)"><OpenPot boil={1} frame={frame} meat={2} w={portrait ? 510 : 560} /></g>
          <g transform="translate(0 -460)"><Steam drift={150} frame={frame} h={430} n={11} opacity={0.95} spread={300} /></g>
        </g>
        {/* heat arrows escaping up */}
        {[0, 1, 2].map((i) => {
          const ph = ((frame * 0.014 + i * 0.33) % 1);
          return (
            <g key={i} opacity={Math.sin(ph * Math.PI)} transform={`translate(${hx - 170 + i * 170 + ph * 120} ${CY(portrait) - 520 - ph * 300})`}>
              <path d="M0 44 Q-16 8 0 -30 Q16 8 0 44 Z" fill="#F2762E" />
              <path d="M0 30 Q-8 6 0 -14 Q8 6 0 30 Z" fill="#FFC94D" />
            </g>
          );
        })}
        <g transform={`translate(${portrait ? 265 : 560} ${portrait ? 40 : 120})`}>
          <Thermometer font={font} h={portrait ? 520 : 470} value={100} />
        </g>
        <Pill color="#F2762E" font={font} fontSize={44} text="এর বেশি গরম হয় না" x={portrait ? 60 : 180} y={portrait ? -700 : -425} />
      </Svg></Layer>
      <Callout anchor={{x: hx + 120, y: CY(portrait) - 560, z: 0}} color="#BFE2FA" dx={portrait ? -230 : -360} dy={-60}
        fontFamily={font} fontSize={36} progress={prog(frame, SCENE_START[5] * 30 + 30, 22)}>তাপ বাষ্প হয়ে উড়ে যায়</Callout>
    </Shell>
  );
};

/* S5 slow cooking, waiting boy */
const Scene6: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -120 : -380;
  return (
    <Shell bg="linear-gradient(180deg,#E8DCC8,#D0BCA0)" frame={frame} opacity={opacity} portrait={portrait} tone={0.3}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={0.75} frame={frame} w={portrait ? 540 : 580} />
          <g transform="translate(0 -34)"><OpenPot boil={0.55} frame={frame} meat={3} w={portrait ? 460 : 500} /></g>
          <g transform="translate(0 -420)"><Steam drift={26} frame={frame} h={260} n={6} opacity={0.65} spread={240} /></g>
        </g>
        <g transform={`translate(${portrait ? 300 : 210} ${portrait ? -520 : -300})`}>
          <Clock color="#8A7A6A" minutes={8 + p * 7} r={118} />
        </g>
        <Pill color="#B84A3A" font={font} fontSize={44} text="সময় বেশি লাগে" x={portrait ? 300 : 210} y={portrait ? -330 : -110} />
        <g transform={`translate(${portrait ? 320 : 620} ${BY(portrait)}) scale(${portrait ? 1 : 0.95})`}>
          <Boy frame={frame} pose="think" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S6 airtight lid close-up */
const Scene7: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? 0 : -120; const lift = Math.max(0, 1 - easeIO(p * 1.8));
  return (
    <Shell bg="linear-gradient(180deg,#DCE8E2,#B4CCC4)" frame={frame} opacity={opacity} portrait={portrait} tone={0.75}>
      <Layer blur z={0}><Svg>
        <ellipse cx={hx} cy={CY(portrait) - 340} fill="#BFE2FA" opacity="0.3" rx="470" ry="390" />
        <g transform={`translate(${hx} ${CY(portrait) + 30}) scale(${portrait ? 1.12 : 1.18})`}>
          <Stove flame={0.7} frame={frame} w={640} />
          <g transform="translate(0 -34)"><Cooker frame={frame} lidLift={lift} pressure={0.3 + p * 0.3} w={560} /></g>
        </g>
        {p > 0.5 ? [0, 1].map((i) => (
          <g key={i} opacity={easeIO((p - 0.5) * 3)} transform={`translate(${hx + (i ? 340 : -340)} ${CY(portrait) - 470}) scale(1.15)`}>
            <rect fill="#F6C94E" height="72" rx="14" stroke="#8A6A2E" strokeWidth="6" width="84" x="-42" y="-6" />
            <path d="M-28 -6 L-28 -34 Q-28 -72 0 -72 Q28 -72 28 -34 L28 -6" fill="none" stroke="#8A6A2E" strokeWidth="13" />
            <circle cx="0" cy="24" fill="#5E4430" r="12" /><rect fill="#5E4430" height="24" width="11" x="-5" y="24" />
          </g>
        )) : null}
        <g transform={`translate(${portrait ? 262 : 640} ${BY(portrait)}) scale(${portrait ? 0.92 : 0.9})`}>
          <Boy frame={frame} pose="point" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx, y: CY(portrait) - 500, z: 0}} color="#2E9E5A" dx={portrait ? -220 : -420} dy={-120}
        fontFamily={font} fontSize={38} progress={prog(frame, SCENE_START[7] * 30 + 46, 22)}>ঢাকনা একদম এয়ারটাইট</Callout>
    </Shell>
  );
};

/* S7 steam trapped cutaway */
const Scene8: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -30 : -220;
  return (
    <Shell bg="linear-gradient(180deg,#F0DCC0,#E0B890)" frame={frame} opacity={opacity} portrait={portrait} tone={0.2}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1} frame={frame} w={portrait ? 620 : 680} />
          <g transform="translate(0 -34)"><Cooker cutaway={1} frame={frame} pressure={0.45 + p * 0.4} w={portrait ? 540 : 600} /></g>
        </g>
        {/* blocked exit marks at lid */}
        {[-190, 190].map((dx, i) => (
          <g key={i} opacity={easeIO((p - 0.35) * 3)} transform={`translate(${hx + dx} ${CY(portrait) - 640})`}>
            <circle cx="0" cy="0" fill="rgba(198,40,40,0.92)" r="42" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="13" />
          </g>
        ))}
        <g transform={`translate(${portrait ? 320 : 620} ${BY(portrait)}) scale(${portrait ? 0.95 : 0.92})`}>
          <Boy frame={frame} pose="shield" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx, y: CY(portrait) - 330, z: 0}} color="#F2B03E" dx={portrait ? -230 : -410} dy={-40}
        fontFamily={font} fontSize={36} progress={prog(frame, SCENE_START[8] * 30 + 24, 22)}>বাষ্প বেরোতে পারে না</Callout>
    </Shell>
  );
};

/* S8 pressure gauge rising */
const Scene9: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -170 : -430; const pr = 0.25 + easeIO(p) * 0.68;
  return (
    <Shell bg="linear-gradient(180deg,#F2D4B4,#DEA878)" frame={frame} opacity={opacity} portrait={portrait} tone={0.1}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1.05} frame={frame} w={portrait ? 500 : 560} />
          <g transform="translate(0 -34)"><Cooker frame={frame} pressure={pr} w={portrait ? 440 : 490} /></g>
        </g>
        <g transform={`translate(${portrait ? 270 : 330} ${portrait ? -430 : -240}) scale(${portrait ? 1.1 : 1.15})`}>
          <Gauge font={font} p={pr} r={185} />
        </g>
        <Pill color="#E83A2E" font={font} fontSize={48} opacity={easeIO((p - 0.3) * 2.6)} text="প্রচণ্ড প্রেশার!"
          x={portrait ? 270 : 330} y={portrait ? -140 : 60} />
        <g transform={`translate(${portrait ? 320 : 660} ${BY(portrait)}) scale(${portrait ? 0.9 : 0.88})`}>
          <Boy frame={frame} pose="wonder" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S9 graph: pressure up -> boiling point up */
const Scene10: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const gx = portrait ? -30 : -240; const gy = portrait ? -60 : 40; const gw = portrait ? 760 : 880; const gh = portrait ? 640 : 560;
  const curveP = easeIO(Math.min(1, p * 1.15));
  const pt = (t: number): [number, number] => [gx - gw / 2 + 90 + t * (gw - 170), gy + gh / 2 - 80 - Math.pow(t, 1.35) * (gh - 190)];
  const pts = Array.from({length: 41}, (_, i) => pt((i / 40) * curveP).join(',')).join(' ');
  const [dx2, dy2] = pt(curveP);
  return (
    <Shell bg="linear-gradient(180deg,#DCE8EC,#B4CCD4)" frame={frame} opacity={opacity} portrait={portrait} tone={0.85}>
      <Layer blur z={0}><Svg>
        <g>
          <rect fill="rgba(14,34,48,0.94)" height={gh} rx="36" stroke="#7AC2F2" strokeWidth="5" width={gw} x={gx - gw / 2} y={gy - gh / 2} />
          {[0.25, 0.5, 0.75].map((f, i) => (
            <line key={i} opacity="0.22" stroke="#BFE2FA" strokeWidth="2" x1={gx - gw / 2 + 90} x2={gx + gw / 2 - 60}
              y1={gy + gh / 2 - 80 - f * (gh - 190)} y2={gy + gh / 2 - 80 - f * (gh - 190)} />
          ))}
          <line stroke="#EAF6FC" strokeLinecap="round" strokeWidth="7" x1={gx - gw / 2 + 90} x2={gx - gw / 2 + 90} y1={gy - gh / 2 + 70} y2={gy + gh / 2 - 80} />
          <line stroke="#EAF6FC" strokeLinecap="round" strokeWidth="7" x1={gx - gw / 2 + 90} x2={gx + gw / 2 - 60} y1={gy + gh / 2 - 80} y2={gy + gh / 2 - 80} />
          <polygon fill="#EAF6FC" points={`${gx - gw / 2 + 90},${gy - gh / 2 + 42} ${gx - gw / 2 + 74},${gy - gh / 2 + 82} ${gx - gw / 2 + 106},${gy - gh / 2 + 82}`} />
          <polygon fill="#EAF6FC" points={`${gx + gw / 2 - 32},${gy + gh / 2 - 80} ${gx + gw / 2 - 72},${gy + gh / 2 - 96} ${gx + gw / 2 - 72},${gy + gh / 2 - 64}`} />
          <polyline fill="none" points={pts} stroke="#F6C94E" strokeLinecap="round" strokeWidth="13" />
          <circle cx={dx2} cy={dy2} fill="#E83A2E" r="21" stroke="#FFFFFF" strokeWidth="6" />
          <text fill="#BFE2FA" fontFamily={font} fontSize="42" textAnchor="start" x={gx - gw / 2 + 116} y={gy - gh / 2 + 52}>বয়েলিং পয়েন্ট ↑</text>
          <text fill="#BFE2FA" fontFamily={font} fontSize="42" textAnchor="end" x={gx + gw / 2 - 150} y={gy + gh / 2 - 24}>প্রেশার →</text>
          <text fill="#7AC2F2" fontFamily={font} fontSize="46" x={pt(0)[0] + 34} y={pt(0)[1] - 26}>১০০°</text>
          <text fill="#F2762E" fontFamily={font} fontSize="54" opacity={easeIO((p - 0.35) * 3)} x={pt(1)[0] - 150} y={pt(1)[1] - 34}>১২০°</text>
        </g>
        <g transform={`translate(${portrait ? 262 : 660} ${BY(portrait)}) scale(${portrait ? 0.95 : 0.94})`}>
          <Boy frame={frame} pose="point" />
        </g>
        <Pill color="#F6C94E" font={font} fontSize={44} text="প্রেশার বাড়লে বয়েলিং পয়েন্টও বাড়ে"
          x={portrait ? 0 : -140} y={portrait ? -560 : -420} />
      </Svg></Layer>
    </Shell>
  );
};

/* S10 inside cooker 120°C */
const Scene11: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -140 : -320; const val = 100 + easeIO(Math.min(1, p * 1.2)) * 20;
  return (
    <Shell bg="linear-gradient(180deg,#F6D8B0,#E8A868)" frame={frame} opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <ellipse cx={hx} cy={CY(portrait) - 300} fill="#FFB84D" opacity={0.3 + Math.sin(frame / 7) * 0.07} rx="450" ry="380" />
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1.1} frame={frame} w={portrait ? 580 : 640} />
          <g transform="translate(0 -34)"><Cooker cutaway={1} frame={frame} pressure={0.92} w={portrait ? 520 : 580} /></g>
        </g>
        <g transform={`translate(${portrait ? 265 : 500} ${portrait ? 40 : 120})`}>
          <Thermometer font={font} h={portrait ? 540 : 500} value={val} />
        </g>
        <Pill color="#E83A2E" font={font} fontSize={50} opacity={easeIO((p - 0.4) * 3)} text="প্রায় ১২০°!"
          x={portrait ? 110 : 500} y={portrait ? -545 : 255} />
      </Svg></Layer>
      <Callout anchor={{x: hx, y: CY(portrait) - 300, z: 0}} color="#F6C94E" dx={portrait ? -220 : -400} dy={60}
        fontFamily={font} fontSize={36} progress={prog(frame, SCENE_START[11] * 30 + 26, 22)}>ভেতরে জল ফোটে ১২০°-তে</Callout>
    </Shell>
  );
};

/* S11a heat penetrating food cross-section */
const Scene12: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const cx = portrait ? 0 : -220; const cy = portrait ? -160 : -90;
  return (
    <Shell bg="linear-gradient(180deg,#F2DCC4,#E4B98E)" frame={frame} opacity={opacity} portrait={portrait} tone={0.15}>
      <Layer blur z={0}><Svg>
        <ellipse cx={cx} cy={cy} fill="#FFB84D" opacity="0.32" rx="460" ry="380" />
        {/* big meat cross-section */}
        <g transform={`translate(${cx} ${cy})`}>
          <path d="M-330 -210 Q-380 60 -250 230 Q-40 360 230 270 Q390 170 350 -80 Q320 -290 60 -330 Q-230 -360 -330 -210 Z" fill="#8E4636" />
          <path d="M-330 -210 Q-200 -330 60 -330 Q-60 -220 -190 -110 Q-300 -150 -330 -210 Z" fill="#FFFFFF" opacity="0.18" />
          {[-190, -70, 60, 180].map((fy, i) => (
            <path d={`M-290 ${fy} Q-60 ${fy - 56} 290 ${fy + 24}`} fill="none" key={i} opacity="0.5"
              stroke="#D89A7E" strokeLinecap="round" strokeWidth="17" />
          ))}
          <ellipse cx="30" cy="10" fill="#F2E4D8" opacity="0.9" rx="86" ry="54" transform="rotate(-16 30 10)" />
          <ellipse cx="30" cy="10" fill="#DCC4AE" opacity="0.8" rx="48" ry="28" transform="rotate(-16 30 10)" />
          {/* heat arrows inward */}
          {Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + 0.4;
            const ph = ((frame * 0.02 + i * 0.13) % 1);
            const rr = 470 - ph * 190;
            const ax = Math.cos(a) * rr; const ay = Math.sin(a) * rr * 0.82;
            const deg = (a * 180) / Math.PI + 180;
            return (
              <g key={i} opacity={Math.sin(ph * Math.PI)} transform={`translate(${ax} ${ay}) rotate(${deg})`}>
                <path d="M-44 0 L26 0" stroke="#E85E1E" strokeLinecap="round" strokeWidth="17" />
                <polygon fill="#E85E1E" points="22,-24 66,0 22,24" />
                <path d="M-44 0 L26 0" stroke="#FFC94D" strokeLinecap="round" strokeWidth="7" />
              </g>
            );
          })}
          <g transform="translate(0 -360)"><Steam drift={36} frame={frame} h={300} n={8} opacity={0.85} spread={420} /></g>
        </g>
        <g transform={`translate(${portrait ? 320 : 640} ${BY(portrait)}) scale(${portrait ? 0.92 : 0.92})`}>
          <Boy frame={frame} pose="wonder" />
        </g>
        <Pill color="#E85E1E" font={font} fontSize={46} text="তাপ ঢুকে যায় ভেতরে" x={portrait ? 0 : -160} y={portrait ? -700 : -470} />
      </Svg></Layer>
    </Shell>
  );
};

/* S11b tender meat, fast clock */
const Scene13: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -60 : -280;
  return (
    <Shell bg="linear-gradient(180deg,#F6E3C4,#EBC898)" frame={frame} opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={0.65} frame={frame} w={portrait ? 600 : 660} />
          <g transform="translate(0 -34)"><Cooker frame={frame} lidLift={easeIO(p * 1.6)} pressure={0.35} w={portrait ? 520 : 570} /></g>
          <g transform="translate(0 -560)"><Steam drift={60} frame={frame} h={340} n={10} opacity={0.95} spread={340} /></g>
          <Meat s={1.5} seed={3} soft={1} x={-205} y={(portrait ? -705 : -635) + Math.sin(frame / 10) * 6} />
          <Meat s={1.3} seed={6} soft={1} x={-30} y={(portrait ? -735 : -660) + Math.cos(frame / 9) * 6} />
        </g>
        <g transform={`translate(${portrait ? 340 : 470} ${portrait ? -540 : -320})`}>
          <Clock color="#2E9E5A" minutes={p * 15} r={122} />
        </g>
        <Pill color="#2E9E5A" font={font} fontSize={48} text="চট করে নরম!" x={portrait ? 330 : 470} y={portrait ? -350 : -125} />
        <g transform={`translate(${portrait ? 320 : 660} ${BY(portrait)}) scale(${portrait ? 0.98 : 0.92})`}>
          <Boy frame={frame} pose="open" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S12a whistle steam release */
const Scene14: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -90 : -300; const jet = Math.min(1, p * 3) * (p > 0.8 ? 0.75 : 1);
  return (
    <Shell bg="linear-gradient(180deg,#E4EAE6,#BCCFC4)" frame={frame} opacity={opacity} portrait={portrait} tone={0.6}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={1} frame={frame} w={portrait ? 600 : 660} />
          <g transform="translate(0 -34)"><Cooker frame={frame} pressure={0.95} w={portrait ? 530 : 580} whistleJet={jet} /></g>
        </g>
        {[0, 1, 2].map((i) => (
          <path d={`M${hx + 330 + i * 44} ${CY(portrait) - 760 - i * 30} Q${hx + 420 + i * 44} ${CY(portrait) - 830 - i * 30} ${hx + 390 + i * 44} ${CY(portrait) - 900 - i * 30}`}
            fill="none" key={i} opacity={0.35 + Math.sin(frame / 5 + i * 2) * 0.3} stroke="#5E8EAC" strokeLinecap="round" strokeWidth="11" />
        ))}
        <g transform={`translate(${portrait ? 320 : 640} ${BY(portrait)}) scale(${portrait ? 0.92 : 0.9})`}>
          <Boy frame={frame} pose="shield" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx + 155, y: CY(portrait) - 620, z: 0}} color="#7AC2F2" dx={portrait ? -250 : -430} dy={-90}
        fontFamily={font} fontSize={38} progress={prog(frame, SCENE_START[14] * 30 + 30, 22)}>হুইসেল: বাড়তি বাষ্প বেরোয়</Callout>
    </Shell>
  );
};

/* S12b safety valve + shield, no blast */
const Scene15: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const hx = portrait ? -120 : -340;
  return (
    <Shell bg="linear-gradient(180deg,#DCE8E2,#AEC8BC)" frame={frame} opacity={opacity} portrait={portrait} tone={0.8}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${hx} ${CY(portrait)})`}>
          <Stove flame={0.8} frame={frame} w={portrait ? 560 : 620} />
          <g transform="translate(0 -34)"><Cooker frame={frame} pressure={0.7 - p * 0.3} w={portrait ? 500 : 550} whistleJet={0.45} /></g>
        </g>
        {/* shield */}
        <g opacity={easeIO(p * 2)} transform={`translate(${portrait ? 300 : 400} ${portrait ? -420 : -270}) scale(${portrait ? 1.05 : 1.1})`}>
          <path d="M0 -170 Q110 -130 150 -140 Q150 60 0 190 Q-150 60 -150 -140 Q-110 -130 0 -170 Z" fill="#2E7DE0" stroke="#BFE2FA" strokeWidth="9" />
          <path d="M0 -170 Q110 -130 150 -140 Q150 60 0 190 Q60 40 54 -120 Q30 -150 0 -170 Z" fill="#1756B8" opacity="0.65" />
          <path d="M-66 6 L-18 58 L82 -62" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="30" />
        </g>
        <Pill color="#2E9E5A" font={font} fontSize={46} text="ব্লাস্ট থেকে বাঁচায়" x={portrait ? 280 : 400} y={portrait ? -110 : 30} />
        <g transform={`translate(${portrait ? 320 : 660} ${BY(portrait)}) scale(${portrait ? 0.9 : 0.88})`}>
          <Boy frame={frame} pose="open" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: hx - 150, y: CY(portrait) - 600, z: 0}} color="#E85E5E" dx={portrait ? -200 : -380} dy={-80}
        fontFamily={font} fontSize={38} progress={prog(frame, SCENE_START[15] * 30 + 22, 22)}>সেফটি ভালভ</Callout>
    </Shell>
  );
};

/* S13 CTA end card */
const Scene16: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const appear = prog(frame, START[12] * fps + 2, 20);
  const pulse = 1 + 0.055 * Math.sin(frame / 5.2);
  const bellSwing = Math.sin(frame / 4.4) * 16 * Math.min(1, p * 3);
  const btn = (bg: string, label: string, icon: React.ReactNode, scale: number) => (
    <div style={{alignItems: 'center', background: bg, borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      color: '#FFFFFF', display: 'flex', fontFamily: font, fontSize: portrait ? 37 : 48, gap: 16, lineHeight: 1.25,
      padding: portrait ? '14px 26px 18px' : '16px 44px 20px', transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {icon}{label}
    </div>
  );
  return (
    <Shell bg="linear-gradient(180deg,#F2DCC0,#DFB184)" frame={frame} opacity={opacity} portrait={portrait} tone={0.2}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${portrait ? -140 : -430} ${CY(portrait)})`}>
          <Stove flame={0.7} frame={frame} w={portrait ? 520 : 580} />
          <g transform="translate(0 -34)"><Cooker frame={frame} pressure={0.6} w={portrait ? 460 : 510} whistleJet={0.5} /></g>
        </g>
        <g transform={`translate(${portrait ? 330 : 620} ${BY(portrait)}) scale(${portrait ? 1.05 : 1})`}>
          <Boy frame={frame} pose="open" />
        </g>
        <Pill color="#F6C94E" font={font} fontSize={46} text="ডেইলি লাইফের সায়েন্স ফ্যাক্টস" x={portrait ? 0 : 60} y={portrait ? -680 : -440} />
      </Svg></Layer>
      <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: portrait ? 28 : 24,
        left: '50%', maxWidth: portrait ? 880 : 1500, opacity: appear, position: 'absolute',
        top: portrait ? 1060 : 600, transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`, width: 'max-content'}}>
        <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 22 : 30}}>
          {btn('linear-gradient(180deg,#F2762E,#D84E1E)', 'লাইক',
            <svg height="46" viewBox="0 0 24 24" width="46"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.6 3.6 6.7C19.5 16.4 12 21 12 21Z" fill="#FFFFFF" transform="scale(0.92) translate(1 0)" /></svg>, 2 - pulse)}
          {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
            <span style={{borderBottom: '13px solid transparent', borderLeft: '22px solid #FFFFFF', borderTop: '13px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
          {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
          <div style={{alignItems: 'center', background: 'rgba(26,20,16,0.92)', border: '2px solid #F6C94E',
            borderRadius: '50%', display: 'flex', height: portrait ? 92 : 100, justifyContent: 'center',
            transform: `rotate(${bellSwing}deg)`, transformOrigin: '50% 12%', width: portrait ? 92 : 100}}>
            <svg height="54" viewBox="0 0 24 24" width="54">
              <path d="M12 3a6 6 0 0 1 6 6c0 4 1.4 5.6 2.4 6.6.3.3.1.9-.4.9H4c-.5 0-.7-.6-.4-.9C4.6 14.6 6 13 6 9a6 6 0 0 1 6-6Z" fill="#F6C94E" />
              <circle cx="12" cy="19.4" fill="#F6C94E" r="2.1" />
            </svg>
          </div>
        </div>
      </div>
    </Shell>
  );
};

const Grade: React.FC = () => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    <div style={{background: 'radial-gradient(circle at 50% 30%, rgba(255,236,200,0.14) 0%, transparent 52%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(255,190,120,0.06) 0%, transparent 34%, transparent 68%, rgba(40,24,16,0.18) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 56%, rgba(24,14,8,0.4) 100%)', inset: 0, position: 'absolute'}} />
    <Grain opacity={0.05} scale={240} />
  </div>
);

const SCENES = [Scene0, Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12, Scene13, Scene14, Scene15, Scene16];
const CAM = SCENES.map((_, i) => ({
  dx: (i % 2 ? -1 : 1) * (60 + (i % 3) * 30), dy: (i % 3 - 1) * 22,
  roll: (i % 2 ? -0.5 : 0.5), dolly: 120 + (i % 4) * 26,
}));

const PC: React.FC<{portrait?: boolean}> = ({portrait}) => {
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
  const titleP = window01(frame, 4, 7.35 * fps, 18, 16);
  const ruleP = window01(frame, START[9] * fps + 14, START[10] * fps - 6, 30, 14);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - SCENE_START[i]} opacity={opacity}
      p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#2A1E16" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <Grade />
        <div style={{background: 'rgba(26,18,14,0.84)', border: '1px solid rgba(255,255,255,0.25)',
          borderLeft: '8px solid #d4af37', borderRadius: 18, left: portrait ? 56 : 96, opacity: titleP,
          padding: '14px 28px 17px', position: 'absolute', top: portrait ? 262 : 104,
          transform: `translateY(${(1 - titleP) * -18}px)`}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>টপ ১০০ বিজ্ঞান · প্রেশার কুকার</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 56 : 52, lineHeight: 1.2}}>১৫ মিনিটে সেদ্ধ কেন?</div>
          <div style={{color: '#F2E2D0', fontFamily: font, fontSize: portrait ? 34 : 29}}>১ ঘণ্টার মাংস প্রেশার কুকারে চট করে!</div>
        </div>
        <div style={{background: 'rgba(26,18,14,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999,
          display: 'flex', gap: 8, padding: '10px 15px', position: 'absolute', left: portrait ? 56 : 96, bottom: portrait ? 575 : 195}}>
          {SCENE_START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 12, width: 12}} />
          ))}
        </div>
        <div style={{background: 'rgba(26,18,14,0.9)', border: '2px solid #d4af37', borderRadius: 20,
          left: portrait ? '50%' : '58%', maxWidth: portrait ? 780 : 1150, opacity: ruleP, padding: portrait ? '16px 22px 20px' : '18px 44px 22px',
          position: 'absolute', textAlign: 'center', top: portrait ? 262 : 104,
          transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
          width: portrait ? 780 : undefined}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 40 : 46, lineHeight: 1.35}}>
            <span style={{color: '#7AC2F2'}}>প্রেশার বাড়লে</span>, <span style={{color: '#F6C94E'}}>বয়েলিং পয়েন্টও বাড়ে</span> —{' '}
            জল ফোটে <span style={{color: '#FF9A5E'}}>১২০°</span>-তে!
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const PressureCooker: React.FC = () => <PC />;
export const PressureCookerShorts: React.FC = () => <PC portrait />;
