import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Callout, Layer, measureLabelText, prog, ScreenLayer, Stage, useBanglaFont, window01} from '../../kit25d';

/**
 * এক ফোঁটা পানির ভেতরে কী আছে? Top 100 #51 (1920x1080 + 1080x1920, 30fps)
 * Muse TTS bn speed132 sentence-wise. PowersOfTen drop-zoom beat (scene 3
 * tunnel zoom: ফোঁটা→অণুজীব→ব্যাকটেরিয়া→অণু), kit25d studio pattern,
 * callout text-measured safe-zone clamp, CTA end card.
 */
export const PF_TOTAL_FRAMES = 1295; // 43.17s
const START = [0.4, 5.2, 9.52, 12.92, 17.5, 22.26, 26.5, 31.72, 35.82, 39.92];
const DUR = [4.3, 3.82, 2.9, 4.08, 4.26, 3.74, 4.72, 3.6, 3.6, 2.28];
const SCENE_START = [0, 5.05, 9.37, 12.77, 17.35, 22.11, 26.35, 31.57, 35.67, 39.77];
const TOTAL = 43.17;

const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'এক ফোঁটা পানি —', kw: 'এক ফোঁটা'}, {text: 'ভেতরে শুধু পানিই আছে,', kw: 'পানিই'}, {text: 'নাকি লুকিয়ে আছে'}, {text: 'আস্ত একটা জগৎ?', kw: 'জগৎ'}],
  [{text: 'পুকুরের পানি এক ফোঁটা', kw: 'পুকুরের পানি'}, {text: 'অণুবীক্ষণ যন্ত্রে রাখলেই', kw: 'অণুবীক্ষণ'}, {text: 'চোখ কপালে উঠবে।', kw: 'কপালে'}],
  [{text: 'চলো, জুম করে', kw: 'জুম'}, {text: 'ফোঁটাটার একদম ভেতরে', kw: 'ভেতরে'}, {text: 'ঢুকে দেখি।'}],
  [{text: 'প্রথমেই দেখা মিলবে', kw: 'প্রথমেই'}, {text: 'ছোট ছোট অণুজীবের —', kw: 'অণুজীবের'}, {text: 'তারা সাঁতরে বেড়াচ্ছে', kw: 'সাঁতরে'}, {text: 'নিজের মতো।'}],
  [{text: 'আরো গভীরে গেলে', kw: 'গভীরে'}, {text: 'ব্যাকটেরিয়া —', kw: 'ব্যাকটেরিয়া'}, {text: 'এক ফোঁটায় লাখ লাখ', kw: 'লাখ লাখ'}, {text: 'থাকতে পারে।'}],
  [{text: 'কিন্তু সব পানিতে নয় —', kw: 'সব পানিতে নয়'}, {text: 'ফোটানো বা ফিল্টার করা', kw: 'ফিল্টার'}, {text: 'পানিতে এরা'}, {text: 'প্রায় থাকেই না।', kw: 'থাকেই না'}],
  [{text: 'সবচেয়ে গভীরে', kw: 'গভীরে'}, {text: 'পানির নিজের অণু —', kw: 'অণু'}, {text: 'দুটো হাইড্রোজেন', kw: 'হাইড্রোজেন'}, {text: 'আর একটা অক্সিজেন', kw: 'অক্সিজেন'}, {text: 'হাত ধরে আছে।'}],
  [{text: 'মানে এক ফোঁটা পানি', kw: 'এক ফোঁটা'}, {text: 'কোটি কোটি অণুর', kw: 'কোটি কোটি'}, {text: 'এক বিশাল ভিড়।', kw: 'বিশাল ভিড়'}],
  [{text: 'এক লাইনে মনে রাখো —', kw: 'মনে রাখো'}, {text: 'ফোঁটা ছোট,', kw: 'ছোট'}, {text: 'ভেতরের জগৎটা বিশাল।', kw: 'বিশাল'}],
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
      <div style={{background: 'linear-gradient(180deg, rgba(8,30,44,0.92), rgba(6,18,28,0.94))', border: '1px solid rgba(212,175,55,0.55)', borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.45)', color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 42 : 46, lineHeight: 1.3, padding: '10px 34px 14px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`}}>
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


type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};
const BY = (portrait?: boolean) => (portrait ? 640 : 420);

/** Garden backdrop: sky gradient handled by Bg, hills, trees, fence, grass. */
const Garden: React.FC<{portrait?: boolean; frame: number}> = ({portrait, frame}) => {
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  const horizon = portrait ? 300 : 210;
  return (
    <g>
      <circle cx={portrait ? 330 : 760} cy={portrait ? -760 : -430} fill="#FFE9A8" opacity="0.95" r="74" />
      <circle cx={portrait ? 330 : 760} cy={portrait ? -760 : -430} fill="#FFF6D8" opacity="0.45" r="130" />
      {[[-620, -500, 1], [-260, -580, 0.8], [240, -540, 0.9]].map(([cx, cy, s], i) => (
        <g key={i} opacity="0.9" transform={`translate(${portrait ? cx * 0.62 : cx} ${portrait ? cy - 260 : cy}) scale(${s})`}>
          <ellipse cx="0" cy="0" fill="#FFFFFF" rx="150" ry="48" />
          <ellipse cx="-80" cy="18" fill="#F2F8FC" rx="100" ry="38" />
          <ellipse cx="86" cy="16" fill="#FFFFFF" rx="104" ry="40" />
        </g>
      ))}
      <path d={`M${-W - 100} ${horizon} Q${-W * 0.4} ${horizon - 190} 60 ${horizon - 90} Q${W * 0.55} ${horizon - 200} ${W + 100} ${horizon - 60} L${W + 100} ${bot} L${-W - 100} ${bot} Z`} fill="#8FC98A" />
      <path d={`M${-W - 100} ${horizon + 130} Q0 ${horizon + 10} ${W + 100} ${horizon + 110} L${W + 100} ${bot} L${-W - 100} ${bot} Z`} fill="#5FA85E" />
      {[-820, -560, 640, 880].filter((x) => !portrait || Math.abs(x) < 560).map((x, i) => (
        <g key={i} transform={`translate(${x} ${horizon + 90}) scale(${i % 2 ? 0.85 : 1.05})`}>
          <path d="M-16 0 Q-10 -150 -26 -250 L26 -250 Q12 -150 18 0 Z" fill="#6E4A2E" />
          <path d="M-8 -170 Q-90 -230 -140 -300 M10 -200 Q90 -260 130 -330" fill="none" stroke="#6E4A2E" strokeLinecap="round" strokeWidth="20" />
          {[[-120, -330, 120], [0, -400, 150], [130, -340, 118], [-40, -300, 110], [70, -290, 100]].map(([cx, cy, r], j) => (
            <circle cx={cx} cy={cy} fill={j % 2 ? '#3E7E3E' : '#4E9E4A'} key={j} opacity="0.96" r={r} />
          ))}
          {[[-90, -370], [30, -440], [110, -370], [-10, -330]].map(([cx, cy], j) => (
            <circle cx={cx} cy={cy} fill="#6EC46A" key={j} opacity="0.8" r="42" />
          ))}
        </g>
      ))}
      {Array.from({length: portrait ? 7 : 13}, (_, i) => {
        const x = -W + 60 + i * ((W * 2 - 120) / (portrait ? 6 : 12));
        return <g key={i}><rect fill="#8A6A4A" height="118" rx="8" width="20" x={x} y={horizon + 150} /></g>;
      })}
      <rect fill="#7A5A3E" height="16" width={W * 2} x={-W} y={horizon + 176} />
      <rect fill="#7A5A3E" height="16" width={W * 2} x={-W} y={horizon + 228} />
      {Array.from({length: 46}, (_, i) => {
        const x = -W + rnd(i * 3) * W * 2; const y = horizon + 300 + rnd(i * 7) * (bot - horizon - 330);
        const sway = Math.sin(frame / 18 + i) * 5;
        return <path d={`M${x} ${y} Q${x + sway} ${y - 34} ${x + sway * 1.6} ${y - 52}`} fill="none" key={i}
          opacity="0.75" stroke={i % 3 ? '#3E7E3E' : '#7AC46A'} strokeLinecap="round" strokeWidth="6" />;
      })}
      {Array.from({length: 14}, (_, i) => {
        const x = -W + rnd(i * 11 + 5) * W * 2; const y = horizon + 330 + rnd(i * 13) * (bot - horizon - 380);
        return <g key={i}><circle cx={x} cy={y} fill={['#F28AB2', '#F6C94E', '#FFFFFF'][i % 3]} r="11" />
          <circle cx={x} cy={y} fill="#E85E1E" r="4.5" /></g>;
      })}
    </g>
  );
};

/** Lab backdrop: wall, shelf bottles, window, table. */
const Lab: React.FC<{portrait?: boolean; frame: number}> = ({portrait, frame}) => {
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  const tableY = portrait ? 430 : 300;
  return (
    <g>
      <rect fill="#DCE9EC" height={bot - top} width={W * 2 + 200} x={-W - 100} y={top} />
      {Array.from({length: 8}, (_, r) => Array.from({length: 10}, (_, c) => (
        <rect fill={(r + c) % 2 ? '#CFE0E4' : '#E4EFF2'} height="118" key={`${r}-${c}`} opacity="0.7" rx="8"
          width="196" x={-W - 60 + c * 204} y={top + r * 126} />
      )))}
      <g transform={`translate(${portrait ? 330 : 800} ${portrait ? -760 : -420})`}>
        <rect fill="#5E7E8A" height="400" rx="18" width="340" x="-170" y="-200" />
        <rect fill="#CDEAF2" height="364" rx="10" width="304" x="-152" y="-182" />
        <circle cx="72" cy="-104" fill="#FFE9A8" r="42" />
        <ellipse cx="-56" cy="-70" fill="#FFFFFF" opacity="0.85" rx="66" ry="24" />
        <path d="M-152 96 Q-40 44 60 84 Q120 108 152 88 L152 182 L-152 182 Z" fill="#7AB87A" />
        <rect fill="#5E7E8A" height="364" width="13" x="-6" y="-182" />
        <rect fill="#5E7E8A" height="13" width="304" x="-152" y="-6" />
      </g>
      <rect fill="#5E7E8A" height="20" rx="6" width={portrait ? 900 : 1500} x={portrait ? -450 : -880} y={tableY - 760} />
      {[[-760, '#3E8FE0', 120], [-640, '#E85E8A', 96], [-528, '#2E9E5A', 132], [-408, '#F2A03E', 104], [430, '#7A5AC8', 118], [552, '#E83A2E', 92]].filter(([x]) => !portrait || Math.abs(x as number) < 440).map(([x, col, h], i) => (
        <g key={i} transform={`translate(${x} ${tableY - 760})`}>
          <path d={`M-34 0 L-34 ${-(h as number) + 34} L-13 ${-(h as number) + 8} L-13 ${-(h as number) - 22} L13 ${-(h as number) - 22} L13 ${-(h as number) + 8} L34 ${-(h as number) + 34} L34 0 Z`} fill={col as string} opacity="0.82" />
          <rect fill="#FFFFFF" height={(h as number) - 44} opacity="0.3" rx="7" width="13" x="-25" y={-(h as number) + 30} />
          <rect fill="#F6ECD8" height="30" rx="5" width="46" x="-23" y={-(h as number) * 0.55} />
          {[0, 1, 2].map((b) => {
            const ph = ((frame * 0.02 + b * 0.33 + i * 0.2) % 1);
            return <circle cx={-14 + b * 14} cy={-8 - ph * ((h as number) - 50)} fill="#FFFFFF" key={b} opacity={0.75 * (1 - ph)} r={4 + b} />;
          })}
        </g>
      ))}
      <rect fill="#7A5A3E" height="44" width={W * 2 + 200} x={-W - 100} y={tableY} />
      <rect fill="#FFFFFF" height="7" opacity="0.3" width={W * 2 + 200} x={-W - 100} y={tableY} />
      <rect fill="#5E4430" height={bot - tableY - 44} width={W * 2 + 200} x={-W - 100} y={tableY + 44} />
      {Array.from({length: portrait ? 3 : 5}, (_, i) => {
        const cw = (W * 2 - 80) / (portrait ? 3 : 5);
        return <g key={i}><rect fill="#4A6E7A" height={portrait ? 400 : 220} rx="14" stroke="rgba(0,0,0,0.3)" strokeWidth="3"
          width={cw - 24} x={-W + 40 + i * cw} y={tableY + 76} />
          <rect fill="#D8B25C" height="12" rx="6" width="70" x={-W + 40 + i * cw + cw / 2 - 47} y={tableY + 96} /></g>;
      })}
    </g>
  );
};

/** Underwater/micro world backdrop with light rays + particles. */
const MicroBg: React.FC<{portrait?: boolean; frame: number; deep?: number}> = ({portrait, frame, deep = 0}) => {
  const W = portrait ? 620 : 1080; const top = portrait ? -1150 : -640; const bot = portrait ? 1150 : 640;
  return (
    <g>
      <rect fill={mixHex('#2E7EA8', '#123A5E', deep)} height={bot - top} width={W * 2 + 200} x={-W - 100} y={top} />
      {[-0.7, -0.35, 0, 0.35, 0.7].map((f, i) => (
        <polygon fill="#BFE8FA" key={i} opacity={0.1 + 0.05 * Math.sin(frame / 22 + i * 2)}
          points={`${f * W - 90},${top} ${f * W + 90},${top} ${f * W + 330},${bot} ${f * W + 60},${bot}`} />
      ))}
      {Array.from({length: 70}, (_, i) => {
        const x = -W + rnd(i * 3 + deep * 40) * W * 2;
        const y = top + ((rnd(i * 7) * (bot - top) + frame * (0.35 + rnd(i) * 0.7)) % (bot - top));
        return <circle cx={x + Math.sin(frame / 16 + i) * 14} cy={y} fill="#DFF4FC" key={i}
          opacity={0.25 + rnd(i * 5) * 0.5} r={2.5 + rnd(i * 9) * 6} />;
      })}
      {Array.from({length: 16}, (_, i) => {
        const x = -W + rnd(i * 17 + 3) * W * 2;
        const y = bot - ((frame * (1.1 + rnd(i) * 1.4) + rnd(i * 3) * (bot - top)) % (bot - top));
        const r = 7 + rnd(i * 6) * 17;
        return <g key={i}><circle cx={x} cy={y} fill="rgba(190,235,250,0.16)" r={r} stroke="rgba(220,245,255,0.75)" strokeWidth="3" />
          <circle cx={x - r * 0.35} cy={y - r * 0.35} fill="#FFFFFF" opacity="0.85" r={r * 0.22} /></g>;
      })}
    </g>
  );
};

/** Big glossy water droplet, origin centre. inner = tiny world inside. */
const Drop: React.FC<{r?: number; frame: number; inner?: number}> = ({r = 300, frame, inner = 0}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const wob = 1 + Math.sin(frame / 11) * 0.012;
  return (
    <g transform={`scale(${wob} ${2 - wob > 1 ? 1 / wob : 1})`}>
      <defs>
        <radialGradient cx="0.36" cy="0.3" id={`d${raw}`} r="0.95">
          <stop offset="0" stopColor="#EAF8FE" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#9AD4F2" stopOpacity="0.82" />
          <stop offset="0.82" stopColor="#3E9ED8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#1E6EA8" stopOpacity="0.96" />
        </radialGradient>
        <clipPath id={`dc${raw}`}>
          <path d={`M0 ${-r * 1.28} Q${r * 0.92} ${-r * 0.12} ${r * 0.86} ${r * 0.42} Q${r * 0.78} ${r} 0 ${r} Q${-r * 0.78} ${r} ${-r * 0.86} ${r * 0.42} Q${-r * 0.92} ${-r * 0.12} 0 ${-r * 1.28} Z`} />
        </clipPath>
      </defs>
      <path d={`M0 ${-r * 1.28} Q${r * 0.92} ${-r * 0.12} ${r * 0.86} ${r * 0.42} Q${r * 0.78} ${r} 0 ${r} Q${-r * 0.78} ${r} ${-r * 0.86} ${r * 0.42} Q${-r * 0.92} ${-r * 0.12} 0 ${-r * 1.28} Z`}
        fill={`url(#d${raw})`} stroke="#BFE8FA" strokeWidth={r * 0.035} />
      <g clipPath={`url(#dc${raw})`}>
        {inner > 0 ? (
          <g opacity={inner}>
            {Array.from({length: 22}, (_, i) => {
              const x = (rnd(i * 3) - 0.5) * r * 1.5 + Math.sin(frame / 14 + i * 2) * 16;
              const y = (rnd(i * 7) - 0.35) * r * 1.5 + Math.cos(frame / 17 + i) * 14;
              return i % 3 === 0
                ? <g key={i} transform={`translate(${x} ${y}) rotate(${frame / 3 + i * 40})`}><ellipse cx="0" cy="0" fill="#7ED8A8" opacity="0.9" rx={r * 0.11} ry={r * 0.055} /></g>
                : <circle cx={x} cy={y} fill={i % 3 === 1 ? '#F2C94E' : '#BFE8FA'} key={i} opacity="0.85" r={r * (0.02 + rnd(i) * 0.03)} />;
            })}
          </g>
        ) : null}
        <ellipse cx={-r * 0.34} cy={-r * 0.42} fill="#FFFFFF" opacity="0.85" rx={r * 0.17} ry={r * 0.3} transform={`rotate(-24 ${-r * 0.34} ${-r * 0.42})`} />
        <ellipse cx={r * 0.42} cy={r * 0.55} fill="#FFFFFF" opacity="0.35" rx={r * 0.2} ry={r * 0.1} transform={`rotate(-30 ${r * 0.42} ${r * 0.55})`} />
        <path d={`M${-r * 0.86} ${r * 0.42} Q0 ${r * 1.06} ${r * 0.86} ${r * 0.42} L${r * 0.86} ${r * 1.1} L${-r * 0.86} ${r * 1.1} Z`} fill="#0E4E7A" opacity="0.35" />
      </g>
    </g>
  );
};

