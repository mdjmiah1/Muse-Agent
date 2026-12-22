import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  ContactShadow,
  idle,
  Layer,
  measureLabelText,
  prog,
  ScreenLayer,
  Stage,
  useBanglaFont,
  window01,
} from '../../kit25d';

/**
 * সূর্যগ্রহণ হয় কীভাবে? — Top100 #3 (1920x1080 + 1080x1920, 30fps)
 * Audio-first: measured Muse-TTS sentence durations
 * (~/workspace/muse-agent-sample/surjogrohon/timings.json).
 * Template scan: SolarEclipse25DDemo (main visual pattern), kit25d blocks,
 * PanirChokro V2 studio standard — pushed beyond: feTurbulence painted
 * textures (sun granulation, moon regolith, earth clouds, ground grain),
 * 72-streamer corona + prominences + diamond ring, 3-depth starfield with
 * milky-way band, volumetric god-rays, pond reflections, cinematic split-tone
 * grade. 9 scenes 3.56-5.04s (S3 split shot), environment changes every line.
 */
export const SURJO_TOTAL_FRAMES = 1273;
const START = [0.4, 4.3, 7.86, 12.9, 17.2, 21.52, 26.26, 30.74, 35.3, 39.42];
const DUR = [3.6, 3.26, 4.74, 4.0, 4.02, 4.44, 4.18, 4.26, 3.72, 2.45];
const TOTAL = 42.42;

/** SKILL 08 caption cards: 2-6 words, <=34 chars, max 1 gold keyword per card. */
const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'দিনের বেলা হঠাৎ'}, {text: 'অন্ধকার হয়ে যায় কেন —', kw: 'অন্ধকার'}, {text: 'সূর্য কি সত্যিই', kw: 'সূর্য'}, {text: 'হারিয়ে যায়?', kw: 'হারিয়ে'}],
  [{text: 'হাতের মুঠো চোখের সামনে', kw: 'মুঠো'}, {text: 'ধরলেই বড় বাড়িটা', kw: 'বাড়িটা'}, {text: 'ঢাকা পড়ে যায়,', kw: 'ঢাকা'}, {text: 'তাই না?'}],
  [{text: 'ঠিক সেভাবেই ছোট্ট চাঁদটা', kw: 'চাঁদটা'}, {text: 'মাঝে মাঝে সূর্য আর', kw: 'সূর্য'}, {text: 'পৃথিবীর ঠিক মাঝখানে', kw: 'মাঝখানে'}, {text: 'এসে দাঁড়ায়।', kw: 'দাঁড়ায়'}],
  [{text: 'চাঁদ সূর্যের চেয়ে'}, {text: 'অনেক ছোট, কিন্তু', kw: 'ছোট'}, {text: 'আমাদের অনেক কাছে বলেই', kw: 'কাছে'}, {text: 'ঢেকে ফেলতে পারে।', kw: 'ঢেকে'}],
  [{text: 'চাঁদের ছায়া পৃথিবীর', kw: 'ছায়া'}, {text: 'গায়ে পড়ে, আর'}, {text: 'সেই ছায়ার ভেতরে'}, {text: 'দিনেই রাত নেমে আসে।', kw: 'দিনেই রাত'}],
  [{text: 'ছায়ার ঠিক মাঝখানে দাঁড়ালে', kw: 'মাঝখানে'}, {text: 'সূর্য পুরো ঢাকা —', kw: 'পুরো ঢাকা'}, {text: 'চারপাশে জ্বলে ওঠে'}, {text: 'মুকুটের মতো আলো।', kw: 'মুকুটের'}],
  [{text: 'পাখিরা ভাবে রাত', kw: 'পাখিরা'}, {text: 'হয়ে গেছে, তারা'}, {text: 'বাসায় ফিরতে শুরু করে,', kw: 'বাসায়'}, {text: 'আকাশে তারা দেখা যায়।', kw: 'তারা'}],
  [{text: 'মাত্র কয়েক মিনিট পরেই', kw: 'কয়েক মিনিট'}, {text: 'চাঁদ সরে যায়,', kw: 'সরে'}, {text: 'সূর্য আবার হেসে ওঠে', kw: 'হেসে'}, {text: 'আগের মতোই।'}],
  [{text: 'এক লাইনে মনে রাখো —'}, {text: 'চাঁদ মাঝখানে,', kw: 'মাঝখানে'}, {text: 'ছায়া পৃথিবীতে,', kw: 'ছায়া'}, {text: 'দিনেই রাত।', kw: 'দিনেই রাত'}],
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
      <div
        style={{
          background: 'linear-gradient(180deg, rgba(16,14,38,0.92), rgba(6,6,22,0.94))',
          border: '1px solid rgba(212,175,55,0.55)',
          borderRadius: 18,
          boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          color: '#FFFFFF',
          fontFamily: font,
          fontSize: portrait ? 42 : 46,
          lineHeight: 1.3,
          padding: '10px 34px 14px',
          textShadow: '0 2px 6px rgba(0,0,0,0.6)',
          transform: `scale(${popScale})`,
        }}
      >
        {parts[0]}
        {active.kw ? <span style={{color: '#d4af37'}}>{active.kw}</span> : null}
        {parts[1] ?? ''}
      </div>
    </div>
  );
};

/* ---------- helpers ---------- */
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
const Starfield: React.FC<{frame: number; opacity?: number; band?: boolean; seed?: number; spreadY?: number}> = ({
  frame, opacity = 1, band = true, seed = 0, spreadY = 620,
}) => (
  <Svg>
    {band ? (
      <g opacity={0.5 * opacity} transform="rotate(-24)">
        {Array.from({length: 26}, (_, i) => (
          <ellipse cx={-1500 + i * 122 + (rnd(i + seed) - 0.5) * 90} cy={(rnd(i * 3 + seed) - 0.5) * 190 - 120}
            fill={i % 3 ? '#B9CBE8' : '#E8D9C0'} key={i} opacity={0.022 + rnd(i * 7) * 0.034}
            rx={190 + rnd(i * 5) * 190} ry={52 + rnd(i * 11) * 60} />
        ))}
        {Array.from({length: 130}, (_, i) => (
          <circle cx={-1600 + rnd(i * 13 + seed) * 3200} cy={(rnd(i * 17 + seed) - 0.5) * 330 - 120}
            fill="#FFFFFF" key={`b${i}`} opacity={(0.25 + rnd(i * 19) * 0.6) * opacity} r={0.9 + rnd(i * 23) * 1.7} />
        ))}
      </g>
    ) : null}
    {Array.from({length: 210}, (_, i) => {
      const x = -1650 + rnd(i * 29 + seed) * 3300;
      const y = -spreadY + rnd(i * 31 + seed) * spreadY * 1.85;
      const depth = i % 3;
      const r = depth === 0 ? 1.1 : depth === 1 ? 1.9 : 2.9;
      const tw = 0.55 + 0.45 * Math.sin((frame + i * 23) / (9 + depth * 6));
      return <circle cx={x} cy={y} fill={i % 7 === 0 ? '#FFE9C0' : i % 5 === 0 ? '#C0D8FF' : '#FFFFFF'}
        key={i} opacity={(0.3 + depth * 0.26) * tw * opacity} r={r} />;
    })}
    {Array.from({length: 14}, (_, i) => {
      const x = -1450 + rnd(i * 37 + seed) * 2900;
      const y = -spreadY + 60 + rnd(i * 41 + seed) * spreadY * 1.5;
      const s = 9 + rnd(i * 43) * 13;
      const tw = 0.5 + 0.5 * Math.sin((frame + i * 31) / 13);
      return (
        <g key={`sp${i}`} opacity={(0.35 + tw * 0.6) * opacity} transform={`translate(${x} ${y})`}>
          <path d={`M0 ${-s} L${s * 0.16} ${-s * 0.16} L${s} 0 L${s * 0.16} ${s * 0.16} L0 ${s} L${-s * 0.16} ${s * 0.16} L${-s} 0 L${-s * 0.16} ${-s * 0.16} Z`}
            fill="#FFF6E0" />
          <circle cx="0" cy="0" fill="#FFFFFF" r={s * 0.17} />
        </g>
      );
    })}
  </Svg>
);

/** Nebula wisps: layered soft colour clouds for deep-space scenes. */
const Nebula: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <>
    <At x={-820} y={-430}><div style={{background: 'radial-gradient(ellipse, rgba(64,90,200,0.30) 0%, rgba(64,90,200,0.08) 45%, transparent 70%)', borderRadius: '50%', height: 900, opacity, width: 1500}} /></At>
    <At x={880} y={360}><div style={{background: 'radial-gradient(ellipse, rgba(150,70,180,0.22) 0%, rgba(150,70,180,0.06) 45%, transparent 70%)', borderRadius: '50%', height: 820, opacity, width: 1400}} /></At>
    <At x={240} y={-560}><div style={{background: 'radial-gradient(ellipse, rgba(40,160,190,0.18) 0%, transparent 68%)', borderRadius: '50%', height: 700, opacity, width: 1200}} /></At>
    <At x={-300} y={520}><div style={{background: 'radial-gradient(ellipse, rgba(220,120,60,0.13) 0%, transparent 68%)', borderRadius: '50%', height: 640, opacity, width: 1100}} /></At>
  </>
);

/**
 * Textured Sun disc centred at 0,0: granulation (feTurbulence), limb
 * darkening, sunspots, animated prominence loops, layered glow bloom.
 */
const SunDisc: React.FC<{r: number; frame: number; glow?: number; spots?: boolean}> = ({r, frame, glow = 1, spots = true}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const pulse = 1 + Math.sin(frame / 21) * 0.012;
  return (
    <g>
      <defs>
        <radialGradient cx="0.42" cy="0.38" id={`sd${raw}g`} r="0.78">
          <stop offset="0" stopColor="#FFFDF2" /><stop offset="0.34" stopColor="#FFF0B0" />
          <stop offset="0.62" stopColor="#FFCF54" /><stop offset="0.86" stopColor="#F59A26" />
          <stop offset="1" stopColor="#E86A14" />
        </radialGradient>
        <radialGradient cx="0.5" cy="0.5" id={`sd${raw}h`} r="0.5">
          <stop offset="0.62" stopColor="#FFDF8A" stopOpacity="0.55" />
          <stop offset="0.8" stopColor="#FFB84E" stopOpacity="0.22" />
          <stop offset="1" stopColor="#FF9A3E" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`sd${raw}c`}><circle cx="0" cy="0" r={r} /></clipPath>
        <filter height="120%" id={`sd${raw}t`} width="120%" x="-10%" y="-10%">
          <feTurbulence baseFrequency={0.9 / r * 10} numOctaves="2" seed="7" type="fractalNoise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.42  0 0 0 0 0.08  0.9 0.9 0.9 0 -1.15" />
        </filter>
        <filter height="120%" id={`sd${raw}t2`} width="120%" x="-10%" y="-10%">
          <feTurbulence baseFrequency={2.6 / r * 10} numOctaves="2" seed="19" type="fractalNoise" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.96  0 0 0 0 0.78  0.8 0.8 0.8 0 -1.05" />
        </filter>
      </defs>
      <circle cx="0" cy="0" fill={`url(#sd${raw}h)`} opacity={glow} r={r * 2.35 * pulse} />
      <circle cx="0" cy="0" fill={`url(#sd${raw}h)`} opacity={0.55 * glow} r={r * 3.6 * pulse} />
      {/* prominence loops */}
      {[0.4, 2.2, 3.6, 5.1].map((a, i) => {
        const wob = 1 + Math.sin(frame / 17 + i * 2.1) * 0.16;
        const bx = Math.cos(a) * r * 0.97; const by = Math.sin(a) * r * 0.97;
        const tx = Math.cos(a + 0.34) * r * 0.97; const ty = Math.sin(a + 0.34) * r * 0.97;
        const mx = Math.cos(a + 0.17) * r * (1.24 * wob); const my = Math.sin(a + 0.17) * r * (1.24 * wob);
        return (
          <g key={i} opacity={0.75}>
            <path d={`M${bx} ${by} Q${mx} ${my} ${tx} ${ty}`} fill="none" stroke="#FF7A4E" strokeLinecap="round" strokeWidth={r * 0.045} opacity="0.5" />
            <path d={`M${bx} ${by} Q${mx} ${my} ${tx} ${ty}`} fill="none" stroke="#FFB08A" strokeLinecap="round" strokeWidth={r * 0.02} opacity="0.85" />
          </g>
        );
      })}
      <circle cx="0" cy="0" fill={`url(#sd${raw}g)`} r={r} />
      <g clipPath={`url(#sd${raw}c)`}>
        <rect filter={`url(#sd${raw}t)`} height={r * 2.2} opacity="0.5" width={r * 2.2} x={-r * 1.1} y={-r * 1.1} />
        <rect filter={`url(#sd${raw}t2)`} height={r * 2.2} opacity="0.42" width={r * 2.2} x={-r * 1.1} y={-r * 1.1} />
        {spots ? [[-0.34, 0.18, 0.045], [0.28, -0.3, 0.034], [0.46, 0.34, 0.026], [-0.12, -0.48, 0.03], [0.08, 0.52, 0.022]].map(([sx, sy, sr], i) => (
          <g key={i}>
            <circle cx={sx * r} cy={sy * r} fill="#C46A22" opacity="0.34" r={sr * r * 2.1} />
            <circle cx={sx * r} cy={sy * r} fill="#8A4A16" opacity="0.5" r={sr * r} />
          </g>
        )) : null}
        <circle cx={-r * 0.36} cy={-r * 0.4} fill="#FFFFFF" opacity="0.16" r={r * 0.3} />
        <circle cx="0" cy="0" fill="none" opacity="0.32" r={r * 0.99} stroke="#C4500E" strokeWidth={r * 0.028} />
      </g>
      <circle cx="0" cy="0" fill="none" opacity="0.8" r={r * 1.012} stroke="#FFE9A8" strokeWidth={Math.max(2, r * 0.016)} />
    </g>
  );
};

