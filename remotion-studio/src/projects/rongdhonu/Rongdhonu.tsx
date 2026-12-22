import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layer, measureLabelText, prog, ScreenLayer, Stage, useBanglaFont, window01} from '../../kit25d';

/**
 * রংধনু আসে কোথা থেকে? Style 1 — বৃষ্টির পরের সোনালি বিকেল (1920x1080 + 1080x1920, 30fps)
 * Template scan: PrismLight25DDemo (white beam -> 7-colour fan, glow strokes,
 * spectrum order) + PowersOfTenTunnelZoomTemplate (scale-ring tunnel zoom into
 * a water drop) + Bojropat structure (SKILL 08 captions, measured pills,
 * title card, progress dots, animated CTA card).
 * Timing: sentence VO durations (vo/sNN.wav), 0.18s gaps, 0.25s tail.
 */
export const RD_TOTAL_FRAMES = 1355; // 45.15s (timings.json)
const START = [0.4, 4.78, 8.51, 11.74, 15.39, 21.142, 25.322, 29.552, 34.072, 38.302];
const DUR = [4.13, 3.48, 2.98, 3.4, 5.502, 3.93, 3.98, 4.27, 3.98, 6.35];
const SCENE_START = START.map((s, i) => (i === 0 ? 0 : s - 0.14));
const TOTAL = 45.152;
const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'বৃষ্টি থামল,', kw: 'বৃষ্টি'}, {text: 'আকাশে সাত রঙের ধনুক!', kw: 'সাত রঙের'}, {text: 'রংধনু আসে কোথা থেকে?', kw: 'কোথা থেকে'}],
  [{text: 'রহস্যটা লুকিয়ে আছে', kw: 'রহস্যটা'}, {text: 'বৃষ্টির ছোট্ট', kw: 'ছোট্ট'}, {text: 'একটা ফোঁটার ভেতরে।', kw: 'ফোঁটার'}],
  [{text: 'সূর্যের সাদা আলো', kw: 'সাদা আলো'}, {text: 'ফোঁটায় ঢুকলেই', kw: 'ঢুকলেই'}, {text: 'একটু বেঁকে যায়।', kw: 'বেঁকে'}],
  [{text: 'বেঁকে যাওয়ার সময়', kw: 'বেঁকে'}, {text: 'সাদা আলো ভেঙে যায়', kw: 'ভেঙে'}, {text: 'সাতটা রঙে!', kw: 'সাতটা রঙে'}],
  [{text: 'লাল, কমলা, হলুদ,', kw: 'লাল'}, {text: 'সবুজ, নীল, বেগুনি —', kw: 'সবুজ'}, {text: 'সব রংই ছিল লুকিয়ে।', kw: 'লুকিয়ে'}],
  [{text: 'ফোঁটার ভেতরে আলো', kw: 'ভেতরে'}, {text: 'একবার ধাক্কা খেয়ে', kw: 'ধাক্কা'}, {text: 'ফিরে আসে তোমার চোখে।', kw: 'চোখে'}],
  [{text: 'লক্ষ লক্ষ ফোঁটা মিলে', kw: 'লক্ষ লক্ষ'}, {text: 'আকাশে আঁকে', kw: 'আঁকে'}, {text: 'বিশাল রঙিন ধনুক।', kw: 'ধনুক'}],
  [{text: 'রংধনু দেখতে হলে', kw: 'রংধনু'}, {text: 'সূর্য তোমার পেছনে,', kw: 'পেছনে'}, {text: 'বৃষ্টি সামনে।', kw: 'সামনে'}],
  [{text: 'মনে রাখো —', kw: 'মনে রাখো'}, {text: 'রংধনু মানে ফোঁটায় ভাঙা', kw: 'ভাঙা'}, {text: 'সূর্যের আলো।', kw: 'সূর্যের আলো'}],
  [{text: 'রংধনুতে কয়টা রং —', kw: 'কয়টা রং'}, {text: 'সাত, নাকি বেশি?', kw: 'বেশি'}, {text: 'কমেন্টে বলো,', kw: 'কমেন্টে'}, {text: 'সাবস্ক্রাইব করে রাখো!', kw: 'সাবস্ক্রাইব'}],
];
const SPECTRUM = [
  {name: 'লাল', color: '#FF3B3B'}, {name: 'কমলা', color: '#FF8C24'},
  {name: 'হলুদ', color: '#FFD91F'}, {name: 'সবুজ', color: '#2FC84F'},
  {name: 'নীল', color: '#2FA4FF'}, {name: 'আসমানি', color: '#5D5CFF'},
  {name: 'বেগুনি', color: '#B84DFF'},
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
      <div style={{background: 'linear-gradient(180deg, rgba(24,16,8,0.92), rgba(14,10,6,0.94))', border: '1px solid rgba(212,175,55,0.6)', borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 42 : 46, lineHeight: 1.3, padding: '10px 34px 14px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`, whiteSpace: 'nowrap'}}>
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
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeIO = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };
const mixHex = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp01(t)));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

const Pill: React.FC<{x: number; y: number; text: string; color: string; font: string; fontSize?: number; opacity?: number}> =
  ({x, y, text, color, font, fontSize = 44, opacity = 1}) => {
    const w = Math.ceil(measureLabelText(text, fontSize, font) + 56);
    const h = Math.round(fontSize * 1.65);
    return (
      <g opacity={opacity}>
        <rect fill="rgba(20,14,8,0.92)" height={h} rx={h / 2} stroke={color} strokeWidth="3" width={w} x={x - w / 2} y={y - h / 2} />
        <text fill="#FFFFFF" fontFamily={font} fontSize={fontSize} textAnchor="middle" x={x} y={y + fontSize * 0.36}>{text}</text>
      </g>
    );
  };

const Grain: React.FC<{opacity?: number}> = ({opacity = 0.05}) => (
  <div style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.62' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E")`,
    inset: 0, mixBlendMode: 'overlay', opacity, pointerEvents: 'none', position: 'absolute',
  }} />
);