/** Big leaf with veins, origin at stem base. */
const Leaf: React.FC<{w?: number; angle?: number}> = ({w = 900, angle = -8}) => (
  <g transform={`rotate(${angle})`}>
    <path d={`M${-w / 2} 0 Q${-w * 0.2} ${-w * 0.34} ${w * 0.28} ${-w * 0.3} Q${w * 0.56} ${-w * 0.24} ${w / 2} 0 Q${w * 0.3} ${w * 0.26} ${-w * 0.16} ${w * 0.22} Q${-w * 0.46} ${w * 0.16} ${-w / 2} 0 Z`} fill="#3E9E4A" />
    <path d={`M${-w / 2} 0 Q${-w * 0.2} ${-w * 0.34} ${w * 0.28} ${-w * 0.3} Q${w * 0.5} ${-w * 0.26} ${w / 2} 0 Q0 ${-w * 0.1} ${-w / 2} 0 Z`} fill="#57BC5E" />
    <path d={`M${-w / 2} 0 Q0 ${-w * 0.06} ${w / 2} 0`} fill="none" stroke="#2E7E36" strokeLinecap="round" strokeWidth={w * 0.016} />
    {[-0.34, -0.16, 0.04, 0.24].map((f, i) => (
      <g key={i}>
        <path d={`M${f * w} ${-w * 0.03} Q${f * w + w * 0.08} ${-w * 0.16} ${f * w + w * 0.16} ${-w * 0.24}`} fill="none" opacity="0.65" stroke="#2E7E36" strokeLinecap="round" strokeWidth={w * 0.009} />
        <path d={`M${f * w} ${-w * 0.02} Q${f * w + w * 0.08} ${w * 0.1} ${f * w + w * 0.15} ${w * 0.17}`} fill="none" opacity="0.55" stroke="#2E7E36" strokeLinecap="round" strokeWidth={w * 0.009} />
      </g>
    ))}
    <path d={`M${-w / 2} 0 Q${-w * 0.62} ${w * 0.08} ${-w * 0.7} ${w * 0.2}`} fill="none" stroke="#2E7E36" strokeLinecap="round" strokeWidth={w * 0.02} />
  </g>
);

