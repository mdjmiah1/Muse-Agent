import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {At, Callout, Layer, measureLabelText, prog, ScreenLayer, Stage, useBanglaFont, window01} from '../../kit25d';

/**
 * আগ্নেয়গিরি ফাটে কেন? — Top100 #12 (1920x1080 + 1080x1920, 30fps)
 * User's own VO (66.08s) segmented by silence envelope; scenes follow his
 * sentence timings, no time-stretch. Template scan: Volcano25DDemo pattern,
 * kit25d, Surjogrohon V2 studio standard (textured, layered, cinematic),
 * callout cards text-measured + safe-zone clamp, CTA end card.
 */
export const AGNEO_TOTAL_FRAMES = 1992;
const START = [0.1, 6.34, 9.74, 15.68, 21.0, 29.3, 35.12, 40.78, 45.36, 51.18, 56.86, 62.88];
const DUR = [5.88, 3.04, 5.58, 4.98, 8.1, 5.56, 5.36, 4.32, 5.56, 5.18, 5.76, 3.02];
const SCENE_START = [0, 6.16, 9.56, 15.5, 20.83, 29.2, 34.99, 40.63, 45.23, 51.05, 56.61, 62.75];
const TOTAL = 66.4;

const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'পাহাড়ের মাথা ফেটে', kw: 'পাহাড়ের'}, {text: 'আগুনের মতো এটা', kw: 'আগুনের'}, {text: 'কী বেরোচ্ছে?'}, {text: 'ভেতরে কি কেউ'}, {text: 'চুলা জ্বালিয়ে রেখেছে?', kw: 'চুলা'}],
  [{text: 'ব্যাপারটা অনেকটা'}, {text: 'সোডার বোতল ঝাঁকিয়ে', kw: 'সোডার বোতল'}, {text: 'খোলার মতো।', kw: 'খোলার'}],
  [{text: 'মাটির অনেক গভীরে', kw: 'গভীরে'}, {text: 'কোথাও কোথাও'}, {text: 'পাথর গলে যায়…', kw: 'গলে'}, {text: 'এই গলা পাথরের নাম,', kw: 'গলা পাথরের'}, {text: 'ম্যাগমা।', kw: 'ম্যাগমা'}],
  [{text: 'ম্যাগমায় গ্যাস মিশে থাকে,', kw: 'গ্যাস'}, {text: 'ওপরে ওঠার সময়'}, {text: 'সেই গ্যাস বুদবুদ হয়ে', kw: 'বুদবুদ'}, {text: 'ফুলতে থাকে।', kw: 'ফুলতে'}],
  [{text: 'কোনো চুলা নয়!', kw: 'চুলা নয়'}, {text: 'এই গ্যাসের চাপই', kw: 'চাপই'}, {text: 'ম্যাগমাকে ঠেলে তোলে,', kw: 'ঠেলে'}, {text: 'আর ওপরের পাথর'}, {text: 'আটকে রাখতে না পারলে…', kw: 'আটকে'}, {text: 'প্রচণ্ড বিস্ফোরণ!', kw: 'বিস্ফোরণ'}],
  [{text: 'আকাশে ওঠে ছাইয়ের', kw: 'ছাইয়ের'}, {text: 'বিশাল মেঘ, আর', kw: 'মেঘ'}, {text: 'ম্যাগমা বাইরে এসে'}, {text: 'লাভা হয়ে গড়িয়ে নামে।', kw: 'লাভা'}],
  [{text: 'লাভা পথের সব', kw: 'লাভা'}, {text: 'পুড়িয়ে দেয়, কিন্তু', kw: 'পুড়িয়ে'}, {text: 'ঠান্ডা হলে জমে', kw: 'ঠান্ডা'}, {text: 'নতুন শক্ত পাথর হয়।', kw: 'শক্ত পাথর'}],
  [{text: 'সমুদ্রের তলায় এভাবে', kw: 'সমুদ্রের'}, {text: 'জমতে জমতে, একদিন', kw: 'জমতে'}, {text: 'নতুন দ্বীপও মাথা তোলে।', kw: 'দ্বীপও'}],
  [{text: 'এই পুরো ঘটনাকে বলে'}, {text: 'অগ্ন্যুৎপাত, আর', kw: 'অগ্ন্যুৎপাত'}, {text: 'যে পাহাড়ে এটা হয়,', kw: 'পাহাড়ে'}, {text: 'তার নাম আগ্নেয়গিরি।', kw: 'আগ্নেয়গিরি'}],
  [{text: 'মনে রাখো…'}, {text: 'গলা পাথর,', kw: 'গলা পাথর'}, {text: 'আটকানো গ্যাস,', kw: 'গ্যাস'}, {text: 'বাড়তি চাপ,', kw: 'চাপ'}, {text: 'তারপর অগ্ন্যুৎপাত।', kw: 'অগ্ন্যুৎপাত'}],
  [{text: 'এবার তুমি বলো,'}, {text: 'মাটির নিচের গলা', kw: 'গলা'}, {text: 'পাথরকে কী বলে?'}, {text: 'লাভা, নাকি ম্যাগমা?', kw: 'ম্যাগমা'}, {text: 'কমেন্টে লেখো!', kw: 'কমেন্টে'}],
  [{text: 'পরের ভিডিওটা পেতে', kw: 'ভিডিওটা'}, {text: 'সাবস্ক্রাইব আর ফলো', kw: 'সাবস্ক্রাইব'}, {text: 'করে রাখো।', kw: 'রাখো'}],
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
      <div style={{background: 'linear-gradient(180deg, rgba(38,16,10,0.92), rgba(22,6,6,0.94))', border: '1px solid rgba(212,175,55,0.55)', borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.45)', color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 42 : 46, lineHeight: 1.3, padding: '10px 34px 14px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`}}>
        {parts[0]}{active.kw ? <span style={{color: '#d4af37'}}>{active.kw}</span> : null}{parts[1] ?? ''}
      </div>
    </div>
  );
};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
    {children}
  </svg>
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
/** Deterministic pseudo-random in [0,1). */
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeIO = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };

/** Fitted label pill: width = measured text + balanced padding (never a
 *  fixed oversized card), centred at (x, y) in world units. */
const Pill: React.FC<{x: number; y: number; text: string; color: string; font: string; fontSize?: number; opacity?: number}> =
  ({x, y, text, color, font, fontSize = 40, opacity = 1}) => {
    const w = Math.ceil(measureLabelText(text, fontSize, font) + 56);
    const h = Math.round(fontSize * 1.65);
    return (
      <g opacity={opacity}>
        <rect fill="rgba(6,16,38,0.9)" height={h} rx={h / 2} stroke={color} strokeWidth="3" width={w} x={x - w / 2} y={y - h / 2} />
        <text fill="#FFFFFF" fontFamily={font} fontSize={fontSize} textAnchor="middle" x={x} y={y + fontSize * 0.36}>{text}</text>
      </g>
    );
  };

/** Painted grain overlay (cached turbulence tile) for sky/ground surfaces. */
const Grain: React.FC<{opacity?: number; scale?: number; blend?: string}> = ({opacity = 0.07, scale = 240, blend = 'overlay'}) => (
  <div style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${scale}' height='${scale}'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.62' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='${scale}' height='${scale}' filter='url(%23n)'/%3E%3C/svg%3E")`,
    inset: 0, mixBlendMode: blend as React.CSSProperties['mixBlendMode'], opacity, pointerEvents: 'none', position: 'absolute',
  }} />
);

/** Rich 3-depth starfield with twinkle, sparkle stars and milky-way band. */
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