type Pose = 'point' | 'wonder' | 'open' | 'think';
/** Detailed boy, origin at feet centre, height ~500. Teal shirt, backpack strap. */
const Boy: React.FC<{frame: number; pose?: Pose; warm?: number}> = ({frame, pose = 'open', warm = 0}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const blink = frame % 118 < 4 ? 0.12 : 1;
  const bob = Math.sin(frame / 17) * 3;
  const c = (hex: string) => mixHex(hex, '#B85C1E', warm * 0.16);
  const skin = c('#C98A5A'); const skinHi = c('#E8B07E'); const skinLo = c('#A96F42');
  const shirt = c('#12808A'); const shirtHi = c('#22A8B4'); const shirtLo = c('#0B5A63');
  const pants = c('#5A4632');
  const headTilt = pose === 'wonder' ? -9 : pose === 'point' ? -6 : 0;
  const lookUp = pose === 'open' ? 0 : -3.4;
  const arms: Record<Pose, {l: string; lf: string; r: string; rf: string; lh: [number, number]; rh: [number, number]}> = {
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
        <linearGradient id={`rd${raw}s`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={shirtHi} /><stop offset="0.55" stopColor={shirt} /><stop offset="1" stopColor={shirtLo} />
        </linearGradient>
        <linearGradient id={`rd${raw}p`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={c('#7A6248')} /><stop offset="0.55" stopColor={pants} /><stop offset="1" stopColor={c('#3E2E1E')} />
        </linearGradient>
        <radialGradient cx="0.4" cy="0.34" id={`rd${raw}f`} r="0.9">
          <stop offset="0" stopColor={skinHi} /><stop offset="0.65" stopColor={skin} /><stop offset="1" stopColor={skinLo} />
        </radialGradient>
      </defs>
      <ellipse cx="16" cy="8" fill="#2A1A08" opacity="0.4" rx="114" ry="17" />
      <ellipse cx="12" cy="6" fill="#2A1A08" opacity="0.3" rx="74" ry="11" />
      <path d="M-38 -178 L-44 -26 L-10 -26 L0 -128 L14 -26 L48 -26 L40 -178 Z" fill={`url(#rd${raw}p)`} />
      <path d="M-38 -178 L-44 -26 L-30 -26 L-24 -178 Z" fill="#FFFFFF" opacity="0.13" />
      <rect fill={c('#46351F')} height="15" width="38" x="-46" y="-40" /><rect fill={c('#46351F')} height="15" width="38" x="12" y="-40" />
      <path d="M0 -128 L2 -178" stroke={c('#2E2114')} strokeWidth="5" />
      <path d="M-48 -26 L-8 -26 L-4 -6 Q-26 2 -50 -4 Z" fill={c('#8A3324')} />
      <path d="M10 -26 L50 -26 L58 -6 Q34 3 12 -4 Z" fill={c('#9E4030')} />
      <rect fill={c('#F6EAD2')} height="8" rx="4" width="46" x="-50" y="-10" /><rect fill={c('#F6EAD2')} height="8" rx="4" width="48" x="11" y="-10" />
      <rect fill={c('#46351F')} height="18" width="92" x="-44" y="-192" />
      <rect fill={c('#D8B25C')} height="13" rx="3" width="20" x="-10" y="-190" />
      <g transform={`translate(0 ${bob})`}>
        <path d={A.l} fill="none" stroke={`url(#rd${raw}s)`} strokeLinecap="round" strokeWidth="40" />
        <path d={A.lf} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="27" />
        <path d={A.r} fill="none" stroke={`url(#rd${raw}s)`} strokeLinecap="round" strokeWidth="40" />
        <path d={A.rf} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="27" />
        <path d="M-54 -336 Q0 -360 54 -336 L64 -184 Q0 -168 -64 -184 Z" fill={`url(#rd${raw}s)`} />
        <path d="M30 -348 Q54 -340 56 -330 L64 -184 Q46 -178 34 -180 Z" fill={c('#063E45')} opacity="0.35" />
        <path d="M-54 -336 Q-30 -352 0 -354 L0 -176 Q-34 -176 -64 -184 Z" fill="#FFFFFF" opacity="0.14" />
        {/* backpack strap diagonal + chest pocket */}
        <path d="M-46 -340 L52 -206 L34 -190 L-58 -318 Z" fill={c('#E8A33D')} opacity="0.95" />
        <path d="M-46 -340 L52 -206" stroke={c('#B97A24')} strokeWidth="4" />
        <rect fill={shirtLo} height="40" rx="6" stroke={c('#08444B')} strokeWidth="3.4" width="38" x="-52" y="-272" />
        <path d="M-26 -352 L0 -322 L26 -352 L36 -338 L0 -300 L-36 -338 Z" fill={c('#0B5A63')} />
        <path d="M-20 -350 L0 -326 L20 -350 L0 -334 Z" fill={skinLo} />
        <rect fill={shirtLo} height="13" width="128" x="-64" y="-196" />
        {hand(A.lh[0], A.lh[1], -1, pose === 'wonder' ? -14 : pose === 'open' ? 128 : 168)}
        {hand(A.rh[0], A.rh[1], 1, pose === 'point' ? 38 : pose === 'wonder' ? 14 : pose === 'open' ? -128 : 150)}
        <g transform={`rotate(${headTilt} 0 -372)`}>
          <rect fill={c('#B97A4E')} height="34" rx="10" width="34" x="-17" y="-372" />
          <ellipse cx="-54" cy="-398" fill={skin} rx="12" ry="17" />
          <ellipse cx="54" cy="-398" fill={c('#B97A4E')} rx="12" ry="17" />
          <ellipse cx="-54" cy="-398" fill={skinLo} rx="6" ry="10" />
          <circle cx="0" cy="-402" fill={`url(#rd${raw}f)`} r="57" />
          <ellipse cx="-30" cy="-372" fill={c('#E88A6A')} opacity="0.5" rx="15" ry="9" />
          <ellipse cx="36" cy="-372" fill={c('#E88A6A')} opacity="0.45" rx="14" ry="9" />
          {[-24, 26].map((ex, i) => (
            <g key={i} transform={`translate(${ex} -404) scale(1 ${blink})`}>
              <ellipse cx="0" cy="0" fill="#FFFFFF" rx="11.5" ry="13" />
              <circle cx="2.5" cy={1 + lookUp} fill={c('#4A2E1A')} r="6.4" />
              <circle cx="2.5" cy={1 + lookUp} fill="#140C06" r="3.2" />
              <circle cx="5" cy={-2.5 + lookUp} fill="#FFFFFF" r="2.2" />
            </g>
          ))}
          <path d={pose === 'wonder' || pose === 'point'
            ? 'M-38 -434 Q-24 -444 -10 -436 M12 -436 Q27 -445 40 -435'
            : 'M-38 -428 Q-24 -436 -10 -429 M12 -429 Q27 -437 40 -428'}
            fill="none" stroke={c('#241A12')} strokeLinecap="round" strokeWidth="6.5" />
          <path d="M4 -398 Q10 -384 2 -378 Q-3 -375 -8 -378" fill="none" stroke={c('#9A6238')} strokeLinecap="round" strokeWidth="4.6" />
          {pose === 'wonder' ? (
            <ellipse cx="4" cy="-358" fill={c('#6E3420')} rx="11" ry="14" />
          ) : pose === 'think' ? (
            <path d="M-10 -360 Q6 -366 20 -359" fill="none" stroke={c('#7A3E22')} strokeLinecap="round" strokeWidth="6" />
          ) : (
            <>
              <path d="M-16 -362 Q4 -346 26 -363" fill="none" stroke={c('#7A3E22')} strokeLinecap="round" strokeWidth="6" />
              <path d="M-8 -356 Q6 -348 18 -357 Q6 -351 -8 -356 Z" fill="#FFFFFF" opacity="0.9" />
            </>
          )}
          <path d="M-58 -408 Q-64 -472 -6 -478 Q58 -476 58 -410 Q52 -444 30 -438 Q44 -458 18 -452 Q-2 -466 -22 -450 Q-48 -452 -50 -428 Q-56 -420 -58 -408 Z" fill={c('#1E1A16')} />
          <path d="M-58 -408 Q-56 -380 -48 -366 L-40 -404 Q-48 -420 -58 -408 Z" fill={c('#1E1A16')} />
          <path d="M58 -410 Q56 -382 48 -368 L41 -406 Q49 -422 58 -410 Z" fill={c('#171310')} />
          {[-38, -18, 4, 26, 42].map((hx, i) => (
            <path d={`M${hx} -462 Q${hx + 11} -450 ${hx + 5} -442`} fill="none" key={i} opacity="0.42"
              stroke={c(i % 2 ? '#4A3A2A' : '#5E4A36')} strokeLinecap="round" strokeWidth="4.2" />
          ))}
          <path d="M-44 -456 Q-10 -472 30 -464" fill="none" opacity="0.45" stroke={c('#C98A4E')} strokeLinecap="round" strokeWidth="5.4" />
        </g>
      </g>
    </g>
  );
};

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};
const BY = (portrait?: boolean) => (portrait ? 660 : 430);

/** Low golden sun with rays + halo, origin centre. */
const Sun: React.FC<{frame: number; s?: number}> = ({frame, s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle cx="0" cy="0" fill="#FFC94E" opacity="0.22" r="210" />
    <circle cx="0" cy="0" fill="#FFD97A" opacity="0.3" r="140" />
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + frame / 220;
      const r1 = 96; const r2 = 128 + Math.sin(frame / 14 + i * 1.7) * 12;
      return <line key={i} opacity="0.75" stroke="#FFD97A" strokeLinecap="round" strokeWidth="10"
        x1={Math.cos(a) * r1} x2={Math.cos(a) * r2} y1={Math.sin(a) * r1} y2={Math.sin(a) * r2} />;
    })}
    <circle cx="0" cy="0" fill="#FFE9A8" r="84" />
    <circle cx="0" cy="0" fill="#FFF6D8" r="64" />
    <ellipse cx="-24" cy="-26" fill="#FFFFFF" opacity="0.85" rx="26" ry="17" transform="rotate(-28 -24 -26)" />
  </g>
);