/** Microscope, origin at base centre. */
const Microscope: React.FC<{h?: number}> = ({h = 640}) => {
  const s = h / 640;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx="8" cy="10" fill="#14181E" opacity="0.35" rx="230" ry="26" />
      <path d="M-210 0 Q-215 -52 -150 -58 L150 -58 Q215 -52 210 0 Z" fill="#2A3644" />
      <rect fill="#3E5266" height="20" rx="9" width="330" x="-165" y="-78" />
      <path d="M120 -58 Q190 -240 120 -430 L52 -430 Q110 -250 44 -58 Z" fill="#34465A" />
      <rect fill="#22303F" height="34" rx="10" width="380" x="-215" y="-238" />
      <rect fill="#EAF4F8" height="14" rx="5" width="190" x="-150" y="-262" />
      <circle cx="-55" cy="-255" fill="#9AD4F2" opacity="0.9" r="17" />
      <circle cx="-60" cy="-260" fill="#FFFFFF" r="5.5" />
      <g transform="rotate(24 60 -470)">
        <rect fill="#2A3644" height="330" rx="34" width="96" x="12" y="-640" />
        <rect fill="#4A647E" height="330" rx="34" width="30" x="22" y="-640" />
        <rect fill="#141C26" height="66" rx="20" width="116" x="2" y="-696" />
        <ellipse cx="60" cy="-692" fill="#7AC2F2" rx="38" ry="13" />
        <rect fill="#D8B25C" height="26" width="104" x="8" y="-356" />
        <path d="M22 -330 L98 -330 L84 -262 L36 -262 Z" fill="#5E7E96" />
        <ellipse cx="60" cy="-258" fill="#BFE8FA" rx="24" ry="9" />
      </g>
      <circle cx="150" cy="-300" fill="#22303F" r="42" /><circle cx="150" cy="-300" fill="#4A647E" r="30" />
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <line key={i} stroke="#22303F" strokeLinecap="round" strokeWidth="7"
          x1={150 + Math.cos(a) * 32} x2={150 + Math.cos(a) * 42} y1={-300 + Math.sin(a) * 32} y2={-300 + Math.sin(a) * 42} />;
      })}
      <circle cx="-60" cy="-150" fill="#FFE9A8" opacity="0.95" r="34" />
      <circle cx="-60" cy="-150" fill="#FFF6D8" r="20" />
      <polygon fill="#FFE9A8" opacity="0.3" points="-92,-168 -28,-168 -48,-262 -72,-262" />
    </g>
  );
};