/** POV fist: huge foreground hand, knuckles/nails/skin shading/sleeve. Origin centre. */
const Fist: React.FC<{frame: number}> = ({frame}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const bob = Math.sin(frame / 16) * 6;
  return (
    <g transform={`translate(0 ${bob})`}>
      <defs>
        <radialGradient cx="0.38" cy="0.3" id={`fi${raw}g`} r="1">
          <stop offset="0" stopColor="#E8B183" /><stop offset="0.55" stopColor="#C98A5A" /><stop offset="1" stopColor="#9A6238" />
        </radialGradient>
        <linearGradient id={`fi${raw}s`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#F6C05C" /><stop offset="0.6" stopColor="#E8A33D" /><stop offset="1" stopColor="#B97A24" />
        </linearGradient>
      </defs>
      {/* forearm + sleeve from bottom */}
      <path d="M-120 190 L-96 560 L130 560 L118 190 Q0 150 -120 190 Z" fill={`url(#fi${raw}g)`} />
      <path d="M-138 360 L142 360 L150 580 L-150 580 Z" fill={`url(#fi${raw}s)`} />
      <path d="M-138 360 L142 360 L144 404 L-140 404 Z" fill="#B97A24" />
      {[-90, -30, 34, 92].map((fx, i) => (
        <path d={`M${fx} 412 Q${fx + (i % 2 ? 10 : -10)} 490 ${fx} 570`} fill="none" key={i} opacity="0.4"
          stroke="#A96F24" strokeLinecap="round" strokeWidth="7" />
      ))}
      {/* fist body: back of hand facing viewer */}
      <path d="M-168 -40 Q-176 -168 -88 -208 Q0 -240 92 -206 Q176 -172 170 -38 Q164 100 84 170 Q0 216 -88 168 Q-162 100 -168 -40 Z" fill={`url(#fi${raw}g)`} />
      <path d="M96 -204 Q176 -172 170 -38 Q164 100 84 170 Q122 58 118 -70 Q114 -166 96 -204 Z" fill="#7A4A26" opacity="0.3" />
      <ellipse cx="-76" cy="-120" fill="#FFFFFF" opacity="0.24" rx="58" ry="38" transform="rotate(-24 -76 -120)" />
      {/* knuckle bumps along the top edge */}
      {[-118, -40, 40, 116].map((fx, i) => (
        <g key={`k${i}`}>
          <path d={`M${fx - 42} -176 Q${fx - 40} -228 ${fx} -234 Q${fx + 40} -228 ${fx + 42} -176 Q${fx} -158 ${fx - 42} -176 Z`}
            fill={i % 2 ? '#D89A68' : '#E0A878'} stroke="#9A6238" strokeWidth="4" />
          <ellipse cx={fx - 12} cy={-206} fill="#FFFFFF" opacity="0.34" rx="14" ry="10" />
          <path d={`M${fx - 30} -184 Q${fx} -172 ${fx + 30} -184`} fill="none" opacity="0.5" stroke="#8A5630" strokeLinecap="round" strokeWidth="5" />
        </g>
      ))}
      {/* curled finger segments across the front, fingertips + nails at their base */}
      {[-118, -40, 40, 116].map((fx, i) => (
        <g key={`f${i}`}>
          <path d={`M${fx - 38} -168 L${fx + 38} -168 L${fx + 34} -52 Q${fx} -30 ${fx - 34} -52 Z`}
            fill={i % 2 ? '#CE8F5E' : '#D89A68'} stroke="#9A6238" strokeWidth="4" />
          <path d={`M${fx - 34} -118 Q${fx} -106 ${fx + 34} -118`} fill="none" opacity="0.55" stroke="#8A5630" strokeLinecap="round" strokeWidth="5" />
          <ellipse cx={fx} cy={-62} fill="#F2D8C4" opacity="0.9" rx="17" ry="12" />
          <ellipse cx={fx - 5} cy={-66} fill="#FFFFFF" opacity="0.7" rx="7" ry="4.6" />
          <ellipse cx={fx - 16} cy={-140} fill="#FFFFFF" opacity="0.26" rx="10" ry="20" />
        </g>
      ))}
      {/* thumb wrapped diagonally across the front */}
      <path d="M-166 58 Q-104 -22 6 -14 Q94 -6 98 48 Q94 108 8 116 Q-110 122 -152 98 Q-174 80 -166 58 Z" fill="#D89A68" stroke="#9A6238" strokeWidth="4" />
      <ellipse cx="54" cy="38" fill="#F2D8C4" opacity="0.92" rx="26" ry="18" transform="rotate(14 54 38)" />
      <ellipse cx="46" cy="31" fill="#FFFFFF" opacity="0.7" rx="11" ry="7.4" transform="rotate(14 46 31)" />
      <path d="M-130 76 Q-42 34 64 72" fill="none" opacity="0.5" stroke="#8A5630" strokeLinecap="round" strokeWidth="6" />
      {/* knuckle creases + palm lines */}
      {[-80, 0, 78].map((fx, i) => (
        <path d={`M${fx - 26} -158 Q${fx} -146 ${fx + 26} -158`} fill="none" key={i} opacity="0.5"
          stroke="#8A5630" strokeLinecap="round" strokeWidth="5" />
      ))}
      <path d="M-96 132 Q-10 104 84 136 M-70 162 Q0 140 66 164" fill="none" opacity="0.42" stroke="#8A5630" strokeLinecap="round" strokeWidth="5" />
    </g>
  );
};

/** Detailed broadleaf tree with rim light + dusk tint. */
const DTree: React.FC<{x: number; y: number; scale?: number; flip?: boolean; tint?: number; rim?: string}> = ({
  x, y, scale = 1, flip, tint = 0, rim,
}) => {
  const frame = useCurrentFrame();
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const sway = Math.sin((frame + x * 0.05) / 26) * 1.1;
  const dark = mixHex('#1E5636', '#101E30', tint);
  const mid = mixHex('#2F7D46', '#1C3040', tint);
  const lit = mixHex('#57A95C', '#2A4250', tint);
  const hi = mixHex('#8FD07E', '#3E5A5E', tint);
  const clusters: [number, number, number][] = [
    [-96, -318, 62], [96, -312, 66], [0, -392, 84], [-52, -366, 72], [58, -362, 74], [0, -300, 92],
    [-118, -272, 48], [122, -268, 50], [-30, -428, 58], [44, -420, 54], [-84, -398, 50], [92, -394, 48],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <linearGradient id={`dt${raw}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={mixHex('#8A6547', '#141E2E', tint)} /><stop offset="0.42" stopColor={mixHex('#65452E', '#0E1622', tint)} />
          <stop offset="1" stopColor={mixHex('#3A2718', '#080E18', tint)} />
        </linearGradient>
        <radialGradient cx="0.36" cy="0.3" id={`dt${raw}l`} r="0.9">
          <stop offset="0" stopColor={hi} /><stop offset="0.5" stopColor={lit} /><stop offset="1" stopColor={mid} />
        </radialGradient>
      </defs>
      <ellipse cx="26" cy="8" fill="#0A1420" opacity="0.36" rx="104" ry="17" />
      <path d="M-30 8 C-24 -70 -20 -150 -17 -228 L-78 -306 L-64 -318 L-14 -258 L-8 -348 L7 -348 L13 -252 L70 -310 L82 -298 L19 -220 C23 -140 27 -64 34 8 Z"
        fill={`url(#dt${raw})`} />
      {[-14, -4, 7, 17].map((bx, i) => (
        <path d={`M${bx} -6 C ${bx - 4} -90, ${bx + 3} -160, ${bx - 2} -226`} fill="none" key={i} opacity="0.5"
          stroke={mixHex(i % 2 ? '#2E1D11' : '#9A7552', '#0A1220', tint)} strokeLinecap="round" strokeWidth="4" />
      ))}
      <path d="M-28 8 Q-52 2 -66 12 M30 8 Q54 0 70 12" fill="none" stroke={mixHex('#4A3220', '#0A1220', tint)} strokeLinecap="round" strokeWidth="9" />
      <g transform={`rotate(${sway} 0 -260)`}>
        {clusters.map(([cx, cy, r], i) => <circle cx={cx} cy={cy} fill={dark} key={`d${i}`} r={r} />)}
        {clusters.map(([cx, cy, r], i) => <circle cx={cx - r * 0.14} cy={cy - r * 0.16} fill={mid} key={`m${i}`} r={r * 0.84} />)}
        {clusters.slice(0, 9).map(([cx, cy, r], i) => (
          <circle cx={cx - r * 0.3} cy={cy - r * 0.34} fill={`url(#dt${raw}l)`} key={`l${i}`} opacity="0.95" r={r * 0.58} />
        ))}
        {Array.from({length: 52}, (_, i) => {
          const a = i * 2.399;
          const rr = 38 + ((i * 53) % 118);
          const cx = Math.cos(a) * rr * 1.08;
          const cy = -356 + Math.sin(a) * rr * 0.72;
          return <ellipse cx={cx} cy={cy} fill={i % 3 ? hi : mixHex('#D8F2B8', '#5E7A72', tint)} key={`s${i}`}
            opacity={0.5 + (i % 3) * 0.18} rx={7 + (i % 4) * 2.4} ry={4.4 + (i % 3) * 1.6}
            transform={`rotate(${(i * 37) % 70 - 35} ${cx} ${cy})`} />;
        })}
        {rim ? (
          <g fill="none" opacity="0.5" stroke={rim} strokeLinecap="round" strokeWidth="4.4">
            <path d="M-148 -318 Q-138 -398 -74 -448" />
            <path d="M-40 -468 Q34 -480 96 -442" />
            <path d="M128 -414 Q162 -362 148 -304" />
          </g>
        ) : null}
      </g>
    </g>
  );
};

/** Tin-roof village house, lit window, dusk tint. Base at y. */
const TinHouse: React.FC<{x: number; y: number; scale?: number; wall?: string; roof?: string; flip?: boolean; tint?: number; lit?: number}> = ({
  x, y, scale = 1, wall = '#E8DCC2', roof = '#7A8B99', flip, tint = 0, lit = 1,
}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const W = mixHex(wall, '#1A2438', tint);
  const R = mixHex(roof, '#121C2C', tint);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <linearGradient id={`th${raw}w`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={mixHex(W, '#FFFFFF', 0.24 * (1 - tint))} /><stop offset="0.55" stopColor={W} />
          <stop offset="1" stopColor={mixHex(W, '#3A2C1E', 0.34)} />
        </linearGradient>
        <linearGradient id={`th${raw}r`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mixHex(R, '#FFFFFF', 0.3 * (1 - tint))} /><stop offset="0.6" stopColor={R} />
          <stop offset="1" stopColor={mixHex(R, '#0E1622', 0.4)} />
        </linearGradient>
        <radialGradient cx="0.5" cy="0.5" id={`th${raw}g`} r="0.5">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity={0.9 * lit} /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="22" cy="9" fill="#0A1420" opacity="0.36" rx="168" ry="18" />
      <polygon fill={mixHex(W, '#2A2016', 0.42)} points="115,-150 152,-126 152,0 115,0" />
      <polygon fill={mixHex(R, '#0E1622', 0.35)} points="0,-238 152,-148 188,-126 36,-216" />
      <rect fill={mixHex('#6E6258', '#141C2A', tint)} height="20" width="238" x="-119" y="-18" />
      {Array.from({length: 7}, (_, i) => (
        <ellipse cx={-96 + i * 32} cy="-8" fill={mixHex(i % 2 ? '#8A7E70' : '#7A6E60', '#18222F', tint)} key={i} rx="15" ry="8" />
      ))}
      <rect fill={`url(#th${raw}w)`} height="150" width="230" x="-115" y="-150" />
      {Array.from({length: 9}, (_, i) => (
        <line key={`v${i}`} opacity="0.3" stroke={mixHex('#8A7A5C', '#0E1622', tint)} strokeWidth="3" x1={-104 + i * 26} x2={-104 + i * 26} y1="-150" y2="-18" />
      ))}
      {Array.from({length: 5}, (_, i) => (
        <line key={`h${i}`} opacity="0.22" stroke={mixHex('#8A7A5C', '#0E1622', tint)} strokeWidth="3" x1="-115" x2="115" y1={-124 + i * 27} y2={-124 + i * 27} />
      ))}
      <rect fill="rgba(0,0,0,0.16)" height="150" width="42" x="73" y="-150" />
      <polygon fill={`url(#th${raw}r)`} points="-156,-146 0,-242 156,-146 128,-146 0,-218 -128,-146" />
      {Array.from({length: 13}, (_, i) => (
        <line key={`c${i}`} opacity="0.42" stroke={mixHex('#42525E', '#0A1220', tint)} strokeWidth="4"
          x1={-138 + i * 23} x2={-26 + i * 4.4} y1="-148" y2={-222 + Math.abs(i - 6) * 3} />
      ))}
      {[-92, -34, 44, 98].map((rx, i) => (
        <path d={`M${rx} ${-196 + Math.abs(rx) * 0.42} q4 26 -2 44`} fill="none" key={`r${i}`} opacity="0.4"
          stroke={mixHex('#9A5A34', '#141C2A', tint)} strokeLinecap="round" strokeWidth="7" />
      ))}
      <rect fill={mixHex(R, '#FFFFFF', 0.18 * (1 - tint))} height="13" rx="6" width="76" x="-38" y="-248" />
      <rect fill="rgba(10,20,28,0.34)" height="14" width="238" x="-119" y="-150" />
      <rect fill={mixHex('#4A3520', '#0E1622', tint)} height="110" rx="6" width="62" x="-92" y="-110" />
      <rect fill={mixHex('#5A4632', '#141E2E', tint)} height="104" rx="5" width="54" x="-88" y="-106" />
      <rect fill="none" height="40" rx="4" stroke={mixHex('#3A2A18', '#0A1220', tint)} strokeWidth="4" width="38" x="-80" y="-98" />
      <rect fill="none" height="40" rx="4" stroke={mixHex('#3A2A18', '#0A1220', tint)} strokeWidth="4" width="38" x="-80" y="-50" />
      <circle cx="-42" cy="-56" fill="#E8C86A" opacity={1 - tint * 0.5} r="5.5" />
      <rect fill={mixHex('#8A7E70', '#18222F', tint)} height="11" rx="4" width="78" x="-99" y="-9" />
      <circle cx="59" cy="-87" fill={`url(#th${raw}g)`} r="92" />
      <rect fill={mixHex('#FFE9A8', '#8A7A4E', 1 - lit)} height="64" rx="4" stroke={mixHex('#4A3520', '#0E1622', tint)} strokeWidth="7" width="68" x="25" y="-119" />
      <path d="M29 -115 Q44 -104 46 -88 Q44 -70 29 -59 Z" fill={mixHex('#C43E5E', '#2A1830', tint)} opacity="0.85" />
      <path d="M89 -115 Q74 -104 72 -88 Q74 -70 89 -59 Z" fill={mixHex('#C43E5E', '#2A1830', tint)} opacity="0.85" />
      <line stroke={mixHex('#4A3520', '#0E1622', tint)} strokeWidth="5" x1="59" x2="59" y1="-119" y2="-55" />
      <line stroke={mixHex('#4A3520', '#0E1622', tint)} strokeWidth="5" x1="25" x2="93" y1="-87" y2="-87" />
      <rect fill={mixHex('#6B4A2E', '#141E2E', tint)} height="10" rx="3" width="84" x="17" y="-52" />
      <path d="M38 -52 L46 -30 L72 -30 L80 -52 Z" fill={mixHex('#B4562E', '#1E1A2E', tint)} />
      {[-14, 0, 14].map((dx, i) => (
        <g key={`f${i}`}>
          <path d={`M59 -52 Q${59 + dx} -68 ${59 + dx * 1.5} -76`} fill="none" stroke={mixHex('#2E7D46', '#12222E', tint)} strokeLinecap="round" strokeWidth="4" />
          <circle cx={59 + dx * 1.5} cy="-79" fill={mixHex(i % 2 ? '#E86A8A' : '#F6C94E', '#2A2438', tint)} r="7" />
        </g>
      ))}
      {[-128, 128, 104].map((px, i) => (
        <path d={`M${px} 0 Q${px - 12} -30 ${px - 20} -44 M${px} 0 Q${px} -34 ${px + 2} -52 M${px} 0 Q${px + 13} -28 ${px + 22} -40`}
          fill="none" key={`p${i}`} stroke={mixHex('#2E6B3E', '#101E2C', tint)} strokeLinecap="round" strokeWidth="5" />
      ))}
    </g>
  );
};

/** Grass tufts band with sway. */
const Grass: React.FC<{frame: number; x0: number; x1: number; y: number; n?: number; color?: string; h?: number}> = ({
  frame, x0, x1, y, n = 26, color = '#2E6B3E', h = 34,
}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const gx = x0 + ((i * 197) % Math.max(1, x1 - x0));
      const gy = y + ((i * 61) % 46);
      const sway = Math.sin((frame + i * 13) / 16) * 5;
      const hh = h * (0.7 + (i % 4) * 0.16);
      return (
        <path d={`M${gx} ${gy} Q${gx - 9 + sway} ${gy - hh * 0.6} ${gx - 14 + sway} ${gy - hh} M${gx + 5} ${gy} Q${gx + 4 + sway} ${gy - hh * 0.7} ${gx + 2 + sway} ${gy - hh * 1.14} M${gx + 10} ${gy} Q${gx + 16 + sway} ${gy - hh * 0.55} ${gx + 22 + sway} ${gy - hh * 0.86}`}
          fill="none" key={i} opacity={0.8} stroke={color} strokeLinecap="round" strokeWidth="4.4" />
      );
    })}
  </g>
);

/** Bamboo fence run. */
const Fence: React.FC<{x0: number; x1: number; y: number; scale?: number; color?: string}> = ({x0, x1, y, scale = 1, color = '#7A5A38'}) => {
  const posts = Math.max(2, Math.round((x1 - x0) / 118));
  return (
    <g opacity="0.96">
      <ellipse cx={(x0 + x1) / 2 + 14} cy={y + 8} fill="#0A1420" opacity="0.28" rx={(x1 - x0) / 2} ry={13 * scale} />
      {[0.32, 0.72].map((f, r) => (
        <line key={r} stroke={color} strokeLinecap="round" strokeWidth={11 * scale}
          x1={x0 - 16} x2={x1 + 16} y1={y - 96 * scale * f - 14 * scale} y2={y - 96 * scale * f - 20 * scale} />
      ))}
      {Array.from({length: posts + 1}, (_, i) => {
        const px = x0 + (i * (x1 - x0)) / posts;
        return (
          <g key={i}>
            <rect fill={color} height={112 * scale} rx={6 * scale} width={17 * scale} x={px - 8.5 * scale} y={y - 112 * scale} />
            <rect fill="rgba(255,255,255,0.22)" height={112 * scale} width={5 * scale} x={px - 8.5 * scale} y={y - 112 * scale} />
            <polygon fill={color} points={`${px - 10 * scale},${y - 110 * scale} ${px},${y - 130 * scale} ${px + 10 * scale},${y - 110 * scale}`} />
          </g>
        );
      })}
    </g>
  );
};

/** Distant village silhouettes with lit windows. */
const Village: React.FC<{y: number; x0?: number; x1?: number; scale?: number; color?: string; opacity?: number; lit?: number}> = ({
  y, x0 = -1250, x1 = 1250, scale = 1, color = '#3D6274', opacity = 0.85, lit = 0.75,
}) => (
  <g opacity={opacity}>
    {Array.from({length: 12}, (_, i) => {
      const hx = x0 + ((i * 397) % Math.max(1, x1 - x0));
      const w = (86 + (i % 3) * 30) * scale;
      const h = (52 + (i % 4) * 13) * scale;
      return (
        <g key={i} transform={`translate(${hx} ${y + (i % 3) * 9 * scale})`}>
          <rect fill={color} height={h} width={w} x={-w / 2} y={-h} />
          <polygon fill={mixHex(color, '#0E1E28', 0.42)} points={`${-w / 2 - 12 * scale},${-h} 0,${-h - 38 * scale} ${w / 2 + 12 * scale},${-h}`} />
          <rect fill="#FFE9A8" height={13 * scale} opacity={lit} width={15 * scale} x={-w / 4} y={-h + 16 * scale} />
          <rect fill="#FFE9A8" height={11 * scale} opacity={lit * 0.9} width={12 * scale} x={w / 6} y={-h + 22 * scale} />
        </g>
      );
    })}
  </g>
);