/**
 * Textured Moon disc centred at 0,0: maria, crater field with rim light +
 * shadow, regolith turbulence, optional dark (totality silhouette) mode and
 * sunlit rim arc.
 */
const MoonDisc: React.FC<{r: number; dark?: number; rim?: number; rimSide?: number}> = ({r, dark = 0, rim = 0, rimSide = -1}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const hi = mixHex('#F2F4F8', '#2A2E3A', dark);
  const mid = mixHex('#C6CCD8', '#161A24', dark);
  const lo = mixHex('#7E8898', '#07090F', dark);
  const craters = Array.from({length: 22}, (_, i) => {
    const a = rnd(i * 3 + 5) * Math.PI * 2;
    const d = Math.sqrt(rnd(i * 7 + 9)) * 0.86;
    return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 0.024 + rnd(i * 11) * 0.062};
  });
  return (
    <g>
      <defs>
        <radialGradient cx="0.36" cy="0.32" id={`md${raw}g`} r="0.95">
          <stop offset="0" stopColor={hi} /><stop offset="0.52" stopColor={mid} /><stop offset="1" stopColor={lo} />
        </radialGradient>
        <clipPath id={`md${raw}c`}><circle cx="0" cy="0" r={r} /></clipPath>
        <filter height="160%" id={`md${raw}t2`} width="160%" x="-30%" y="-30%">
          <feGaussianBlur stdDeviation={r * 0.09} />
        </filter>
        <filter height="120%" id={`md${raw}t`} width="120%" x="-10%" y="-10%">
          <feTurbulence baseFrequency={1.4 / r * 10} numOctaves="2" seed="11" type="fractalNoise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.18  0 0 0 0 0.24  0.85 0.85 0.85 0 -1.1" />
        </filter>
      </defs>
      <circle cx="0" cy="0" fill={`url(#md${raw}g)`} r={r} />
      <g clipPath={`url(#md${raw}c)`}>
        {/* maria */}
        {[[-0.3, -0.34, 0.34], [0.24, -0.18, 0.27], [-0.08, 0.16, 0.3], [0.42, 0.3, 0.2], [-0.5, 0.34, 0.18]].map(([mx, my, mr], i) => (
          <ellipse cx={mx * r} cy={my * r} fill={mixHex('#8E99AC', '#0D1018', dark)} key={i} opacity={0.3 * (1 - dark * 0.55)}
            rx={mr * r} ry={mr * r * 0.78} transform={`rotate(${i * 37} ${mx * r} ${my * r})`} />
        ))}
        <rect filter={`url(#md${raw}t)`} height={r * 2.2} opacity={0.5 - dark * 0.3} width={r * 2.2} x={-r * 1.1} y={-r * 1.1} />
        {craters.map((c, i) => (
          <g key={i} opacity={1 - dark * 0.85}>
            <circle cx={c.x * r} cy={c.y * r} fill={mixHex('#6E7889', '#0A0D14', dark)} opacity="0.4" r={c.s * r} />
            <path d={`M${(c.x - c.s) * r} ${c.y * r} A${c.s * r} ${c.s * r} 0 0 1 ${(c.x + c.s) * r} ${c.y * r}`}
              fill="none" opacity="0.42" stroke={mixHex('#EDF1F8', '#3A4152', dark)} strokeWidth={Math.max(1.4, c.s * r * 0.24)} />
            <circle cx={(c.x + c.s * 0.18) * r} cy={(c.y + c.s * 0.2) * r} fill={mixHex('#565F70', '#05070C', dark)} opacity="0.34" r={c.s * r * 0.52} />
          </g>
        ))}
        {/* terminator shading */}
        <ellipse cx={r * 0.72} cy={r * 0.1} fill="#05070E" filter={`url(#md${raw}t2)`} opacity={0.3 + dark * 0.26} rx={r * 0.72} ry={r * 1.05} />
        <ellipse cx={-r * 0.42} cy={-r * 0.46} fill="#FFFFFF" opacity={0.16 * (1 - dark)} rx={r * 0.32} ry={r * 0.24} />
      </g>
      {rim > 0 ? (
        <path d={`M${rimSide * r * 0.72} ${-r * 0.69} A${r} ${r} 0 0 ${rimSide < 0 ? 0 : 1} ${rimSide * r * 0.72} ${r * 0.69}`}
          fill="none" opacity={rim} stroke="#FFE9C0" strokeLinecap="round" strokeWidth={Math.max(2.5, r * 0.028)} />
      ) : null}
    </g>
  );
};

/**
 * Textured Earth centred at 0,0: ocean gradient, shaded continents, swirling
 * cloud bands (turbulence + ellipses), polar caps, atmosphere rim, terminator.
 */
const EarthDisc: React.FC<{r: number; frame: number; shadowSpot?: {x: number; y: number; s: number; o: number}}> = ({r, frame, shadowSpot}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const drift = (frame * 0.14) % (r * 0.5);
  return (
    <g>
      <defs>
        <radialGradient cx="0.34" cy="0.3" id={`ed${raw}g`} r="1">
          <stop offset="0" stopColor="#7ED4FA" /><stop offset="0.42" stopColor="#2E8FD6" />
          <stop offset="0.78" stopColor="#155E9E" /><stop offset="1" stopColor="#0A3260" />
        </radialGradient>
        <radialGradient cx="0.5" cy="0.5" id={`ed${raw}a`} r="0.5">
          <stop offset="0.8" stopColor="#6FC8FA" stopOpacity="0" />
          <stop offset="0.93" stopColor="#6FC8FA" stopOpacity="0.4" />
          <stop offset="1" stopColor="#6FC8FA" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`ed${raw}c`}><circle cx="0" cy="0" r={r} /></clipPath>
        <filter height="120%" id={`ed${raw}t`} width="120%" x="-10%" y="-10%">
          <feTurbulence baseFrequency={1.1 / r * 10} numOctaves="2" seed="23" type="fractalNoise" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.1 1.1 1.1 0 -1.75" />
        </filter>
        <filter height="200%" id={`ed${raw}b`} width="200%" x="-50%" y="-50%">
          <feGaussianBlur stdDeviation={r * 0.045} />
        </filter>
      </defs>
      <circle cx="0" cy="0" fill={`url(#ed${raw}a)`} r={r * 1.16} />
      <circle cx="0" cy="0" fill={`url(#ed${raw}g)`} r={r} />
      <g clipPath={`url(#ed${raw}c)`}>
        {/* continents with coastal shading */}
        <g transform={`scale(${r / 200})`}>
          <path d="M-128 -96 Q-70 -138 -18 -108 Q22 -84 -8 -44 Q-34 -12 -76 -22 Q-122 -34 -128 -96 Z" fill="#3E9A56" />
          <path d="M-128 -96 Q-70 -138 -18 -108 Q22 -84 -8 -44 Q-20 -30 -44 -26 Q-30 -66 -62 -92 Q-104 -112 -128 -96 Z" fill="#57B96E" opacity="0.85" />
          <path d="M-52 8 Q8 -14 52 22 Q78 58 44 104 Q6 140 -38 112 Q-76 76 -52 8 Z" fill="#4AA85E" />
          <path d="M-52 8 Q8 -14 52 22 Q40 44 6 40 Q-34 34 -52 8 Z" fill="#C8B06A" opacity="0.8" />
          <path d="M66 -118 Q128 -104 142 -52 Q128 -8 84 -18 Q52 -52 66 -118 Z" fill="#3E9A56" />
          <path d="M96 62 Q140 52 152 92 Q138 130 100 122 Q76 96 96 62 Z" fill="#57B96E" />
          <path d="M-168 30 Q-140 8 -118 34 Q-128 72 -160 66 Q-180 52 -168 30 Z" fill="#4AA85E" />
          {[[-90, -70], [-30, -80], [10, 50], [100, -70], [118, 92]].map(([hx, hy], i) => (
            <ellipse cx={hx} cy={hy} fill="#2E7D46" key={i} opacity="0.5" rx={26 - i * 2} ry={15} />
          ))}
          {Array.from({length: 26}, (_, i) => {
            const bx = -150 + rnd(i * 3 + 7) * 300;
            const by = -130 + rnd(i * 7 + 7) * 260;
            return <ellipse cx={bx} cy={by} fill={i % 3 ? '#57B96E' : '#C8B06A'} key={`cb${i}`} opacity={0.34}
              rx={12 + rnd(i * 11) * 26} ry={8 + rnd(i * 13) * 15} transform={`rotate(${rnd(i * 17) * 70 - 35} ${bx} ${by})`} />;
          })}
        </g>
        {/* cloud swirls */}
        <rect filter={`url(#ed${raw}t)`} height={r * 2.2} opacity="0.5" width={r * 2.2} x={-r * 1.1 + drift - r * 0.25} y={-r * 1.1} />
        {Array.from({length: 11}, (_, i) => {
          const cy = -r * 0.78 + i * r * 0.155 + (rnd(i * 3) - 0.5) * r * 0.07;
          const cx = -r * 0.62 + ((i * 173 + frame * 0.35) % (r * 1.3));
          return (
            <g key={i} opacity={0.16 + (i % 3) * 0.07}>
              <ellipse cx={cx} cy={cy} fill="#FFFFFF" rx={r * (0.17 + (i % 3) * 0.06)} ry={r * 0.034}
                transform={`rotate(${-14 + (i % 4) * 9} ${cx} ${cy})`} />
              <ellipse cx={cx + r * 0.09} cy={cy - r * 0.03} fill="#FFFFFF" rx={r * 0.1} ry={r * 0.028}
                transform={`rotate(${-10 + (i % 3) * 8} ${cx} ${cy})`} />
            </g>
          );
        })}
        <ellipse cx="0" cy={-r * 0.985} fill="#FFFFFF" opacity="0.85" rx={r * 0.34} ry={r * 0.09} />
        <ellipse cx={r * 0.08} cy={r * 1.0} fill="#FFFFFF" opacity="0.78" rx={r * 0.42} ry={r * 0.09} />
        {/* eclipse shadow spot travelling on the surface */}
        {shadowSpot ? (
          <g opacity={shadowSpot.o}>
            <ellipse cx={shadowSpot.x} cy={shadowSpot.y} fill="#0A1226" filter={`url(#ed${raw}b)`} opacity="0.42"
              rx={shadowSpot.s * 2.1} ry={shadowSpot.s * 2.6} />
            <ellipse cx={shadowSpot.x} cy={shadowSpot.y} fill="#02040A" filter={`url(#ed${raw}b)`} opacity="0.94"
              rx={shadowSpot.s} ry={shadowSpot.s * 1.28} />
          </g>
        ) : null}
        {/* terminator + specular */}
        <ellipse cx={r * 0.86} cy={r * 0.06} fill="#04102A" filter={`url(#ed${raw}b)`} opacity="0.52" rx={r * 0.68} ry={r * 1.06} />
        <ellipse cx={-r * 0.44} cy={-r * 0.48} fill="#FFFFFF" opacity="0.2" rx={r * 0.28} ry={r * 0.18} transform={`rotate(-24 ${-r * 0.44} ${-r * 0.48})`} />
      </g>
      <circle cx="0" cy="0" fill="none" opacity="0.75" r={r * 1.005} stroke="#9FE0FC" strokeWidth={Math.max(2, r * 0.014)} />
    </g>
  );
};