/** Paramecium with cilia, origin centre, swims by frame. */
const Paramecium: React.FC<{frame: number; s?: number; seed?: number; color?: string}> = ({frame, s = 1, seed = 0, color = '#7ED8A8'}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: 34}, (_, i) => {
      const a = (i / 34) * Math.PI * 2;
      const x = Math.cos(a) * 150; const y = Math.sin(a) * 62;
      const w = Math.sin(frame / 2.6 + i * 1.4 + seed) * 13;
      return <path d={`M${x} ${y} Q${x + Math.cos(a) * 30 + w} ${y + Math.sin(a) * 30} ${x + Math.cos(a) * 52 + w * 1.6} ${y + Math.sin(a) * 52}`}
        fill="none" key={i} opacity="0.8" stroke="#DFF8EA" strokeLinecap="round" strokeWidth="5" />;
    })}
    <path d="M-158 0 Q-160 -66 -60 -76 Q80 -88 148 -34 Q176 0 148 34 Q80 88 -60 76 Q-160 66 -158 0 Z" fill={color} opacity="0.92" />
    <path d="M-158 0 Q-160 -66 -60 -76 Q40 -86 110 -58 Q-20 -30 -110 6 Q-150 16 -158 0 Z" fill="#FFFFFF" opacity="0.32" />
    <ellipse cx="-18" cy="2" fill="#2E7E5A" opacity="0.85" rx="52" ry="34" />
    <ellipse cx="-30" cy="-8" fill="#BFF2D8" opacity="0.8" rx="20" ry="12" />
    {Array.from({length: 13}, (_, i) => (
      <circle cx={-120 + rnd(i * 3 + seed) * 250} cy={(rnd(i * 7 + seed) - 0.5) * 96} fill="#EAFBF2" key={i} opacity="0.65" r={7 + rnd(i) * 10} />
    ))}
    <path d="M60 58 Q96 30 92 -8" fill="none" opacity="0.6" stroke="#2E7E5A" strokeLinecap="round" strokeWidth="9" />
  </g>
);

/** Amoeba blob with pseudopods. */
const Amoeba: React.FC<{frame: number; s?: number; seed?: number}> = ({frame, s = 1, seed = 0}) => {
  const pts = Array.from({length: 26}, (_, i) => {
    const a = (i / 26) * Math.PI * 2;
    const r = 122 + Math.sin(frame / 13 + i * 1.15 + seed * 3) * 30 + rnd(i + seed) * 14;
    return `${Math.cos(a) * r},${Math.sin(a) * r * 0.78}`;
  }).join(' ');
  return (
    <g transform={`scale(${s})`}>
      <polygon fill="#F2B8D8" opacity="0.88" points={pts} stroke="#E88AB8" strokeLinejoin="round" strokeWidth="10" />
      <ellipse cx="-16" cy="-6" fill="#C85A96" opacity="0.9" rx="44" ry="34" />
      <ellipse cx="-30" cy="-18" fill="#FBDCEC" opacity="0.85" rx="17" ry="11" />
      {Array.from({length: 9}, (_, i) => (
        <circle cx={(rnd(i * 3 + seed) - 0.5) * 190} cy={(rnd(i * 7 + seed) - 0.5) * 130} fill="#FFF0F8" key={i} opacity="0.7" r={8 + rnd(i) * 13} />
      ))}
    </g>
  );
};

/** Rod bacterium with flagella. */
const Bacterium: React.FC<{frame: number; s?: number; seed?: number; color?: string}> = ({frame, s = 1, seed = 0, color = '#F2C94E'}) => (
  <g transform={`scale(${s})`}>
    {[-1, 0, 1].map((k) => (
      <path d={`M-92 ${k * 20} Q-150 ${k * 34 + Math.sin(frame / 3 + seed + k) * 22} -196 ${k * 16 + Math.cos(frame / 3.4 + seed) * 30}`}
        fill="none" key={k} opacity="0.85" stroke="#FBE8B0" strokeLinecap="round" strokeWidth="7" />
    ))}
    <rect fill={color} height="76" rx="38" width="196" x="-98" y="-38" />
    <rect fill="#FFFFFF" height="26" opacity="0.4" rx="13" width="150" x="-78" y="-30" />
    {Array.from({length: 26}, (_, i) => {
      const a = (i / 26) * Math.PI * 2;
      const x = Math.cos(a) * 96; const y = Math.sin(a) * 40;
      return <line key={i} opacity="0.75" stroke="#FBE8B0" strokeLinecap="round" strokeWidth="4.5"
        x1={x} x2={x + Math.cos(a) * 20} y1={y} y2={y + Math.sin(a) * 20} />;
    })}
    <path d="M-64 8 Q-30 -26 8 4 Q42 32 70 -4" fill="none" opacity="0.75" stroke="#B87E1E" strokeLinecap="round" strokeWidth="11" />
    {Array.from({length: 8}, (_, i) => (
      <circle cx={-70 + rnd(i * 3 + seed) * 140} cy={(rnd(i * 7 + seed) - 0.5) * 44} fill="#FFF6D8" key={i} opacity="0.8" r={5 + rnd(i) * 6} />
    ))}
  </g>
);

/** H2O molecule: big O + two H, origin at O centre. */
const Molecule: React.FC<{frame: number; s?: number; labels?: boolean; font?: string}> = ({frame, s = 1, labels, font}) => {
  const vib = Math.sin(frame / 2.2) * 4;
  const hx = 150 + vib; const hy = -108 - vib;
  return (
    <g transform={`scale(${s})`}>
      <line stroke="#EAF6FC" strokeLinecap="round" strokeWidth="30" x1="0" x2={-hx} y1="0" y2={hy} />
      <line stroke="#EAF6FC" strokeLinecap="round" strokeWidth="30" x1="0" x2={hx} y1="0" y2={hy} />
      <circle cx="0" cy="0" fill="#E83A2E" r="104" />
      <circle cx="0" cy="0" fill="none" opacity="0.5" r="104" stroke="#8E1E16" strokeWidth="7" />
      <ellipse cx="-38" cy="-44" fill="#FFFFFF" opacity="0.55" rx="42" ry="26" transform="rotate(-32 -38 -44)" />
      {[-hx, hx].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={hy} fill="#F4F8FC" r="58" stroke="#B8C8D4" strokeWidth="6" />
          <ellipse cx={x - 20} cy={hy - 24} fill="#FFFFFF" opacity="0.9" rx="22" ry="14" transform={`rotate(-32 ${x - 20} ${hy - 24})`} />
        </g>
      ))}
      {labels && font ? (
        <g fontFamily={font} textAnchor="middle">
          <text fill="#FFFFFF" fontSize="76" x="0" y="27">O</text>
          <text fill="#2A4A66" fontSize="52" x={-hx} y={hy + 19}>H</text>
          <text fill="#2A4A66" fontSize="52" x={hx} y={hy + 19}>H</text>
        </g>
      ) : null}
    </g>
  );
};