/** Detailed bird: body, flapping wings, tail, head/beak. Flies along +x path. */
const Bird: React.FC<{x: number; y: number; s?: number; frame: number; phase?: number; color?: string; flip?: boolean}> = ({
  x, y, s = 1, frame, phase = 0, color = '#2A3A52', flip,
}) => {
  const flap = Math.sin(frame / 3.4 + phase) * 0.85;
  const body = mixHex(color, '#FFFFFF', 0.16);
  return (
    <g transform={`translate(${x} ${y + Math.sin(frame / 9 + phase) * 5}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-26 2 L-52 -8 L-46 4 L-54 14 L-24 10 Z" fill={color} />
      <ellipse cx="0" cy="0" fill={body} rx="30" ry="14" transform="rotate(-8)" />
      <ellipse cx="4" cy="6" fill={mixHex(color, '#FFE9C0', 0.4)} opacity="0.85" rx="19" ry="8" transform="rotate(-8)" />
      <g transform={`rotate(${-flap * 52} -2 -6)`}>
        <path d="M-2 -6 Q-30 -44 -66 -52 Q-38 -22 -14 -2 Q-6 2 -2 -6 Z" fill={color} />
        <path d="M-14 -14 Q-34 -36 -56 -44" fill="none" opacity="0.6" stroke={mixHex(color, '#FFFFFF', 0.35)} strokeLinecap="round" strokeWidth="4" />
      </g>
      <g transform={`rotate(${flap * 30} 4 -4)`} opacity="0.75">
        <path d="M4 -4 Q26 -34 56 -40 Q34 -14 12 0 Q6 2 4 -4 Z" fill={mixHex(color, '#000000', 0.25)} />
      </g>
      <circle cx="28" cy="-10" fill={body} r="12" />
      <polygon fill="#E8A33D" points="38,-13 56,-8 38,-3" />
      <circle cx="31" cy="-13" fill="#0E1420" r="3" />
      <circle cx="32" cy="-14" fill="#FFFFFF" r="1.1" />
      <path d="M20 -20 Q28 -27 36 -21" fill="none" opacity="0.7" stroke={mixHex(color, '#FFFFFF', 0.4)} strokeLinecap="round" strokeWidth="3.4" />
    </g>
  );
};

/** Foreground framing leaves for depth. */
const ForeLeaves: React.FC<{frame: number; portrait?: boolean; dark?: number}> = ({frame, portrait, dark = 0}) => {
  const sway = Math.sin(frame / 22) * 6;
  const W = portrait ? 430 : 625;
  const c1 = mixHex('#17382A', '#060A16', dark);
  const c2 = mixHex('#1F4A36', '#0A1220', dark);
  const cluster = (cx: number, cy: number, flip: number, seed: number) => (
    <g transform={`translate(${cx + sway * flip} ${cy}) scale(${flip} 1)`}>
      {Array.from({length: 12}, (_, i) => {
        const a = -0.4 + i * 0.24;
        const len = 120 + ((i * 47 + seed) % 110);
        return (
          <path d={`M0 0 Q${Math.cos(a) * len * 0.55} ${Math.sin(a) * len * 0.55 - 26} ${Math.cos(a) * len} ${Math.sin(a) * len}`}
            fill="none" key={i} opacity={0.36 + (i % 3) * 0.11} stroke={i % 2 ? c1 : c2}
            strokeLinecap="round" strokeWidth={17 + (i % 3) * 7} />
        );
      })}
    </g>
  );
  return (
    <Svg>
      {cluster(-W, -405, 1, 13)}
      {cluster(W, -405, -1, 29)}
      {cluster(-W - 30, 475, 1, 41)}
      {cluster(W + 30, 475, -1, 53)}
    </Svg>
  );
};

/** Detailed volumetric cloud (V2) with dusk tint. */
const DCloud: React.FC<{darkness?: number; scale?: number; opacity?: number; warm?: number}> = ({darkness = 0, scale = 1, opacity = 1, warm = 0}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const top = mixHex(mixHex('#FFFFFF', '#FFE3C0', warm), '#5A6A8A', darkness);
  const mid = mixHex(mixHex('#E4EFF6', '#F6C9A0', warm), '#3E4E6E', darkness);
  const belly = mixHex(mixHex('#9DBDD2', '#C98A6A', warm), '#26324E', darkness);
  const deep = mixHex(mixHex('#779DB4', '#9A6248', warm), '#182238', darkness);
  const puffs: [number, number, number, number][] = [
    [96, 150, 74, 42], [168, 128, 92, 58], [258, 106, 112, 74], [350, 124, 96, 60], [428, 150, 72, 42],
    [132, 162, 82, 38], [392, 162, 84, 38], [262, 160, 128, 44],
  ];
  const lit: [number, number, number, number][] = [
    [150, 112, 62, 38], [238, 82, 78, 50], [330, 104, 64, 40], [104, 136, 48, 28], [416, 138, 46, 27],
  ];
  return (
    <svg height={238 * scale} style={{opacity, overflow: 'visible'}} viewBox="0 0 524 238" width={524 * scale}>
      <defs>
        <linearGradient id={`dc${raw}b`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mid} /><stop offset="0.55" stopColor={belly} /><stop offset="1" stopColor={deep} />
        </linearGradient>
        <radialGradient cx="0.38" cy="0.3" id={`dc${raw}t`} r="0.85">
          <stop offset="0" stopColor={top} /><stop offset="0.62" stopColor={mid} /><stop offset="1" stopColor={belly} />
        </radialGradient>
        <filter id={`dc${raw}s`} x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <ellipse cx="268" cy="206" fill={deep} filter={`url(#dc${raw}s)`} opacity={0.34 + darkness * 0.22} rx="196" ry="24" />
      {puffs.map(([cx, cy, rx, ry], i) => <ellipse cx={cx} cy={cy + 12} fill={`url(#dc${raw}b)`} key={`b${i}`} rx={rx} ry={ry} />)}
      {puffs.map(([cx, cy, rx, ry], i) => <ellipse cx={cx} cy={cy} fill={`url(#dc${raw}t)`} key={`m${i}`} rx={rx} ry={ry} />)}
      {lit.map(([cx, cy, rx, ry], i) => <ellipse cx={cx} cy={cy} fill={top} key={`l${i}`} opacity={0.62 - darkness * 0.3} rx={rx} ry={ry} />)}
      <ellipse cx="232" cy="66" fill={mixHex('#FFFFFF', '#FFE9C0', warm)} opacity={0.6 - darkness * 0.38} rx="52" ry="24" />
      {[150, 262, 374].map((cx, i) => (
        <ellipse cx={cx} cy={150 + (i % 2) * 14} fill={belly} key={`sh${i}`} opacity={0.34 + darkness * 0.2} rx="72" ry="30" />
      ))}
      <path d="M118 128 Q168 66 252 44 Q322 34 378 78" fill="none" opacity={0.48 - darkness * 0.22}
        stroke={mixHex('#FFFFFF', '#FFD9A8', warm)} strokeLinecap="round" strokeWidth="5" />
      <path d="M96 176 Q262 214 430 176" fill="none" opacity="0.5" stroke={deep} strokeLinecap="round" strokeWidth="10" />
    </svg>
  );
};


/* ---------- volcano elements ---------- */
/** Ash/smoke plume rising from (0,0), layered shaded puffs. */
const Plume: React.FC<{frame: number; h?: number; dark?: number; opacity?: number; spread?: number}> = ({frame, h = 420, dark = 0.4, opacity = 1, spread = 1}) => (
  <g opacity={opacity}>
    {Array.from({length: 26}, (_, i) => {
      const cyc = ((frame * (0.9 + rnd(i) * 0.7) + i * 47) % 300) / 300;
      const y = -cyc * h;
      const x = Math.sin(i * 2.7 + frame / 26) * 26 * spread + cyc * 130 * spread;
      const r = (34 + cyc * 120) * (0.75 + rnd(i * 3) * 0.5);
      const c = mixHex('#E8E2D8', '#3A3436', Math.min(1, dark + cyc * 0.25));
      return <ellipse cx={x} cy={y} fill={c} key={i} opacity={0.52 * (1 - cyc * 0.5)} rx={r * 1.35} ry={r * 0.72} />;
    })}
    {Array.from({length: 14}, (_, i) => {
      const cyc = ((frame * 1.15 + i * 71) % 260) / 260;
      return <ellipse cx={Math.sin(i * 4.1 + frame / 20) * 18 + cyc * 90 * spread} cy={-cyc * h * 0.82}
        fill={mixHex('#FFF4E2', '#6A5A52', dark)} key={`c${i}`} opacity={0.55 * (1 - cyc * 0.55)}
        rx={(24 + cyc * 74) * 1.3} ry={(24 + cyc * 74) * 0.66} />;
    })}
  </g>
);

/** Glowing sparks / embers fountain from (0,0). */
const Sparks: React.FC<{frame: number; n?: number; power?: number; opacity?: number}> = ({frame, n = 46, power = 1, opacity = 1}) => (
  <g opacity={opacity}>
    {Array.from({length: n}, (_, i) => {
      const cyc = ((frame * (1.6 + rnd(i * 7) * 1.4) + i * 61) % 150) / 150;
      const ang = (rnd(i * 13) - 0.5) * 1.15;
      const v = (300 + rnd(i * 17) * 330) * power;
      const x = Math.sin(ang) * v * cyc;
      const y = -Math.cos(ang) * v * cyc + 340 * power * cyc * cyc;
      const r = 2.2 + rnd(i * 19) * 4.6 * (1 - cyc * 0.5);
      return <circle cx={x} cy={y} fill={cyc < 0.4 ? '#FFE9A8' : cyc < 0.75 ? '#FF9A3E' : '#E84E1E'} key={i} opacity={0.95 - cyc * 0.55} r={r} />;
    })}
  </g>
);

/**
 * Textured volcano cone, crater at (0,0), base at y=h. Lava flows down the
 * flanks (animated), crater lava glow, strata shading, snow/ash cap.
 */
const Mountain: React.FC<{frame: number; w?: number; h?: number; lava?: number; dark?: number; glow?: number}> = ({
  frame, w = 980, h = 620, lava = 0.6, dark = 0, glow = 1,
}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const craterW = w * 0.085;
  const body = `M${-w / 2} ${h} Q${-w * 0.30} ${h * 0.42} ${-craterW} 0 Q0 ${-h * 0.035} ${craterW} 0 Q${w * 0.30} ${h * 0.42} ${w / 2} ${h} Q0 ${h * 1.06} ${-w / 2} ${h} Z`;
  const flow = (side: number, off: number, wd: number, len: number) => {
    const x0 = side * craterW * 0.55;
    const pts: string[] = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const x = x0 + side * (w * 0.36) * t + Math.sin(t * 9 + off) * 26 * t;
      const y = t * h * len;
      pts.push(`${k === 0 ? 'M' : 'L'}${x.toFixed(0)} ${y.toFixed(0)}`);
    }
    return (
      <g key={`${side}-${off}`}>
        <path d={pts.join(' ')} fill="none" opacity={0.5 * lava} stroke="#7A1E08" strokeLinecap="round" strokeWidth={wd * 1.9} />
        <path d={pts.join(' ')} fill="none" opacity={0.95 * lava} stroke="#E84E1E" strokeLinecap="round" strokeWidth={wd} />
        <path d={pts.join(' ')} fill="none" opacity={0.9 * lava} stroke="#FFB84E" strokeDasharray="26 34"
          strokeDashoffset={-frame * 2.4} strokeLinecap="round" strokeWidth={wd * 0.45} />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={`mt${raw}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={mixHex('#8A7A72', '#2E2624', dark)} />
          <stop offset="0.45" stopColor={mixHex('#6E5A50', '#241C1A', dark)} />
          <stop offset="1" stopColor={mixHex('#4A3A34', '#171110', dark)} />
        </linearGradient>
        <clipPath id={`mt${raw}c`}><path d={body} /></clipPath>
        <filter height="120%" id={`mt${raw}t`} width="120%" x="-10%" y="-10%">
          <feTurbulence baseFrequency="0.012 0.05" numOctaves="3" seed="11" type="fractalNoise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.05  0.85 0.85 0.85 0 -1.05" />
        </filter>
        <radialGradient cx="0.5" cy="0.5" id={`mt${raw}g`} r="0.5">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity={0.85 * glow} />
          <stop offset="0.5" stopColor="#FF7A2E" stopOpacity={0.4 * glow} />
          <stop offset="1" stopColor="#FF5A1E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy={h * 1.01} fill="rgba(0,0,0,0.3)" rx={w * 0.56} ry={h * 0.055} />
      <path d={body} fill={`url(#mt${raw})`} />
      <g clipPath={`url(#mt${raw}c)`}>
        <rect filter={`url(#mt${raw}t)`} height={h} opacity="0.55" width={w} x={-w / 2} y="0" />
        {/* strata bands */}
        {[0.16, 0.3, 0.45, 0.6, 0.76].map((t, i) => (
          <path d={`M${-w / 2} ${h * t} Q0 ${h * (t - 0.05)} ${w / 2} ${h * t} L${w / 2} ${h * (t + 0.045)} Q0 ${h * (t - 0.005)} ${-w / 2} ${h * (t + 0.045)} Z`}
            fill={i % 2 ? 'rgba(0,0,0,0.16)' : 'rgba(255,220,190,0.07)'} key={i} />
        ))}
        {/* sunlit left flank / shaded right */}
        <polygon fill="rgba(255,214,170,0.14)" points={`${-craterW},0 ${-w / 2},${h} ${-w * 0.08},${h}`} />
        <polygon fill="rgba(10,6,14,0.28)" points={`${craterW},0 ${w / 2},${h} ${w * 0.1},${h}`} />
        {/* gullies */}
        {[-0.3, -0.18, 0.2, 0.32].map((s, i) => (
          <path d={`M${s * w * 0.42} ${h * 0.06} Q${s * w * 0.8} ${h * 0.5} ${s * w * 1.18} ${h}`}
            fill="none" key={i} stroke="rgba(0,0,0,0.22)" strokeWidth={9 + i * 2} />
        ))}
        {flow(-1, 1.7, 17, 0.94)}
        {flow(1, 4.2, 21, 1.0)}
        {flow(1, 0.4, 11, 0.72)}
        {flow(-1, 5.6, 9, 0.6)}
      </g>
      {/* crater rim + lava lake */}
      <ellipse cx="0" cy="2" fill={mixHex('#3A2C28', '#140E0C', dark)} rx={craterW * 1.55} ry={craterW * 0.42} />
      <ellipse cx="0" cy="0" fill="#FF6A1E" opacity={0.35 + 0.65 * lava} rx={craterW * 1.25} ry={craterW * 0.3} />
      <ellipse cx={-craterW * 0.25} cy={-2} fill="#FFC65E" opacity={(0.5 + 0.3 * Math.sin(frame / 9)) * lava} rx={craterW * 0.42} ry={craterW * 0.1} />
      <ellipse cx="0" cy={-craterW * 0.35} fill={`url(#mt${raw}g)`} rx={craterW * 2.6} ry={craterW * 1.15} />
    </g>
  );
};

/** Rolling hill layers + field base. */
const Hills: React.FC<{y: number; dark?: number; portrait?: boolean}> = ({y, dark = 0, portrait}) => (
  <g>
    <path d={`M-2600 ${y} Q-1300 ${y - 190} -350 ${y - 60} Q650 ${y - 230} 1500 ${y - 70} Q2150 ${y - 160} 2600 ${y - 40} L2600 1900 L-2600 1900 Z`}
      fill={mixHex('#5E8A6E', '#1E2A30', dark)} opacity="0.85" />
    <path d={`M-2600 ${y + 130} Q-1100 ${y - 30} 0 ${y + 90} Q1150 ${y - 40} 2600 ${y + 110} L2600 1900 L-2600 1900 Z`}
      fill={mixHex('#3E7D46', '#14261E', dark)} />
    <path d={`M-2600 ${y + 300} Q0 ${y + 190} 2600 ${y + 300} L2600 1900 L-2600 1900 Z`}
      fill={mixHex('#2F6B3C', '#0E2016', dark)} />
    {portrait ? <rect fill={mixHex('#2F6B3C', '#0E2016', dark)} height="900" width="5200" x="-2600" y={y + 560} /> : null}
  </g>
);

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};

/* S1: village, mountain smoking, boy wonders, big ? (split: push-in) */
const Scene1: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const push = easeIO(clamp01((p - 0.42) / 0.5));
  const mx = portrait ? 60 : 330; const my = portrait ? -560 : -330;
  const groundY = portrait ? 560 : 300;
  return (
    <>
      <Bg background="linear-gradient(180deg,#7EC8E8 0%,#BFE3F2 42%,#F6E3C0 72%,#E8C898 100%)" opacity={opacity} />
      <Layer z={1400}>
        <At x={-760 + frame * 0.5} y={portrait ? -1080 : -760}><DCloud scale={1.9} /></At>
        <At x={420 + frame * 0.35} y={portrait ? -1220 : -850}><DCloud scale={1.4} /></At>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(${-push * (portrait ? 30 : 120)} ${push * 40}) scale(${1 + push * 0.16})`}>
            <Hills dark={0.05} portrait={portrait} y={groundY} />
            <g transform={`translate(${mx} ${my})`}>
              <Plume dark={0.35 + p * 0.3} frame={frame} h={portrait ? 380 : 330} opacity={0.55 + p * 0.45} />
              <Mountain frame={frame} h={portrait ? 930 : 690} lava={0.25 + p * 0.55} w={portrait ? 980 : 1040} />
              <Sparks frame={frame} n={26} opacity={p * 0.9} power={0.55} />
            </g>
            <Village color="#5A4632" lit={0.25} opacity={0.95} scale={0.9} x0={-1250} x1={portrait ? 80 : -180} y={groundY + 128} />
            <DTree scale={1.05} x={portrait ? -450 : -840} y={groundY + 150} />
            <DTree flip scale={0.9} x={portrait ? 470 : 900} y={groundY + 160} />
            <Fence scale={0.9} x0={portrait ? -620 : -1050} x1={portrait ? -180 : -560} y={groundY + 205} />
            <g transform={`translate(${portrait ? -300 : -520} ${portrait ? 760 : 478}) scale(${portrait ? 1.5 : 1.28})`}>
              <Boy frame={frame} pose="wonder" />
            </g>
            <Grass color="#2F6B3C" frame={frame} h={42} n={36} x0={-1050} x1={1080} y={portrait ? 830 : 520} />
            {[0, 1, 2].map((i) => (
              <Bird frame={frame} key={i} phase={i * 40} s={0.8}
                x={(portrait ? 520 : 980) - frame * (2.6 + i * 0.3) - i * 140} y={(portrait ? -900 : -480) + i * 70} />
            ))}
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: mx, y: my - 60, z: 0}} color="#F6C94E" dx={portrait ? -190 : -330} dy={portrait ? -190 : -170}
        fontFamily={font} progress={window01(frame, START[0] * fps + 26, START[1] * fps + 4, 20, 14)}>
        আগুনের মতো এটা কী?
      </Callout>
      <Layer z={-200}>
        <At x={portrait ? 300 : -60} y={portrait ? -260 : -400}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: portrait ? 190 : 210, fontWeight: 700,
            opacity: prog(frame, START[0] * fps + 66, 20), textShadow: '0 6px 0 rgba(90,40,0,0.45), 0 14px 34px rgba(0,0,0,0.35)',
            transform: `rotate(${Math.sin(frame / 14) * 5}deg) scale(${0.8 + 0.2 * prog(frame, START[0] * fps + 66, 20)})`}}>?</div>
        </At>
      </Layer>
    </>
  );
};

/* S2: soda bottle shaken, cap pops, foam fountain */
const Scene2: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const shake = p < 0.42 ? Math.sin(frame * 1.7) * 9 * (p / 0.42) : 0;
  const popP = easeIO(clamp01((p - 0.42) / 0.16));
  const bx = portrait ? 0 : -120; const by = portrait ? 620 : 470;
  const bs = portrait ? 1.5 : 1.28;
  return (
    <>
      <Bg background="linear-gradient(180deg,#F2D8A8 0%,#EFC898 45%,#D9A868 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          {/* kitchen wall + window */}
          <rect fill="#E8C898" height="2400" width="5200" x="-2600" y="-1200" />
          <rect fill="#D9B078" height="2400" opacity="0.5" width="5200" x="-2600" y={by - 430 * bs} />
          <g transform={`translate(${portrait ? 0 : 620} ${portrait ? -620 : -300})`}>
            <rect fill="#8A5A34" height="430" rx="18" width="560" x="-280" y="-215" />
            <rect fill="#BFE3F2" height="380" rx="10" width="510" x="-255" y="-190" />
            <circle cx="-120" cy="-90" fill="#FFE9A8" r="62" />
            <path d="M-255 190 Q-90 40 60 130 Q170 60 255 140 L255 190 Z" fill="#5E8A6E" />
            <rect fill="#8A5A34" height="380" width="22" x="-11" y="-190" />
            <rect fill="#8A5A34" height="22" width="510" x="-255" y="-11" />
          </g>
          {/* shelf with jars */}
          <g transform={`translate(${portrait ? -330 : -780} ${portrait ? -240 : -160})`}>
            <rect fill="#7A4E2C" height="26" rx="8" width="520" x="-260" y="90" />
            {[-190, -60, 80, 190].map((x, i) => (
              <g key={i} transform={`translate(${x} 90)`}>
                <rect fill={['#C86A4A', '#7EA86A', '#D9A84E', '#6A8AC8'][i]} height={110 + (i % 2) * 36} rx="16"
                  width="86" x="-43" y={-110 - (i % 2) * 36} />
                <rect fill="#5A3A22" height="22" rx="8" width="96" x="-48" y={-132 - (i % 2) * 36} />
              </g>
            ))}
          </g>
          {/* table */}
          <rect fill="#8A5A34" height="60" width="5200" x="-2600" y={by} />
          <rect fill="#6E4526" height="900" width="5200" x="-2600" y={by + 60} />
          <ellipse cx={bx} cy={by + 16} fill="rgba(0,0,0,0.28)" rx={210 * bs} ry="30" />
          {/* bottle */}
          <g transform={`translate(${bx} ${by}) rotate(${shake * 0.35}) scale(${bs})`}>
            <path d="M-105 0 L-105 -300 Q-105 -400 -38 -452 L-38 -540 L38 -540 L38 -452 Q105 -400 105 -300 L105 0 Q0 26 -105 0 Z"
              fill="rgba(190,230,240,0.5)" stroke="rgba(90,140,160,0.75)" strokeWidth="7" />
            <path d="M-96 -8 L-96 -292 Q-96 -382 -34 -430 L34 -430 Q96 -382 96 -292 L96 -8 Q0 14 -96 -8 Z"
              fill="#3E9E5A" opacity="0.88" />
            <path d="M-96 -8 L-96 -292 Q-96 -382 -34 -430 L0 -430 L0 8 Q-48 12 -96 -8 Z" fill="#57BC74" opacity="0.55" />
            <rect fill="#F6C94E" height="150" rx="14" width="192" x="-96" y="-300" />
            <text fill="#7A3A10" fontFamily={font} fontSize="62" fontWeight="700" textAnchor="middle" x="0" y="-222">সোডা</text>
            <text fill="#9A5A20" fontFamily={font} fontSize="34" textAnchor="middle" x="0" y="-176">ঝাঁকানো!</text>
            {/* bubbles inside */}
            {Array.from({length: 42}, (_, i) => {
              const cyc = ((frame * (2 + p * 5) + i * 53) % 380) / 380;
              return <circle cx={(rnd(i * 7) - 0.5) * 160} cy={-20 - cyc * 390} fill="#EFFFF2" key={i}
                opacity={0.35 + p * 0.6} r={3 + rnd(i * 11) * (5 + p * 9)} />;
            })}
            {/* cap */}
            <g transform={`translate(${popP * 300} ${-566 - popP * 330}) rotate(${popP * 260})`} opacity={1 - popP * 0.25}>
              <rect fill="#C81E1E" height="52" rx="10" width="96" x="-48" y="-26" />
              {[-36, -18, 0, 18, 36].map((x) => <rect fill="#9A1414" height="52" key={x} width="9" x={x - 4} y="-26" />)}
            </g>
            {/* foam fountain */}
            {popP > 0 ? (
              <g opacity={popP}>
                <path d={`M-34 -540 Q0 ${-540 - 330 * popP} 34 -540 Q14 ${-470 - 120 * popP} 0 ${-450 - 90 * popP} Q-14 ${-470 - 120 * popP} -34 -540 Z`}
                  fill="#EFFFF2" opacity="0.92" />
                {Array.from({length: 52}, (_, i) => {
                  const cyc = ((frame * 2.6 + i * 41) % 130) / 130;
                  const ang = (rnd(i * 13) - 0.5) * 1.5;
                  const v = 260 + rnd(i * 17) * 300;
                  return <circle cx={Math.sin(ang) * v * cyc} cy={-545 - Math.cos(ang) * v * cyc + 330 * cyc * cyc}
                    fill={i % 3 ? '#EFFFF2' : '#BFE8C8'} key={i} opacity={0.95 - cyc * 0.5} r={4 + rnd(i * 19) * 9} />;
                })}
                <ellipse cx="0" cy="-6" fill="#EFFFF2" opacity="0.85" rx={120 + popP * 90} ry="24" />
              </g>
            ) : null}
          </g>
          {/* boy watching */}
          <g transform={`translate(${portrait ? -350 : 560} ${portrait ? 700 : 478}) scale(${portrait ? 1.42 : 1.24})`}>
            <Boy frame={frame} pose={p > 0.42 ? 'wonder' : 'point'} />
          </g>
          <Grass color="#B98A52" frame={frame} h={30} n={20} x0={-1050} x1={1080} y={by + 190} />
        </Svg>
      </Layer>
      <Callout anchor={{x: bx, y: by - 560 * bs, z: 0}} color="#3E9E5A" dx={portrait ? 200 : 330} dy={portrait ? -120 : -150}
        fontFamily={font} progress={window01(frame, START[1] * fps + 40, START[2] * fps + 4, 20, 14)}>
        গ্যাসের চাপ!
      </Callout>
    </>
  );
};

/* S3: earth cross-section, magma chamber (split: zoom into chamber) */
const Scene3: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const zoom = easeIO(clamp01((p - 0.45) / 0.5));
  const surfY = portrait ? -430 : -300;
  const chX = portrait ? 0 : 60; const chY = portrait ? 430 : 250;
  return (
    <>
      <Bg background="linear-gradient(180deg,#8ED0EE 0%,#C8E8F4 30%,#3A2A22 31%,#1E120C 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(${-zoom * chX * 0.6} ${-zoom * (portrait ? 120 : 90)}) scale(${1 + zoom * 0.34})`}>
            {/* sky strip + surface volcano */}
            <rect fill="#A8DCF2" height={surfY + 1200} width="5200" x="-2600" y="-1200" />
            <circle cx={portrait ? -380 : -760} cy={surfY - 210} fill="#FFE9A8" r="72" />
            <circle cx={portrait ? -380 : -760} cy={surfY - 210} fill="#FFF6D8" r="52" />
            <g transform={`translate(${chX} ${surfY - 190})`}>
              <Mountain frame={frame} h={210} lava={0.35} w={560} />
            </g>
            <Hills portrait={portrait} y={surfY + 6} />
            {/* earth layers */}
            {[
              ['#6E4A2E', 0], ['#7A5638', 120], ['#5E4030', 250], ['#4A3026', 390], ['#38221C', 540], ['#2A1812', 700],
            ].map(([c, dy], i) => (
              <path d={`M-2600 ${surfY + 120 + (dy as number)} Q-900 ${surfY + 80 + (dy as number)} 0 ${surfY + 125 + (dy as number)} Q950 ${surfY + 170 + (dy as number)} 2600 ${surfY + 115 + (dy as number)} L2600 1900 L-2600 1900 Z`}
                fill={c as string} key={i} />
            ))}
            {/* rock texture specks */}
            {Array.from({length: 130}, (_, i) => (
              <ellipse cx={-1500 + rnd(i * 7) * 3000} cy={surfY + 170 + rnd(i * 11) * 820}
                fill={i % 3 ? 'rgba(0,0,0,0.25)' : 'rgba(255,220,190,0.10)'} key={i}
                rx={12 + rnd(i * 13) * 42} ry={6 + rnd(i * 17) * 16} />
            ))}
            {/* conduit */}
            <path d={`M${chX - 34} ${chY - 60} Q${chX - 16} ${(surfY + chY) / 2} ${chX - 20} ${surfY - 170} L${chX + 24} ${surfY - 170} Q${chX + 18} ${(surfY + chY) / 2} ${chX + 38} ${chY - 60} Z`}
              fill="#E84E1E" opacity="0.9" />
            <path d={`M${chX} ${chY - 70} Q${chX + 4} ${(surfY + chY) / 2} ${chX + 2} ${surfY - 175}`}
              fill="none" stroke="#FFC65E" strokeDasharray="20 30" strokeDashoffset={-frame * 3} strokeLinecap="round" strokeWidth="13" />
            {/* magma chamber */}
            <ellipse cx={chX} cy={chY} fill="#FF7A2E" opacity="0.35" rx="560" ry="250" />
            <path d={`M${chX - 470} ${chY + 40} Q${chX - 430} ${chY - 150} ${chX - 180} ${chY - 128} Q${chX + 60} ${chY - 185} ${chX + 300} ${chY - 110} Q${chX + 480} ${chY - 40} ${chX + 440} ${chY + 80} Q${chX + 200} ${chY + 185} ${chX - 60} ${chY + 160} Q${chX - 380} ${chY + 175} ${chX - 470} ${chY + 40} Z`}
              fill="#E84E1E" />
            <path d={`M${chX - 420} ${chY + 30} Q${chX - 200} ${chY - 105} ${chX + 40} ${chY - 120} Q${chX + 320} ${chY - 90} ${chX + 400} ${chY + 40} Q${chX + 120} ${chY + 130} ${chX - 180} ${chY + 118} Q${chX - 390} ${chY + 110} ${chX - 420} ${chY + 30} Z`}
              fill="#FF8A3E" opacity="0.85" />
            {Array.from({length: 34}, (_, i) => {
              const cyc = ((frame * (1.1 + rnd(i) * 0.9) + i * 67) % 220) / 220;
              return <circle cx={chX + (rnd(i * 7) - 0.5) * 760} cy={chY + 110 - cyc * 210}
                fill={i % 3 ? '#FFE9A8' : '#FFF6D8'} key={i} opacity={0.5 + cyc * 0.45} r={5 + cyc * 17} />;
            })}
            {Array.from({length: 20}, (_, i) => (
              <ellipse cx={chX + (rnd(i * 13) - 0.5) * 820} cy={chY + (rnd(i * 17) - 0.5) * 200}
                fill="#B83A10" key={`d${i}`} opacity="0.5" rx={26 + rnd(i) * 60} ry={10 + rnd(i * 3) * 18} />
            ))}
            {/* depth arrows */}
            {[0, 1].map((i) => (
              <g key={i} opacity={prog(frame, START[2] * fps + 24 + i * 22, 18)}
                transform={`translate(${portrait ? -430 : -760} ${surfY + 240 + i * 300})`}>
                <path d="M0 -70 L0 46" stroke="#F6C94E" strokeLinecap="round" strokeWidth="15" />
                <polygon fill="#F6C94E" points="-27,36 27,36 0,88" />
              </g>
            ))}
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: chX, y: chY, z: 0}} color="#FF8A3E" dx={portrait ? 0 : 430} dy={portrait ? -330 : -190}
        fontFamily={font} progress={window01(frame, START[2] * fps + 96, START[3] * fps + 4, 20, 14)}>
        গলা পাথর = ম্যাগমা
      </Callout>
      <Callout anchor={{x: portrait ? -430 : -760, y: surfY + 420, z: 0}} color="#F6C94E" dx={portrait ? 60 : 240} dy={-60}
        fontFamily={font} progress={window01(frame, START[2] * fps + 30, START[3] * fps + 4, 20, 14)}>
        মাটির অনেক গভীরে
      </Callout>
    </>
  );
};