/**
 * Totality corona: 72 fine tapered streamers (equatorial long, polar short),
 * inner chromosphere ring, pink prominences, diffuse bloom. Centred at 0,0,
 * moon radius r.
 */
const Corona: React.FC<{r: number; frame: number; intensity?: number}> = ({r, frame, intensity = 1}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const breathe = 1 + Math.sin(frame / 26) * 0.02;
  return (
    <g opacity={intensity}>
      <defs>
        <radialGradient cx="0.5" cy="0.5" id={`co${raw}g`} r="0.5">
          <stop offset="0.3" stopColor="#FFF6E0" stopOpacity="0.9" />
          <stop offset="0.46" stopColor="#FFE9B8" stopOpacity="0.42" />
          <stop offset="0.68" stopColor="#FFD98A" stopOpacity="0.15" />
          <stop offset="1" stopColor="#FFC86A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" fill={`url(#co${raw}g)`} r={r * 3.4 * breathe} />
      <g transform={`rotate(${frame * 0.05})`}>
        {Array.from({length: 72}, (_, i) => {
          const a = (i / 72) * Math.PI * 2;
          const equator = Math.pow(Math.abs(Math.cos(a)), 1.6);
          const len = r * (0.62 + equator * 1.35 + rnd(i * 3) * 0.55) * breathe;
          const w0 = r * (0.011 + rnd(i * 7) * 0.015);
          const bend = (rnd(i * 11) - 0.5) * 0.42;
          const x0 = Math.cos(a) * r * 0.99; const y0 = Math.sin(a) * r * 0.99;
          const x1 = Math.cos(a + bend) * (r + len); const y1 = Math.sin(a + bend) * (r + len);
          const mx = Math.cos(a + bend * 0.4) * (r + len * 0.52); const my = Math.sin(a + bend * 0.4) * (r + len * 0.52);
          const px = Math.cos(a + Math.PI / 2); const py = Math.sin(a + Math.PI / 2);
          const shimmer = 0.5 + 0.5 * Math.sin(frame / 11 + i * 1.7);
          return (
            <path d={`M${x0 + px * w0} ${y0 + py * w0} Q${mx + px * w0 * 0.4} ${my + py * w0 * 0.4} ${x1} ${y1} Q${mx - px * w0 * 0.4} ${my - py * w0 * 0.4} ${x0 - px * w0} ${y0 - py * w0} Z`}
              fill={i % 4 === 0 ? '#FFF3D8' : '#FFE3AE'} key={i} opacity={0.07 + shimmer * 0.16 + equator * 0.1} />
          );
        })}
      </g>
      {/* inner bright ring + chromosphere */}
      <circle cx="0" cy="0" fill="none" opacity="0.9" r={r * 1.03} stroke="#FFF8E8" strokeWidth={r * 0.026} />
      <circle cx="0" cy="0" fill="none" opacity="0.34" r={r * 1.08} stroke="#FFD98A" strokeWidth={r * 0.055} />
      <circle cx="0" cy="0" fill="none" opacity="0.65" r={r * 1.008} stroke="#FF8A7A" strokeWidth={r * 0.014} />
      {[0.7, 2.5, 4.2, 5.6].map((a, i) => {
        const wob = 1 + Math.sin(frame / 13 + i * 1.9) * 0.2;
        const bx = Math.cos(a) * r; const by = Math.sin(a) * r;
        const tx = Math.cos(a + 0.16) * r; const ty = Math.sin(a + 0.16) * r;
        const mx = Math.cos(a + 0.08) * r * (1.17 * wob); const my = Math.sin(a + 0.08) * r * (1.17 * wob);
        return <path d={`M${bx} ${by} Q${mx} ${my} ${tx} ${ty}`} fill="none" key={i} opacity="0.9"
          stroke="#FF7A8A" strokeLinecap="round" strokeWidth={r * 0.035} />;
      })}
    </g>
  );
};