/** Kettle with steam. Origin base centre. */
const Kettle: React.FC<{frame: number; w?: number; steam?: number}> = ({frame, w = 460, steam = 1}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g>
      <defs>
        <linearGradient id={`kt${raw}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7E8A94" /><stop offset="0.25" stopColor="#E8EEF2" /><stop offset="0.55" stopColor="#AEBAC2" />
          <stop offset="0.8" stopColor="#F2F6F8" /><stop offset="1" stopColor="#6E7A84" />
        </linearGradient>
      </defs>
      <ellipse cx="8" cy="8" fill="#14181E" opacity="0.35" rx={w * 0.52} ry="24" />
      <path d={`M${-w * 0.42} 0 Q${-w * 0.5} ${-w * 0.62} ${-w * 0.3} ${-w * 0.82} L${w * 0.3} ${-w * 0.82} Q${w * 0.5} ${-w * 0.62} ${w * 0.42} 0 Z`} fill={`url(#kt${raw})`} />
      <rect fill="#FFFFFF" height={w * 0.55} opacity="0.32" rx="18" width="36" x={-w * 0.32} y={-w * 0.72} />
      <path d={`M${w * 0.34} ${-w * 0.62} Q${w * 0.72} ${-w * 0.86} ${w * 0.78} ${-w * 1.02} L${w * 0.6} ${-w * 1.08} Q${w * 0.48} ${-w * 0.86} ${w * 0.24} ${-w * 0.74} Z`} fill="#8A949E" />
      <path d={`M${-w * 0.36} ${-w * 0.8} Q${-w * 0.66} ${-w * 1.16} 0 ${-w * 1.22} Q${w * 0.4} ${-w * 1.18} ${w * 0.34} ${-w * 0.84}`} fill="none" stroke="#2A3038" strokeLinecap="round" strokeWidth="30" />
      <ellipse cx="0" cy={-w * 0.84} fill="#5E6A74" rx={w * 0.3} ry={w * 0.07} />
      <circle cx="0" cy={-w * 0.94} fill="#2A3038" r={w * 0.07} />
      {steam > 0 ? Array.from({length: 6}, (_, i) => {
        const ph = ((frame * 0.016 + i * 0.17) % 1);
        const x = w * 0.68 + Math.sin(ph * 8 + i) * 24 + ph * 70;
        const y = -w * 1.06 - ph * 300;
        const r = 20 + ph * 52;
        return <ellipse cx={x} cy={y} fill="#E6EFF3" key={i} opacity={Math.sin(ph * Math.PI) * 0.8 * steam} rx={r} ry={r * 0.72} />;
      }) : null}
    </g>
  );
};

const Shell: React.FC<{portrait?: boolean; frame: number; opacity: number; bg: string; kind: 'garden' | 'lab' | 'micro'; deep?: number; children: React.ReactNode}> =
  ({portrait, frame, opacity, bg, kind, deep = 0, children}) => (
    <>
      <Bg background={bg} opacity={opacity} />
      <Layer z={350}><Svg>
        {kind === 'garden' ? <Garden frame={frame} portrait={portrait} /> : null}
        {kind === 'lab' ? <Lab frame={frame} portrait={portrait} /> : null}
        {kind === 'micro' ? <MicroBg deep={deep} frame={frame} portrait={portrait} /> : null}
      </Svg></Layer>
      {children}
    </>
  );

/* S1 hook: leaf + giant drop + boy wonder + ? (split push at p .5) */
const Scene0: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const push = 1 + easeIO(Math.max(0, p - 0.45) * 1.8) * 0.16;
  const dx = portrait ? -60 : -300; const dy = portrait ? -300 : -105;
  return (
    <Shell bg="linear-gradient(180deg,#BFE6F6,#E4F4DC)" frame={frame} kind="garden" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${dx} ${portrait ? 210 : 170})`}><Leaf angle={-6} w={portrait ? 980 : 1180} /></g>
        <g transform={`translate(${dx + 30} ${dy}) scale(${push})`}>
          <ellipse cx="0" cy={300} fill="#1E5E2E" opacity="0.35" rx="250" ry="42" />
          <Drop frame={frame} inner={0.35 + p * 0.65} r={portrait ? 285 : 300} />
        </g>
        <text fill="#F2A03E" fontFamily={font} fontSize={portrait ? 230 : 210} opacity={easeIO(p * 3)}
          stroke="#7A4A16" strokeWidth="7" textAnchor="middle"
          transform={`rotate(${Math.sin(frame / 9) * 5} ${portrait ? 300 : 250} ${portrait ? -560 : -400})`}
          x={portrait ? 300 : 250} y={portrait ? -470 : -320}>?</text>
        <g transform={`translate(${portrait ? 310 : 610} ${BY(portrait)}) scale(${portrait ? 1 : 0.98})`}>
          <Boy frame={frame} pose="wonder" />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: dx + 30, y: dy - 60, z: 0}} color="#7AC2F2" dx={portrait ? 240 : 430} dy={90}
        fontFamily={font} fontSize={37} progress={prog(frame, SCENE_START[0] * 30 + 62, 22)}>ভেতরে আস্ত জগৎ?</Callout>
    </Shell>
  );
};

/* S2 microscope lab */
const Scene1: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const mx = portrait ? -90 : -330; const baseY = portrait ? 430 : 300;
  return (
    <Shell bg="linear-gradient(180deg,#DCE9EC,#B8D2DA)" frame={frame} kind="lab" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${mx} ${baseY})`}><Microscope h={portrait ? 700 : 590} /></g>
        {/* pond jar with drop */}
        <g transform={`translate(${portrait ? 300 : 250} ${baseY})`}>
          <path d="M-105 0 L-105 -210 Q-105 -248 -66 -248 L66 -248 Q105 -248 105 -210 L105 0 Z" fill="#9AD4F2" opacity="0.55" stroke="#5E96B4" strokeWidth="7" />
          <path d="M-105 -150 Q0 -178 105 -150 L105 0 L-105 0 Z" fill="#3E9ED8" opacity="0.75" />
          {Array.from({length: 8}, (_, i) => (
            <circle cx={-70 + rnd(i * 3) * 140} cy={-30 - ((frame * 0.8 + rnd(i) * 130) % 130)} fill="#EAF8FE" key={i} opacity="0.8" r={4 + rnd(i) * 6} />
          ))}
          <rect fill="#FFFFFF" height="190" opacity="0.35" rx="12" width="24" x="-88" y="-226" />
          <rect fill="#2E7EA8" height="30" rx="10" width="230" x="-115" y="-282" />
        </g>
        <Pill color="#2E7EA8" font={font} fontSize={42} text="পুকুরের পানি" x={portrait ? 300 : 250} y={portrait ? baseY - 485 : baseY - 345} />
        <g transform={`translate(${portrait ? 282 : 640} ${BY(portrait)}) scale(${portrait ? 0.96 : 0.94})`}>
          <Boy frame={frame} pose="point" />
        </g>
        <Pill color="#F2A03E" font={font} fontSize={46} opacity={easeIO((p - 0.4) * 3)} text="চোখ কপালে উঠবে!"
          x={portrait ? -40 : 190} y={portrait ? -700 : -425} />
      </Svg></Layer>
      <Callout anchor={{x: mx - 55, y: baseY - 300, z: 0}} color="#7AC2F2" dx={portrait ? -150 : -420} dy={portrait ? -190 : -70}
        fontFamily={font} fontSize={37} progress={prog(frame, SCENE_START[1] * 30 + 30, 22)}>অণুবীক্ষণ যন্ত্রে এক ফোঁটা</Callout>
    </Shell>
  );
};