/** Warm rim-lit cloud, origin centre. */
const CloudWarm: React.FC<{x: number; y: number; s?: number; frame: number; seed?: number; tone?: string}> =
  ({x, y, s = 1, frame, seed = 0, tone = '#FFF3E0'}) => (
    <g transform={`translate(${x + Math.sin(frame / 46 + seed) * 22} ${y}) scale(${s})`}>
      {[[-170, 34, 105], [-72, -26, 132], [58, -40, 146], [172, 28, 112], [0, 44, 134]].map(([cx, cy, r], i) => (
        <circle cx={cx} cy={cy + 16} fill="#E8B48A" key={`sh${i}`} opacity="0.55" r={r} />
      ))}
      {[[-170, 30, 105], [-72, -30, 132], [58, -44, 146], [172, 24, 112], [0, 40, 134]].map(([cx, cy, r], i) => (
        <circle cx={cx} cy={cy} fill={tone} key={i} opacity="0.97" r={r} />
      ))}
      {[[-84, -66, 80], [64, -80, 90]].map(([cx, cy, r], i) => (
        <circle cx={cx} cy={cy} fill="#FFFDF6" key={`hi${i}`} opacity="0.9" r={r} />
      ))}
      <ellipse cx="0" cy="88" fill="#F2C49B" opacity="0.75" rx="272" ry="46" />
    </g>
  );

/** Rainbow arc: 7 bands, draw-in progress 0..1 (dash reveal), glow underlay. */
const RainbowArc: React.FC<{cx: number; cy: number; r: number; band?: number; draw?: number; opacity?: number; frame?: number}> =
  ({cx, cy, r, band = 34, draw = 1, opacity = 1, frame = 0}) => {
    const shimmer = 0.92 + Math.sin(frame / 26) * 0.08;
    return (
      <g opacity={opacity * shimmer}>
        {SPECTRUM.map((b, i) => {
          const rr = r - i * band;
          const len = Math.PI * rr;
          return (
            <g key={b.color}>
              <path d={`M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} fill="none" opacity="0.35"
                stroke={b.color} strokeDasharray={`${len * draw} ${len}`} strokeLinecap="round" strokeWidth={band + 16} />
              <path d={`M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} fill="none" opacity="0.92"
                stroke={b.color} strokeDasharray={`${len * draw} ${len}`} strokeLinecap="round" strokeWidth={band} />
              <path d={`M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} fill="none" opacity="0.35"
                stroke="#FFFFFF" strokeDasharray={`${len * draw} ${len}`} strokeLinecap="round" strokeWidth={band * 0.32} />
            </g>
          );
        })}
      </g>
    );
  };

const Tree: React.FC<{x: number; y: number; s?: number; frame: number; seed?: number}> = ({x, y, s = 1, frame, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="10" cy="6" fill="#2A1A08" opacity="0.35" rx="96" ry="15" />
    <path d="M-13 0 Q-8 -120 -20 -210 L14 -210 Q8 -110 15 0 Z" fill="#5A3E26" />
    <path d="M-4 -150 Q-70 -190 -104 -238 M4 -168 Q66 -206 96 -252" fill="none" stroke="#5A3E26" strokeLinecap="round" strokeWidth="17" />
    <g transform={`rotate(${Math.sin(frame / 34 + seed) * 1.4} 0 -240)`}>
      {[[-96, -262, 84], [0, -318, 104], [98, -266, 88], [-44, -226, 76], [52, -222, 78]].map(([cx, cy, r], i) => (
        <circle cx={cx} cy={cy} fill={i % 2 ? '#3E7A3A' : '#4C8A42'} key={i} r={r} />
      ))}
      {[[-70, -300, 52], [34, -344, 58], [96, -292, 44]].map(([cx, cy, r], i) => (
        <circle cx={cx} cy={cy} fill="#6FAE52" key={`h${i}`} opacity="0.9" r={r} />
      ))}
      {Array.from({length: 14}, (_, i) => (
        <circle cx={-120 + rnd(seed * 20 + i * 3) * 240} cy={-380 + rnd(seed * 20 + i * 7) * 180}
          fill="#FFE9A8" key={`d${i}`} opacity={0.5 + rnd(i) * 0.5} r={3.4} />
      ))}
    </g>
  </g>
);

/** Golden-afternoon wet field: sky handled by Bg; hills, trees, puddles, grass, birds. */
const GoldenField: React.FC<{frame: number; portrait?: boolean; rain?: number; sunX?: number}> =
  ({frame, portrait, rain = 0, sunX}) => {
    const W = portrait ? 620 : 1080; const horizon = portrait ? 330 : 215; const bot = portrait ? 1150 : 640;
    const sx = sunX ?? (portrait ? -330 : -760);
    return (
      <g>
        <g transform={`translate(${sx} ${portrait ? -640 : -330})`}><Sun frame={frame} s={portrait ? 0.95 : 1.05} /></g>
        <CloudWarm frame={frame} s={portrait ? 0.95 : 1.25} seed={1} x={portrait ? 190 : 520} y={portrait ? -780 : -440} />
        <CloudWarm frame={frame} s={portrait ? 0.7 : 0.9} seed={4} tone="#FFE8D2" x={portrait ? -240 : -180} y={portrait ? -880 : -480} />
        <CloudWarm frame={frame} s={portrait ? 0.62 : 0.78} seed={8} tone="#FFF6E8" x={portrait ? 330 : 880} y={portrait ? -560 : -330} />
        {/* birds */}
        {[[0.28, -0.62], [0.42, -0.72], [0.55, -0.58]].map(([fx, fy], i) => {
          const bx = fx * W + Math.sin(frame / 30 + i * 2) * 26;
          const byy = fy * (portrait ? 900 : 560) + Math.cos(frame / 22 + i) * 8;
          const flap = Math.sin(frame / 5 + i * 1.8) * 9;
          return <path d={`M${bx - 26} ${byy + flap} Q${bx - 8} ${byy - 10} ${bx} ${byy} Q${bx + 8} ${byy - 10} ${bx + 26} ${byy + flap}`}
            fill="none" key={i} opacity="0.75" stroke="#4A3428" strokeLinecap="round" strokeWidth="5" />;
        })}
        {/* distant hills */}
        <path d={`M${-W - 100} ${horizon} Q${-W * 0.4} ${horizon - 180} 60 ${horizon - 100} Q${W * 0.55} ${horizon - 200} ${W + 100} ${horizon - 66} L${W + 100} ${bot} L${-W - 100} ${bot} Z`} fill="#7A9A5E" />
        <path d={`M${-W - 100} ${horizon} Q${-W * 0.4} ${horizon - 180} 60 ${horizon - 100} Q${W * 0.55} ${horizon - 200} ${W + 100} ${horizon - 66} L${W + 100} ${horizon + 26} Q0 ${horizon - 40} ${-W - 100} ${horizon + 40} Z`} fill="#93B06E" opacity="0.8" />
        {/* main wet meadow */}
        <path d={`M${-W - 100} ${horizon + 130} Q0 ${horizon} ${W + 100} ${horizon + 110} L${W + 100} ${bot} L${-W - 100} ${bot} Z`} fill="#4E8A44" />
        <path d={`M${-W - 100} ${horizon + 130} Q0 ${horizon} ${W + 100} ${horizon + 110} L${W + 100} ${horizon + 172} Q0 ${horizon + 56} ${-W - 100} ${horizon + 192} Z`} fill="#67A854" opacity="0.9" />
        <ellipse cx={sx * 0.6} cy={horizon + 260} fill="#FFD97A" opacity="0.18" rx={W * 0.75} ry="210" />
        {/* puddles reflecting sky + rainbow hints */}
        {[[-0.58, 340, 205], [0.08, 440, 300], [0.64, 360, 195], [-0.18, 560, 240]].map(([fx, dy, rx], i) => {
          const py = horizon + dy * (portrait ? 1.45 : 1);
          if (py > bot - 40) return null;
          return (
            <g key={i}>
              <ellipse cx={fx * W} cy={py} fill="#BFE0F2" opacity="0.75" rx={rx} ry="30" />
              <ellipse cx={fx * W} cy={py - 4} fill="#FFE9B8" opacity="0.55" rx={rx * 0.72} ry="19" />
              {SPECTRUM.slice(0, 5).map((b, k) => (
                <path d={`M${fx * W - rx * 0.5 + k * 16} ${py + 8} Q${fx * W} ${py - 16 + k * 4} ${fx * W + rx * 0.5 - k * 16} ${py + 8}`}
                  fill="none" key={k} opacity="0.5" stroke={b.color} strokeWidth="5" />
              ))}
              <ellipse cx={fx * W - rx * 0.3} cy={py - 8} fill="#FFFFFF" opacity={0.5 + Math.sin(frame / 16 + i * 2) * 0.25} rx={rx * 0.24} ry="7" />
            </g>
          );
        })}
        <Tree frame={frame} s={portrait ? 0.95 : 1.1} seed={2} x={portrait ? -420 : -860} y={horizon + (portrait ? 330 : 250)} />
        <Tree frame={frame} s={portrait ? 0.8 : 0.95} seed={5} x={portrait ? 440 : 880} y={horizon + (portrait ? 360 : 265)} />
        {/* grass blades + tiny flowers */}
        {Array.from({length: 80}, (_, i) => {
          const x = -W + rnd(i * 3 + 9) * W * 2; const y = horizon + 250 + rnd(i * 7 + 4) * (bot - horizon - 270);
          const h = 38 + rnd(i * 5) * 56; const sway = Math.sin(frame / 15 + i * 1.3) * 9;
          return <path d={`M${x} ${y} Q${x + sway} ${y - h * 0.6} ${x + sway * 1.8} ${y - h}`} fill="none" key={i}
            opacity="0.9" stroke={i % 3 ? '#3E7A3A' : '#6FAE52'} strokeLinecap="round" strokeWidth="6.5" />;
        })}
        {Array.from({length: 26}, (_, i) => {
          const x = -W + rnd(i * 11 + 31) * W * 2; const y = horizon + 300 + rnd(i * 13 + 7) * (bot - horizon - 330);
          const col = ['#FF8FB2', '#FFE95E', '#FFFFFF', '#C89BFF'][i % 4];
          return (
            <g key={`fl${i}`} transform={`translate(${x} ${y})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <circle cx={Math.cos(a * Math.PI / 180) * 8} cy={Math.sin(a * Math.PI / 180) * 8} fill={col} key={a} r="6.5" />
              ))}
              <circle cx="0" cy="0" fill="#FFB84E" r="5" />
            </g>
          );
        })}
        {rain > 0.02 ? (
          <g opacity={rain * 0.6}>
            {Array.from({length: 90}, (_, i) => {
              const x = -W + rnd(i * 3 + 77) * W * 2;
              const H = portrait ? 1900 : 1100; const top = portrait ? -950 : -550;
              const y = top + ((rnd(i * 7 + 3) * H + frame * (12 + rnd(i) * 8)) % H);
              return <line key={i} stroke="#D8ECFA" strokeLinecap="round" strokeWidth="4" x1={x} x2={x - 13} y1={y} y2={y + 42} />;
            })}
          </g>
        ) : null}
      </g>
    );
  };