/** Diamond-ring starburst flare. */
const Diamond: React.FC<{x: number; y: number; s: number; frame: number; opacity?: number}> = ({x, y, s, frame, opacity = 1}) => {
  const tw = 0.82 + Math.sin(frame / 6) * 0.18;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${tw})`}>
      <circle cx="0" cy="0" fill="#FFF3D0" opacity="0.35" r={s * 0.62} />
      <circle cx="0" cy="0" fill="#FFFBEF" opacity="0.55" r={s * 0.3} />
      <path d={`M0 ${-s} L${s * 0.09} ${-s * 0.09} L${s} 0 L${s * 0.09} ${s * 0.09} L0 ${s} L${-s * 0.09} ${s * 0.09} L${-s} 0 L${-s * 0.09} ${-s * 0.09} Z`} fill="#FFFFFF" />
      <path d={`M0 ${-s * 0.55} L${s * 0.07} ${-s * 0.07} L${s * 0.55} 0 L${s * 0.07} ${s * 0.07} L0 ${s * 0.55} L${-s * 0.07} ${s * 0.07} L${-s * 0.55} 0 L${-s * 0.07} ${-s * 0.07} Z`}
        fill="#FFE9B8" transform="rotate(45)" />
      <circle cx="0" cy="0" fill="#FFFFFF" r={s * 0.13} />
    </g>
  );
};

/** Volumetric god-ray fan from a point. */
const GodRays: React.FC<{x: number; y: number; frame: number; len?: number; opacity?: number; spread?: number; dir?: number}> = ({
  x, y, frame, len = 1500, opacity = 0.16, spread = 1.5, dir = Math.PI / 2,
}) => (
  <Svg>
    {Array.from({length: 9}, (_, i) => {
      const a = dir + (i - 4) * 0.17 * spread + Math.sin(frame / 40 + i) * 0.012;
      const w = 0.018 + (i % 3) * 0.01;
      return (
        <polygon fill="#FFF0C0" key={i} opacity={opacity * (0.55 + (i % 3) * 0.3)}
          points={`${x},${y} ${x + Math.cos(a - w) * len},${y + Math.sin(a - w) * len} ${x + Math.cos(a + w) * len},${y + Math.sin(a + w) * len}`} />
      );
    })}
  </Svg>
);

/* ================= character & village set (V2 standard+) ================= */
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

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};

/* ---------- S1: noon field, shadow bite enters the sun, light dims ---------- */
const Scene1: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const qP = prog(frame, START[0] * fps + 52, 26);
  const bite = easeIO(clamp01((p - 0.12) / 0.8));
  const dim = bite * 0.52;
  const sunX = portrait ? 230 : 520;
  const sunY = portrait ? -620 : -300;
  const sunR = portrait ? 138 : 146;
  const boyX = portrait ? -210 : -430;
  const boyScale = portrait ? 1.62 : 1.34;
  const feetY = portrait ? 640 : 430;
  return (
    <>
      <Bg background={`linear-gradient(180deg,${mixHex('#1B7FC4', '#16224A', dim)} 0%,${mixHex('#4DB2E8', '#2A3A66', dim)} 42%,${mixHex('#A5DCF6', '#5A5E86', dim)} 76%,${mixHex('#EAF8FD', '#8A7E7A', dim)} 100%)`} opacity={opacity} />
      <Layer z={1500}>
        <At x={-860 + frame * 0.4} y={portrait ? -1050 : -760}><DCloud darkness={dim * 0.9} scale={2.1} warm={dim * 0.7} /></At>
        <At x={120 + frame * 0.3} y={portrait ? -1180 : -840}><DCloud darkness={dim * 0.85} scale={1.6} warm={dim * 0.7} /></At>
        <Svg>
          <path d="M-3000 360 L-2100 150 L-1400 40 L-700 170 L100 70 L900 180 L1700 80 L3000 170 L3000 1100 L-3000 1100 Z"
            fill={mixHex('#5E8CA4', '#1E2A4A', dim)} opacity="0.75" />
          <Village color={mixHex('#4A7A96', '#16223E', dim)} lit={0.25 + dim} opacity={0.85} scale={0.9} x0={-1250} x1={1250} y={352} />
        </Svg>
        <Starfield frame={frame} opacity={dim * 0.85} band={false} seed={3} spreadY={560} />
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2600 380 Q-1200 300 -300 360 T 1400 350 T 2600 385 L2600 1100 L-2600 1100 Z" fill={mixHex('#4E8A5A', '#1A2E3E', dim)} />
          <DTree rim={dim > 0.2 ? '#FFD9A8' : undefined} scale={1.05} tint={dim * 0.85} x={portrait ? 430 : 860} y={392} />
          <TinHouse lit={0.35 + dim * 0.9} scale={0.98} tint={dim * 0.8} x={portrait ? -440 : -800} y={404} />
          <Fence color={mixHex('#7A5A38', '#1E2438', dim)} scale={0.9} x0={portrait ? -620 : -1050} x1={portrait ? -240 : -620} y={448} />
          <Fence color={mixHex('#7A5A38', '#1E2438', dim)} scale={0.9} x0={portrait ? 180 : 560} x1={portrait ? 620 : 1040} y={448} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <GodRays dir={Math.PI * 0.72} frame={frame} len={1600} opacity={0.085 * (1 - dim)} spread={1.1} x={sunX} y={sunY} />
        <Svg>
          {/* field with perspective crop rows */}
          <path d="M-2600 400 Q0 372 2600 400 L2600 1900 L-2600 1900 Z" fill={mixHex('#5E9A4E', '#16283A', dim)} />
          <path d="M-2600 520 Q0 488 2600 520 L2600 1900 L-2600 1900 Z" fill={mixHex('#4E8A42', '#122236', dim)} />
          {Array.from({length: 17}, (_, i) => {
            const xTop = -1400 + i * 175;
            return <path d={`M${xTop} 408 L${xTop * 1.9} 1500`} fill="none" key={i} opacity="0.4"
              stroke={mixHex('#3E7434', '#0C1A2A', dim)} strokeWidth={7 + Math.abs(i - 8)} />;
          })}
          {Array.from({length: 46}, (_, i) => {
            const cx = -1050 + rnd(i * 3) * 2100;
            const cy = 470 + rnd(i * 7) * 330;
            const s = 0.5 + (cy - 470) / 330;
            return (
              <g key={i} opacity={0.9} transform={`translate(${cx} ${cy}) scale(${s})`}>
                <path d="M0 0 Q-4 -34 -14 -48 M0 0 Q0 -40 2 -58 M0 0 Q6 -32 16 -44" fill="none"
                  stroke={mixHex('#6FB85E', '#1C3A34', dim)} strokeLinecap="round" strokeWidth="6" />
                <ellipse cx="2" cy="-62" fill={mixHex('#E8C86A', '#4A4230', dim)} rx="7" ry="15" />
              </g>
            );
          })}
          {/* dirt path to the boy */}
          <path d={`M${boyX - 130} 1900 Q${boyX - 40} 900 ${boyX + 30} ${feetY + 16} L${boyX + 150} ${feetY + 16} Q${boyX + 190} 950 ${boyX + 330} 1900 Z`}
            fill={mixHex('#C8A878', '#2E2A3A', dim)} opacity="0.9" />
          <Grass color={mixHex('#3E7D46', '#14283A', dim)} frame={frame} h={40} n={36} x0={-1050} x1={1080} y={portrait ? 700 : 500} />
          {/* pond reflecting the sky */}
          <g>
            <ellipse cx={portrait ? 330 : 620} cy={portrait ? 830 : 590} fill={mixHex('#7FB6D9', '#1A2A4A', dim)} opacity="0.92"
              rx={portrait ? 300 : 340} ry="52" />
            <ellipse cx={portrait ? 300 : 580} cy={portrait ? 818 : 578} fill="#FFF3D0" opacity={0.55 * (1 - dim * 0.8)} rx="150" ry="17" />
            {Array.from({length: 8}, (_, i) => (
              <rect fill="#FFFFFF" height="30" key={i} opacity={0.16 + (i % 3) * 0.08} rx="4"
                width={7 + (i % 3) * 5} x={(portrait ? 130 : 390) + i * 56 + Math.sin((frame + i * 21) / 13) * 5} y={(portrait ? 812 : 572)} />
            ))}
          </g>
          <g transform={`translate(${boyX} ${feetY}) scale(${boyScale})`}>
            <Boy dark={dim * 0.72} frame={frame} pose="shield" />
          </g>
          <ContactShadow opacity={0.34 - dim * 0.16} width={430} x={boyX} y={feetY + 8} />
        </Svg>
        {/* eclipsed sun: textured disc + moon silhouette bite */}
        <Svg>
          <g transform={`translate(${sunX} ${sunY})`}>
            <SunDisc frame={frame} glow={1 - dim * 0.55} r={sunR} />
            <g transform={`translate(${sunR * (2.05 - bite * 1.42)} ${-sunR * 0.24 * (1 - bite)})`}>
              <MoonDisc dark={0.92} r={sunR * 0.985} rim={bite * 0.9} rimSide={-1} />
            </g>
            {bite > 0.55 ? <Diamond frame={frame} opacity={(bite - 0.55) / 0.45} s={86} x={-sunR * 0.86} y={-sunR * 0.5} /> : null}
          </g>
        </Svg>
        {[0, 1, 2, 3].map((i) => (
          <Svg key={i}>
            <Bird color={mixHex('#2A3A52', '#0C1426', dim)} flip frame={frame} phase={i * 1.7} s={0.85 - i * 0.1}
              x={(portrait ? 560 : 980) - frame * (2.1 + i * 0.24) - i * 130} y={(portrait ? -880 : -470) + i * 62} />
          </Svg>
        ))}
      </Layer>
      <Layer z={0}>
        <At x={portrait ? -300 : -90} y={portrait ? -380 : -300}>
          <div style={{
            color: '#F6C94E', fontFamily: font, fontSize: 250, fontWeight: 700, lineHeight: 1,
            opacity: qP, textShadow: '0 10px 34px rgba(0,0,0,0.5), 0 0 64px rgba(246,201,78,0.55)',
            transform: `scale(${0.6 + 0.4 * qP}) rotate(${Math.sin(frame / 14) * 4}deg)`,
          }}>?</div>
        </At>
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S2: POV fist covers the big house ---------- */
const Scene2: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const cover = easeIO(clamp01((p - 0.3) / 0.58));
  const houseX = portrait ? 0 : 90;
  const houseY = portrait ? 330 : 360;
  const houseScale = portrait ? 1.72 : 1.62;
  const fistScale = (portrait ? 0.88 : 0.78) + cover * (portrait ? 0.82 : 0.72);
  const fistX = houseX + (1 - cover) * (portrait ? -260 : -520);
  const fistY = (portrait ? 860 : 640) - cover * (portrait ? 600 : 520);
  return (
    <>
      <Bg background="linear-gradient(180deg,#1B7FC4 0%,#4DB2E8 42%,#A5DCF6 76%,#EAF8FD 100%)" opacity={opacity} />
      <Layer z={1500}>
        <Svg><g transform={`translate(${portrait ? -360 : -720} ${portrait ? -700 : -360})`}><SunDisc frame={frame} r={96} /></g></Svg>
        <At x={-820 + frame * 0.45} y={portrait ? -1120 : -780}><DCloud scale={1.9} /></At>
        <At x={300 + frame * 0.32} y={portrait ? -1240 : -860}><DCloud scale={1.45} /></At>
        <Svg>
          <path d="M-3000 380 L-2100 170 L-1400 60 L-700 190 L100 90 L900 200 L1700 100 L3000 190 L3000 1100 L-3000 1100 Z" fill="#5E8CA4" opacity="0.7" />
          <Village color="#4A7A96" lit={0.3} opacity={0.8} scale={0.9} x0={-1250} x1={1250} y={366} />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2600 400 Q-1200 322 -300 382 T 1400 372 T 2600 405 L2600 1100 L-2600 1100 Z" fill="#4E8A5A" />
          <DTree scale={1.12} x={portrait ? -470 : -820} y={420} />
          <DTree flip scale={0.94} x={portrait ? 480 : 900} y={428} />
          <Fence scale={0.95} x0={portrait ? -640 : -1080} x1={portrait ? -300 : -560} y={486} />
          <Fence scale={0.95} x0={portrait ? 320 : 680} x1={portrait ? 640 : 1080} y={486} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <path d="M-2600 430 Q0 402 2600 430 L2600 1900 L-2600 1900 Z" fill="#5E9A4E" />
          <path d="M-2600 560 Q0 528 2600 560 L2600 1900 L-2600 1900 Z" fill="#4E8A42" />
          {Array.from({length: 40}, (_, i) => {
            const cx = -1050 + rnd(i * 3 + 40) * 2100;
            const cy = 520 + rnd(i * 7 + 40) * 300;
            const s = 0.5 + (cy - 520) / 300;
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
                <path d="M0 0 Q-4 -34 -14 -48 M0 0 Q0 -40 2 -58 M0 0 Q6 -32 16 -44" fill="none" stroke="#6FB85E" strokeLinecap="round" strokeWidth="6" />
                <ellipse cx="2" cy="-62" fill="#E8C86A" rx="7" ry="15" />
              </g>
            );
          })}
          {/* the big house */}
          <TinHouse lit={0.55} roof="#8A5A48" scale={houseScale} wall="#F0E2C4" x={houseX} y={houseY + 130} />
          <Grass color="#3E7D46" frame={frame} h={42} n={34} x0={-1050} x1={1080} y={portrait ? 760 : 540} />
          {/* dashed sight lines: eye -> fist -> house */}
          <g opacity={0.25 + cover * 0.6}>
            <line stroke="#FFF0B8" strokeDasharray="12 12" strokeWidth="4" x1={portrait ? -420 : -820} x2={houseX - 250} y1={portrait ? 1250 : 900} y2={houseY - 260} />
            <line stroke="#FFF0B8" strokeDasharray="12 12" strokeWidth="4" x1={portrait ? 420 : 820} x2={houseX + 250} y1={portrait ? 1250 : 900} y2={houseY - 260} />
          </g>
          {/* POV fist rising to cover the house */}
          <g transform={`translate(${fistX} ${fistY}) scale(${fistScale})`}>
            <Fist frame={frame} />
          </g>
        </Svg>
        {[0, 1, 2].map((i) => (
          <Svg key={i}>
            <Bird frame={frame} phase={i * 2.1} s={0.8 - i * 0.09}
              x={-980 + frame * (2.4 + i * 0.3) + i * 150} y={(portrait ? -920 : -500) + i * 66} />
          </Svg>
        ))}
      </Layer>
      <Callout anchor={{x: houseX + 200, y: houseY - 360, z: 0}} color="#F6C94E" dx={portrait ? 90 : 210} dy={-150}
        fontFamily={font} progress={window01(frame, START[1] * fps + 62, START[2] * fps + 4, 20, 14)}>
        মুঠোতেই বাড়ি ঢাকা!
      </Callout>
    </>
  );
};

/* ---------- S3: space wide — moon slides into the Sun-Earth line (split shot) ---------- */
const Scene3: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const align = easeIO(clamp01((p - 0.1) / 0.62));
  const push = easeIO(clamp01((p - 0.58) / 0.42));
  const sun = portrait ? {x: 0, y: -640, r: 196} : {x: -600, y: -30, r: 206};
  const earth = portrait ? {x: 0, y: 600, r: 168} : {x: 660, y: 10, r: 162};
  const moonBase = portrait ? {x: 330, y: -60, r: 92} : {x: 40, y: -330, r: 96};
  const moonEnd = portrait ? {x: 0, y: -60} : {x: 40, y: -12};
  const moon = {x: moonBase.x + (moonEnd.x - moonBase.x) * align, y: moonBase.y + (moonEnd.y - moonBase.y) * align, r: moonBase.r};
  const label = (x: number, y: number, text: string, color: string, show: number) => (
    <Pill color={color} font={font} opacity={show} text={text} x={x} y={y} />
  );
  const conePts = portrait
    ? `${moon.x - moon.r * 0.92},${moon.y + 30} ${earth.x - 26},${earth.y - earth.r * 0.92} ${earth.x + 26},${earth.y - earth.r * 0.92} ${moon.x + moon.r * 0.92},${moon.y + 30}`
    : `${moon.x + 30},${moon.y - moon.r * 0.92} ${earth.x - earth.r * 0.92},${earth.y - 30} ${earth.x - earth.r * 0.92},${earth.y + 30} ${moon.x + 30},${moon.y + moon.r * 0.92}`;
  const penPts = portrait
    ? `${moon.x - moon.r},${moon.y + 20} ${earth.x - earth.r * 0.86},${earth.y - earth.r * 0.6} ${earth.x + earth.r * 0.86},${earth.y - earth.r * 0.6} ${moon.x + moon.r},${moon.y + 20}`
    : `${moon.x + 20},${moon.y - moon.r} ${earth.x - earth.r * 0.6},${earth.y - earth.r * 0.86} ${earth.x - earth.r * 0.6},${earth.y + earth.r * 0.86} ${moon.x + 20},${moon.y + moon.r}`;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 30% 42%, #14204A 0%, #0A1128 52%, #03050E 100%)" opacity={opacity} />
      <Layer z={1600}>
        <Nebula opacity={0.9} />
        <Starfield frame={frame} seed={7} spreadY={portrait ? 1050 : 620} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(${push * (portrait ? 0 : -190)} ${push * (portrait ? -120 : 10)}) scale(${1 + push * 0.24})`}>
            {/* sunlight rays + tangent guides */}
            <g opacity={0.5 + align * 0.5}>
              <line stroke="#FFE28A" strokeDasharray="10 12" strokeOpacity="0.55" strokeWidth="3"
                x1={sun.x} x2={earth.x} y1={sun.y - sun.r * 0.9} y2={portrait ? earth.y : earth.y - 40} />
              <line stroke="#FFE28A" strokeDasharray="10 12" strokeOpacity="0.55" strokeWidth="3"
                x1={sun.x} x2={earth.x} y1={sun.y + sun.r * 0.9} y2={portrait ? earth.y : earth.y + 40} />
              {portrait ? (
                <>
                  <line stroke="#FFE28A" strokeDasharray="10 12" strokeOpacity="0.4" strokeWidth="3" x1={sun.x - sun.r * 0.9} x2={earth.x - 40} y1={sun.y} y2={earth.y} />
                  <line stroke="#FFE28A" strokeDasharray="10 12" strokeOpacity="0.4" strokeWidth="3" x1={sun.x + sun.r * 0.9} x2={earth.x + 40} y1={sun.y} y2={earth.y} />
                </>
              ) : null}
            </g>
            {/* shadow cones */}
            <g opacity={align}>
              <polygon fill="#0A1024" opacity="0.5" points={penPts} />
              <polygon fill="#02040A" opacity="0.85" points={conePts} />
            </g>
            <g transform={`translate(${sun.x} ${sun.y})`}><SunDisc frame={frame} r={sun.r} /></g>
            <g transform={`translate(${earth.x} ${earth.y})`}>
              <EarthDisc frame={frame} r={earth.r}
                shadowSpot={{x: portrait ? 0 : -earth.r * 0.78, y: portrait ? -earth.r * 0.8 : 0, s: earth.r * 0.17, o: align}} />
            </g>
            {/* moon orbit path */}
            <path d={portrait ? `M${moonBase.x + 130} ${moonBase.y - 210} Q${moonBase.x + 60} ${moonBase.y - 40} ${moonEnd.x + 6} ${moonEnd.y - 4}`
              : `M${moonBase.x + 250} ${moonBase.y - 90} Q${moonBase.x + 90} ${moonBase.y + 60} ${moonEnd.x + 4} ${moonEnd.y - 6}`}
              fill="none" opacity="0.4" stroke="#A9C6E8" strokeDasharray="4 14" strokeLinecap="round" strokeWidth="4" />
            <g transform={`translate(${moon.x} ${moon.y})`}>
              <MoonDisc dark={0.25 + align * 0.6} r={moon.r} rim={0.35 + align * 0.6} rimSide={portrait ? 1 : -1} />
            </g>
            {label(sun.x, sun.y + sun.r + 74, 'সূর্য', '#FFCF54', prog(frame, START[2] * fps + 8, 20))}
            {label(moonEnd.x, moonEnd.y - moon.r - 84, 'চাঁদ', '#D6E2F0', prog(frame, START[2] * fps + 52, 20))}
            {label(portrait ? earth.x : earth.x - 50, portrait ? earth.y - earth.r - 72 : earth.y + earth.r + 74, 'পৃথিবী', '#68C8FF', prog(frame, START[2] * fps + 30, 20))}
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: moonEnd.x, y: moonEnd.y, z: 0}} color="#F6C94E" dx={portrait ? 190 : -60} dy={portrait ? -40 : 210}
        fontFamily={font} progress={window01(frame, START[2] * fps + 96, START[3] * fps + 4, 20, 14)}>
        ঠিক মাঝখানে!
      </Callout>
    </>
  );
};