/* S3 tunnel zoom into drop (PowersOfTen beat) */
const Scene2: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const zoom = 0.55 + Math.pow(easeIO(p), 1.6) * 3.4;
  const rings = Array.from({length: 9}, (_, i) => {
    const ph = ((p * 2.6 + i / 9) % 1);
    return {r: 60 + ph * (portrait ? 780 : 980), o: Math.sin(ph * Math.PI) * 0.75, w: 5 + ph * 15};
  });
  return (
    <Shell bg="linear-gradient(180deg,#123A5E,#0A2438)" deep={0.7} frame={frame} kind="micro" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        {rings.map((r, i) => (
          <circle cx="0" cy={portrait ? -120 : -60} fill="none" key={i} opacity={r.o} r={r.r}
            stroke={i % 2 ? '#7AC2F2' : '#BFE8FA'} strokeWidth={r.w} />
        ))}
        {Array.from({length: 42}, (_, i) => {
          const a = rnd(i * 3) * Math.PI * 2;
          const rr = 130 + ((rnd(i * 7) + p * 2.2) % 1) * (portrait ? 720 : 920);
          return <circle cx={Math.cos(a) * rr} cy={(portrait ? -120 : -60) + Math.sin(a) * rr * 0.82}
            fill="#DFF4FC" key={i} opacity={0.35 + ((rnd(i * 7) + p * 2.2) % 1) * 0.6} r={3 + ((rnd(i * 7) + p * 2.2) % 1) * 13} />;
        })}
        <g opacity={Math.max(0, 1 - p * 1.5)} transform={`translate(0 ${portrait ? -120 : -60}) scale(${zoom})`}>
          <Drop frame={frame} inner={1} r={300} />
        </g>
        <g opacity={easeIO((p - 0.55) * 3.2)}>
          <g transform={`translate(${portrait ? -260 : -560} ${portrait ? -430 : -300}) rotate(-14)`}>
            <Paramecium frame={frame} s={1.15} seed={2} />
          </g>
          <g transform={`translate(${portrait ? 280 : 590} ${portrait ? 60 : 60}) rotate(160)`}>
            <Bacterium frame={frame} s={1.25} seed={4} />
          </g>
          <g transform={`translate(${portrait ? 40 : 60} ${portrait ? 430 : 330}) scale(0.85)`}>
            <Molecule frame={frame} s={0.8} />
          </g>
        </g>
        <Pill color="#7AC2F2" font={font} fontSize={48} text="জুম… ফোঁটার ভেতরে!" x={0} y={portrait ? -780 : -425} />
        {/* scale readout */}
        <g opacity={easeIO(p * 3)}>
          <rect fill="rgba(8,30,44,0.9)" height="72" rx="36" stroke="#7AC2F2" strokeWidth="4" width="430" x="-215" y={portrait ? 300 : 275} />
          <text fill="#BFE8FA" fontFamily={font} fontSize="42" textAnchor="middle" x="0" y={(portrait ? 300 : 275) + 52}>
            {p < 0.4 ? '১ মিলিমিটার' : p < 0.75 ? '০.১ মিলিমিটার' : 'আরো ছোট…'}
          </text>
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S4 microorganisms swimming */
const Scene3: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const swim = (seed: number, amp: number) => Math.sin(frame / 21 + seed * 2.4) * amp;
  return (
    <Shell bg="linear-gradient(180deg,#2E7EA8,#17567E)" deep={0.25} frame={frame} kind="micro" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        {Array.from({length: 12}, (_, i) => (
          <path d={`M${-900 + i * 165} ${portrait ? 900 : 560} Q${-860 + i * 165 + Math.sin(frame / 15 + i) * 34} ${portrait ? 560 : 330} ${-890 + i * 165} ${portrait ? 330 : 190}`}
            fill="none" key={i} opacity="0.5" stroke="#2E9E7A" strokeLinecap="round" strokeWidth="17" />
        ))}
        <g transform={`translate(${(portrait ? -150 : -430) + swim(1, 90)} ${portrait ? -520 : -300}) rotate(${-8 + Math.sin(frame / 17) * 9})`}>
          <Paramecium frame={frame} s={portrait ? 1.25 : 1.4} seed={1} />
        </g>
        <g transform={`translate(${(portrait ? 190 : 330) + swim(2, 110)} ${portrait ? -120 : -170}) rotate(${168 + Math.sin(frame / 19) * 8})`}>
          <Paramecium color="#A8D8F2" frame={frame} s={1.05} seed={5} />
        </g>
        <g transform={`translate(${(portrait ? -190 : -560) + swim(3, 70)} ${portrait ? 210 : 130})`}>
          <Amoeba frame={frame} s={1.05} seed={2} />
        </g>
        <g transform={`translate(${(portrait ? 230 : 560) + swim(4, 80)} ${portrait ? 420 : 260}) rotate(24)`}>
          <Paramecium color="#B8E8C8" frame={frame} s={0.82} seed={8} />
        </g>
        <Pill color="#2E9E7A" font={font} fontSize={48} text="অণুজীব সাঁতরে বেড়াচ্ছে" x={portrait ? 0 : -60} y={portrait ? -800 : -425} />
      </Svg></Layer>
      <Callout anchor={{x: portrait ? -150 : -430, y: portrait ? -520 : -300, z: 0}} color="#7ED8A8" dx={portrait ? -210 : -400} dy={-170}
        fontFamily={font} fontSize={37} progress={prog(frame, SCENE_START[3] * 30 + 34, 22)}>ছোট ছোট অণুজীব</Callout>
    </Shell>
  );
};