/* S4: magma close-up, gas bubbles swelling, pressure gauge */
const Scene4: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const gauge = easeIO(p);
  const needle = -115 + gauge * 215;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 78%, #8A2E0E 0%, #4A1A0C 45%, #1E0C08 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          {/* rock walls */}
          <path d="M-2600 -1200 L-620 -1200 Q-760 -200 -660 500 Q-600 1000 -720 1900 L-2600 1900 Z" fill="#2E1E18" />
          <path d="M2600 -1200 L640 -1200 Q780 -150 680 520 Q620 1020 740 1900 L2600 1900 Z" fill="#2E1E18" />
          {Array.from({length: 60}, (_, i) => (
            <ellipse cx={(i % 2 ? 1 : -1) * (700 + rnd(i * 7) * 900)} cy={-900 + rnd(i * 11) * 2100}
              fill={i % 3 ? 'rgba(0,0,0,0.3)' : 'rgba(255,190,150,0.08)'} key={i}
              rx={30 + rnd(i * 13) * 90} ry={16 + rnd(i * 17) * 40} />
          ))}
          {/* cracks glowing in walls */}
          {[-1, 1].map((s) => (
            <path d={`M${s * 660} ${portrait ? -500 : -380} Q${s * 600} ${portrait ? -80 : -40} ${s * 680} ${portrait ? 420 : 330}`}
              fill="none" key={s} opacity={0.35 + gauge * 0.6} stroke="#FF7A2E" strokeLinecap="round" strokeWidth={5 + gauge * 7} />
          ))}
          {/* magma pool */}
          <path d={`M-2600 ${portrait ? 560 : 330} Q-700 ${portrait ? 430 : 220} 0 ${portrait ? 520 : 300} Q750 ${portrait ? 420 : 210} 2600 ${portrait ? 560 : 330} L2600 1900 L-2600 1900 Z`}
            fill="#C83E12" />
          <path d={`M-2600 ${portrait ? 620 : 390} Q-650 ${portrait ? 500 : 290} 60 ${portrait ? 590 : 365} Q800 ${portrait ? 490 : 280} 2600 ${portrait ? 620 : 390} L2600 1900 L-2600 1900 Z`}
            fill="#E85E1E" opacity="0.9" />
          {Array.from({length: 26}, (_, i) => (
            <ellipse cx={-1300 + rnd(i * 7) * 2600} cy={(portrait ? 640 : 420) + rnd(i * 11) * 520}
              fill={i % 3 ? '#FF9A3E' : '#8A2A0C'} key={i} opacity="0.55"
              rx={40 + rnd(i * 13) * 120} ry={13 + rnd(i * 17) * 26} />
          ))}
          {/* swelling gas bubbles */}
          {Array.from({length: 30}, (_, i) => {
            const cyc = ((frame * (0.85 + rnd(i * 3) * 0.8) + i * 83) % 280) / 280;
            const x = (rnd(i * 7) - 0.5) * (portrait ? 980 : 1500) + Math.sin(frame / 17 + i * 2.4) * 22;
            const y = (portrait ? 700 : 470) - cyc * (portrait ? 1150 : 830);
            const r = (9 + cyc * 44) * (0.7 + rnd(i * 11) * 0.7);
            return (
              <g key={i}>
                <circle cx={x} cy={y} fill="rgba(255,233,168,0.30)" opacity={0.95 - cyc * 0.25} r={r}
                  stroke="rgba(255,246,216,0.85)" strokeWidth="3.5" />
                <ellipse cx={x - r * 0.34} cy={y - r * 0.38} fill="rgba(255,255,255,0.75)" rx={r * 0.3} ry={r * 0.18} />
              </g>
            );
          })}
          <Sparks frame={frame} n={22} opacity={0.75} power={0.5} />
          <g transform={`translate(0 ${portrait ? 480 : 260})`}><Sparks frame={frame} n={18} opacity={0.6} power={0.42} /></g>
          {/* pressure gauge */}
          <g transform={`translate(${portrait ? 330 : 640} ${portrait ? -640 : -330})`}>
            <circle cx="0" cy="0" fill="#FFF6E2" r="150" stroke="#5A3A22" strokeWidth="16" />
            {Array.from({length: 11}, (_, i) => {
              const a = (-205 + i * 23) * Math.PI / 180;
              return <line key={i} stroke={i > 7 ? '#C81E1E' : '#5A4632'} strokeLinecap="round" strokeWidth={i % 5 === 0 ? 9 : 5}
                x1={Math.cos(a) * 108} x2={Math.cos(a) * 130} y1={Math.sin(a) * 108} y2={Math.sin(a) * 130} />;
            })}
            <path d="M62 92 A110 110 0 0 0 108 -34" fill="none" stroke="#C81E1E" strokeLinecap="round" strokeWidth="15" />
            <g transform={`rotate(${needle})`}>
              <path d="M-14 26 L0 -118 L14 26 Z" fill="#C81E1E" />
            </g>
            <circle cx="0" cy="0" fill="#3A2A1E" r="21" />
            <text fill="#7A3A10" fontFamily={font} fontSize="40" fontWeight="700" textAnchor="middle" x="0" y="96">চাপ</text>
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: portrait ? -180 : -330, y: portrait ? -260 : -180, z: 0}} color="#FFE9A8" dx={portrait ? -40 : -210} dy={-150}
        fontFamily={font} progress={window01(frame, START[3] * fps + 46, START[4] * fps + 4, 20, 14)}>
        গ্যাস বুদবুদ হয়ে ফুলছে
      </Callout>
    </>
  );
};