/* ---------- S4: scale — giant sun vs small-but-near moon ---------- */
const Scene4: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const arrowP = prog(frame, START[3] * fps + 34, 30);
  const ringP = prog(frame, START[3] * fps + 66, 26);
  const sun = portrait ? {x: 0, y: -880, r: 470} : {x: -860, y: -40, r: 540};
  const moon = portrait ? {x: -190, y: 190, r: 138} : {x: 330, y: -70, r: 152};
  const eye = portrait ? {x: 300, y: 520} : {x: 740, y: 270};
  return (
    <>
      <Bg background="radial-gradient(ellipse at 22% 40%, #1A2450 0%, #0A1128 55%, #03050E 100%)" opacity={opacity} />
      <Layer z={1600}>
        <Nebula opacity={0.8} />
        <Starfield frame={frame} seed={13} spreadY={portrait ? 1050 : 620} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(${sun.x} ${sun.y})`}><SunDisc frame={frame} r={sun.r} /></g>
          {/* apparent-size dashed rings: equal on the sky */}
          <g opacity={ringP}>
            <circle cx={portrait ? 0 : -430} cy={portrait ? -560 : -40} fill="none" r={moon.r * 1.04}
              stroke="#7A3A0E" strokeDasharray="14 12" strokeWidth="6" opacity="0.75" />
            <circle cx={portrait ? 0 : -430} cy={portrait ? -560 : -40} fill="none" r={moon.r * 1.04}
              stroke="#FFFFFF" strokeDasharray="14 12" strokeDashoffset="13" strokeWidth="3" opacity="0.9" />
            <circle cx={moon.x} cy={moon.y} fill="none" r={moon.r * 1.04} stroke="#D6E2F0" strokeDasharray="14 12" strokeWidth="5" />
          </g>
          <g transform={`translate(${moon.x} ${moon.y})`}>
            <MoonDisc dark={0.12} r={moon.r} rim={0.65} rimSide={-1} />
          </g>
          {/* distance double-arrow sun <-> moon */}
          <g opacity={arrowP}>
            {portrait ? (
              <>
                <line stroke="#F6C94E" strokeLinecap="round" strokeWidth="7" x1={moon.x - 210} x2={moon.x - 210} y1={-430} y2={moon.y - 60} />
                <polygon fill="#F6C94E" points={`${moon.x - 232},-404 ${moon.x - 188},-404 ${moon.x - 210},-446`} />
                <polygon fill="#F6C94E" points={`${moon.x - 232},${moon.y - 86} ${moon.x - 188},${moon.y - 86} ${moon.x - 210},${moon.y - 44}`} />
              </>
            ) : (
              <>
                <line stroke="#F6C94E" strokeLinecap="round" strokeWidth="7" x1={-290} x2={moon.x - moon.r - 46} y1={300} y2={300} />
                <polygon fill="#F6C94E" points={`-264,278 -264,322 -306,300`} />
                <polygon fill="#F6C94E" points={`${moon.x - moon.r - 72},278 ${moon.x - moon.r - 72},322 ${moon.x - moon.r - 30},300`} />
              </>
            )}
            <Pill color="#F6C94E" font={font} text="অনেক অনেক দূরে" x={portrait ? -275 : -270} y={portrait ? -170 : 212} />
          </g>
          {/* observer eye + sight lines to the near moon */}
          <g opacity={prog(frame, START[3] * fps + 52, 24)}>
            <line stroke="#A9C6E8" strokeDasharray="8 10" strokeOpacity="0.65" strokeWidth="3.4"
              x1={eye.x} x2={moon.x + moon.r * 0.4} y1={eye.y} y2={moon.y - moon.r * 0.92} />
            <line stroke="#A9C6E8" strokeDasharray="8 10" strokeOpacity="0.65" strokeWidth="3.4"
              x1={eye.x} x2={moon.x + moon.r * 0.4} y1={eye.y} y2={moon.y + moon.r * 0.92} />
            <g transform={`translate(${eye.x} ${eye.y})`}>
              <path d="M-72 0 Q0 -52 72 0 Q0 52 -72 0 Z" fill="#FFFFFF" />
              <circle cx="-14" cy="0" fill="#4A2E1A" r="24" />
              <circle cx="-14" cy="0" fill="#140C06" r="12" />
              <circle cx="-6" cy="-8" fill="#FFFFFF" r="5" />
              <path d="M-72 0 Q0 -52 72 0" fill="none" stroke="#2A3A52" strokeWidth="6" />
            </g>
            <Pill color="#68C8FF" font={font} fontSize={38} text="আমাদের চোখ" x={portrait ? eye.x - 150 : eye.x - 180} y={portrait ? eye.y - 300 : eye.y + 92} />
          </g>
          {/* labels */}
          <g opacity={prog(frame, START[3] * fps + 10, 20)}>
            <Pill color="#FFCF54" font={font} text="সূর্য — বিশাল বড়" x={portrait ? 0 : -430} y={portrait ? -300 : -368} />
          </g>
          <g opacity={prog(frame, START[3] * fps + 26, 20)}>
            <Pill color="#D6E2F0" font={font} text="চাঁদ — ছোট্ট, কিন্তু কাছে" x={portrait ? moon.x + 70 : moon.x} y={moon.y - moon.r - 84} />
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: moon.x, y: moon.y + moon.r, z: 0}} color="#F6C94E" dx={portrait ? 60 : 70} dy={portrait ? 150 : 150}
        fontFamily={font} progress={window01(frame, START[3] * fps + 80, START[4] * fps + 4, 20, 14)}>
        কাছে বলেই বড় দেখায়!
      </Callout>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S5: moon shadow spot travels across Earth ---------- */
const Scene5: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const travel = easeIO(clamp01((p - 0.08) / 0.8));
  const earth = portrait ? {x: 30, y: 20, r: 308} : {x: 340, y: -40, r: 306};
  const moon = portrait ? {x: -350, y: -720, r: 96} : {x: -700, y: -330, r: 104};
  const spotX = earth.x + (-0.52 + travel * 0.72) * earth.r;
  const spotY = earth.y + Math.sin(travel * Math.PI) * -earth.r * 0.16 - earth.r * 0.05;
  const villageDim = clamp01((travel - 0.35) / 0.5);
  return (
    <>
      <Bg background="radial-gradient(ellipse at 68% 44%, #16224E 0%, #0A1128 55%, #03050E 100%)" opacity={opacity} />
      <Layer z={1600}>
        <Nebula opacity={0.85} />
        <Starfield frame={frame} seed={21} spreadY={portrait ? 1050 : 620} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* sunlight from off-frame left */}
          <g opacity="0.55">
            {[-0.8, -0.4, 0, 0.4, 0.8].map((f, i) => (
              <line key={i} stroke="#FFE28A" strokeDasharray="10 14" strokeOpacity={0.32} strokeWidth="3.4"
                x1={-1250} x2={moon.x - moon.r * 0.4} y1={moon.y + f * 620} y2={moon.y + f * moon.r} />
            ))}
          </g>
          {/* penumbra + umbra cones moon -> earth spot */}
          <polygon fill="#0A1024" opacity="0.5"
            points={`${moon.x + moon.r * 0.55},${moon.y - moon.r * 0.9} ${spotX + earth.r * 0.3},${spotY - earth.r * 0.34} ${spotX + earth.r * 0.3},${spotY + earth.r * 0.34} ${moon.x + moon.r * 0.55},${moon.y + moon.r * 0.9}`} />
          <polygon fill="#02040A" opacity="0.88"
            points={`${moon.x + moon.r * 0.6},${moon.y - moon.r * 0.86} ${spotX + 16},${spotY} ${moon.x + moon.r * 0.6},${moon.y + moon.r * 0.86}`} />
          <g transform={`translate(${moon.x} ${moon.y})`}>
            <MoonDisc dark={0.55} r={moon.r} rim={0.9} rimSide={-1} />
          </g>
          <g transform={`translate(${earth.x} ${earth.y})`}>
            <EarthDisc frame={frame} r={earth.r}
              shadowSpot={{x: spotX - earth.x, y: spotY - earth.y, s: earth.r * 0.19, o: 0.45 + travel * 0.55}} />
          </g>
          {/* ground-level inset strip: village under the shadow */}
          <g transform={`translate(${portrait ? 0 : -540} ${portrait ? 720 : 322})`}>
            <rect fill={mixHex('#2A4A66', '#0A1026', villageDim)} height="150" rx="26" stroke="rgba(255,255,255,0.35)" strokeWidth="3" width="620" x="-310" y="-75" />
            <clipPath id="s5-inset"><rect height="144" rx="23" width="614" x="-307" y="-72" /></clipPath>
            <g clipPath="url(#s5-inset)">
              <rect fill={mixHex('#7FB6D9', '#141E42', villageDim)} height="96" width="620" x="-310" y="-75" />
              <circle cx="196" cy="-38" fill="#FFE9A8" opacity={0.9 * (1 - villageDim)} r="24" />
              <circle cx="196" cy="-38" fill="#0A1026" opacity={villageDim} r="23" />
              <path d="M-310 22 Q0 6 310 22 L310 75 L-310 75 Z" fill={mixHex('#4E8A5A', '#0E1E30', villageDim)} />
              <Village color={mixHex('#33566B', '#0A1428', villageDim)} lit={0.3 + villageDim * 0.7} opacity={1} scale={0.62} x0={-280} x1={280} y={30} />
              {villageDim > 0.3 ? Array.from({length: 26}, (_, i) => (
                <circle cx={-290 + rnd(i * 3) * 580} cy={-66 + rnd(i * 7) * 70} fill="#FFFFFF" key={i}
                  opacity={(villageDim - 0.3) * (0.5 + rnd(i * 11) * 0.5)} r={1.4 + rnd(i * 13) * 1.6} />
              )) : null}
            </g>
            <Pill color="#F6C94E" font={font} fontSize={36} text="ছায়ার ভেতরে দিনেই রাত" x={0} y={116} />
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: spotX, y: spotY, z: 0}} color="#68C8FF" dx={portrait ? -120 : -260} dy={portrait ? -300 : -210}
        fontFamily={font} progress={window01(frame, START[4] * fps + 58, START[5] * fps + 4, 20, 14)}>
        চাঁদের ছায়া
      </Callout>
    </>
  );
};

/* ---------- S6: TOTALITY HERO — corona crown over silhouetted village ---------- */
const Scene6: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const bloom = easeIO(clamp01((p - 0.06) / 0.4));
  const cx = 0;
  const cy = portrait ? -330 : -140;
  const r = portrait ? 218 : 232;
  const horizonY = portrait ? 520 : 330;
  const scale = 1 + p * 0.055;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 38%, #1A1E46 0%, #0C1030 46%, #04060F 100%)" opacity={opacity} />
      <Layer z={1600}>
        <Nebula opacity={0.55} />
        <Starfield frame={frame} opacity={0.35 + bloom * 0.65} seed={31} spreadY={portrait ? 1050 : 640} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* 360-degree sunset glow at the horizon */}
          <rect fill="url(#s6-horizon)" height="340" width="5200" x="-2600" y={horizonY - 300} />
          <defs>
            <linearGradient id="s6-horizon" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#FF9A4E" stopOpacity="0" />
              <stop offset="0.72" stopColor="#FF8A4E" stopOpacity={0.34 * bloom} />
              <stop offset="0.94" stopColor="#FFB35C" stopOpacity={0.55 * bloom} />
              <stop offset="1" stopColor="#FFCF8A" stopOpacity={0.7 * bloom} />
            </linearGradient>
            <clipPath id="s6-pond"><ellipse cx={portrait ? 240 : 560} cy={horizonY + 196} rx={portrait ? 330 : 400} ry="64" /></clipPath>
          </defs>
          {/* hero corona + black moon */}
          <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
            <Corona frame={frame} intensity={0.25 + bloom * 0.75} r={r} />
            <MoonDisc dark={0.97} r={r} rim={0.5} rimSide={-1} />
            <Diamond frame={frame} opacity={Math.max(0, 1 - bloom * 1.6)} s={150} x={-r * 0.78} y={-r * 0.62} />
            <Diamond frame={frame} opacity={bloom * 0.55} s={54} x={r * 0.84} y={r * 0.55} />
          </g>
          {/* horizon hills + village silhouette */}
          <path d={`M-2600 ${horizonY + 26} Q-1400 ${horizonY - 66} -500 ${horizonY + 6} T 900 ${horizonY - 30} T 2600 ${horizonY + 20} L2600 1900 L-2600 1900 Z`} fill="#0A1026" />
          <path d={`M-2600 ${horizonY + 96} Q-900 ${horizonY + 40} 200 ${horizonY + 84} T 2600 ${horizonY + 76} L2600 1900 L-2600 1900 Z`} fill="#060A18" />
          <Village color="#0D1530" lit={0.95} opacity={1} scale={1.0} x0={-1250} x1={1250} y={horizonY + 34} />
          <DTree rim="#FFCF8A" scale={0.94} tint={0.97} x={portrait ? -410 : -760} y={horizonY + 112} />
          <TinHouse lit={1} scale={0.94} tint={0.92} x={portrait ? 410 : 820} y={horizonY + 120} />
          <Fence color="#0D1530" scale={0.95} x0={portrait ? -640 : -1080} x1={portrait ? -300 : -620} y={horizonY + 168} />
          {/* pond with corona reflection */}
          <ellipse cx={portrait ? 240 : 560} cy={horizonY + 196} fill="#0E1A38" opacity="0.95" rx={portrait ? 330 : 400} ry="64" />
          <g clipPath="url(#s6-pond)" opacity={0.4 * bloom}>
            <g transform={`translate(${portrait ? 240 : 560} ${horizonY + 196}) scale(0.62 -0.2)`}>
              <Corona frame={frame} intensity={0.9} r={r} />
              <MoonDisc dark={0.97} r={r} />
            </g>
            {Array.from({length: 12}, (_, i) => (
              <rect fill="#FFE9B8" height="4" key={i} opacity={0.24 + (i % 3) * 0.14} rx="2"
                width={60 + (i % 4) * 46} x={(portrait ? 240 : 560) - 190 + (i % 5) * 74 + Math.sin((frame + i * 17) / 11) * 7}
                y={horizonY + 158 + i * 7} />
            ))}
          </g>
          <ellipse cx={portrait ? 240 : 560} cy={horizonY + 196} fill="none" opacity="0.4" rx={portrait ? 330 : 400} ry="64" stroke="#3A5A86" strokeWidth="3" />
          {/* boy silhouette, arms raised in wonder */}
          <g transform={`translate(${portrait ? -250 : -430} ${horizonY + 238}) scale(${portrait ? 1.3 : 1.16})`}>
            <Boy dark={0.94} frame={frame} pose="wonder" />
          </g>
          <Grass color="#0D1E30" frame={frame} h={44} n={38} x0={-1080} x1={1100} y={horizonY + 216} />
          {/* fireflies */}
          {Array.from({length: 18}, (_, i) => {
            const fx = -980 + rnd(i * 3 + 60) * 1960 + Math.sin((frame + i * 29) / 23) * 26;
            const fy = horizonY + 60 + rnd(i * 7 + 60) * 200 + Math.cos((frame + i * 17) / 19) * 14;
            return <circle cx={fx} cy={fy} fill="#FFE9A8" key={i}
              opacity={(0.25 + 0.55 * Math.abs(Math.sin((frame + i * 41) / 17))) * bloom} r={2.6 + (i % 3)} />;
          })}
        </Svg>
      </Layer>
      <Callout anchor={{x: cx + r * 0.8, y: cy - r * 0.7, z: 0}} color="#F6C94E" dx={portrait ? 40 : 260} dy={portrait ? -110 : 36}
        fontFamily={font} progress={window01(frame, START[5] * fps + 66, START[6] * fps + 4, 20, 14)}>
        মুকুটের মতো আলো!
      </Callout>
    </>
  );
};

/* ---------- S7: village at false dusk, birds hurry home, stars out ---------- */
const Scene7: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const home = easeIO(clamp01((p - 0.05) / 0.85));
  const treeX = portrait ? -380 : -700;
  const treeY = portrait ? 620 : 440;
  const boyX = portrait ? 230 : 420;
  const feetY = portrait ? 720 : 470;
  const ecl = portrait ? {x: 280, y: -680, r: 98} : {x: 540, y: -300, r: 102};
  return (
    <>
      <Bg background="linear-gradient(180deg,#101736 0%,#26305E 38%,#5A4A72 66%,#C97A52 88%,#E8A868 100%)" opacity={opacity} />
      <Layer z={1500}>
        <Starfield band={false} frame={frame} opacity={0.92} seed={41} spreadY={portrait ? 1000 : 580} />
        <At x={-760 + frame * 0.3} y={portrait ? -1080 : -800}><DCloud darkness={0.82} scale={1.8} warm={0.55} /></At>
        <At x={340 + frame * 0.22} y={portrait ? -1220 : -880}><DCloud darkness={0.78} scale={1.35} warm={0.5} /></At>
        <Svg>
          <path d="M-3000 390 L-2100 190 L-1400 80 L-700 210 L100 110 L900 220 L1700 120 L3000 210 L3000 1100 L-3000 1100 Z" fill="#1A2447" opacity="0.85" />
          <Village color="#141E3E" lit={1} opacity={0.95} scale={0.92} x0={-1250} x1={1250} y={384} />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2600 420 Q-1200 342 -300 402 T 1400 392 T 2600 425 L2600 1100 L-2600 1100 Z" fill="#16223E" />
          <TinHouse lit={1} roof="#5A4A52" scale={1.0} tint={0.72} wall="#C9B498" x={portrait ? 430 : 900} y={448} />
          <TinHouse flip lit={1} roof="#4A5A6E" scale={0.84} tint={0.78} wall="#B4A48E" x={portrait ? -60 : -240} y={452} />
          <Fence color="#141E36" scale={0.92} x0={portrait ? -640 : -1080} x1={portrait ? -460 : -900} y={500} />
          <Fence color="#141E36" scale={0.92} x0={portrait ? 60 : 120} x1={portrait ? 640 : 700} y={500} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <path d="M-2600 460 Q0 432 2600 460 L2600 1900 L-2600 1900 Z" fill="#101B32" />
          <path d="M-2600 590 Q0 558 2600 590 L2600 1900 L-2600 1900 Z" fill="#0C1528" />
          {/* eclipse with corona in the dusk sky */}
          <g transform={`translate(${ecl.x} ${ecl.y})`}>
            <Corona frame={frame} intensity={0.92} r={ecl.r} />
            <MoonDisc dark={0.96} r={ecl.r} rim={0.5} rimSide={-1} />
          </g>
          {/* big tree with nest */}
          <DTree rim="#FFB35C" scale={1.22} tint={0.86} x={treeX} y={treeY} />
          <g transform={`translate(${treeX + 96} ${treeY - 470})`}>
            <path d="M-52 0 Q0 34 52 0 Q40 40 0 44 Q-40 40 -52 0 Z" fill="#4A3520" />
            {[-40, -18, 4, 26, 42].map((nx, i) => (
              <path d={`M${nx} 2 Q${nx + 12} 18 ${nx + 26} 6`} fill="none" key={i} opacity="0.8" stroke="#7A5A34" strokeLinecap="round" strokeWidth="5" />
            ))}
            <ellipse cx="-13" cy="-2" fill="#9FC8DE" rx="11" ry="8.6" />
            <ellipse cx="11" cy="-3" fill="#B9D9EA" rx="11" ry="8.6" />
          </g>
          {/* birds hurrying home to the tree */}
          {[0, 1, 2, 3, 4].map((i) => {
            const sx = (portrait ? 640 : 1080) + i * 90;
            const sy = (portrait ? -420 : -260) + i * 74;
            const ex = treeX + 60 + (i % 3) * 90;
            const ey = treeY - 520 + Math.floor(i / 3) * 80 + (i % 2) * 34;
            const bx = sx + (ex - sx) * home;
            const by = sy + (ey - sy) * home - Math.sin(home * Math.PI) * 90;
            return <Bird color="#141E36" flip frame={frame} key={i} phase={i * 1.9} s={1.05 - i * 0.08} x={bx} y={by} />;
          })}
          <g transform={`translate(${boyX} ${feetY}) scale(${portrait ? 1.5 : 1.28})`}>
            <Boy dark={0.62} frame={frame} pose="point" />
          </g>
          <ContactShadow opacity={0.4} width={420} x={boyX} y={feetY + 8} />
          <Grass color="#12203A" frame={frame} h={42} n={36} x0={-1060} x1={1080} y={portrait ? 780 : 540} />
          {Array.from({length: 16}, (_, i) => {
            const fx = -960 + rnd(i * 3 + 80) * 1920 + Math.sin((frame + i * 31) / 21) * 30;
            const fy = (portrait ? 560 : 430) + rnd(i * 7 + 80) * 220 + Math.cos((frame + i * 19) / 17) * 16;
            return <circle cx={fx} cy={fy} fill="#FFE9A8" key={i}
              opacity={0.3 + 0.6 * Math.abs(Math.sin((frame + i * 37) / 15))} r={2.8 + (i % 3)} />;
          })}
        </Svg>
      </Layer>
      <Callout anchor={{x: treeX + 96, y: treeY - 500, z: 0}} color="#F6C94E" dx={portrait ? 130 : 190} dy={-90}
        fontFamily={font} progress={window01(frame, START[6] * fps + 56, START[7] * fps + 4, 20, 14)}>
        পাখি বাসায় ফিরছে
      </Callout>
    </>
  );
};

/* ---------- S8: moon slides away, sunlight floods back ---------- */
const Scene8: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const back = easeIO(clamp01((p - 0.08) / 0.72));
  const sunX = portrait ? 230 : 520;
  const sunY = portrait ? -620 : -300;
  const sunR = portrait ? 140 : 148;
  const boyX = portrait ? -220 : -440;
  const feetY = portrait ? 640 : 430;
  return (
    <>
      <Bg background={`linear-gradient(180deg,${mixHex('#26305E', '#1B7FC4', back)} 0%,${mixHex('#5A4A72', '#4DB2E8', back)} 42%,${mixHex('#C97A52', '#A5DCF6', back)} 76%,${mixHex('#E8A868', '#EAF8FD', back)} 100%)`} opacity={opacity} />
      <Layer z={1500}>
        <Starfield band={false} frame={frame} opacity={(1 - back) * 0.9} seed={51} spreadY={560} />
        <At x={-840 + frame * 0.42} y={portrait ? -1060 : -770}><DCloud darkness={(1 - back) * 0.8} scale={2.0} warm={(1 - back) * 0.6} /></At>
        <At x={180 + frame * 0.3} y={portrait ? -1180 : -850}><DCloud darkness={(1 - back) * 0.75} scale={1.5} warm={(1 - back) * 0.55} /></At>
        <Svg>
          <path d="M-3000 360 L-2100 150 L-1400 40 L-700 170 L100 70 L900 180 L1700 80 L3000 170 L3000 1100 L-3000 1100 Z"
            fill={mixHex('#1A2447', '#5E8CA4', back)} opacity="0.78" />
          <Village color={mixHex('#141E3E', '#4A7A96', back)} lit={1 - back * 0.65} opacity={0.88} scale={0.9} x0={-1250} x1={1250} y={352} />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2600 380 Q-1200 300 -300 360 T 1400 350 T 2600 385 L2600 1100 L-2600 1100 Z" fill={mixHex('#16223E', '#4E8A5A', back)} />
          <DTree rim="#FFD9A8" scale={1.05} tint={(1 - back) * 0.85} x={portrait ? 430 : 860} y={392} />
          <TinHouse lit={1 - back * 0.55} scale={0.92} tint={(1 - back) * 0.8} x={portrait ? -430 : -860} y={398} />
          <Fence color={mixHex('#141E36', '#7A5A38', back)} scale={0.9} x0={portrait ? -620 : -1050} x1={portrait ? -240 : -620} y={448} />
          <Fence color={mixHex('#141E36', '#7A5A38', back)} scale={0.9} x0={portrait ? 180 : 560} x1={portrait ? 620 : 1040} y={448} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <GodRays dir={Math.PI * 0.74} frame={frame} len={1700} opacity={0.04 + back * 0.075} spread={1.15} x={sunX} y={sunY} />
        <Svg>
          <path d="M-2600 400 Q0 372 2600 400 L2600 1900 L-2600 1900 Z" fill={mixHex('#101B32', '#5E9A4E', back)} />
          <path d="M-2600 520 Q0 488 2600 520 L2600 1900 L-2600 1900 Z" fill={mixHex('#0C1528', '#4E8A42', back)} />
          {Array.from({length: 17}, (_, i) => {
            const xTop = -1400 + i * 175;
            return <path d={`M${xTop} 408 L${xTop * 1.9} 1500`} fill="none" key={i} opacity="0.4"
              stroke={mixHex('#0A1428', '#3E7434', back)} strokeWidth={7 + Math.abs(i - 8)} />;
          })}
          {Array.from({length: 46}, (_, i) => {
            const cx = -1050 + rnd(i * 3) * 2100;
            const cy = 470 + rnd(i * 7) * 330;
            const s = 0.5 + (cy - 470) / 330;
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
                <path d="M0 0 Q-4 -34 -14 -48 M0 0 Q0 -40 2 -58 M0 0 Q6 -32 16 -44" fill="none"
                  stroke={mixHex('#12203A', '#6FB85E', back)} strokeLinecap="round" strokeWidth="6" />
                <ellipse cx="2" cy="-62" fill={mixHex('#2A2E42', '#E8C86A', back)} rx="7" ry="15" />
              </g>
            );
          })}
          <path d={`M${boyX - 130} 1900 Q${boyX - 40} 900 ${boyX + 30} ${feetY + 16} L${boyX + 150} ${feetY + 16} Q${boyX + 190} 950 ${boyX + 330} 1900 Z`}
            fill={mixHex('#141C30', '#C8A878', back)} opacity="0.92" />
          {/* flowers opening in returning light */}
          {Array.from({length: 26}, (_, i) => {
            const fx = -1000 + rnd(i * 3 + 90) * 2000;
            const fy = (portrait ? 700 : 520) + rnd(i * 7 + 90) * 260;
            const fs = (0.55 + rnd(i * 11) * 0.6) * (0.4 + back * 0.6);
            return (
              <g key={i} opacity={0.35 + back * 0.65} transform={`translate(${fx} ${fy}) scale(${fs})`}>
                <path d="M0 0 Q2 -26 0 -44" fill="none" stroke={mixHex('#12203A', '#2E7D46', back)} strokeLinecap="round" strokeWidth="5" />
                {[0, 1, 2, 3, 4].map((k) => (
                  <ellipse cx={Math.cos(k * 1.257) * 13} cy={-52 + Math.sin(k * 1.257) * 13}
                    fill={i % 3 === 0 ? '#E86A8A' : i % 3 === 1 ? '#F6C94E' : '#FFFFFF'} key={k} rx="11" ry="8"
                    transform={`rotate(${k * 72} ${Math.cos(k * 1.257) * 13} ${-52 + Math.sin(k * 1.257) * 13})`} />
                ))}
                <circle cx="0" cy="-52" fill="#E8A33D" r="7" />
              </g>
            );
          })}
          <g>
            <ellipse cx={portrait ? 330 : 620} cy={portrait ? 830 : 590} fill={mixHex('#0E1A38', '#7FB6D9', back)} opacity="0.92"
              rx={portrait ? 300 : 340} ry="52" />
            <ellipse cx={portrait ? 300 : 580} cy={portrait ? 818 : 578} fill="#FFF3D0" opacity={0.2 + back * 0.5} rx="160" ry="17" />
          </g>
          <g transform={`translate(${boyX} ${feetY}) scale(${portrait ? 1.62 : 1.34})`}>
            <Boy dark={(1 - back) * 0.7} frame={frame} pose={back > 0.45 ? 'open' : 'shield'} />
          </g>
          <ContactShadow opacity={0.2 + back * 0.16} width={430} x={boyX} y={feetY + 8} />
          <Grass color={mixHex('#12203A', '#3E7D46', back)} frame={frame} h={40} n={36} x0={-1050} x1={1080} y={portrait ? 700 : 500} />
        </Svg>
        {/* sun uncovered as moon slides off */}
        <Svg>
          <g transform={`translate(${sunX} ${sunY})`}>
            <SunDisc frame={frame} glow={0.45 + back * 0.75} r={sunR} />
            <g transform={`translate(${sunR * (0.62 + back * 1.85)} ${-sunR * (0.1 + back * 0.34)})`}>
              <MoonDisc dark={0.92} r={sunR * 0.985} rim={0.9 - back * 0.5} rimSide={-1} />
            </g>
            <Diamond frame={frame} opacity={Math.sin(back * Math.PI)} s={120} x={-sunR * 0.8} y={-sunR * 0.55} />
          </g>
          {/* lens flare chain */}
          <g opacity={back * 0.5}>
            {[0.3, 0.52, 0.74].map((f, i) => (
              <circle cx={sunX + (boyX - sunX) * f} cy={sunY + (feetY - 420 - sunY) * f} fill="none" key={i}
                opacity={0.35 - i * 0.08} r={44 + i * 30} stroke={i % 2 ? '#9FE0FC' : '#FFE9B8'} strokeWidth="5" />
            ))}
          </g>
        </Svg>
        {[0, 1, 2, 3].map((i) => (
          <Svg key={i}>
            <Bird color={mixHex('#141E36', '#2A3A52', back)} frame={frame} phase={i * 1.6} s={0.85 - i * 0.09}
              x={-980 + frame * (2.2 + i * 0.26) + i * 140} y={(portrait ? -880 : -470) + i * 60} />
          </Svg>
        ))}
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S9: rule line — sun, moon, earth aligned ---------- */
const Scene9: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const sun = portrait ? {x: 0, y: -560, r: 168} : {x: -620, y: -60, r: 196};
  const moon = portrait ? {x: 0, y: -80, r: 128} : {x: -40, y: -60, r: 140};
  const earth = portrait ? {x: 0, y: 410, r: 158} : {x: 600, y: -50, r: 166};
  const items = [
    {pos: sun, label: 'সূর্য', color: '#FFCF54', at: sun},
    {pos: moon, label: 'চাঁদ মাঝখানে', color: '#D6E2F0', at: moon},
    {pos: earth, label: 'ছায়া পৃথিবীতে', color: '#68C8FF', at: earth},
  ];
  const pillAt = (i: number) => portrait
    ? {x: 218, y: items[i].at.y - (i === 2 ? 150 : 0)}
    : {x: [sun.x, moon.x, earth.x][i], y: 292};
  const conePts = portrait
    ? `${moon.x - moon.r * 0.92},${moon.y + 26} ${earth.x - 24},${earth.y - earth.r * 0.92} ${earth.x + 24},${earth.y - earth.r * 0.92} ${moon.x + moon.r * 0.92},${moon.y + 26}`
    : `${moon.x + 26},${moon.y - moon.r * 0.92} ${earth.x - earth.r * 0.92},${earth.y - 28} ${earth.x - earth.r * 0.92},${earth.y + 28} ${moon.x + 26},${moon.y + moon.r * 0.92}`;
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 42%, #16224E 0%, #0A1128 55%, #03050E 100%)" opacity={opacity} />
      <Layer z={1600}>
        <Nebula opacity={0.85} />
        <Starfield frame={frame} seed={61} spreadY={portrait ? 1050 : 640} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <g opacity="0.75">
            <line stroke="#FFE28A" strokeDasharray="10 12" strokeOpacity="0.5" strokeWidth="3"
              x1={sun.x} x2={earth.x} y1={sun.y - sun.r * 0.88} y2={portrait ? earth.y : earth.y - 36} />
            <line stroke="#FFE28A" strokeDasharray="10 12" strokeOpacity="0.5" strokeWidth="3"
              x1={sun.x} x2={earth.x} y1={sun.y + sun.r * 0.88} y2={portrait ? earth.y : earth.y + 36} />
          </g>
          <polygon fill="#02040A" opacity="0.85" points={conePts} />
          <g opacity={prog(frame, START[8] * fps + 8, 24)} transform={`translate(${sun.x} ${sun.y})`}>
            <SunDisc frame={frame} r={sun.r} />
          </g>
          <g opacity={prog(frame, START[8] * fps + 30, 24)} transform={`translate(${moon.x} ${moon.y})`}>
            <Corona frame={frame} intensity={0.85} r={moon.r} />
            <MoonDisc dark={0.96} r={moon.r} rim={0.55} rimSide={-1} />
          </g>
          <g opacity={prog(frame, START[8] * fps + 52, 24)} transform={`translate(${earth.x} ${earth.y})`}>
            <EarthDisc frame={frame} r={earth.r}
              shadowSpot={{x: portrait ? 0 : -earth.r * 0.8, y: portrait ? -earth.r * 0.82 : 0, s: earth.r * 0.16, o: 1}} />
          </g>
          {/* arrows along the line */}
          {[0, 1].map((i) => {
            const ap = prog(frame, START[8] * fps + 44 + i * 24, 20);
            const from = i === 0 ? sun : moon;
            const to = i === 0 ? moon : earth;
            const mx = (from.x + to.x) / 2 + (portrait ? 0 : Math.sin(frame / 12) * 7);
            const my = (from.y + to.y) / 2 + (portrait ? Math.sin(frame / 12) * 7 : 0);
            return (
              <g key={i} opacity={ap} transform={`translate(${mx} ${my}) rotate(${portrait ? 90 : 0})`}>
                <path d="M-36 0 L22 0" stroke="#F6C94E" strokeLinecap="round" strokeWidth="15" />
                <polygon fill="#F6C94E" points="16,-26 60,0 16,26" />
              </g>
            );
          })}
          {items.map((it, i) => {
            const appear = prog(frame, START[8] * fps + 36 + i * 26, 22);
            const pp = pillAt(i);
            return (
              <g key={i} transform={`translate(0 ${(1 - appear) * 30})`}>
                <Pill color={it.color} font={font} fontSize={portrait ? 38 : 44} opacity={appear} text={it.label} x={pp.x} y={pp.y} />
              </g>
            );
          })}
        </Svg>
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};


/* ---------- S10: subscribe / follow end card (standing CTA) ---------- */
const Scene10: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const appear = prog(frame, START[9] * fps + 4, 22);
  const pulse = 1 + 0.055 * Math.sin(frame / 5.2);
  const bellSwing = Math.sin(frame / 4.4) * 16 * Math.min(1, p * 3);
  const cy = portrait ? -430 : -215;
  const r = portrait ? 168 : 188;
  const btn = (bg: string, label: string, icon: React.ReactNode, scale: number) => (
    <div style={{
      alignItems: 'center', background: bg, borderRadius: 999,
      boxShadow: '0 14px 34px rgba(0,0,0,0.45)', color: '#FFFFFF', display: 'flex',
      fontFamily: font, fontSize: portrait ? 46 : 48, gap: 16, lineHeight: 1.25,
      padding: portrait ? '16px 40px 20px' : '16px 44px 20px', transform: `scale(${scale})`,
      whiteSpace: 'nowrap',
    }}>
      {icon}
      {label}
    </div>
  );
  return (
    <>
      <Bg background="radial-gradient(ellipse at 50% 36%, #1C2150 0%, #0C1030 48%, #04060F 100%)" opacity={opacity} />
      <Layer z={1600}>
        <Nebula opacity={0.7} />
        <Starfield frame={frame} seed={71} spreadY={portrait ? 1050 : 640} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <g transform={`translate(0 ${cy}) scale(${1 + p * 0.05})`}>
            <Corona frame={frame} intensity={0.95} r={r} />
            <MoonDisc dark={0.96} r={r} rim={0.55} rimSide={-1} />
            <Diamond frame={frame} opacity={0.7} s={64} x={r * 0.82} y={-r * 0.58} />
          </g>
          <path d={`M-2600 ${portrait ? 760 : 470} Q0 ${portrait ? 712 : 428} 2600 ${portrait ? 760 : 470} L2600 1900 L-2600 1900 Z`} fill="#080E22" />
          <Village color="#0D1530" lit={0.95} opacity={1} scale={0.95} x0={-1250} x1={1250} y={portrait ? 742 : 452} />
          <g transform={`translate(${portrait ? -330 : -640} ${portrait ? 800 : 478}) scale(${portrait ? 1.25 : 1.08})`}>
            <Boy dark={0.55} frame={frame} pose="wonder" />
          </g>
          <Grass color="#0D1E30" frame={frame} h={42} n={34} x0={-1060} x1={1080} y={portrait ? 820 : 520} />
        </Svg>
      </Layer>
      {/* CTA card: fitted to content, centred inside the safe zone */}
      <div style={{
        alignItems: 'center', display: 'flex', flexDirection: 'column', gap: portrait ? 30 : 26,
        left: '50%', maxWidth: portrait ? 840 : 1500, opacity: appear, position: 'absolute',
        top: portrait ? 852 : 548, transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`,
        width: 'max-content',
      }}>
        <div style={{
          background: 'rgba(8,12,34,0.88)', border: '2px solid #d4af37', borderRadius: 20,
          color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 54 : 56, lineHeight: 1.3,
          padding: '14px 44px 18px', textAlign: 'center', whiteSpace: 'nowrap',
        }}>
          পরের ভিডিওটা <span style={{color: '#F6C94E'}}>পেতে</span>
        </div>
        <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 24 : 30}}>
          {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
            <span style={{borderBottom: '13px solid transparent', borderLeft: '22px solid #FFFFFF', borderTop: '13px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
          {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
          <div style={{
            alignItems: 'center', background: 'rgba(8,12,34,0.9)', border: '2px solid #F6C94E',
            borderRadius: '50%', display: 'flex', height: portrait ? 96 : 100, justifyContent: 'center',
            transform: `rotate(${bellSwing}deg)`, transformOrigin: '50% 12%', width: portrait ? 96 : 100,
          }}>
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

/** Cinematic finish: split-tone (warm highlights / teal-indigo shadows),
 *  bloom, vignette, painted grain. */
const Grade: React.FC = () => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    <div style={{background: 'radial-gradient(circle at 50% 30%, rgba(255,240,200,0.13) 0%, transparent 52%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(255,190,110,0.07) 0%, transparent 34%, transparent 68%, rgba(16,32,72,0.16) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 54%, rgba(3,6,18,0.42) 100%)', inset: 0, position: 'absolute'}} />
    <Grain blend="overlay" opacity={0.055} scale={240} />
  </div>
);

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10];
/** Per-scene camera character: angle/direction changes every scene. */
const CAM = [
  {dx: 90, dy: -16, roll: 0.6, dolly: 130},
  {dx: -70, dy: 26, roll: -0.6, dolly: 170},
  {dx: 130, dy: -20, roll: 0.5, dolly: 150},
  {dx: -110, dy: -30, roll: -0.7, dolly: 140},
  {dx: 100, dy: 18, roll: 0.7, dolly: 160},
  {dx: -40, dy: -34, roll: -0.35, dolly: 230},
  {dx: -120, dy: -14, roll: 0.6, dolly: 150},
  {dx: 140, dy: -18, roll: -0.5, dolly: 150},
  {dx: -50, dy: -22, roll: 0.4, dolly: 170},
  {dx: -60, dy: -20, roll: 0.4, dolly: 120},
];

const Surjo: React.FC<{portrait?: boolean}> = ({portrait}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const t = frame / fps;
  const sceneIdx = START.reduce((acc, s, i) => (t >= s - 0.001 ? i : acc), 0);
  const sceneStart = sceneIdx === 0 ? 0 : START[sceneIdx];
  const sceneEnd = sceneIdx < START.length - 1 ? START[sceneIdx + 1] : TOTAL;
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
  const titleP = window01(frame, 4, START[1] * fps - 8, 18, 16);
  const ruleP = window01(frame, START[8] * fps + 14, START[9] * fps - 4, 30, 14);
  const safetyP = window01(frame, START[5] * fps + 20, START[6] * fps - 6, 18, 14);
  const darkScene = sceneIdx >= 2;
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - START[i]} opacity={opacity} p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#0A1128" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      {sceneIdx !== 2 && sceneIdx !== 3 && sceneIdx !== 4 && sceneIdx !== 5 && sceneIdx !== 8 && sceneIdx !== 9 ? (
        <Layer blur fadeNear={false} haze={false} z={-300}>
          <ForeLeaves dark={sceneIdx === 5 || sceneIdx === 6 ? 0.9 : sceneIdx === 0 || sceneIdx === 7 ? 0.25 : 0} frame={frame} portrait={portrait} />
        </Layer>
      ) : null}
      <ScreenLayer>
        <Grade />
        {/* hook title */}
        <div
          style={{
            background: 'rgba(8, 12, 34, 0.8)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderLeft: '8px solid #d4af37',
            borderRadius: 18,
            left: portrait ? 56 : 96,
            opacity: titleP,
            padding: '14px 28px 17px',
            position: 'absolute',
            top: portrait ? 262 : 110,
            transform: `translateY(${(1 - titleP) * -18}px)`,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>টপ ১০০ বিজ্ঞান · সূর্যগ্রহণ</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 58 : 54, lineHeight: 1.2}}>দিনে রাত কেন?</div>
          <div style={{color: '#C9D8F2', fontFamily: font, fontSize: portrait ? 36 : 30}}>সূর্য কি সত্যিই হারিয়ে যায়?</div>
        </div>
        {/* progress dots */}
        <div style={{background: 'rgba(8,12,34,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999, display: 'flex', gap: 12, padding: '10px 16px', position: 'absolute', right: portrait ? 176 : 96, top: portrait ? 262 : 110}}>
          {START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 14, width: 14}} />
          ))}
        </div>
        {/* eye-safety note during totality */}
        <div
          style={{
            alignItems: 'center', background: 'rgba(60,10,10,0.82)',
            border: '1.5px solid rgba(255,150,130,0.8)', borderRadius: 999, bottom: portrait ? 560 : 150,
            color: '#FFE3D8', display: 'flex', fontFamily: font, fontSize: portrait ? 34 : 32, gap: 12,
            left: portrait ? 56 : 96, opacity: safetyP, padding: '10px 26px 13px', position: 'absolute',
            transform: `translateY(${(1 - safetyP) * 16}px)`,
          }}
        >
          <span style={{background: '#E83E2E', borderRadius: '50%', color: '#FFF', display: 'inline-block', fontSize: 26, height: 40, lineHeight: '40px', textAlign: 'center', width: 40}}>!</span>
          খালি চোখে সূর্যের দিকে তাকিয়ো না!
        </div>
        {/* rule card */}
        <div
          style={{
            background: 'rgba(8, 12, 34, 0.88)',
            border: '2px solid #d4af37',
            borderRadius: 20,
            left: '50%',
            opacity: ruleP,
            padding: portrait ? '18px 24px 22px' : '20px 46px 24px',
            position: 'absolute',
            textAlign: 'center',
            top: portrait ? 262 : 110,
            transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
            maxWidth: portrait ? 740 : 1500,
            width: portrait ? 740 : undefined,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>এক লাইনে মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 40 : 46, lineHeight: 1.35}}>
            <span style={{color: '#D6E2F0'}}>চাঁদ মাঝখানে</span>, <span style={{color: '#68C8FF'}}>ছায়া পৃথিবীতে</span>,{' '}
            <span style={{color: '#F6C94E'}}>দিনেই রাত</span>
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
        <div style={{display: 'none'}}>{darkScene ? 1 : 0}{idle(frame, 1, 1).y}</div>
      </ScreenLayer>
    </Stage>
  );
};

export const Surjogrohon: React.FC = () => <Surjo />;
export const SurjogrohonShorts: React.FC = () => <Surjo portrait />;