const Shell: React.FC<{portrait?: boolean; frame: number; opacity: number; bg: string; kind: 'field' | 'void'; rain?: number; sunX?: number; children: React.ReactNode}> =
  ({portrait, frame, opacity, bg, kind, rain, sunX, children}) => (
    <>
      <Bg background={bg} opacity={opacity} />
      <Layer z={350}><Svg>
        {kind === 'field' ? <GoldenField frame={frame} portrait={portrait} rain={rain} sunX={sunX} /> : null}
        {kind === 'void' ? <VoidBg frame={frame} portrait={portrait} /> : null}
      </Svg></Layer>
      {children}
    </>
  );

/** Deep teal macro void for drop close-ups: soft bokeh drops + light motes. */
const VoidBg: React.FC<{frame: number; portrait?: boolean}> = ({frame, portrait}) => {
  const W = portrait ? 620 : 1080; const H = portrait ? 1150 : 640;
  return (
    <g>
      <ellipse cx={-W * 0.55} cy={-H * 0.55} fill="#FFD97A" opacity="0.16" rx={W * 0.7} ry={H * 0.55} />
      <ellipse cx={W * 0.5} cy={H * 0.45} fill="#2FA4FF" opacity="0.13" rx={W * 0.75} ry={H * 0.6} />
      {Array.from({length: 34}, (_, i) => {
        const x = -W + rnd(i * 3 + 51) * W * 2;
        const y = -H + rnd(i * 7 + 17) * H * 2 + Math.sin(frame / 38 + i * 1.6) * 16;
        const r = 10 + rnd(i * 5) * 44;
        return (
          <g key={i} opacity={0.16 + rnd(i) * 0.3}>
            <circle cx={x} cy={y} fill="#9AD4F2" r={r} />
            <ellipse cx={x - r * 0.35} cy={y - r * 0.4} fill="#FFFFFF" opacity="0.8" rx={r * 0.3} ry={r * 0.18} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
          </g>
        );
      })}
      {Array.from({length: 40}, (_, i) => (
        <circle cx={-W + rnd(i * 13 + 71) * W * 2} cy={-H + rnd(i * 17 + 3) * H * 2}
          fill="#FFE9B8" key={`m${i}`} opacity={0.25 + 0.45 * Math.abs(Math.sin(frame / 24 + i * 2.1))} r={2.4 + rnd(i) * 2.6} />
      ))}
    </g>
  );
};

/** Detailed glassy water drop, origin centre, radius r. */
const Drop: React.FC<{r: number; frame?: number; squash?: number}> = ({r, frame = 0, squash = 0}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const wob = 1 + Math.sin(frame / 19) * 0.012 + squash;
  return (
    <g transform={`scale(${2 - wob} ${wob})`}>
      <defs>
        <radialGradient cx="0.36" cy="0.3" id={`dr${raw}`} r="0.95">
          <stop offset="0" stopColor="#EAF7FF" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#9AD4F2" stopOpacity="0.28" />
          <stop offset="0.82" stopColor="#4E9ED8" stopOpacity="0.34" />
          <stop offset="1" stopColor="#2E6EA8" stopOpacity="0.5" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" fill="#7EC4EE" opacity="0.22" r={r * 1.14} />
      <path d={`M0 ${-r * 1.18} Q${r * 0.5} ${-r * 0.58} ${r * 0.86} ${-r * 0.08} A${r} ${r} 0 1 1 ${-r * 0.86} ${-r * 0.08} Q${-r * 0.5} ${-r * 0.58} 0 ${-r * 1.18} Z`}
        fill={`url(#dr${raw})`} stroke="#D8F0FF" strokeWidth={Math.max(3, r * 0.016)} />
      <ellipse cx={-r * 0.38} cy={-r * 0.42} fill="#FFFFFF" opacity="0.75" rx={r * 0.12} ry={r * 0.22} transform={`rotate(-24 ${-r * 0.38} ${-r * 0.42})`} />
      <ellipse cx={r * 0.44} cy={r * 0.52} fill="#FFE9B8" opacity="0.4" rx={r * 0.26} ry={r * 0.13} transform={`rotate(-24 ${r * 0.44} ${r * 0.52})`} />
      <path d={`M${-r * 0.72} ${r * 0.55} A${r * 0.92} ${r * 0.92} 0 0 0 ${r * 0.72} ${r * 0.55}`} fill="none" opacity="0.55" stroke="#FFFFFF" strokeWidth={Math.max(2.5, r * 0.012)} />
      {Array.from({length: 7}, (_, i) => (
        <circle cx={-r * 0.55 + rnd(i * 7 + 2) * r * 1.1} cy={-r * 0.3 + rnd(i * 11 + 5) * r * 0.95}
          fill="#FFFFFF" key={i} opacity={0.35 + rnd(i) * 0.4} r={r * (0.016 + rnd(i * 3) * 0.02)} />
      ))}
    </g>
  );
};