/* S5: pressure builds, rock cracks, BOOM at "প্রচণ্ড বিস্ফোরণ!" */
const Scene5: React.FC<SceneProps> = ({frame, fps, font, portrait, local, p, opacity}) => {
  const boomT = 7.35; // local seconds, on বিস্ফোরণ
  const boom = clamp01((local - boomT) / 0.5);
  const build = clamp01(local / boomT);
  const shake = local < boomT ? Math.sin(frame * 2.1) * (2 + build * 9) : Math.sin(frame * 2.6) * 7 * (1 - boom);
  const mx = portrait ? 0 : 190; const my = portrait ? -430 : -300;
  const groundY = portrait ? 560 : 300;
  const flash = local > boomT && local < boomT + 0.55 ? 1 - (local - boomT) / 0.55 : 0;
  return (
    <>
      <Bg background={boom > 0.4
        ? 'linear-gradient(180deg,#5A4A52 0%,#8A6A5E 45%,#C89A72 100%)'
        : 'linear-gradient(180deg,#7EC8E8 0%,#C8E2EE 50%,#EED9B4 100%)'} opacity={opacity} />
      <Layer z={1400}>
        <At x={-700 + frame * 0.4} y={portrait ? -1120 : -780}><DCloud darkness={0.25 + boom * 0.55} scale={1.8} warm={boom * 0.6} /></At>
        <At x={520 + frame * 0.3} y={portrait ? -1240 : -860}><DCloud darkness={0.2 + boom * 0.5} scale={1.35} warm={boom * 0.6} /></At>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(${shake} ${Math.abs(shake) * 0.4})`}>
            <Hills dark={boom * 0.35} portrait={portrait} y={groundY} />
            <g transform={`translate(${mx} ${my})`}>
              <Plume dark={0.45 + boom * 0.45} frame={frame} h={(portrait ? 400 : 350) + boom * 260} opacity={0.8} spread={1 + boom * 0.7} />
              <Mountain dark={boom * 0.25} frame={frame} glow={0.7 + build * 0.8 + boom} h={portrait ? 950 : 700}
                lava={0.45 + build * 0.4 + boom * 0.15} w={portrait ? 1080 : 1180} />
              {/* glowing cracks spreading before boom */}
              {[-1, 1].map((s) => (
                <path d={`M${s * 60} 30 Q${s * 190} 190 ${s * 150} 360 Q${s * 260} 520 ${s * 230} ${portrait ? 760 : 620}`}
                  fill="none" key={s} opacity={build * 0.95} stroke="#FF8A3E" strokeDasharray="900"
                  strokeDashoffset={900 * (1 - build)} strokeLinecap="round" strokeWidth={6 + build * 8} />
              ))}
              <Sparks frame={frame} n={30 + Math.round(boom * 40)} opacity={0.5 + build * 0.5} power={0.6 + build * 0.5 + boom * 1.5} />
              {/* explosion fountain + rocks */}
              {boom > 0 ? (
                <g>
                  <path d={`M-90 10 Q0 ${-560 * boom - 120} 90 10 Q40 ${-260 * boom} 0 ${-200 * boom} Q-40 ${-260 * boom} -90 10 Z`}
                    fill="#FF7A2E" opacity={0.92 * boom} />
                  <path d={`M-48 6 Q0 ${-470 * boom - 80} 48 6 Q20 ${-210 * boom} 0 ${-160 * boom} Q-20 ${-210 * boom} -48 6 Z`}
                    fill="#FFC65E" opacity={0.95 * boom} />
                  {Array.from({length: 30}, (_, i) => {
                    const cyc = clamp01(boom * 1.15 - rnd(i * 3) * 0.25);
                    const ang = (rnd(i * 7) - 0.5) * 1.7;
                    const v = 420 + rnd(i * 11) * 520;
                    const x = Math.sin(ang) * v * cyc;
                    const y = -Math.cos(ang) * v * cyc + 560 * cyc * cyc;
                    const s = 13 + rnd(i * 13) * 30;
                    return <polygon fill={i % 3 ? '#4A3430' : '#7A3A22'} key={i} opacity={boom}
                      points={`0,${-s} ${s * 0.8},${s * 0.4} ${-s * 0.7},${s * 0.7}`}
                      transform={`translate(${x} ${y}) rotate(${frame * (2 + rnd(i) * 3) + i * 40})`} />;
                  })}
                  {[0, 1, 2].map((i) => {
                    const rp = clamp01(boom * 1.3 - i * 0.16);
                    return <ellipse cx="0" cy={-60 - rp * 130} fill="none" key={i} opacity={(1 - rp) * 0.65}
                      rx={140 + rp * 980} ry={52 + rp * 330} stroke="#FFF0D8" strokeWidth={13 - i * 3} />;
                  })}
                </g>
              ) : null}
            </g>
            <Village color="#5A4632" lit={0.3 + boom * 0.6} opacity={0.95} scale={0.9} x0={-1250} x1={portrait ? -160 : -330} y={groundY + 128} />
            <DTree scale={1.0} x={portrait ? -460 : -860} y={groundY + 150} />
            <g transform={`translate(${portrait ? -320 : -560} ${portrait ? 760 : 478}) scale(${portrait ? 1.5 : 1.28})`}>
              <Boy frame={frame} pose={boom > 0 ? 'shield' : 'point'} />
            </g>
            <Grass color="#2F6B3C" frame={frame} h={42} n={34} x0={-1050} x1={1080} y={portrait ? 830 : 520} />
            {[0, 1, 2, 3].map((i) => (
              <Bird frame={frame} key={i} phase={i * 33} s={0.85}
                x={(portrait ? -520 : -980) + frame * (3 + i * 0.35) + i * 120} y={(portrait ? -820 : -430) + i * 64 - boom * 60} />
            ))}
          </g>
          {flash > 0 ? <rect fill="#FFF3D0" height="2400" opacity={flash * 0.75} width="5200" x="-2600" y="-1200" /> : null}
        </Svg>
      </Layer>
      <Callout anchor={{x: mx, y: my + 120, z: 0}} color="#FF8A3E" dx={portrait ? 230 : 400} dy={portrait ? 60 : 30}
        fontFamily={font} progress={window01(frame, START[4] * fps + 46, START[5] * fps + 4, 20, 14)}>
        গ্যাসের চাপ ঠেলে তুলছে
      </Callout>
      {boom > 0.15 ? (
        <Layer z={-200}>
          <At x={portrait ? 0 : mx + 330} y={portrait ? -760 : -560}>
            <div style={{color: '#FF5A1E', fontFamily: font, fontSize: portrait ? 104 : 118, fontWeight: 700, opacity: boom,
              textShadow: '0 5px 0 rgba(90,20,0,0.55), 0 16px 40px rgba(0,0,0,0.4)',
              transform: `rotate(-4deg) scale(${0.7 + boom * 0.42})`}}>বিস্ফোরণ!</div>
          </At>
        </Layer>
      ) : null}
    </>
  );
};

/* S6: ash cloud sky, lava river flowing down (split: focus shifts down) */
const Scene6: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const shift = easeIO(clamp01((p - 0.45) / 0.5));
  const mx = portrait ? -40 : 60; const my = portrait ? -430 : -270;
  const groundY = portrait ? 560 : 300;
  return (
    <>
      <Bg background="linear-gradient(180deg,#4A3E46 0%,#7A5E54 42%,#C89A72 78%,#E8C898 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(${-shift * (portrait ? 0 : 90)} ${-shift * 130}) scale(${1 + shift * 0.14})`}>
            {/* ash cloud bank */}
            {Array.from({length: 30}, (_, i) => (
              <ellipse cx={-1500 + i * 105 + Math.sin(frame / 30 + i) * 16} cy={(portrait ? -980 : -640) + (rnd(i * 7) - 0.5) * 210}
                fill={mixHex('#5E5258', '#2E262C', rnd(i * 11))} key={i} opacity={0.55 + rnd(i * 13) * 0.35}
                rx={150 + rnd(i * 17) * 170} ry={62 + rnd(i * 19) * 60} />
            ))}
            {/* falling ash */}
            {Array.from({length: 70}, (_, i) => {
              const cyc = ((frame * (1 + rnd(i) * 0.8) + i * 71) % 420) / 420;
              return <circle cx={-1400 + rnd(i * 7) * 2800 + Math.sin(frame / 16 + i) * 24}
                cy={(portrait ? -900 : -580) + cyc * (portrait ? 1750 : 1150)} fill="#D8CCC2" key={i}
                opacity={0.35 + rnd(i * 11) * 0.45} r={2.4 + rnd(i * 13) * 3.6} />;
            })}
            <Hills dark={0.42} portrait={portrait} y={groundY} />
            <g transform={`translate(${mx} ${my})`}>
              <Plume dark={0.85} frame={frame} h={portrait ? 520 : 460} spread={1.5} />
              <Mountain dark={0.3} frame={frame} glow={1.15} h={portrait ? 990 : 720} lava={1} w={portrait ? 1020 : 1080} />
              <Sparks frame={frame} n={44} power={0.95} />
            </g>
            {/* lava river pooling at base */}
            <path d={`M${mx + 120} ${groundY + 150} Q${mx + 520} ${groundY + 210} ${portrait ? 620 : 1180} ${groundY + 300} L${portrait ? 620 : 1180} ${groundY + 430} Q${mx + 420} ${groundY + 330} ${mx + 60} ${groundY + 280} Z`}
              fill="#C83E12" opacity="0.95" />
            <path d={`M${mx + 150} ${groundY + 185} Q${mx + 520} ${groundY + 245} ${portrait ? 600 : 1140} ${groundY + 330}`}
              fill="none" stroke="#FFB84E" strokeDasharray="30 40" strokeDashoffset={-frame * 3.2} strokeLinecap="round" strokeWidth="17" />
            {Array.from({length: 16}, (_, i) => (
              <ellipse cx={mx + 220 + rnd(i * 7) * (portrait ? 380 : 780)} cy={groundY + 230 + rnd(i * 11) * 130}
                fill="#FF9A3E" key={i} opacity="0.6" rx={26 + rnd(i * 13) * 54} ry={9 + rnd(i * 17) * 15} />
            ))}
            <Village color="#3E322A" lit={0.85} opacity={0.95} scale={0.9} x0={-1250} x1={portrait ? -300 : -520} y={groundY + 128} />
            <DTree scale={0.95} tint={0.55} x={portrait ? -470 : -900} y={groundY + 155} />
            <Grass color="#24382A" frame={frame} h={40} n={32} x0={-1050} x1={portrait ? 120 : 260} y={portrait ? 830 : 520} />
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: mx, y: my - 240, z: 0}} color="#D8CCC2" dx={portrait ? -170 : -420} dy={portrait ? -60 : -40}
        fontFamily={font} progress={window01(frame, START[5] * fps + 30, START[6] * fps + 4, 20, 14)}>
        ছাইয়ের বিশাল মেঘ
      </Callout>
      <Callout anchor={{x: mx + (portrait ? 260 : 520), y: groundY + 250, z: 0}} color="#FF8A3E" dx={portrait ? -60 : 130} dy={portrait ? -170 : -180}
        fontFamily={font} progress={window01(frame, START[5] * fps + 96, START[6] * fps + 4, 20, 14)}>
        বাইরে এলেই লাভা
      </Callout>
    </>
  );
};