/* S5 bacteria crowd + scale bar */
const Scene4: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const count = Math.floor(4 + easeIO(p) * 20);
  return (
    <Shell bg="linear-gradient(180deg,#1E5E86,#0E3A5C)" deep={0.55} frame={frame} kind="micro" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        {Array.from({length: 24}, (_, i) => {
          if (i >= count) return null;
          const x = (rnd(i * 3 + 9) - 0.5) * (portrait ? 880 : 1680) + Math.sin(frame / 19 + i * 2.2) * 46;
          const y = (portrait ? -640 : -400) + rnd(i * 7 + 4) * (portrait ? 1080 : 760) + Math.cos(frame / 23 + i) * 34;
          const s = 0.55 + rnd(i * 5) * 0.85;
          return (
            <g key={i} opacity={0.55 + rnd(i) * 0.45} transform={`translate(${x} ${y}) rotate(${rnd(i * 11) * 360 + frame / 6 * (i % 2 ? 1 : -1)})`}>
              <Bacterium color={['#F2C94E', '#F28A5E', '#A8D86E', '#F2A8C8'][i % 4]} frame={frame} s={s} seed={i} />
            </g>
          );
        })}
        <Pill color="#F2C94E" font={font} fontSize={50} text="ব্যাকটেরিয়া — লাখ লাখ!" x={portrait ? 0 : -40} y={portrait ? -800 : -425} />
        {/* scale bar */}
        <g opacity={easeIO((p - 0.3) * 3)}>
          <rect fill="rgba(8,30,44,0.9)" height="104" rx="26" stroke="#F2C94E" strokeWidth="4" width="560" x="-280" y={portrait ? 330 : 265} />
          <line stroke="#FFFFFF" strokeLinecap="round" strokeWidth="9" x1="-220" x2="220" y1={(portrait ? 330 : 265) + 40} y2={(portrait ? 330 : 265) + 40} />
          <line stroke="#FFFFFF" strokeLinecap="round" strokeWidth="9" x1="-220" x2="-220" y1={(portrait ? 330 : 265) + 24} y2={(portrait ? 330 : 265) + 56} />
          <line stroke="#FFFFFF" strokeLinecap="round" strokeWidth="9" x1="220" x2="220" y1={(portrait ? 330 : 265) + 24} y2={(portrait ? 330 : 265) + 56} />
          <text fill="#FBE8B0" fontFamily={font} fontSize="38" textAnchor="middle" x="0" y={(portrait ? 330 : 265) + 92}>একটা ব্যাকটেরিয়া ≈ ০.০০২ মিমি</text>
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S6 boiled/filtered vs pond split */
const Scene5: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const lx = portrait ? -265 : -470; const rx = portrait ? 265 : 470;
  const baseY = portrait ? 330 : 260;
  return (
    <Shell bg="linear-gradient(180deg,#DCE9EC,#AECBD4)" frame={frame} kind="lab" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <rect fill="rgba(255,255,255,0.35)" height={portrait ? 1180 : 820} rx="40" width={portrait ? 500 : 820} x={lx - (portrait ? 250 : 410)} y={portrait ? -700 : -470} />
        <rect fill="rgba(46,126,168,0.22)" height={portrait ? 1180 : 820} rx="40" width={portrait ? 500 : 820} x={rx - (portrait ? 250 : 410)} y={portrait ? -700 : -470} />
        <g transform={`translate(${lx} ${baseY}) scale(${portrait ? 0.82 : 1})`}><Kettle frame={frame} steam={1} w={440} /></g>
        {/* clear glass, almost no microbes */}
        <g transform={`translate(${lx + (portrait ? 120 : 250)} ${baseY})`}>
          <path d="M-78 0 L-92 -240 L92 -240 L78 0 Z" fill="#CDEAF6" opacity="0.65" stroke="#5E96B4" strokeWidth="7" />
          <path d="M-86 -190 L86 -190 L78 0 L-78 0 Z" fill="#7AC2E8" opacity="0.8" />
          <circle cx="-24" cy={-60 - (frame % 60)} fill="#FFFFFF" opacity="0.85" r="7" />
          <circle cx="30" cy={-20 - ((frame + 30) % 70)} fill="#FFFFFF" opacity="0.7" r="5.5" />
        </g>
        <g opacity={easeIO((p - 0.35) * 3)} transform={`translate(${lx - (portrait ? 130 : 270)} ${portrait ? -430 : -330}) scale(1.05)`}>
          <path d="M0 -110 Q70 -78 96 -86 Q96 42 0 122 Q-96 42 -96 -86 Q-70 -78 0 -110 Z" fill="#2E9E5A" stroke="#BFF2D8" strokeWidth="7" />
          <path d="M-44 2 L-12 38 L56 -44" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="21" />
        </g>
        <Pill color="#2E9E5A" font={font} fontSize={42} text="ফোটানো / ফিল্টার করা" x={lx} y={portrait ? -740 : -445} />
        <Pill color="#2E9E5A" font={font} fontSize={40} opacity={easeIO((p - 0.45) * 3)} text="প্রায় থাকেই না" x={lx} y={baseY + 92} />
        {/* pond jar full of microbes */}
        <g transform={`translate(${rx} ${baseY})`}>
          <path d="M-150 0 L-150 -330 Q-150 -378 -100 -378 L100 -378 Q150 -378 150 -330 L150 0 Z" fill="#8AC8A8" opacity="0.5" stroke="#4E8E6E" strokeWidth="8" />
          <path d="M-150 -260 Q0 -292 150 -260 L150 0 L-150 0 Z" fill="#3E8E6E" opacity="0.72" />
          <g transform={`translate(${-56 + Math.sin(frame / 15) * 22} -170) rotate(-10)`}><Paramecium frame={frame} s={0.52} seed={3} /></g>
          <g transform={`translate(${62 + Math.cos(frame / 17) * 20} -90) rotate(150)`}><Bacterium frame={frame} s={0.62} seed={6} /></g>
          <g transform={`translate(${-38 + Math.sin(frame / 13 + 2) * 18} -52)`}><Amoeba frame={frame} s={0.42} seed={4} /></g>
          <rect fill="#2E6E4E" height="34" rx="11" width="326" x="-163" y="-416" />
          <rect fill="#FFFFFF" height="300" opacity="0.3" rx="14" width="30" x="-128" y="-350" />
        </g>
        <Pill color="#B84A3A" font={font} fontSize={42} text="পুকুরের পানি" x={rx} y={portrait ? -740 : -445} />
        <Pill color="#B84A3A" font={font} fontSize={40} text="অণুজীবে ভরা" x={rx} y={baseY + 92} />
        <text fill="#2A4A66" fontFamily={font} fontSize="76" textAnchor="middle" x="0" y={portrait ? -180 : -120}>বনাম</text>
      </Svg></Layer>
    </Shell>
  );
};

/* S7 H2O molecule hero */
const Scene6: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const orbit = frame / 2.4;
  return (
    <Shell bg="linear-gradient(180deg,#164A72,#0A2C48)" deep={0.8} frame={frame} kind="micro" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        {Array.from({length: 14}, (_, i) => {
          const a = (i / 14) * Math.PI * 2 + frame / 90;
          const rr = portrait ? 430 : 640;
          const x = Math.cos(a) * rr; const y = (portrait ? -200 : -90) + Math.sin(a) * rr * 0.62;
          return <g key={i} opacity="0.4" transform={`translate(${x} ${y}) rotate(${orbit + i * 26}) scale(0.34)`}><Molecule frame={frame} /></g>;
        })}
        <circle cx="0" cy={portrait ? -200 : -90} fill="#7AC2F2" opacity={0.16 + Math.sin(frame / 8) * 0.04} r={portrait ? 400 : 430} />
        <g transform={`translate(0 ${portrait ? -200 : -90}) rotate(${Math.sin(frame / 26) * 7})`}>
          <Molecule font={font} frame={frame} labels s={portrait ? 1.55 : 1.7} />
        </g>
        <Pill color="#F2C94E" font={font} fontSize={48} text="পানির অণু — H₂O" x={0} y={portrait ? -800 : -430} />
        <Pill color="#7AC2F2" font={font} fontSize={42} opacity={easeIO((p - 0.3) * 3)}
          text="২টা হাইড্রোজেন + ১টা অক্সিজেন" x={0} y={portrait ? 330 : 278} />
        <g transform={`translate(${portrait ? 282 : 660} ${BY(portrait)}) scale(${portrait ? 0.9 : 0.88})`}>
          <Boy frame={frame} pose="point" />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* S8 molecule crowd zoom out to drop */
const Scene7: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const out = easeIO(p);
  const crowdScale = 1.15 - out * 0.72;
  return (
    <Shell bg="linear-gradient(180deg,#1E6EA8,#0E4066)" deep={0.45} frame={frame} kind="micro" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g opacity={1 - out * 0.25} transform={`translate(0 ${portrait ? -160 : -80}) scale(${crowdScale})`}>
          {Array.from({length: 30}, (_, i) => {
            const x = (rnd(i * 3 + 21) - 0.5) * (portrait ? 980 : 1750) + Math.sin(frame / 12 + i * 2) * 26;
            const y = (rnd(i * 7 + 8) - 0.5) * (portrait ? 1150 : 820) + Math.cos(frame / 14 + i) * 22;
            return <g key={i} opacity={0.5 + rnd(i) * 0.5} transform={`translate(${x} ${y}) rotate(${frame / 4 + i * 37}) scale(${0.3 + rnd(i * 5) * 0.34})`}>
              <Molecule frame={frame} />
            </g>;
          })}
        </g>
        <g opacity={easeIO((p - 0.45) * 2.6)} transform={`translate(0 ${portrait ? -160 : -80}) scale(${0.7 + out * 0.45})`}>
          <Drop frame={frame} inner={1} r={portrait ? 300 : 320} />
        </g>
        <Pill color="#F2C94E" font={font} fontSize={50} text="কোটি কোটি অণুর ভিড়!" x={0} y={portrait ? -810 : -430} />
      </Svg></Layer>
      <Callout anchor={{x: 0, y: portrait ? -160 : -80, z: 0}} color="#7AC2F2" dx={portrait ? -240 : -470} dy={-190}
        fontFamily={font} fontSize={37} progress={prog(frame, SCENE_START[7] * 30 + 52, 22)}>এক ফোঁটাতেই এত!</Callout>
    </Shell>
  );
};