/** Big friendly eye looking left, origin centre. */
const Eye: React.FC<{frame: number; s?: number}> = ({frame, s = 1}) => {
  const blink = frame % 132 < 5 ? 0.1 : 1;
  return (
    <g transform={`scale(${s} ${s * blink})`}>
      <path d="M-150 0 Q0 -118 150 0 Q0 118 -150 0 Z" fill="#FFFFFF" stroke="#3A2A1C" strokeWidth="7" />
      <circle cx="-34" cy="0" fill="#5A3A22" r="56" />
      <circle cx="-34" cy="0" fill="#8A5A34" r="44" />
      <circle cx="-34" cy="0" fill="#140C06" r="24" />
      <circle cx="-48" cy="-16" fill="#FFFFFF" r="11" />
      <circle cx="-20" cy="14" fill="#FFFFFF" opacity="0.8" r="6" />
      {[-105, -58, 0, 58, 105].map((lx, i) => (
        <path d={`M${lx} ${-106 + Math.abs(lx) * 0.52} Q${lx * 1.1} ${-132 + Math.abs(lx) * 0.4} ${lx * 1.18} ${-148 + Math.abs(lx) * 0.42}`} fill="none" key={i}
          stroke="#241A12" strokeLinecap="round" strokeWidth="9" />
      ))}
      <path d="M-150 0 Q0 -118 150 0" fill="none" stroke="#241A12" strokeLinecap="round" strokeWidth="10" />
    </g>
  );
};

/** Glowing beam segment with travelling photon dots (PrismLight pattern). */
const Beam: React.FC<{x1: number; y1: number; x2: number; y2: number; color: string; w?: number; frame: number; opacity?: number; draw?: number}> =
  ({x1, y1, x2, y2, color, w = 13, frame, opacity = 1, draw = 1}) => {
    const ex = x1 + (x2 - x1) * draw; const ey = y1 + (y2 - y1) * draw;
    return (
      <g opacity={opacity}>
        <line opacity="0.32" stroke={color} strokeLinecap="round" strokeWidth={w * 2.6} x1={x1} x2={ex} y1={y1} y2={ey} />
        <line stroke={color} strokeLinecap="round" strokeWidth={w} x1={x1} x2={ex} y1={y1} y2={ey} />
        <line opacity="0.85" stroke="#FFFFFF" strokeLinecap="round" strokeWidth={w * 0.36} x1={x1} x2={ex} y1={y1} y2={ey} />
        {[0, 1, 2].map((i) => {
          const t = ((frame / 26 + i / 3) % 1) * draw;
          return <circle cx={x1 + (x2 - x1) * t} cy={y1 + (y2 - y1) * t} fill="#FFFFFF" key={i} opacity="0.95" r={w * 0.42} />;
        })}
      </g>
    );
  };

const SKY = 'linear-gradient(180deg,#7EC8EE 0%,#BFE6F7 34%,#FFE3B0 62%,#FFC98A 100%)';
const VOID = 'radial-gradient(ellipse at 38% 34%, #1E4A66 0%, #12324A 52%, #081E30 100%)';

/* S1 hook: rainbow draws over wet golden field, boy wonder + ? */
const Scene0: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const draw = easeIO(local / 1.9);
  const cx = portrait ? 0 : 90; const cy = portrait ? 300 : 215; const r = portrait ? 500 : 700;
  return (
    <Shell bg={SKY} frame={frame} kind="field" opacity={opacity} portrait={portrait} rain={Math.max(0, 0.5 - local * 0.35)}>
      <Layer blur z={0}><Svg>
        <RainbowArc cx={cx} cy={cy} draw={draw} frame={frame} r={r} band={portrait ? 27 : 31} />
        <text fill="#F6C94E" fontFamily={font} fontSize={portrait ? 200 : 185} opacity={easeIO((p - 0.5) * 3)}
          stroke="#7A4A16" strokeWidth="7" textAnchor="middle"
          transform={`rotate(${Math.sin(frame / 9) * 5} ${portrait ? -360 : -360} ${portrait ? -410 : -335})`}
          x={portrait ? -360 : -360} y={portrait ? -330 : -250}>?</text>
        <g transform={`translate(${portrait ? 300 : 660} ${BY(portrait)}) scale(${portrait ? 1.02 : 1})`}>
          <Boy frame={frame} pose="wonder" warm={1} />
        </g>
        <Pill color="#FF8C24" font={font} fontSize={48} opacity={easeIO((local - 0.5) * 2)} text="সাত রঙের ধনুক!" x={portrait ? -190 : -330} y={portrait ? 60 : 245} />
        <Pill color="#d4af37" font={font} fontSize={46} opacity={easeIO((local - 2.4) * 2)} text="আসে কোথা থেকে?" x={portrait ? 90 : 90} y={portrait ? -540 : -415} />
      </Svg></Layer>
    </Shell>
  );
};

/* S2 tunnel zoom into one drop (PowersOfTen rings), boy shrinks away */
const Scene1: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const zoom = easeIO(p);
  const dropR = 60 + zoom * (portrait ? 300 : 270);
  const dropY = (portrait ? -140 : -60) + Math.sin(frame / 21) * 10;
  return (
    <Shell bg={SKY} frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <RainbowArc cx={portrait ? 0 : 90} cy={portrait ? 330 : 215} frame={frame} opacity={1 - zoom * 0.75}
          r={portrait ? 470 : 700} band={portrait ? 30 : 36} />
        {/* scale rings rushing past */}
        {[0, 1, 2, 3, 4].map((i) => {
          const ph = (p * 1.6 + i / 5) % 1;
          const rr = 90 + ph * (portrait ? 760 : 980);
          return <circle cx="0" cy={dropY} fill="none" key={i} opacity={(1 - ph) * 0.55}
            stroke={SPECTRUM[i % 7].color} strokeWidth={7 - ph * 4} r={rr} />;
        })}
        <g transform={`translate(0 ${dropY})`}><Drop frame={frame} r={dropR} /></g>
        {/* sparkle burst at entry */}
        {Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + frame / 60;
          const rr = dropR * (1.25 + Math.sin(frame / 12 + i) * 0.08);
          return <circle cx={Math.cos(a) * rr} cy={dropY + Math.sin(a) * rr} fill="#FFE9A8" key={i}
            opacity={0.5 + zoom * 0.5} r={5 + (i % 3) * 2.4} />;
        })}
        <g opacity={1 - zoom * 0.85} transform={`translate(${portrait ? 330 : 700} ${BY(portrait)}) scale(${0.95 - zoom * 0.25})`}>
          <Boy frame={frame} pose="point" warm={1} />
        </g>
        <Pill color="#2FA4FF" font={font} fontSize={48} opacity={easeIO(local * 2)} text="ছোট্ট একটা ফোঁটা…" x={portrait ? 0 : -450} y={portrait ? -700 : -405} />
      </Svg></Layer>
    </Shell>
  );
};