/* S7: lava burns, then cools into black rock (split at ঠান্ডা) */
const Scene7: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const cool = easeIO(clamp01((p - 0.48) / 0.46));
  const groundY = portrait ? 430 : 250;
  return (
    <>
      <Bg background={cool > 0.5
        ? 'linear-gradient(180deg,#8ED0EE 0%,#C8E8F4 55%,#E8E0C8 100%)'
        : 'linear-gradient(180deg,#6E5248 0%,#A87A5E 55%,#D9A878 100%)'} opacity={opacity} />
      <Layer z={1400}>
        <At x={-700 + frame * 0.45} y={portrait ? -1100 : -760}><DCloud darkness={0.55 * (1 - cool)} scale={1.7} warm={(1 - cool) * 0.5} /></At>
        <At x={520 + frame * 0.3} y={portrait ? -1230 : -850}><DCloud darkness={0.4 * (1 - cool)} scale={1.3} warm={(1 - cool) * 0.5} /></At>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <Hills dark={0.3 * (1 - cool)} portrait={portrait} y={groundY} />
          {/* lava field foreground */}
          <path d={`M-2600 ${groundY + 240} Q-800 ${groundY + 140} 200 ${groundY + 230} Q1200 ${groundY + 150} 2600 ${groundY + 260} L2600 1900 L-2600 1900 Z`}
            fill={mixHex('#C83E12', '#2E2624', cool)} />
          <path d={`M-2600 ${groundY + 330} Q-600 ${groundY + 240} 400 ${groundY + 320} Q1400 ${groundY + 250} 2600 ${groundY + 350} L2600 1900 L-2600 1900 Z`}
            fill={mixHex('#E85E1E', '#3E3432', cool)} opacity="0.92" />
          {/* glowing cracks fade as it cools */}
          {Array.from({length: 22}, (_, i) => {
            const x = -1350 + rnd(i * 7) * 2700; const y = groundY + 300 + rnd(i * 11) * 430;
            return <path d={`M${x} ${y} l${60 + rnd(i) * 130} ${14 + rnd(i * 3) * 30} l${-40 - rnd(i * 5) * 70} ${26 + rnd(i * 7) * 26}`}
              fill="none" key={i} opacity={(1 - cool * 0.88) * (0.55 + 0.45 * Math.sin(frame / 11 + i * 2.2))}
              stroke="#FFC65E" strokeLinecap="round" strokeWidth={5 + rnd(i * 13) * 6} />;
          })}
          {/* crust plates */}
          {Array.from({length: 26}, (_, i) => {
            const x = -1400 + rnd(i * 17) * 2800; const y = groundY + 290 + rnd(i * 19) * 470;
            const s = 55 + rnd(i * 23) * 110;
            return <polygon fill={mixHex('#7A2A10', '#241C1A', cool)} key={i} opacity={0.35 + cool * 0.6}
              points={`${x},${y} ${x + s},${y + s * 0.22} ${x + s * 0.7},${y + s * 0.52} ${x + s * 0.1},${y + s * 0.46}`} />;
          })}
          {/* burning trees -> bare, then sprouts */}
          {[-820, -430, 520, 880].map((x, i) => (
            <g key={i}>
              <DTree flip={i % 2 === 1} scale={0.92} tint={0.85 - cool * 0.45} x={portrait ? x * 0.55 : x} y={groundY + 205} />
              {cool < 0.7 ? (
                <g opacity={(1 - cool / 0.7) * 0.95} transform={`translate(${portrait ? x * 0.55 : x} ${groundY + 60})`}>
                  {Array.from({length: 12}, (_, k) => {
                    const cyc = ((frame * 2.2 + k * 37 + i * 61) % 110) / 110;
                    return <circle cx={(rnd(k * 7 + i) - 0.5) * 150} cy={-cyc * 210} fill={cyc < 0.5 ? '#FFB84E' : '#E84E1E'}
                      key={k} opacity={0.9 - cyc * 0.5} r={7 + rnd(k * 11) * 15 * (1 - cyc * 0.6)} />;
                  })}
                </g>
              ) : null}
            </g>
          ))}
          {/* steam wisps as cooling */}
          {cool > 0.15 ? Array.from({length: 18}, (_, i) => {
            const cyc = ((frame * 0.9 + i * 67) % 260) / 260;
            return <ellipse cx={-1200 + rnd(i * 7) * 2400 + Math.sin(frame / 20 + i) * 30}
              cy={groundY + 330 - cyc * 330} fill="#FFFFFF" key={i} opacity={cool * 0.3 * (1 - cyc)}
              rx={44 + cyc * 80} ry={20 + cyc * 34} />;
          }) : null}
          {/* new sprouts on cooled rock */}
          {cool > 0.55 ? Array.from({length: 14}, (_, i) => {
            const x = -1100 + rnd(i * 29) * 2200; const y = groundY + 380 + rnd(i * 31) * 330;
            const g = clamp01((cool - 0.55) / 0.4);
            return (
              <g key={i} opacity={g} transform={`translate(${x} ${y}) scale(${g})`}>
                <path d="M0 0 Q-4 -34 -22 -48 M0 0 Q2 -40 4 -58 M0 0 Q8 -32 26 -44" fill="none" stroke="#3E9E5A" strokeLinecap="round" strokeWidth="7" />
                <ellipse cx="-26" cy="-52" fill="#57BC74" rx="17" ry="9" transform="rotate(-32 -26 -52)" />
                <ellipse cx="30" cy="-48" fill="#57BC74" rx="17" ry="9" transform="rotate(28 30 -48)" />
              </g>
            );
          }) : null}
          <Grass color={mixHex('#4A3A2A', '#2F6B3C', cool)} frame={frame} h={38} n={30} x0={-1050} x1={1080} y={portrait ? 860 : 545} />
        </Svg>
      </Layer>
      <Callout anchor={{x: portrait ? -200 : -430, y: groundY + 330, z: 0}} color="#FF8A3E" dx={portrait ? 40 : 60} dy={portrait ? -260 : -230}
        fontFamily={font} progress={window01(frame, START[6] * fps + 34, START[7] * fps + 4, 20, 14)}>
        পথের সব পুড়িয়ে দেয়
      </Callout>
      <Callout anchor={{x: portrait ? 220 : 520, y: groundY + 420, z: 0}} color="#8ED0A8" dx={portrait ? -70 : 40} dy={portrait ? -300 : -260}
        fontFamily={font} progress={window01(frame, START[6] * fps + 102, START[7] * fps + 4, 20, 14)}>
        ঠান্ডা হলে শক্ত পাথর
      </Callout>
    </>
  );
};