/* S9 rule card */
const Scene8: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const steps: [string, string][] = [['ফোঁটা', '#7AC2F2'], ['অণুজীব', '#7ED8A8'], ['ব্যাকটেরিয়া', '#F2C94E'], ['অণু H₂O', '#F28A5E']];
  const cy = portrait ? -240 : -150;
  return (
    <Shell bg="linear-gradient(180deg,#BFE6F6,#E4F4DC)" frame={frame} kind="garden" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${portrait ? -240 : -640} ${portrait ? 300 : 210})`}><Leaf angle={-5} w={portrait ? 760 : 900} /></g>
        <g transform={`translate(${portrait ? -240 : -640} ${portrait ? 30 : -40}) scale(0.82)`}>
          <Drop frame={frame} inner={1} r={280} />
        </g>
        {steps.map(([label, col], i) => {
          const appear = easeIO((p * 1.25 - i * 0.18) * 3);
          const x = portrait ? -30 : -190 + (i % 2) * 420;
          const y = portrait ? -430 + i * 225 : cy + 120 + Math.floor(i / 2) * 180;
          return (
            <g key={i} opacity={appear} transform={`translate(${x} ${y + (1 - appear) * 34})`}>
              <rect fill="rgba(8,30,44,0.94)" height="128" rx="30" stroke={col} strokeWidth="5" width={portrait ? 470 : 300} x={portrait ? -235 : -150} y="-64" />
              <circle cx={portrait ? -168 : -96} cy="0" fill={col} r="34" />
              <text fill="#0A2438" fontFamily={font} fontSize="44" textAnchor="middle" x={portrait ? -168 : -96} y="16">{['১', '২', '৩', '৪'][i]}</text>
              <text fill="#FFFFFF" fontFamily={font} fontSize={portrait ? 46 : 42} textAnchor="middle" x={portrait ? 34 : 22} y="17">{label}</text>
              {i === 0 && !portrait ? <polygon fill="#2A4A66" points="168,-17 208,0 168,17" /> : null}
              {i < 3 && portrait ? <polygon fill="#2A4A66" points="-17,86 0,124 17,86" /> : null}
            </g>
          );
        })}
        <g transform={`translate(${portrait ? 320 : 680} ${BY(portrait)}) scale(${portrait ? 0.95 : 0.92})`}>
          <Boy frame={frame} pose="open" />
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
    <div style={{alignItems: 'center', background: bg, borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      color: '#FFFFFF', display: 'flex', fontFamily: font, fontSize: portrait ? 40 : 50, gap: 16, lineHeight: 1.25,
      padding: portrait ? '15px 30px 19px' : '17px 48px 21px', transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {icon}{label}
    </div>
  );
  return (
    <Shell bg="linear-gradient(180deg,#BFE6F6,#E4F4DC)" frame={frame} kind="garden" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={`translate(${portrait ? -170 : -470} ${portrait ? 260 : 190})`}><Leaf angle={-6} w={portrait ? 900 : 1050} /></g>
        <g transform={`translate(${portrait ? -170 : -470} ${portrait ? -60 : -90}) scale(0.95)`}>
          <Drop frame={frame} inner={1} r={300} />
        </g>
        <g transform={`translate(${portrait ? 320 : 620} ${BY(portrait)}) scale(${portrait ? 1.05 : 1})`}>
          <Boy frame={frame} pose="open" />
        </g>
        <Pill color="#F2A03E" font={font} fontSize={46} text="পরের ভিডিওটা পেতে" x={portrait ? 0 : 60} y={portrait ? -700 : -450} />
      </Svg></Layer>
      <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 24 : 32, left: '50%',
        maxWidth: portrait ? 920 : 1500, opacity: appear, position: 'absolute', top: portrait ? 1080 : 620,
        transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`, width: 'max-content'}}>
        {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
          <span style={{borderBottom: '14px solid transparent', borderLeft: '24px solid #FFFFFF', borderTop: '14px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
        {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
        <div style={{alignItems: 'center', background: 'rgba(8,30,44,0.92)', border: '2px solid #F6C94E',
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
    <div style={{background: 'radial-gradient(circle at 50% 30%, rgba(200,240,255,0.13) 0%, transparent 52%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(140,210,250,0.05) 0%, transparent 34%, transparent 68%, rgba(8,30,44,0.18) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 56%, rgba(6,24,38,0.4) 100%)', inset: 0, position: 'absolute'}} />
    <Grain opacity={0.05} scale={240} />
  </div>
);

const SCENES = [Scene0, Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];
const CAM = SCENES.map((_, i) => ({
  dx: (i % 2 ? -1 : 1) * (56 + (i % 3) * 28), dy: (i % 3 - 1) * 20,
  roll: (i % 2 ? -0.5 : 0.5), dolly: i === 2 ? 320 : 110 + (i % 4) * 24,
}));

const PF: React.FC<{portrait?: boolean}> = ({portrait}) => {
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
  const titleP = window01(frame, 4, 8.9 * fps, 18, 16);
  const ruleP = window01(frame, START[8] * fps + 12, START[9] * fps - 6, 30, 14);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - SCENE_START[i]} opacity={opacity}
      p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#0A2438" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <Grade />
        <div style={{background: 'rgba(8,30,44,0.85)', border: '1px solid rgba(255,255,255,0.25)',
          borderLeft: '8px solid #d4af37', borderRadius: 18, left: portrait ? 56 : 96, opacity: titleP,
          padding: '14px 28px 17px', position: 'absolute', top: portrait ? 262 : 104,
          transform: `translateY(${(1 - titleP) * -18}px)`}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>টপ ১০০ বিজ্ঞান · পানির ফোঁটা</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 56 : 52, lineHeight: 1.2}}>ফোঁটার ভেতরে কী?</div>
          <div style={{color: '#D8F0FA', fontFamily: font, fontSize: portrait ? 34 : 29}}>এক ফোঁটায় আস্ত একটা জগৎ!</div>
        </div>
        <div style={{background: 'rgba(8,30,44,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999,
          display: 'flex', gap: 8, padding: '10px 15px', position: 'absolute', left: portrait ? 56 : 96, bottom: portrait ? 575 : 195}}>
          {SCENE_START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 12, width: 12}} />
          ))}
        </div>
        <div style={{background: 'rgba(8,30,44,0.9)', border: '2px solid #d4af37', borderRadius: 20,
          left: portrait ? '50%' : '58%', maxWidth: portrait ? 800 : 1150, opacity: ruleP, padding: portrait ? '16px 22px 20px' : '18px 44px 22px',
          position: 'absolute', textAlign: 'center', top: portrait ? 262 : 104,
          transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
          width: portrait ? 800 : undefined}}>
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 42 : 48, lineHeight: 1.35}}>
            <span style={{color: '#7AC2F2'}}>ফোঁটা ছোট</span>, কিন্তু{' '}
            <span style={{color: '#F6C94E'}}>ভেতরের জগৎটা বিশাল!</span>
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const PanirFonta: React.FC = () => <PF />;
export const PanirFontaShorts: React.FC = () => <PF portrait />;