/* S3 white ray enters drop and bends */
const Scene2: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const dx = portrait ? 40 : 150; const dy = portrait ? -120 : -40; const r = portrait ? 320 : 300;
  const inDraw = easeIO(local / 0.9);
  const bendDraw = easeIO((local - 1.15) / 1.1);
  const entry: [number, number] = [dx - r * 0.78, dy - r * 0.52];
  const bendTo: [number, number] = [dx + r * 0.62, dy + r * 0.72];
  const straightTo: [number, number] = [dx + r * 1.5, dy + r * 0.1];
  return (
    <Shell bg={VOID} frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${portrait ? -360 : -740} ${portrait ? -720 : -400})`}><Sun frame={frame} s={0.72} /></g>
        <g transform={`translate(${dx} ${dy})`}><Drop frame={frame} r={r} /></g>
        <Beam color="#FFFFFF" draw={inDraw} frame={frame} w={15}
          x1={portrait ? -300 : -640} x2={entry[0]} y1={portrait ? -660 : -360} y2={entry[1]} />
        {/* faint straight path (what would happen without bending) */}
        <line opacity={0.4 * bendDraw} stroke="#FFFFFF" strokeDasharray="16 18" strokeLinecap="round" strokeWidth="6"
          x1={entry[0]} x2={straightTo[0]} y1={entry[1]} y2={straightTo[1]} />
        <Beam color="#FFF3C8" draw={bendDraw} frame={frame} w={15} x1={entry[0]} x2={bendTo[0]} y1={entry[1]} y2={bendTo[1]} />
        <circle cx={entry[0]} cy={entry[1]} fill="#FFFFFF" opacity={inDraw} r={13 + Math.sin(frame / 6) * 3} />
        <circle cx={entry[0]} cy={entry[1]} fill="none" opacity={0.7 * inDraw} r={30 + Math.sin(frame / 6) * 6} stroke="#FFE9A8" strokeWidth="5" />
        <Pill color="#FFE95E" font={font} fontSize={48} opacity={easeIO(local * 2)} text="সাদা আলো" x={portrait ? -200 : -440} y={portrait ? -430 : -405} />
        <Pill color="#FF8C24" font={font} fontSize={48} opacity={easeIO((local - 1.5) * 2)} text="ঢুকলেই বেঁকে গেল!" x={portrait ? 30 : 450} y={portrait ? 430 : 300} />
      </Svg></Layer>
    </Shell>
  );
};

/* S4 white ray splits into 7-colour fan (PrismLight pattern) */
const Scene3: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const dx = portrait ? -190 : -330; const dy = portrait ? -330 : -60; const r = portrait ? 250 : 265;
  const entry: [number, number] = [dx - r * 0.78, dy - r * 0.52];
  const fanDraw = easeIO((local - 0.9) / 1.4);
  const exitBase: [number, number] = [dx + r * 0.55, dy + r * 0.55];
  return (
    <Shell bg={VOID} frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${portrait ? -380 : -800} ${portrait ? -800 : -420})`}><Sun frame={frame} s={0.62} /></g>
        <g transform={`translate(${dx} ${dy})`}><Drop frame={frame} r={r} /></g>
        <Beam color="#FFFFFF" draw={easeIO(local / 0.8)} frame={frame} w={15}
          x1={portrait ? -320 : -700} x2={entry[0]} y1={portrait ? -740 : -380} y2={entry[1]} />
        {/* internal dispersion fan inside the drop */}
        <g opacity={fanDraw}>
          {SPECTRUM.map((b, i) => (
            <polygon fill={b.color} key={`in${i}`} opacity="0.5"
              points={`${entry[0]},${entry[1]} ${exitBase[0] + i * 13},${exitBase[1] - 42 + i * 15} ${exitBase[0] + 26 + i * 13},${exitBase[1] - 26 + i * 15}`} />
          ))}
        </g>
        {/* emergent fan to the right / down-right */}
        {SPECTRUM.map((b, i) => {
          const spread = portrait ? 108 : 92;
          const ex = portrait ? -330 + i * spread : 830;
          const ey = portrait ? 560 : -330 + i * spread;
          const sx = exitBase[0] + i * 13; const sy = exitBase[1] - 34 + i * 15;
          return <Beam color={b.color} draw={fanDraw} frame={frame} key={b.color} w={17} x1={sx} x2={ex} y1={sy} y2={ey} />;
        })}
        <circle cx={entry[0]} cy={entry[1]} fill="#FFFFFF" r="12" />
        <Pill color="#B84DFF" font={font} fontSize={52} opacity={easeIO((local - 1.6) * 2)} text="সাতটা রং!" x={portrait ? 240 : 440} y={portrait ? -640 : -410} />
        <Pill color="#FFE95E" font={font} fontSize={44} opacity={easeIO(local * 2)} text="সাদা আলো ভাঙল" x={portrait ? -60 : -440} y={portrait ? 250 : 325} />
      </Svg></Layer>
    </Shell>
  );
};

/* S5 colour names বেনিআসহকলা: 7 ribbons with measured name pills, staggered */
const Scene4: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const order = [...SPECTRUM].reverse(); // বেগুনি -> লাল
  const top = portrait ? -640 : -405;
  const rowH = portrait ? 158 : 112;
  const x0 = portrait ? -430 : -760; const x1 = portrait ? 430 : 760;
  return (
    <Shell bg={VOID} frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        {order.map((b, i) => {
          const y = top + i * rowH;
          const appear = easeIO((local - 0.25 - (6 - i) * 0.42) * 2.6);
          const wob = Math.sin(frame / 20 + i * 1.4) * 7;
          const nameW = Math.ceil(measureLabelText(b.name, 52, font) + 64);
          return (
            <g key={b.color} opacity={appear}>
              <path d={`M${x0} ${y + wob} Q0 ${y - 34 + wob} ${x1} ${y + wob}`} fill="none" opacity="0.32"
                stroke={b.color} strokeLinecap="round" strokeWidth={portrait ? 84 : 66} />
              <path d={`M${x0} ${y + wob} Q0 ${y - 34 + wob} ${x1} ${y + wob}`} fill="none" opacity="0.95"
                stroke={b.color} strokeLinecap="round" strokeWidth={portrait ? 58 : 46} />
              <path d={`M${x0} ${y - 12 + wob} Q0 ${y - 46 + wob} ${x1} ${y - 12 + wob}`} fill="none" opacity="0.4"
                stroke="#FFFFFF" strokeLinecap="round" strokeWidth="13" />
              <g transform={`translate(${portrait ? 0 : -450} ${y + wob}) scale(${0.7 + appear * 0.3})`}>
                <rect fill="rgba(16,12,8,0.92)" height="82" rx="41" stroke={b.color} strokeWidth="4" width={nameW} x={-nameW / 2} y="-41" />
                <text fill="#FFFFFF" fontFamily={font} fontSize="52" textAnchor="middle" x="0" y="19">{b.name}</text>
              </g>
            </g>
          );
        })}
        <Pill color="#d4af37" font={font} fontSize={portrait ? 54 : 56} opacity={easeIO((local - 3.4) * 2.2)}
          text="সব রংই লুকিয়ে ছিল!" x={portrait ? 0 : 400} y={portrait ? 465 : 345} />
      </Svg></Layer>
    </Shell>
  );
};