/* S8: undersea lava piles up, new island rises */
const Scene8: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const rise = easeIO(clamp01((p - 0.3) / 0.62));
  const seaY = portrait ? -180 : -140;
  const islY = seaY + 330 - rise * 370;
  return (
    <>
      <Bg background="linear-gradient(180deg,#8ED0EE 0%,#C8E8F4 34%,#2E7EA8 36%,#14425E 100%)" opacity={opacity} />
      <Layer z={1400}>
        <At x={-720 + frame * 0.5} y={portrait ? -1020 : -720}><DCloud scale={1.7} /></At>
        <At x={480 + frame * 0.35} y={portrait ? -1140 : -800}><DCloud scale={1.3} /></At>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <circle cx={portrait ? 400 : 780} cy={seaY - 300} fill="#FFE9A8" r="76" />
          <circle cx={portrait ? 400 : 780} cy={seaY - 300} fill="#FFF6D8" r="55" />
          {/* sea */}
          <path d={`M-2600 ${seaY} Q-1300 ${seaY - 34} 0 ${seaY} Q1300 ${seaY + 34} 2600 ${seaY} L2600 1900 L-2600 1900 Z`} fill="#2E7EA8" opacity="0.92" />
          <path d={`M-2600 ${seaY + 190} Q-900 ${seaY + 130} 300 ${seaY + 200} Q1500 ${seaY + 140} 2600 ${seaY + 210} L2600 1900 L-2600 1900 Z`} fill="#1E5E84" opacity="0.85" />
          {/* light rays underwater */}
          {[-700, -260, 240, 700].map((x, i) => (
            <polygon fill="rgba(190,235,255,0.13)" key={i}
              points={`${x},${seaY} ${x + 130},${seaY} ${x + 330},${seaY + 980} ${x + 60},${seaY + 980}`} />
          ))}
          {/* seabed */}
          <path d={`M-2600 ${seaY + 880} Q-700 ${seaY + 740} 200 ${seaY + 850} Q1300 ${seaY + 760} 2600 ${seaY + 900} L2600 1900 L-2600 1900 Z`} fill="#3A2E26" />
          {/* underwater volcano cone */}
          <g transform={`translate(0 ${seaY + 830})`}>
            <path d={`M-620 130 L-150 -560 Q0 -610 150 -560 L620 130 Q0 200 -620 130 Z`} fill="#4A3430" />
            <path d="M-620 130 L-150 -560 L-40 -560 L-260 130 Z" fill="rgba(255,214,170,0.12)" />
            {Array.from({length: 18}, (_, i) => (
              <ellipse cx={(rnd(i * 7) - 0.5) * 760} cy={-60 - rnd(i * 11) * 420} fill="rgba(0,0,0,0.25)" key={i}
                rx={24 + rnd(i * 13) * 60} ry={11 + rnd(i * 17) * 22} />
            ))}
            {/* lava pillows */}
            {Array.from({length: 16}, (_, i) => {
              const x = (rnd(i * 19) - 0.5) * 560; const y = -470 + rnd(i * 23) * 430;
              return <ellipse cx={x} cy={y} fill={i % 3 ? '#8A3A22' : '#C85E2E'} key={i} opacity="0.9"
                rx={42 + rnd(i * 29) * 62} ry={24 + rnd(i * 31) * 30} />;
            })}
            <ellipse cx="0" cy="-578" fill="#FF7A2E" opacity={0.55 + 0.35 * Math.sin(frame / 10)} rx="128" ry="34" />
            <ellipse cx="0" cy="-584" fill="#FFC65E" opacity="0.8" rx="66" ry="18" />
          </g>
          {/* steam bubbles rising */}
          {Array.from({length: 40}, (_, i) => {
            const cyc = ((frame * (1.2 + rnd(i) * 0.9) + i * 59) % 300) / 300;
            const y = seaY + 240 - cyc * 430;
            if (y < seaY - 30) return null;
            return <circle cx={(rnd(i * 7) - 0.5) * 620 + Math.sin(frame / 15 + i * 2) * 26} cy={y}
              fill="rgba(230,248,255,0.4)" key={i} opacity={0.85 - cyc * 0.4} r={5 + cyc * 21}
              stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" />;
          })}
          {/* fish */}
          {[0, 1, 2, 3, 4].map((i) => {
            const fx = -1150 + ((frame * (2.4 + i * 0.4) + i * 430) % 2400);
            const fy = seaY + 420 + i * 95 + Math.sin(frame / 13 + i * 2) * 16;
            return (
              <g key={i} opacity="0.85" transform={`translate(${fx} ${fy})`}>
                <ellipse cx="0" cy="0" fill={['#F6C94E', '#7EC8E8', '#F29A6A', '#9AD8A8', '#E88AB0'][i]} rx="44" ry="20" />
                <polygon fill={['#D9A84E', '#5EA8C8', '#D97A4A', '#7AB888', '#C86A90'][i]} points="-40,0 -76,-24 -76,24" />
                <circle cx="24" cy="-5" fill="#12303E" r="5.5" />
              </g>
            );
          })}
          {/* new island above waves */}
          <g transform={`translate(0 ${islY})`}>
            <path d="M-430 130 Q-300 -60 -120 -96 Q40 -150 210 -84 Q380 -30 430 130 Q0 196 -430 130 Z" fill="#4A3430" />
            <path d="M-430 130 Q-300 -60 -120 -96 Q-160 40 -190 150 Z" fill="rgba(255,214,170,0.15)" />
            <ellipse cx="30" cy="-104" fill="#FF7A2E" opacity={0.5 + rise * 0.4} rx="104" ry="27" />
            <Plume dark={0.5} frame={frame} h={300} opacity={rise} spread={0.8} />
            <g transform="translate(0 -118)"><Sparks frame={frame} n={20} opacity={rise} power={0.5} /></g>
            {rise > 0.72 ? (
              <g opacity={clamp01((rise - 0.72) / 0.26)}>
                <DTree scale={0.62} x={-270} y={66} />
                <DTree flip scale={0.52} x={300} y={80} />
                <Grass color="#2F6B3C" frame={frame} h={34} n={18} x0={-380} x1={390} y={128} />
              </g>
            ) : null}
          </g>
          {/* wave foam around island */}
          {Array.from({length: 20}, (_, i) => (
            <ellipse cx={-1250 + i * 132 + Math.sin(frame / 12 + i * 1.7) * 20} cy={seaY + 16 + (i % 3) * 26}
              fill="#EAF7FF" key={i} opacity={0.5 + 0.3 * Math.sin(frame / 10 + i)} rx={52 + rnd(i) * 40} ry="13" />
          ))}
          <ellipse cx="0" cy={seaY + 30} fill="none" opacity={rise * 0.8} rx={470 + Math.sin(frame / 9) * 22} ry="42"
            stroke="#EAF7FF" strokeWidth="9" />
          {/* steam cloud where lava meets sea */}
          {rise > 0.25 && rise < 0.95 ? (
            <g transform={`translate(0 ${seaY - 40})`}>
              {Array.from({length: 14}, (_, i) => {
                const cyc = ((frame * 1.4 + i * 53) % 200) / 200;
                return <ellipse cx={(rnd(i * 7) - 0.5) * 560 + cyc * 120} cy={-cyc * 260} fill="#FFFFFF" key={i}
                  opacity={0.42 * (1 - cyc)} rx={46 + cyc * 96} ry={24 + cyc * 44} />;
              })}
            </g>
          ) : null}
          {[0, 1].map((i) => (
            <Bird frame={frame} key={i} phase={i * 47} s={0.8}
              x={(portrait ? 520 : 980) - frame * (2.5 + i * 0.4) - i * 170} y={seaY - 330 + i * 74} />
          ))}
        </Svg>
      </Layer>
      <Callout anchor={{x: 0, y: islY - 90, z: 0}} color="#8ED0A8" dx={portrait ? -240 : -480} dy={portrait ? -90 : -110}
        fontFamily={font} progress={window01(frame, START[7] * fps + 78, START[8] * fps + 4, 20, 14)}>
        নতুন দ্বীপ!
      </Callout>
    </>
  );
};

/* S9: definition — অগ্ন্যুৎপাত / আগ্নেয়গিরি hero */
const Scene9: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const mx = portrait ? 0 : -260; const my = portrait ? -470 : -320;
  const groundY = portrait ? 560 : 300;
  const a1 = prog(frame, START[8] * fps + 52, 22);
  const a2 = prog(frame, START[8] * fps + 118, 22);
  return (
    <>
      <Bg background="linear-gradient(180deg,#3E3442 0%,#7A5E54 48%,#D9A878 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          {Array.from({length: 24}, (_, i) => (
            <ellipse cx={-1500 + i * 130 + Math.sin(frame / 32 + i) * 15} cy={(portrait ? -1020 : -670) + (rnd(i * 7) - 0.5) * 190}
              fill={mixHex('#5E5258', '#322A30', rnd(i * 11))} key={i} opacity={0.5 + rnd(i * 13) * 0.35}
              rx={140 + rnd(i * 17) * 160} ry={58 + rnd(i * 19) * 56} />
          ))}
          <Hills dark={0.38} portrait={portrait} y={groundY} />
          <g transform={`translate(${mx} ${my})`}>
            <Plume dark={0.8} frame={frame} h={portrait ? 470 : 420} spread={1.35} />
            <Mountain dark={0.22} frame={frame} glow={1.2} h={portrait ? 980 : 730} lava={1} w={portrait ? 1020 : 1060} />
            <Sparks frame={frame} n={48} power={1.05} />
          </g>
          <Village color="#3E322A" lit={0.85} opacity={0.95} scale={0.9} x0={portrait ? -1250 : 240} x1={1250} y={groundY + 128} />
          <DTree flip scale={0.95} tint={0.5} x={portrait ? 470 : 900} y={groundY + 155} />
          <g transform={`translate(${portrait ? 330 : 600} ${portrait ? 760 : 478}) scale(${portrait ? 1.5 : 1.28})`}>
            <Boy frame={frame} pose="point" />
          </g>
          <Grass color="#24382A" frame={frame} h={40} n={32} x0={-1050} x1={1080} y={portrait ? 830 : 520} />
          {/* definition pills with leader lines */}
          <g opacity={a1}>
            <line stroke="#F6C94E" strokeDasharray="9 9" strokeWidth="4"
              x1={mx} x2={portrait ? -250 : -640} y1={my - 190} y2={portrait ? -880 : -560} />
            <Pill color="#FF8A3E" font={font} fontSize={portrait ? 46 : 50} text="ঘটনা = অগ্ন্যুৎপাত"
              x={portrait ? -250 : -640} y={portrait ? -920 : -600} />
          </g>
          <g opacity={a2}>
            <line stroke="#8ED0A8" strokeDasharray="9 9" strokeWidth="4"
              x1={mx + 190} x2={portrait ? 270 : 330} y1={my + 300} y2={portrait ? -120 : -60} />
            <Pill color="#8ED0A8" font={font} fontSize={portrait ? 46 : 50} text="পাহাড় = আগ্নেয়গিরি"
              x={portrait ? 270 : 330} y={portrait ? -160 : -100} />
          </g>
        </Svg>
      </Layer>
    </>
  );
};

/* S10: rule chain 4 steps */
const Scene10: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const steps = [
    {t: 'গলা পাথর', c: '#FF8A3E', icon: 'magma'},
    {t: 'আটকানো গ্যাস', c: '#FFE9A8', icon: 'gas'},
    {t: 'বাড়তি চাপ', c: '#F6C94E', icon: 'gauge'},
    {t: 'অগ্ন্যুৎপাত', c: '#FF5A1E', icon: 'boom'},
  ];
  const pos = portrait
    ? [{x: -262, y: -330}, {x: 262, y: -330}, {x: -262, y: 300}, {x: 262, y: 300}]
    : [{x: -660, y: 90}, {x: -222, y: 90}, {x: 222, y: 90}, {x: 660, y: 90}];
  const iconDraw = (kind: string) => {
    if (kind === 'magma') return (
      <g><path d="M-95 62 Q-80 -30 -20 -44 Q50 -66 92 -18 Q105 34 70 62 Q0 84 -95 62 Z" fill="#E85E1E" />
        <ellipse cx="-18" cy="-6" fill="#FFC65E" rx="42" ry="17" />
        {[[-48, 26], [34, 30], [8, -34]].map(([x, y], i) => <circle cx={x} cy={y} fill="#FFE9A8" key={i} r={9 + i * 3} />)}</g>
    );
    if (kind === 'gas') return (
      <g>{[[-52, 34, 30], [6, 8, 42], [58, 40, 26], [-16, -46, 24], [44, -34, 18]].map(([x, y, r], i) => (
        <g key={i}><circle cx={x} cy={y} fill="rgba(255,233,168,0.32)" r={r} stroke="#FFF6D8" strokeWidth="4" />
          <ellipse cx={x - r * 0.34} cy={y - r * 0.38} fill="rgba(255,255,255,0.8)" rx={r * 0.3} ry={r * 0.18} /></g>
      ))}</g>
    );
    if (kind === 'gauge') return (
      <g><circle cx="0" cy="0" fill="#FFF6E2" r="84" stroke="#5A3A22" strokeWidth="11" />
        <path d="M36 52 A62 62 0 0 0 60 -20" fill="none" stroke="#C81E1E" strokeLinecap="round" strokeWidth="11" />
        <g transform={`rotate(${-40 + p * 130})`}><path d="M-9 16 L0 -66 L9 16 Z" fill="#C81E1E" /></g>
        <circle cx="0" cy="0" fill="#3A2A1E" r="13" /></g>
    );
    return (
      <g><path d="M-88 66 L-26 -28 Q0 -44 26 -28 L88 66 Q0 88 -88 66 Z" fill="#5E463C" />
        <path d="M-24 -30 Q0 -118 24 -30 Q10 -62 0 -52 Q-10 -62 -24 -30 Z" fill="#FF7A2E" />
        <path d="M-12 -34 Q0 -92 12 -34 Q5 -56 0 -48 Q-5 -56 -12 -34 Z" fill="#FFC65E" />
        {[[-52, -78], [48, -92], [0, -128]].map(([x, y], i) => <circle cx={x} cy={y} fill="#FF9A3E" key={i} r={8 + i * 2} />)}</g>
    );
  };
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 40%, #3A2430 0%, #1E141E 58%, #0C0810 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          <g opacity="0.5" transform={`translate(0 ${portrait ? 760 : 430}) scale(0.72)`}>
            <Mountain dark={0.55} frame={frame} glow={0.8} h={560} lava={0.8} w={900} />
          </g>
          <Hills dark={0.72} portrait={portrait} y={portrait ? 700 : 400} />
          {steps.map((s, i) => {
            const appear = prog(frame, START[9] * fps + 34 + i * 34, 20);
            const pp = pos[i];
            const next = pos[i + 1];
            return (
              <g key={i}>
                {next ? (
                  <g opacity={prog(frame, START[9] * fps + 58 + i * 34, 16)}
                    transform={`translate(${(pp.x + next.x) / 2} ${(pp.y + next.y) / 2}) rotate(${portrait && i === 1 ? 90 : 0})`}>
                    <path d="M-34 0 L18 0" stroke="#F6C94E" strokeLinecap="round" strokeWidth="14" />
                    <polygon fill="#F6C94E" points="12,-24 54,0 12,24" />
                  </g>
                ) : null}
                <g opacity={appear} transform={`translate(${pp.x} ${pp.y + (1 - appear) * 44}) scale(${(portrait ? 0.92 : 0.84) * (0.86 + appear * 0.14)})`}>
                  <rect fill="rgba(24,14,18,0.92)" height="330" rx="34" stroke={s.c} strokeWidth="4" width="400" x="-200" y="-165" />
                  <circle cx="-142" cy="-108" fill={s.c} r="34" />
                  <text fill="#2A1410" fontFamily={font} fontSize="40" fontWeight="700" textAnchor="middle" x="-142" y="-94">
                    {['১', '২', '৩', '৪'][i]}
                  </text>
                  <g transform="translate(0 -28)">{iconDraw(s.icon)}</g>
                  <text fill="#FFFFFF" fontFamily={font} fontSize="52" fontWeight="700" textAnchor="middle" x="0" y="128">{s.t}</text>
                </g>
              </g>
            );
          })}
          <g transform={`translate(${portrait ? -360 : -830} ${portrait ? 860 : 520}) scale(${portrait ? 1.2 : 0.95})`}>
            <Boy dark={0.25} frame={frame} pose="open" />
          </g>
        </Svg>
      </Layer>
    </>
  );
};