/* S6 internal reflection: ray bounces inside drop, exits to eye */
const Scene5: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const dx = portrait ? -60 : -300; const dy = portrait ? -330 : -70; const r = portrait ? 285 : 290;
  const entry: [number, number] = [dx - r * 0.8, dy - r * 0.45];
  const back: [number, number] = [dx + r * 0.88, dy + r * 0.18];
  const exit: [number, number] = [dx - r * 0.18, dy + r * 0.97];
  const eye: [number, number] = portrait ? [70, 400] : [620, 300];
  const d1 = easeIO(local / 0.8);
  const d2 = easeIO((local - 0.85) / 0.9);
  const d3 = easeIO((local - 1.85) / 1.0);
  return (
    <Shell bg={VOID} frame={frame} kind="void" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${portrait ? -390 : -820} ${portrait ? -810 : -430})`}><Sun frame={frame} s={0.6} /></g>
        <g transform={`translate(${dx} ${dy})`}><Drop frame={frame} r={r} /></g>
        <Beam color="#FFFFFF" draw={d1} frame={frame} w={14}
          x1={portrait ? -330 : -720} x2={entry[0]} y1={portrait ? -750 : -390} y2={entry[1]} />
        {/* inside: split colours travel to back wall */}
        {SPECTRUM.map((b, i) => (
          <Beam color={b.color} draw={d2} frame={frame} key={`a${i}`} opacity={0.9} w={9}
            x1={entry[0]} x2={back[0] - i * 4} y1={entry[1] + (i - 3) * 7} y2={back[1] + (i - 3) * 13} />
        ))}
        {/* bounce flash on back wall */}
        <circle cx={back[0]} cy={back[1]} fill="#FFFFFF" opacity={d2 * (0.75 + Math.sin(frame / 5) * 0.25)} r={17} />
        <circle cx={back[0]} cy={back[1]} fill="none" opacity={d2 * 0.8} r={38 + Math.sin(frame / 5) * 7} stroke="#FFE9A8" strokeWidth="5" />
        {/* reflected colours exit down to the eye */}
        {SPECTRUM.map((b, i) => (
          <Beam color={b.color} draw={d3} frame={frame} key={`b${i}`} opacity={0.92} w={10}
            x1={back[0] - i * 4} x2={eye[0] - 120 + (i - 3) * 9} y1={back[1] + (i - 3) * 13} y2={eye[1] + (i - 3) * 10} />
        ))}
        <g transform={`translate(${eye[0]} ${eye[1]})`}><Eye frame={frame} s={portrait ? 1.05 : 1.15} /></g>
        <Pill color="#2FA4FF" font={font} fontSize={46} opacity={easeIO((local - 1.0) * 2)} text="ভেতরে ধাক্কা!" x={portrait ? 230 : 330} y={portrait ? -700 : -410} />
        <Pill color="#d4af37" font={font} fontSize={46} opacity={easeIO((local - 2.6) * 2)} text="ফিরে এল চোখে!" x={portrait ? -220 : 560} y={portrait ? 690 : -160} />
      </Svg></Layer>
    </Shell>
  );
};

/* S7 million drops: sky full of tiny spectrum drops, arc assembles */
const Scene6: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const cx = portrait ? 0 : 60; const cy = portrait ? 330 : 215; const r = portrait ? 470 : 700;
  const draw = easeIO((local - 0.7) / 2.0);
  const drops = Array.from({length: portrait ? 64 : 88}, (_, i) => {
    const a = Math.PI * (0.06 + rnd(i * 3 + 1) * 0.88);
    const rr = r - rnd(i * 7 + 2) * 230 + 40;
    return {x: cx + Math.cos(a) * rr, y: cy - Math.sin(a) * rr, s: 1.05 + rnd(i * 5) * 1.1, seed: i};
  });
  return (
    <Shell bg={SKY} frame={frame} kind="field" opacity={opacity} portrait={portrait} rain={0.35}>
      <Layer blur z={0}><Svg>
        <RainbowArc cx={cx} cy={cy} draw={draw} frame={frame} opacity={0.96} r={r} band={portrait ? 30 : 36} />
        {drops.map((d, i) => {
          const appear = easeIO((local - rnd(i * 11) * 1.4) * 2.4);
          const bob = Math.sin(frame / 17 + i * 1.9) * 7;
          return (
            <g key={i} opacity={appear * 0.95} transform={`translate(${d.x} ${d.y + bob}) scale(${d.s})`}>
              <path d="M0 -26 Q13 -8 17 4 A18 18 0 1 1 -17 4 Q-13 -8 0 -26 Z" fill="rgba(190,228,250,0.75)" stroke="#FFFFFF" strokeWidth="2.4" />
              {SPECTRUM.slice(0, 4).map((b, k) => (
                <line key={k} opacity="0.85" stroke={b.color} strokeLinecap="round" strokeWidth="3.4"
                  x1={-9 + k * 6} x2={-13 + k * 8} y1="2" y2="17" />
              ))}
              <ellipse cx="-6" cy="-6" fill="#FFFFFF" opacity="0.9" rx="4.5" ry="7" transform="rotate(-24 -6 -6)" />
            </g>
          );
        })}
        <g transform={`translate(${portrait ? -300 : -660} ${BY(portrait)}) scale(0.94)`}>
          <Boy frame={frame} pose="point" warm={1} />
        </g>
        <Pill color="#FF8C24" font={font} fontSize={48} opacity={easeIO(local * 2)} text="লক্ষ লক্ষ ফোঁটা!" x={portrait ? 180 : 500} y={portrait ? -720 : -405} />
        <Pill color="#d4af37" font={font} fontSize={46} opacity={easeIO((local - 2.2) * 2)} text="মিলেই বিশাল ধনুক" x={portrait ? 150 : 460} y={portrait ? 240 : 300} />
      </Svg></Layer>
    </Shell>
  );
};

/* S8 demo: sun behind viewer, rain in front, rainbow over rain curtain */
const Scene7: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const rainX = portrait ? 210 : 430;
  return (
    <Shell bg={SKY} frame={frame} kind="field" opacity={opacity} portrait={portrait}
      sunX={portrait ? -360 : -800}>
      <Layer blur z={0}><Svg>
        <RainbowArc cx={rainX} cy={portrait ? 330 : 215} draw={easeIO((local - 1.2) / 1.8)} frame={frame}
          r={portrait ? 360 : 520} band={portrait ? 27 : 32} />
        {/* rain curtain in front (right side) */}
        <g opacity={0.85}>
          <ellipse cx={rainX} cy={portrait ? -560 : -330} fill="#8A9AB8" opacity="0.5" rx={portrait ? 330 : 470} ry={portrait ? 150 : 130} />
          <CloudWarm frame={frame} s={portrait ? 0.85 : 1.05} seed={3} tone="#D8E2F0" x={rainX} y={portrait ? -600 : -370} />
          {Array.from({length: 70}, (_, i) => {
            const x = rainX - (portrait ? 300 : 440) + rnd(i * 3 + 41) * (portrait ? 600 : 880);
            const H = portrait ? 1050 : 640; const top = portrait ? -430 : -250;
            const y = top + ((rnd(i * 7 + 9) * H + frame * (11 + rnd(i) * 7)) % H);
            return <line key={i} opacity="0.75" stroke="#EAF6FF" strokeLinecap="round" strokeWidth="4.4" x1={x} x2={x - 13} y1={y} y2={y + 44} />;
          })}
        </g>
        {/* sun rays streaming past boy toward rain */}
        {[0, 1, 2].map((i) => (
          <Beam color="#FFE9A8" draw={easeIO((local - 0.3 - i * 0.25) * 1.6)} frame={frame} key={i} opacity={0.55} w={11}
            x1={portrait ? -300 : -700} x2={rainX - 60 + i * 90}
            y1={(portrait ? -560 : -300) + i * 130} y2={(portrait ? -300 : -90) + i * 120} />
        ))}
        <g transform={`translate(${portrait ? -270 : -560} ${BY(portrait)}) scale(1)`}>
          <Boy frame={frame} pose="point" warm={1} />
        </g>
        <Pill color="#FFE95E" font={font} fontSize={46} opacity={easeIO(local * 2)} text="সূর্য পেছনে" x={portrait ? -230 : -700} y={portrait ? -300 : -50} />
        <Pill color="#2FA4FF" font={font} fontSize={46} opacity={easeIO((local - 1.4) * 2)} text="বৃষ্টি সামনে" x={portrait ? 210 : 430} y={portrait ? 180 : 275} />
        <Pill color="#d4af37" font={font} fontSize={48} opacity={easeIO((local - 2.8) * 2)} text="তবেই রংধনু!" x={portrait ? 0 : 60} y={portrait ? -880 : -420} />
      </Svg></Layer>
    </Shell>
  );
};

/* S9 recap: ফোঁটা ভাঙে আলো — three step cards over field rainbow */
const Scene8: React.FC<SceneProps> = ({frame, font, portrait, p, opacity, local}) => {
  const steps = [
    {label: 'সাদা আলো', color: '#FFE95E'},
    {label: 'ফোঁটায় বাঁক', color: '#2FA4FF'},
    {label: 'সাত রং', color: '#FF8C24'},
  ];
  const cardY = portrait ? -60 : -40;
  const xs = portrait ? [0, 0, 0] : [-560, 0, 560];
  const ys = portrait ? [-560, -90, 380] : [cardY, cardY, cardY];
  return (
    <Shell bg={SKY} frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <RainbowArc cx={portrait ? 0 : 60} cy={portrait ? 330 : 215} frame={frame} opacity={0.55}
          r={portrait ? 470 : 700} band={portrait ? 30 : 36} />
        {steps.map((st, i) => {
          const appear = easeIO((local - 0.3 - i * 0.75) * 2.6);
          const x = xs[i]; const y = ys[i];
          const w = portrait ? 620 : 470; const h = portrait ? 330 : 400;
          return (
            <g key={st.label} opacity={appear} transform={`translate(${x} ${y + (1 - appear) * 46}) scale(${0.82 + appear * 0.18})`}>
              <rect fill="rgba(20,14,8,0.9)" height={h} rx="42" stroke={st.color} strokeWidth="5" width={w} x={-w / 2} y={-h / 2} />
              {i === 0 ? (
                <g>
                  <g transform={`translate(${-w / 2 + 105} ${-h / 2 + 105})`}><Sun frame={frame} s={0.52} /></g>
                  <Beam color="#FFFFFF" frame={frame} w={14} x1={-w / 2 + 160} x2={w / 2 - 70} y1={-h / 2 + 130} y2={-20} />
                </g>
              ) : null}
              {i === 1 ? (
                <g>
                  <g transform="translate(30 -30)"><Drop frame={frame} r={105} /></g>
                  <Beam color="#FFFFFF" frame={frame} w={11} x1={-w / 2 + 55} x2={-52} y1={-h / 2 + 70} y2={-86} />
                  <Beam color="#FFF3C8" frame={frame} w={11} x1={-52} x2={92} y1={-86} y2={52} />
                </g>
              ) : null}
              {i === 2 ? (
                <g>
                  {SPECTRUM.map((b, k) => (
                    <Beam color={b.color} frame={frame} key={b.color} w={13}
                      x1={-w / 2 + 70} x2={w / 2 - 60} y1={-70 + k * 4} y2={-120 + k * 34} />
                  ))}
                </g>
              ) : null}
              <text fill="#FFFFFF" fontFamily={font} fontSize={portrait ? 58 : 56} textAnchor="middle" x="0" y={h / 2 - 42}>{st.label}</text>
            </g>
          );
        })}
        {/* arrows between cards (landscape) */}
        {!portrait ? [-280, 280].map((ax, i) => (
          <g key={i} opacity={easeIO((local - 0.9 - i * 0.75) * 2.6)}>
            <path d={`M${ax - 42} ${cardY} L${ax + 30} ${cardY}`} stroke="#FFFFFF" strokeLinecap="round" strokeWidth="13" />
            <polygon fill="#FFFFFF" points={`${ax + 62},${cardY} ${ax + 22},${cardY - 26} ${ax + 22},${cardY + 26}`} />
          </g>
        )) : null}
        <Pill color="#d4af37" font={font} fontSize={50} opacity={easeIO((local - 2.7) * 2.4)}
          text="ফোঁটায় ভাঙা সূর্যের আলো!" x={0} y={portrait ? 700 : 305} />
      </Svg></Layer>
    </Shell>
  );
};

/* S10 question + animated CTA card */
const Scene9: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity, local}) => {
  const appear = prog(frame, START[9] * fps + 100, 22);
  const pulse = 1 + 0.055 * Math.sin(frame / 5.2);
  const bellSwing = Math.sin(frame / 4.4) * 16 * Math.min(1, Math.max(0, local - 1.8));
  const btn = (bg: string, label: string, icon: React.ReactNode, scale: number) => (
    <div style={{alignItems: 'center', background: bg, borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      color: '#FFFFFF', display: 'flex', fontFamily: font, fontSize: portrait ? 40 : 50, gap: 16, lineHeight: 1.25,
      padding: portrait ? '15px 30px 19px' : '17px 48px 21px', transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {icon}{label}
    </div>
  );
  return (
    <Shell bg={SKY} frame={frame} kind="field" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <RainbowArc cx={portrait ? 0 : 60} cy={portrait ? 330 : 215} frame={frame}
          r={portrait ? 470 : 700} band={portrait ? 30 : 36} />
        <g transform={`translate(${portrait ? 300 : 660} ${BY(portrait)}) scale(1)`}>
          <Boy frame={frame} pose="open" warm={1} />
        </g>
        <Pill color="#FF8C24" font={font} fontSize={portrait ? 52 : 56} opacity={easeIO(local * 2)}
          text="রং সাত, নাকি বেশি?" x={portrait ? 0 : -120} y={portrait ? -760 : -450} />
        <Pill color="#2FA4FF" font={font} fontSize={46} opacity={easeIO((local - 1.2) * 2)}
          text="কমেন্টে বলো!" x={portrait ? -220 : -560} y={portrait ? -560 : -290} />
      </Svg></Layer>
      <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 24 : 32, left: '50%',
        maxWidth: portrait ? 920 : 1500, opacity: appear, position: 'absolute', top: portrait ? 1120 : 640,
        transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`, width: 'max-content'}}>
        {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
          <span style={{borderBottom: '14px solid transparent', borderLeft: '24px solid #FFFFFF', borderTop: '14px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
        {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
        <div style={{alignItems: 'center', background: 'rgba(20,14,8,0.92)', border: '2px solid #F6C94E',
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
    <div style={{background: 'radial-gradient(circle at 32% 26%, rgba(255,217,122,0.14) 0%, transparent 52%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(255,180,90,0.05) 0%, transparent 34%, transparent 68%, rgba(30,16,4,0.2) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 56%, rgba(26,14,2,0.42) 100%)', inset: 0, position: 'absolute'}} />
    <Grain opacity={0.05} />
  </div>
);

const SCENES = [Scene0, Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];
const CAM = SCENES.map((_, i) => ({
  dx: (i % 2 ? -1 : 1) * (52 + (i % 3) * 26), dy: (i % 3 - 1) * 18,
  roll: (i % 2 ? -0.45 : 0.45), dolly: i === 1 ? 260 : 105 + (i % 4) * 22,
}));

const RD: React.FC<{portrait?: boolean}> = ({portrait}) => {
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
  const titleP = window01(frame, 4, 4.4 * fps, 18, 16);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - SCENE_START[i]} opacity={opacity}
      p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#8ECFEE" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <Grade />
        <div style={{background: 'rgba(20,14,8,0.86)', border: '1px solid rgba(255,255,255,0.25)',
          borderLeft: '8px solid #d4af37', borderRadius: 18, left: portrait ? 56 : 96, opacity: titleP,
          padding: '14px 28px 17px', position: 'absolute', top: portrait ? 262 : 104,
          transform: `translateY(${(1 - titleP) * -18}px)`}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>টপ ১০০ বিজ্ঞান · রংধনু</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 56 : 52, lineHeight: 1.2}}>রংধনু আসে কোথা থেকে?</div>
          <div style={{color: '#FBE8B0', fontFamily: font, fontSize: portrait ? 34 : 29}}>বৃষ্টির ফোঁটায় লুকানো রহস্য</div>
        </div>
        <div style={{background: 'rgba(20,14,8,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999,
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

export const Rongdhonu: React.FC = () => <RD />;
export const RongdhonuShorts: React.FC = () => <RD portrait />;