/* S11: question — লাভা নাকি ম্যাগমা? comment prompt */
const Scene11: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const a1 = prog(frame, START[10] * fps + 88, 20);
  const a2 = prog(frame, START[10] * fps + 112, 20);
  const a3 = prog(frame, START[10] * fps + 140, 20);
  const card = (x: number, y: number, label: string, sub: string, color: string, appear: number, magma: boolean) => (
    <g opacity={appear} transform={`translate(${x} ${y + (1 - appear) * 50}) scale(${(portrait ? 0.8 : 1) * (0.88 + appear * 0.12 + Math.sin(frame / 13 + x) * 0.012)})`}>
      <rect fill="rgba(24,14,18,0.94)" height="430" rx="38" stroke={color} strokeWidth="5" width="470" x="-235" y="-215" />
      {magma ? (
        <g transform="translate(0 -52)">
          <path d="M-190 130 L-190 -40 Q-190 -120 -90 -128 L90 -128 Q190 -120 190 -40 L190 130 Z" fill="#3A2A24" />
          <path d="M-168 112 Q-150 6 -60 -12 Q60 -34 150 8 Q172 60 160 112 Q0 140 -168 112 Z" fill="#E85E1E" />
          <ellipse cx="-30" cy="34" fill="#FFC65E" rx="76" ry="26" />
          {[[-96, 62], [70, 70], [16, -2]].map(([bx, by], i) => <circle cx={bx} cy={by} fill="#FFE9A8" key={i} r={11 + i * 4} />)}
          <path d="M-190 -40 Q0 -86 190 -40 L190 -96 Q0 -140 -190 -96 Z" fill="#5E463C" />
        </g>
      ) : (
        <g transform="translate(0 -52)">
          <path d="M-190 130 L-56 -128 Q0 -150 56 -128 L190 130 Q0 162 -190 130 Z" fill="#5E463C" />
          <path d="M-30 -122 Q-14 -20 -44 60 Q-58 108 -34 132 L34 132 Q58 92 40 30 Q22 -50 30 -122 Q0 -140 -30 -122 Z" fill="#E85E1E" />
          <path d="M-8 -118 Q2 -30 -14 52 Q-20 100 -6 128" fill="none" stroke="#FFC65E" strokeDasharray="18 24"
            strokeDashoffset={-frame * 2.6} strokeLinecap="round" strokeWidth="11" />
          <ellipse cx="0" cy="-128" fill="#FF7A2E" rx="52" ry="15" />
        </g>
      )}
      <text fill="#FFFFFF" fontFamily={font} fontSize="76" fontWeight="700" textAnchor="middle" x="0" y="152">{label}</text>
      <text fill={color} fontFamily={font} fontSize="38" textAnchor="middle" x="0" y="200">{sub}</text>
    </g>
  );
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 38%, #402832 0%, #221420 58%, #0E0A12 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          <g opacity="0.42" transform={`translate(0 ${portrait ? 820 : 470}) scale(0.66)`}>
            <Mountain dark={0.6} frame={frame} glow={0.7} h={540} lava={0.75} w={880} />
          </g>
          <Hills dark={0.78} portrait={portrait} y={portrait ? 760 : 440} />
          {card(portrait ? -272 : -400, portrait ? -430 : -150, 'লাভা', 'বাইরে বেরিয়ে এলে', '#FF8A3E', a1, false)}
          {card(portrait ? 272 : 400, portrait ? -430 : -150, 'ম্যাগমা', 'মাটির নিচে থাকলে', '#F6C94E', a2, true)}
          <g opacity={Math.min(a1, a2)} transform={`translate(0 ${portrait ? -430 : -150})`}>
            <circle cx="0" cy="0" fill="#C81E1E" r="72" stroke="#FFF0D8" strokeWidth="6" />
            <text fill="#FFFFFF" fontFamily={font} fontSize="52" fontWeight="700" textAnchor="middle" x="0" y="19">নাকি</text>
          </g>
          {/* comment prompt */}
          <g opacity={a3} transform={`translate(0 ${(portrait ? 190 : 265) + (1 - a3) * 40})`}>
            <rect fill="#FFFFFF" height="150" rx="42" width={portrait ? 760 : 880} x={portrait ? -380 : -440} y="-75" />
            <polygon fill="#FFFFFF" points="-320,72 -260,72 -330,140" />
            <circle cx={portrait ? -300 : -362} cy="0" fill="#2E7DE0" r="42" />
            <path d="M-18 12 Q0 -26 18 12 Q8 4 0 4 Q-8 4 -18 12Z" fill="#FFFFFF"
              transform={`translate(${portrait ? -300 : -362} -2)`} />
            <text fill="#2A1E2E" fontFamily={font} fontSize={portrait ? 54 : 58} fontWeight="700" textAnchor="middle"
              x={portrait ? 34 : 30} y="20">কমেন্টে লেখো!</text>
            {[0, 1, 2].map((i) => (
              <circle cx={(portrait ? 262 : 330) + i * 44} cy={8 + Math.sin(frame / 6 + i * 1.4) * 9} fill="#2E7DE0" key={i} r="13" />
            ))}
          </g>
          <g transform={`translate(${portrait ? 350 : 760} ${portrait ? 640 : 430}) scale(${portrait ? 1.4 : 1.22})`}>
            <Boy dark={0.2} frame={frame} pose="think" />
          </g>
          <div style={{display: 'none'}}>{p}</div>
        </Svg>
      </Layer>
    </>
  );
};

/* S12: CTA end card */
const Scene12: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const appear = prog(frame, START[11] * fps + 2, 20);
  const pulse = 1 + 0.055 * Math.sin(frame / 5.2);
  const bellSwing = Math.sin(frame / 4.4) * 16 * Math.min(1, p * 3);
  const btn = (bg: string, label: string, icon: React.ReactNode, scale: number) => (
    <div style={{alignItems: 'center', background: bg, borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      color: '#FFFFFF', display: 'flex', fontFamily: font, fontSize: portrait ? 46 : 48, gap: 16, lineHeight: 1.25,
      padding: portrait ? '16px 40px 20px' : '16px 44px 20px', transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {icon}{label}
    </div>
  );
  return (
    <>
      <Bg background="linear-gradient(180deg,#3E3442 0%,#7A5E54 52%,#C89A72 100%)" opacity={opacity} />
      <Layer blur z={0}>
        <Svg>
          <Hills dark={0.4} portrait={portrait} y={portrait ? 620 : 360} />
          <g transform={`translate(0 ${portrait ? -560 : -400})`}>
            <Plume dark={0.7} frame={frame} h={portrait ? 420 : 360} spread={1.2} />
            <Mountain dark={0.28} frame={frame} glow={1.1} h={portrait ? 930 : 690} lava={0.95} w={portrait ? 980 : 1020} />
            <Sparks frame={frame} n={40} power={0.9} />
          </g>
          <Village color="#3E322A" lit={0.85} opacity={0.9} scale={0.85} x0={-1250} x1={1250} y={portrait ? 748 : 488} />
          <Grass color="#24382A" frame={frame} h={40} n={32} x0={-1050} x1={1080} y={portrait ? 870 : 560} />
        </Svg>
      </Layer>
      <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: portrait ? 30 : 26,
        left: '50%', maxWidth: portrait ? 860 : 1500, opacity: appear, position: 'absolute',
        top: portrait ? 980 : 610, transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`, width: 'max-content'}}>
        <div style={{background: 'rgba(30,14,16,0.9)', border: '2px solid #d4af37', borderRadius: 20, color: '#FFFFFF',
          fontFamily: font, fontSize: portrait ? 54 : 56, lineHeight: 1.3, padding: '14px 44px 18px',
          textAlign: 'center', whiteSpace: 'nowrap'}}>
          পরের ভিডিওটা <span style={{color: '#F6C94E'}}>পেতে</span>
        </div>
        <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 24 : 30}}>
          {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
            <span style={{borderBottom: '13px solid transparent', borderLeft: '22px solid #FFFFFF', borderTop: '13px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
          {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
          <div style={{alignItems: 'center', background: 'rgba(30,14,16,0.92)', border: '2px solid #F6C94E',
            borderRadius: '50%', display: 'flex', height: portrait ? 96 : 100, justifyContent: 'center',
            transform: `rotate(${bellSwing}deg)`, transformOrigin: '50% 12%', width: portrait ? 96 : 100}}>
            <svg height="54" viewBox="0 0 24 24" width="54">
              <path d="M12 3a6 6 0 0 1 6 6c0 4 1.4 5.6 2.4 6.6.3.3.1.9-.4.9H4c-.5 0-.7-.6-.4-.9C4.6 14.6 6 13 6 9a6 6 0 0 1 6-6Z" fill="#F6C94E" />
              <circle cx="12" cy="19.4" fill="#F6C94E" r="2.1" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

const Grade: React.FC = () => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    <div style={{background: 'radial-gradient(circle at 50% 30%, rgba(255,220,180,0.12) 0%, transparent 52%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(255,170,100,0.07) 0%, transparent 34%, transparent 68%, rgba(40,16,40,0.16) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 54%, rgba(14,6,10,0.42) 100%)', inset: 0, position: 'absolute'}} />
    <Grain blend="overlay" opacity={0.055} scale={240} />
  </div>
);

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12];
const CAM = [
  {dx: 90, dy: -16, roll: 0.6, dolly: 140}, {dx: -70, dy: 22, roll: -0.6, dolly: 150},
  {dx: 60, dy: 60, roll: 0.4, dolly: 190}, {dx: -90, dy: -36, roll: -0.6, dolly: 170},
  {dx: 50, dy: -24, roll: 0.5, dolly: 210}, {dx: -110, dy: 30, roll: -0.6, dolly: 170},
  {dx: 120, dy: -14, roll: 0.6, dolly: 150}, {dx: -80, dy: -30, roll: -0.5, dolly: 180},
  {dx: 90, dy: -18, roll: 0.5, dolly: 160}, {dx: -50, dy: -20, roll: 0.4, dolly: 130},
  {dx: 60, dy: -16, roll: -0.4, dolly: 140}, {dx: -60, dy: -18, roll: 0.4, dolly: 120},
];

const Agneo: React.FC<{portrait?: boolean}> = ({portrait}) => {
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
    y: (portrait ? -60 : 8) + cam.dy * p,
    zoom: portrait ? 0.92 : 1.03,
    dolly: cam.dolly * p,
    roll: Math.sin(p * Math.PI) * cam.roll,
    focusZ: 0,
  };
  const titleP = window01(frame, 4, START[1] * fps - 10, 18, 16);
  const ruleP = window01(frame, START[9] * fps + 16, START[10] * fps - 4, 30, 14);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - SCENE_START[i]} opacity={opacity}
      p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#1E141E" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <Grade />
        <div style={{background: 'rgba(30,14,16,0.82)', border: '1px solid rgba(255,255,255,0.25)',
          borderLeft: '8px solid #d4af37', borderRadius: 18, left: portrait ? 56 : 96, opacity: titleP,
          padding: '14px 28px 17px', position: 'absolute', top: portrait ? 262 : 110,
          transform: `translateY(${(1 - titleP) * -18}px)`}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>টপ ১০০ বিজ্ঞান · আগ্নেয়গিরি</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 58 : 54, lineHeight: 1.2}}>পাহাড় ফাটে কেন?</div>
          <div style={{color: '#F2D8C8', fontFamily: font, fontSize: portrait ? 36 : 30}}>ভেতরে কি কেউ চুলা জ্বালিয়ে রেখেছে?</div>
        </div>
        <div style={{background: 'rgba(30,14,16,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999,
          display: 'flex', gap: 10, padding: '10px 16px', position: 'absolute', right: portrait ? 56 : 96, top: portrait ? 486 : 110}}>
          {SCENE_START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 13, width: 13}} />
          ))}
        </div>
        <div style={{background: 'rgba(30,14,16,0.9)', border: '2px solid #d4af37', borderRadius: 20,
          left: '50%', maxWidth: portrait ? 760 : 1500, opacity: ruleP, padding: portrait ? '16px 22px 20px' : '18px 44px 22px',
          position: 'absolute', textAlign: 'center', top: portrait ? 262 : 110,
          transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
          width: portrait ? 760 : undefined}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 40 : 46, lineHeight: 1.35}}>
            <span style={{color: '#FF9A5E'}}>গলা পাথর</span>, <span style={{color: '#FFE9A8'}}>আটকানো গ্যাস</span>,{' '}
            <span style={{color: '#F6C94E'}}>বাড়তি চাপ</span>, তারপর <span style={{color: '#FF7A4E'}}>অগ্ন্যুৎপাত</span>
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const Agneogiri: React.FC = () => <Agneo />;
export const AgneogiriShorts: React.FC = () => <Agneo portrait />;
