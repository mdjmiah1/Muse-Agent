import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  ContactShadow,
  FlowDots,
  GlidingBirds,
  idle,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  SvgLit,
  useBanglaFont,
  window01,
} from '../../kit25d';

/**
 * বৃষ্টি আসে কোথা থেকে? — পানির চক্র (Top100 #11, 1920x1080 + 1080x1920, 30fps)
 * Audio-first: measured Muse-TTS sentence durations
 * (~/workspace/muse-agent-sample/panir-chokro/timings.json).
 * Template scan: WaterCycle25DDemo (main visual pattern), kit25d blocks,
 * AkashNeelKeno structure/caption system. NO PowersOfTen tunnel zoom (style rotation).
 * 9 scenes, 3.98-5.06s each (S5 split shot), environment changes every sentence.
 * V2 studio-detail pass: detailed boy/tree/cloud/house, layered props, splash+
 * reflections, volumetric rays, foreground framing, portrait recomposed (zoom .92).
 */
export const PANIR_TOTAL_FRAMES = 1235;
const START = [0.4, 4.14, 8.92, 13.69, 18.52, 23.58, 28.3, 32.28, 36.7];
const DUR = [3.42, 4.46, 4.45, 4.51, 4.74, 4.4, 3.66, 4.1, 4.06];
const TOTAL = 41.16;

/** SKILL 08 caption cards: 2-6 words, <=34 chars, max 1 gold keyword per card. */
const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'বৃষ্টির পানি আসলে', kw: 'বৃষ্টির'}, {text: 'আসে কোথা থেকে —', kw: 'কোথা'}, {text: 'মেঘ কি নিজে পানি বানায়?', kw: 'বানায়'}],
  [{text: 'ভেজা কাপড় রোদে', kw: 'ভেজা'}, {text: 'শুকিয়ে যায়, কারণ'}, {text: 'পানি বাষ্প হয়ে', kw: 'বাষ্প'}, {text: 'বাতাসে মিশে যায়।', kw: 'বাতাসে'}],
  [{text: 'ঠিক সেভাবেই নদী,', kw: 'নদী'}, {text: 'পুকুর আর সাগরের পানি', kw: 'সাগরের'}, {text: 'রোদে বাষ্প হয়ে', kw: 'বাষ্প'}, {text: 'উপরে ওঠে।', kw: 'উপরে'}],
  [{text: 'উপরে উঠে ঠান্ডা বাতাসে', kw: 'ঠান্ডা'}, {text: 'সেই বাষ্প জমে', kw: 'বাষ্প'}, {text: 'ছোট ছোট ফোঁটা হয় —', kw: 'ফোঁটা'}, {text: 'এটাই মেঘ।', kw: 'মেঘ'}],
  [{text: 'ফোঁটাগুলো জুড়ে ভারী হলে', kw: 'ভারী'}, {text: 'আর ভেসে থাকতে পারে না,'}, {text: 'ঝরে পড়ে', kw: 'ঝরে'}, {text: 'বৃষ্টি হয়ে।', kw: 'বৃষ্টি'}],
  [{text: 'বৃষ্টির পানি মাটিতে ঢোকে,', kw: 'মাটিতে'}, {text: 'নদীতে গড়ায়,', kw: 'নদীতে'}, {text: 'আবার সাগরে ফিরে যায়।', kw: 'সাগরে'}],
  [{text: 'তারপর আবার রোদ,', kw: 'রোদ'}, {text: 'আবার বাষ্প —', kw: 'বাষ্প'}, {text: 'এই চক্র কখনো থামে না।', kw: 'চক্র'}],
  [{text: 'মানে মেঘ পানি বানায় না,', kw: 'বানায় না'}, {text: 'সে শুধু পানিকে'}, {text: 'বয়ে এনে ফিরিয়ে দেয়।', kw: 'বয়ে এনে'}],
  [{text: 'এক লাইনে মনে রাখো —'}, {text: 'বাষ্প ওঠে, মেঘ জমে,', kw: 'বাষ্প'}, {text: 'বৃষ্টি নামে, আবার শুরু।', kw: 'বৃষ্টি'}],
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
          background: 'linear-gradient(180deg, rgba(10,42,62,0.92), rgba(5,24,38,0.94))',
          border: '1px solid rgba(212,175,55,0.55)',
          borderRadius: 18,
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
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

/* ---------- shared bits ---------- */
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
    {children}
  </svg>
);

const Bg: React.FC<{background: string; opacity: number}> = ({background, opacity}) => (
  <div style={{background, inset: 0, opacity, position: 'absolute'}} />
);

const Sun: React.FC<{x: number; y: number; r?: number; warm?: number}> = ({x, y, r = 95, warm = 0}) => {
  const frame = useCurrentFrame();
  return (
  <>
    <At x={x} y={y}>
      <svg height={r * 10.5} style={{overflow: 'visible', transform: `rotate(${frame * 0.14}deg)`}} viewBox="-500 -500 1000 1000" width={r * 10.5}>
        {Array.from({length: 12}, (_, i) => (
          <polygon fill={warm > 0.5 ? '#FFC98A' : '#FFF0B8'} key={i} opacity={i % 2 ? 0.055 : 0.1}
            points={`0,0 ${Math.cos(i * 0.5236) * 500},${Math.sin(i * 0.5236) * 500} ${Math.cos(i * 0.5236 + 0.16) * 500},${Math.sin(i * 0.5236 + 0.16) * 500}`} />
        ))}
      </svg>
    </At>
    <At x={x} y={y}>
      <div
        style={{
          background: `radial-gradient(circle, rgba(255,${Math.round(248 - warm * 90)},205,.95) 0%, rgba(248,${Math.round(207 - warm * 110)},101,.42) 36%, transparent 70%)`,
          borderRadius: '50%',
          height: r * 7.6,
          width: r * 7.6,
        }}
      />
    </At>
    <At x={x} y={y}>
      <div
        style={{
          background: `radial-gradient(circle at 38% 35%, #FFFDF0, ${warm > 0.5 ? '#FFB35C' : '#FFE07A'} 60%, ${warm > 0.5 ? '#E85D26' : '#EDAE34'})`,
          borderRadius: '50%',
          boxShadow: `0 0 ${r}px rgba(255,${Math.round(190 - warm * 80)},80,.85)`,
          height: r * 2,
          width: r * 2,
        }}
      />
    </At>
    <At x={x} y={y}>
      <div style={{border: `${Math.max(3, r * 0.05)}px solid rgba(255,240,190,0.5)`, borderRadius: '50%', height: r * 2.7, width: r * 2.7}} />
    </At>
  </>
  );
};

/** Falling rain streaks across a band. Deterministic. */
const Rain: React.FC<{frame: number; count?: number; x0?: number; x1?: number; y0?: number; y1?: number; opacity?: number; slant?: number}> = ({
  frame, count = 90, x0 = -1000, x1 = 1000, y0 = -560, y1 = 420, opacity = 0.55, slant = 26,
}) => (
  <Svg>
    {Array.from({length: count}, (_, i) => {
      const span = y1 - y0;
      const speed = 15 + (i % 5) * 3.2;
      const y = y0 + ((i * 173 + frame * speed) % span);
      const x = x0 + ((i * 389) % (x1 - x0)) + (y - y0) * (slant / span);
      const len = 34 + (i % 4) * 12;
      return (
        <line key={i} opacity={opacity * (0.55 + (i % 3) * 0.22)} stroke="#CDE9F7" strokeLinecap="round" strokeWidth={2.6 + (i % 3)}
          x1={x} x2={x + slant * (len / span) * 3} y1={y} y2={y + len} />
      );
    })}
  </Svg>
);

/** Rising vapour curls from a surface line. */
const Vapor: React.FC<{frame: number; xs: number[]; y: number; height?: number; opacity?: number; tint?: string}> = ({
  frame, xs, y, height = 300, opacity = 0.8, tint = '#FFFFFF',
}) => (
  <Svg>
    {xs.map((x, i) => {
      const ph = ((frame * 0.011 + i * 0.23) % 1);
      const sway = Math.sin((frame + i * 37) / 22) * 26;
      const top = y - height * (0.55 + ph * 0.55);
      return (
        <g key={i} opacity={opacity * Math.sin(ph * Math.PI)}>
          <path d={`M${x} ${y} C ${x - 40 + sway} ${y - height * 0.3}, ${x + 44 - sway} ${y - height * 0.55}, ${x + sway} ${top}`}
            fill="none" stroke={tint} strokeLinecap="round" strokeWidth={46 - ph * 14} opacity={0.13} />
          <path d={`M${x} ${y} C ${x - 28 + sway} ${y - height * 0.3}, ${x + 32 - sway} ${y - height * 0.55}, ${x + sway} ${top}`}
            fill="none" stroke={tint} strokeLinecap="round" strokeWidth={26 - ph * 8} opacity={0.22} />
          <path d={`M${x} ${y} C ${x - 16 + sway} ${y - height * 0.3}, ${x + 18 - sway} ${y - height * 0.55}, ${x + sway} ${top}`}
            fill="none" stroke={tint} strokeLinecap="round" strokeWidth={10} opacity={0.4} />
          <ellipse cx={x + sway} cy={top - 4} fill={tint} opacity={0.2} rx={34 + ph * 30} ry={20 + ph * 14} />
          <ellipse cx={x + sway * 0.6} cy={(y + top) / 2} fill={tint} opacity={0.14} rx={26 + ph * 18} ry={16 + ph * 10} />
        </g>
      );
    })}
  </Svg>
);

/** Water droplet shape centred at 0,0. */
const Drop: React.FC<{x: number; y: number; r: number; opacity?: number}> = ({x, y, r, opacity = 1}) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <path d={`M0 ${-r * 1.55} C ${r * 0.72} ${-r * 0.45}, ${r} ${r * 0.12}, ${r} ${r * 0.42} A ${r} ${r} 0 1 1 ${-r} ${r * 0.42} C ${-r} ${r * 0.12}, ${-r * 0.72} ${-r * 0.45}, 0 ${-r * 1.55} Z`}
      fill="#3FA9E0" stroke="#D8F1FC" strokeWidth={r * 0.1} />
    <ellipse cx={-r * 0.36} cy={r * 0.3} fill="#FFFFFF" opacity="0.85" rx={r * 0.2} ry={r * 0.34} transform={`rotate(-18 ${-r * 0.36} ${r * 0.3})`} />
  </g>
);

/* ================= V2 studio-detail components ================= */
const mixHex = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.min(1, Math.max(0, t))));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

/** Detailed volumetric cloud: layered puffs, grey-blue belly, rim light, soft drop shadow. */
const DCloud: React.FC<{darkness?: number; scale?: number; opacity?: number}> = ({darkness = 0, scale = 1, opacity = 1}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const top = mixHex('#FFFFFF', '#A9BECB', darkness);
  const mid = mixHex('#E4EFF6', '#71899C', darkness);
  const belly = mixHex('#9DBDD2', '#3E5568', darkness);
  const deep = mixHex('#779DB4', '#2A3F4E', darkness);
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
      {puffs.map(([cx, cy, rx, ry], i) => (
        <ellipse cx={cx} cy={cy + 12} fill={`url(#dc${raw}b)`} key={`b${i}`} rx={rx} ry={ry} />
      ))}
      {puffs.map(([cx, cy, rx, ry], i) => (
        <ellipse cx={cx} cy={cy} fill={`url(#dc${raw}t)`} key={`m${i}`} rx={rx} ry={ry} />
      ))}
      {lit.map(([cx, cy, rx, ry], i) => (
        <ellipse cx={cx} cy={cy} fill={top} key={`l${i}`} opacity={0.62 - darkness * 0.3} rx={rx} ry={ry} />
      ))}
      <ellipse cx="232" cy="66" fill="#FFFFFF" opacity={0.6 - darkness * 0.38} rx="52" ry="24" />
      {[150, 262, 374].map((cx, i) => (
        <ellipse cx={cx} cy={150 + (i % 2) * 14} fill={belly} key={`sh${i}`} opacity={0.34 + darkness * 0.2} rx="72" ry="30" />
      ))}
      <path d="M118 128 Q168 66 252 44 Q322 34 378 78" fill="none" opacity={0.48 - darkness * 0.22}
        stroke="#FFFFFF" strokeLinecap="round" strokeWidth="5" />
      <path d="M96 176 Q262 214 430 176" fill="none" opacity="0.5" stroke={deep} strokeLinecap="round" strokeWidth="10" />
      {[150, 226, 306, 378].map((cx, i) => (
        <ellipse cx={cx} cy={188 + (i % 2) * 8} fill={belly} key={`s${i}`} opacity="0.85" rx={52 - (i % 2) * 10} ry="20" />
      ))}
    </svg>
  );
};

/** Detailed broadleaf tree: bark, branches, multi-tone leaf clusters, speckles, sway. */
const DTree: React.FC<{x: number; y: number; scale?: number; flip?: boolean; tint?: number}> = ({x, y, scale = 1, flip, tint = 0}) => {
  const frame = useCurrentFrame();
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const sway = Math.sin((frame + x * 0.05) / 26) * 1.1;
  const dark = mixHex('#1E5636', '#274E3E', tint);
  const mid = mixHex('#2F7D46', '#3A6B52', tint);
  const lit = mixHex('#57A95C', '#5E8F66', tint);
  const hi = mixHex('#8FD07E', '#93B98A', tint);
  const clusters: [number, number, number][] = [
    [-96, -318, 62], [96, -312, 66], [0, -392, 84], [-52, -366, 72], [58, -362, 74], [0, -300, 92],
    [-118, -272, 48], [122, -268, 50], [-30, -428, 58], [44, -420, 54], [-84, -398, 50], [92, -394, 48],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <linearGradient id={`dt${raw}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8A6547" /><stop offset="0.42" stopColor="#65452E" /><stop offset="1" stopColor="#3A2718" />
        </linearGradient>
        <radialGradient cx="0.36" cy="0.3" id={`dt${raw}l`} r="0.9">
          <stop offset="0" stopColor={hi} /><stop offset="0.5" stopColor={lit} /><stop offset="1" stopColor={mid} />
        </radialGradient>
      </defs>
      <ellipse cx="26" cy="8" fill="#12291A" opacity="0.36" rx="104" ry="17" />
      <path d="M-30 8 C-24 -70 -20 -150 -17 -228 L-78 -306 L-64 -318 L-14 -258 L-8 -348 L7 -348 L13 -252 L70 -310 L82 -298 L19 -220 C23 -140 27 -64 34 8 Z"
        fill={`url(#dt${raw})`} />
      {[-14, -4, 7, 17].map((bx, i) => (
        <path d={`M${bx} -6 C ${bx - 4} -90, ${bx + 3} -160, ${bx - 2} -226`} fill="none" key={i} opacity="0.5"
          stroke={i % 2 ? '#2E1D11' : '#9A7552'} strokeLinecap="round" strokeWidth="4" />
      ))}
      <path d="M-28 8 Q-52 2 -66 12 M30 8 Q54 0 70 12" fill="none" stroke="#4A3220" strokeLinecap="round" strokeWidth="9" />
      <g transform={`rotate(${sway} 0 -260)`}>
        {clusters.map(([cx, cy, r], i) => (
          <circle cx={cx} cy={cy} fill={dark} key={`d${i}`} r={r} />
        ))}
        {clusters.map(([cx, cy, r], i) => (
          <circle cx={cx - r * 0.14} cy={cy - r * 0.16} fill={mid} key={`m${i}`} r={r * 0.84} />
        ))}
        {clusters.slice(0, 9).map(([cx, cy, r], i) => (
          <circle cx={cx - r * 0.3} cy={cy - r * 0.34} fill={`url(#dt${raw}l)`} key={`l${i}`} opacity="0.95" r={r * 0.58} />
        ))}
        {Array.from({length: 46}, (_, i) => {
          const a = i * 2.399;
          const rr = 38 + ((i * 53) % 118);
          const cx = Math.cos(a) * rr * 1.08;
          const cy = -356 + Math.sin(a) * rr * 0.72;
          return <ellipse cx={cx} cy={cy} fill={i % 3 ? hi : '#D8F2B8'} key={`s${i}`} opacity={0.5 + (i % 3) * 0.18}
            rx={7 + (i % 4) * 2.4} ry={4.4 + (i % 3) * 1.6} transform={`rotate(${(i * 37) % 70 - 35} ${cx} ${cy})`} />;
        })}
        {Array.from({length: 14}, (_, i) => (
          <circle cx={-120 + ((i * 67) % 240)} cy={-300 + ((i * 43) % 70)} fill={dark} key={`u${i}`} opacity="0.55" r={13 + (i % 3) * 6} />
        ))}
      </g>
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
          fill="none" key={i} opacity={0.75} stroke={color} strokeLinecap="round" strokeWidth="4.4" />
      );
    })}
  </g>
);

/** Bamboo/wood fence run. */
const Fence: React.FC<{x0: number; x1: number; y: number; scale?: number; color?: string}> = ({x0, x1, y, scale = 1, color = '#7A5A38'}) => {
  const posts = Math.max(2, Math.round((x1 - x0) / 118));
  return (
    <g opacity="0.96">
      <ellipse cx={(x0 + x1) / 2 + 14} cy={y + 8} fill="#12291A" opacity="0.28" rx={(x1 - x0) / 2} ry={13 * scale} />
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
const Village: React.FC<{y: number; x0?: number; x1?: number; scale?: number; color?: string; opacity?: number}> = ({
  y, x0 = -1150, x1 = 1150, scale = 1, color = '#3D6274', opacity = 0.85,
}) => (
  <g opacity={opacity}>
    {Array.from({length: 11}, (_, i) => {
      const hx = x0 + ((i * 397) % Math.max(1, x1 - x0));
      const w = (86 + (i % 3) * 30) * scale;
      const h = (52 + (i % 4) * 13) * scale;
      return (
        <g key={i} transform={`translate(${hx} ${y + (i % 3) * 9 * scale})`}>
          <rect fill={color} height={h} width={w} x={-w / 2} y={-h} />
          <polygon fill={mixHex(color, '#0E1E28', 0.42)} points={`${-w / 2 - 12 * scale},${-h} 0,${-h - 38 * scale} ${w / 2 + 12 * scale},${-h}`} />
          <rect fill="#FFE9A8" height={13 * scale} opacity="0.72" width={15 * scale} x={-w / 4} y={-h + 16 * scale} />
          <rect fill="#FFE9A8" height={11 * scale} opacity="0.7" width={12 * scale} x={w / 6} y={-h + 22 * scale} />
        </g>
      );
    })}
  </g>
);

/** Puddle with sky reflection, light streaks and rain splash rings/crowns. */
const Puddle: React.FC<{frame: number; x: number; y: number; r: number; warm?: boolean}> = ({frame, x, y, r, warm}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g>
      <ellipse cx={x} cy={y + r * 0.05} fill="#1E3438" opacity="0.4" rx={r * 1.04} ry={r * 0.23} />
      <defs>
        <radialGradient cx="0.42" cy="0.34" id={`pd${raw}`} r="0.85">
          <stop offset="0" stopColor={warm ? '#FFE3B0' : '#DFF2FC'} />
          <stop offset="0.5" stopColor={warm ? '#E8B27E' : '#9CC8DE'} />
          <stop offset="1" stopColor={warm ? '#9A7A5E' : '#5E8CA4'} />
        </radialGradient>
        <clipPath id={`pd${raw}c`}><ellipse cx={x} cy={y} rx={r} ry={r * 0.2} /></clipPath>
      </defs>
      <ellipse cx={x} cy={y} fill={`url(#pd${raw})`} opacity="0.94" rx={r} ry={r * 0.2} />
      <g clipPath={`url(#pd${raw}c)`} opacity="0.55">
        {Array.from({length: 7}, (_, i) => (
          <rect fill="#FFFFFF" height={r * 0.34} key={i} opacity={0.16 + (i % 3) * 0.1} rx="4"
            width={7 + (i % 3) * 5} x={x - r * 0.72 + i * r * 0.22 + Math.sin((frame + i * 21) / 13) * 4} y={y - r * 0.17} />
        ))}
        <ellipse cx={x - r * 0.34} cy={y + r * 0.03} fill={warm ? '#FFF0D0' : '#FFFFFF'} opacity="0.5" rx={r * 0.3} ry={r * 0.07} />
        <ellipse cx={x + r * 0.4} cy={y - r * 0.02} fill="#3D6274" opacity="0.35" rx={r * 0.24} ry={r * 0.06} />
      </g>
      {[0, 1, 2, 3].map((k) => {
        const ph = ((frame * 0.026 + k * 0.27 + x * 0.001) % 1);
        const sx = x + (k - 1.5) * r * 0.4;
        return (
          <g key={k}>
            <ellipse cx={sx} cy={y + (k % 2) * r * 0.05} fill="none" opacity={0.85 * (1 - ph)}
              rx={7 + ph * r * 0.2} ry={(7 + ph * r * 0.2) * 0.27} stroke="#FFFFFF" strokeWidth="3" />
            {ph < 0.3 ? (
              <path d={`M${sx} ${y} l-7 ${-11 - ph * 22} M${sx} ${y} l0 ${-15 - ph * 26} M${sx} ${y} l7 ${-11 - ph * 22}`}
                fill="none" opacity={0.9 - ph * 2.4} stroke="#EAF6FC" strokeLinecap="round" strokeWidth="3" />
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** Rain splash crowns scattered on wet ground. */
const SplashField: React.FC<{frame: number; x0: number; x1: number; y: number; n?: number}> = ({frame, x0, x1, y, n = 22}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const sx = x0 + ((i * 331) % Math.max(1, x1 - x0));
      const sy = y + ((i * 47) % 90);
      const ph = ((frame * 0.04 + i * 0.17) % 1);
      return (
        <g key={i} opacity={(1 - ph) * 0.85}>
          <ellipse cx={sx} cy={sy} fill="none" rx={5 + ph * 26} ry={(5 + ph * 26) * 0.3} stroke="#EAF6FC" strokeWidth="2.6" />
          <path d={`M${sx} ${sy} l-6 ${-9 - ph * 13} M${sx} ${sy} l6 ${-9 - ph * 13}`} fill="none"
            stroke="#EAF6FC" strokeLinecap="round" strokeWidth="2.6" />
        </g>
      );
    })}
  </g>
);

/** Path of stepping stones. */
const Stones: React.FC<{x: number; y: number; n?: number; dx?: number; dy?: number}> = ({x, y, n = 5, dx = 86, dy = 30}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <g key={i}>
        <ellipse cx={x + i * dx + 6} cy={y + i * dy + 7} fill="#1E2E28" opacity="0.3" rx={46 - i * 3} ry={13 - i} />
        <ellipse cx={x + i * dx} cy={y + i * dy} fill={i % 2 ? '#9AA8A2' : '#AEBAB2'} rx={46 - i * 3} ry={14 - i} />
        <ellipse cx={x + i * dx - 12} cy={y + i * dy - 4} fill="#FFFFFF" opacity="0.35" rx={20 - i} ry={5} />
      </g>
    ))}
  </g>
);

/** Detailed boy: hair strands, face, blink, collar/folds, natural arms, fingered hands.
 *  Local origin at feet centre; total height ~455. Right arm stretched palm-up. */
const Boy: React.FC<{frame: number}> = ({frame}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const blink = frame % 118 < 4 ? 0.12 : 1;
  const bob = Math.sin(frame / 17) * 3;
  const handBob = Math.sin(frame / 15) * 4;
  return (
    <g>
      <defs>
        <linearGradient id={`by${raw}s`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F6C05C" /><stop offset="0.55" stopColor="#E8A33D" /><stop offset="1" stopColor="#C47F26" />
        </linearGradient>
        <linearGradient id={`by${raw}p`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3D6391" /><stop offset="0.55" stopColor="#2E4A6B" /><stop offset="1" stopColor="#1E3249" />
        </linearGradient>
        <radialGradient cx="0.4" cy="0.34" id={`by${raw}f`} r="0.9">
          <stop offset="0" stopColor="#E0A878" /><stop offset="0.65" stopColor="#C98A5A" /><stop offset="1" stopColor="#A96F42" />
        </radialGradient>
      </defs>
      <ellipse cx="14" cy="8" fill="#10241E" opacity="0.42" rx="112" ry="17" />
      <ellipse cx="10" cy="6" fill="#10241E" opacity="0.3" rx="72" ry="11" />
      {/* legs + shoes */}
      <path d="M-38 -178 L-44 -26 L-10 -26 L0 -128 L14 -26 L48 -26 L40 -178 Z" fill={`url(#by${raw}p)`} />
      <path d="M-38 -178 L-44 -26 L-30 -26 L-24 -178 Z" fill="#FFFFFF" opacity="0.13" />
      <rect fill="#22364E" height="15" width="38" x="-46" y="-40" /><rect fill="#22364E" height="15" width="38" x="12" y="-40" />
      <path d="M0 -128 L2 -178" stroke="#16283C" strokeWidth="5" />
      <g>
        <path d="M-48 -26 L-8 -26 L-4 -6 Q-26 2 -50 -4 Z" fill="#7A3E2E" />
        <path d="M10 -26 L50 -26 L58 -6 Q34 3 12 -4 Z" fill="#8A4634" />
        <rect fill="#F2E4C4" height="8" rx="4" width="46" x="-50" y="-10" /><rect fill="#F2E4C4" height="8" rx="4" width="48" x="11" y="-10" />
        <path d="M-40 -20 L-18 -20 M20 -20 L42 -20" stroke="#F2E4C4" strokeLinecap="round" strokeWidth="4" />
      </g>
      <rect fill="#22364E" height="18" width="92" x="-44" y="-192" />
      <rect fill="#D8B25C" height="13" rx="3" width="20" x="-10" y="-190" />
      {/* torso with collar, buttons, pocket, folds */}
      <g transform={`translate(0 ${bob})`}>
        <path d="M-54 -336 Q0 -360 54 -336 L64 -184 Q0 -168 -64 -184 Z" fill={`url(#by${raw}s)`} />
        <path d="M30 -348 Q54 -340 56 -330 L64 -184 Q46 -178 34 -180 Z" fill="#8A5A1A" opacity="0.35" />
        <path d="M-54 -336 Q-30 -352 0 -354 L0 -176 Q-34 -176 -64 -184 Z" fill="#FFFFFF" opacity="0.14" />
        <path d="M-26 -352 L0 -322 L26 -352 L36 -338 L0 -300 L-36 -338 Z" fill="#B97A24" />
        <path d="M-20 -350 L0 -326 L20 -350 L0 -334 Z" fill="#A96F42" />
        <line stroke="#A96F24" strokeWidth="4" x1="0" x2="0" y1="-318" y2="-188" />
        {[-292, -258, -224].map((by, i) => (
          <circle cx="0" cy={by} fill="#7A4A16" key={i} r="5" />
        ))}
        <rect fill="#D8942E" height="42" rx="6" stroke="#A96F24" strokeWidth="3.4" width="40" x="-50" y="-282" />
        <path d="M-50 -268 L-10 -268" stroke="#A96F24" strokeWidth="3.4" />
        {[-40, -16, 18, 42].map((fx, i) => (
          <path d={`M${fx} -300 Q${fx + (i % 2 ? 7 : -7)} -248 ${fx} -196`} fill="none" key={i} opacity="0.4"
            stroke="#A96F24" strokeLinecap="round" strokeWidth="4" />
        ))}
        <rect fill="#C47F26" height="13" width="128" x="-64" y="-196" />
        {/* left arm: bent, hand by hip with fingers */}
        <path d="M-50 -326 Q-86 -286 -88 -238" fill="none" stroke={`url(#by${raw}s)`} strokeLinecap="round" strokeWidth="40" />
        <path d="M-88 -244 Q-90 -212 -76 -192" fill="none" stroke="#C98A5A" strokeLinecap="round" strokeWidth="27" />
        <g transform="translate(-74 -186)">
          <ellipse cx="0" cy="0" fill="#C98A5A" rx="16" ry="19" />
          {[-11, -4, 4, 11].map((fx, i) => (
            <path d={`M${fx} 12 Q${fx} 26 ${fx - 2} 32`} fill="none" key={i} stroke="#C98A5A" strokeLinecap="round" strokeWidth="7.5" />
          ))}
          <path d="M14 -2 Q24 4 22 14" fill="none" stroke="#C98A5A" strokeLinecap="round" strokeWidth="7.5" />
        </g>
        {/* right arm stretched into rain, natural length, palm up */}
        <path d="M50 -326 Q96 -338 128 -330" fill="none" stroke={`url(#by${raw}s)`} strokeLinecap="round" strokeWidth="40" />
        <path d={`M122 -331 Q152 ${-334 + handBob} 176 ${-330 + handBob}`} fill="none" stroke="#C98A5A" strokeLinecap="round" strokeWidth="27" />
        <g transform={`translate(186 ${-330 + handBob})`}>
          <ellipse cx="0" cy="2" fill="#D89A68" rx="27" ry="13" />
          {[-16, -6, 5, 15].map((fx, i) => (
            <path d={`M${fx + 8} -4 Q${fx + 22} ${-9 - (i % 2) * 3} ${fx + 30} ${-6 - (i % 2) * 4}`} fill="none" key={i}
              stroke="#D89A68" strokeLinecap="round" strokeWidth="8" />
          ))}
          <path d="M-18 6 Q-30 12 -34 4" fill="none" stroke="#D89A68" strokeLinecap="round" strokeWidth="8" />
          <ellipse cx="4" cy="-3" fill="#BFE3F2" opacity="0.85" rx="18" ry="5.5" />
          <ellipse cx="-2" cy="-5" fill="#FFFFFF" opacity="0.8" rx="10" ry="3" />
        </g>
        {/* neck + head */}
        <rect fill="#B97A4E" height="34" rx="10" width="34" x="-17" y="-372" />
        <ellipse cx="-54" cy="-398" fill="#C98A5A" rx="12" ry="17" />
        <ellipse cx="54" cy="-398" fill="#B97A4E" rx="12" ry="17" />
        <ellipse cx="-54" cy="-398" fill="#A96F42" rx="6" ry="10" />
        <circle cx="0" cy="-402" fill={`url(#by${raw}f)`} r="57" />
        <ellipse cx="-30" cy="-372" fill="#E88A6A" opacity="0.5" rx="15" ry="9" />
        <ellipse cx="36" cy="-372" fill="#E88A6A" opacity="0.45" rx="14" ry="9" />
        {/* eyes with blink, brows, nose, smile */}
        {[-24, 26].map((ex, i) => (
          <g key={i} transform={`translate(${ex} -404) scale(1 ${blink})`}>
            <ellipse cx="0" cy="0" fill="#FFFFFF" rx="11.5" ry="13" />
            <circle cx="2.5" cy="1" fill="#4A2E1A" r="6.4" />
            <circle cx="2.5" cy="1" fill="#140C06" r="3.2" />
            <circle cx="5" cy="-2.5" fill="#FFFFFF" r="2.2" />
          </g>
        ))}
        <path d="M-38 -428 Q-24 -436 -10 -429 M12 -429 Q27 -437 40 -428" fill="none" stroke="#241A12" strokeLinecap="round" strokeWidth="6.5" />
        <path d="M4 -398 Q10 -384 2 -378 Q-3 -375 -8 -378" fill="none" stroke="#9A6238" strokeLinecap="round" strokeWidth="4.6" />
        <path d="M-16 -362 Q4 -348 26 -363" fill="none" stroke="#7A3E22" strokeLinecap="round" strokeWidth="6" />
        <path d="M-8 -356 Q6 -349 18 -357 Q6 -352 -8 -356 Z" fill="#FFFFFF" opacity="0.9" />
        {/* layered hair with strands + highlights */}
        <path d="M-58 -408 Q-64 -472 -6 -478 Q58 -476 58 -410 Q52 -444 30 -438 Q44 -458 18 -452 Q-2 -466 -22 -450 Q-48 -452 -50 -428 Q-56 -420 -58 -408 Z" fill="#1E1A16" />
        <path d="M-58 -408 Q-56 -380 -48 -366 L-40 -404 Q-48 -420 -58 -408 Z" fill="#1E1A16" />
        <path d="M58 -410 Q56 -382 48 -368 L41 -406 Q49 -422 58 -410 Z" fill="#171310" />
        {[-38, -18, 4, 26, 42].map((hx, i) => (
          <path d={`M${hx} -466 Q${hx + 12} -448 ${hx + 4} -434`} fill="none" key={i} opacity="0.75"
            stroke={i % 2 ? '#4A3A2A' : '#5E4A36'} strokeLinecap="round" strokeWidth="4.6" />
        ))}
        <path d="M-44 -458 Q-10 -476 30 -466" fill="none" opacity="0.65" stroke="#7A6248" strokeLinecap="round" strokeWidth="6" />
      </g>
    </g>
  );
};

/** Foreground framing leaves (near layer, soft dark) for depth. */
const ForeLeaves: React.FC<{frame: number; portrait?: boolean}> = ({frame, portrait}) => {
  const sway = Math.sin(frame / 22) * 6;
  const W = portrait ? 375 : 625;
  const cluster = (cx: number, cy: number, flip: number, seed: number) => (
    <g transform={`translate(${cx + sway * flip} ${cy}) scale(${flip} 1)`}>
      {Array.from({length: 12}, (_, i) => {
        const a = -0.4 + i * 0.24;
        const len = 120 + ((i * 47 + seed) % 110);
        return (
          <path d={`M0 0 Q${Math.cos(a) * len * 0.55} ${Math.sin(a) * len * 0.55 - 26} ${Math.cos(a) * len} ${Math.sin(a) * len}`}
            fill="none" key={i} opacity={0.36 + (i % 3) * 0.11} stroke={i % 2 ? '#17382A' : '#1F4A36'}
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


/** Tin-roof village house with lit window. Base at y. */
const TinHouse: React.FC<{x: number; y: number; scale?: number; wall?: string; roof?: string; flip?: boolean}> = ({
  x, y, scale = 1, wall = '#E8DCC2', roof = '#7A8B99', flip,
}) => {
  const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
    <defs>
      <linearGradient id={`th${raw}w`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={mixHex(wall, '#FFFFFF', 0.28)} /><stop offset="0.55" stopColor={wall} />
        <stop offset="1" stopColor={mixHex(wall, '#5E4A30', 0.34)} />
      </linearGradient>
      <linearGradient id={`th${raw}r`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={mixHex(roof, '#FFFFFF', 0.34)} /><stop offset="0.6" stopColor={roof} />
        <stop offset="1" stopColor={mixHex(roof, '#1E2A33', 0.4)} />
      </linearGradient>
      <radialGradient cx="0.5" cy="0.5" id={`th${raw}g`} r="0.5">
        <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.85" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="22" cy="9" fill="#10241E" opacity="0.36" rx="168" ry="18" />
    {/* side wall for 3D depth */}
    <polygon fill={mixHex(wall, '#4A3A26', 0.42)} points="115,-150 152,-126 152,0 115,0" />
    <polygon fill={mixHex(roof, '#16222B', 0.35)} points="0,-238 152,-148 188,-126 36,-216" />
    {/* foundation stones */}
    <rect fill="#6E6258" height="20" width="238" x="-119" y="-18" />
    {Array.from({length: 7}, (_, i) => (
      <ellipse cx={-96 + i * 32} cy="-8" fill={i % 2 ? '#8A7E70' : '#7A6E60'} key={i} rx="15" ry="8" />
    ))}
    <rect fill={`url(#th${raw}w)`} height="150" width="230" x="-115" y="-150" />
    {Array.from({length: 9}, (_, i) => (
      <line key={`v${i}`} opacity="0.3" stroke="#8A7A5C" strokeWidth="3" x1={-104 + i * 26} x2={-104 + i * 26} y1="-150" y2="-18" />
    ))}
    {Array.from({length: 5}, (_, i) => (
      <line key={`h${i}`} opacity="0.22" stroke="#8A7A5C" strokeWidth="3" x1="-115" x2="115" y1={-124 + i * 27} y2={-124 + i * 27} />
    ))}
    <rect fill="rgba(0,0,0,0.16)" height="150" width="42" x="73" y="-150" />
    {/* tin roof: corrugation, ridge cap, rust streaks, eave shadow */}
    <polygon fill={`url(#th${raw}r)`} points="-156,-146 0,-242 156,-146 128,-146 0,-218 -128,-146" />
    {Array.from({length: 13}, (_, i) => (
      <line key={`c${i}`} opacity="0.42" stroke="#42525E" strokeWidth="4"
        x1={-138 + i * 23} x2={-26 + i * 4.4} y1="-148" y2={-222 + Math.abs(i - 6) * 3} />
    ))}
    {[-92, -34, 44, 98].map((rx, i) => (
      <path d={`M${rx} ${-196 + Math.abs(rx) * 0.42} q4 26 -2 44`} fill="none" key={`r${i}`} opacity="0.4"
        stroke="#9A5A34" strokeLinecap="round" strokeWidth="7" />
    ))}
    <rect fill={mixHex(roof, '#FFFFFF', 0.2)} height="13" rx="6" width="76" x="-38" y="-248" />
    <rect fill="rgba(10,20,28,0.34)" height="14" width="238" x="-119" y="-150" />
    {/* door with panels + step */}
    <rect fill="#4A3520" height="110" rx="6" width="62" x="-92" y="-110" />
    <rect fill="#5A4632" height="104" rx="5" width="54" x="-88" y="-106" />
    <rect fill="none" height="40" rx="4" stroke="#3A2A18" strokeWidth="4" width="38" x="-80" y="-98" />
    <rect fill="none" height="40" rx="4" stroke="#3A2A18" strokeWidth="4" width="38" x="-80" y="-50" />
    <circle cx="-42" cy="-56" fill="#E8C86A" r="5.5" />
    <rect fill="#8A7E70" height="11" rx="4" width="78" x="-99" y="-9" />
    {/* lit window: glow, curtains, sill, flower pot */}
    <circle cx="59" cy="-87" fill={`url(#th${raw}g)`} r="86" />
    <rect fill="#FFE9A8" height="64" rx="4" stroke="#4A3520" strokeWidth="7" width="68" x="25" y="-119" />
    <path d="M29 -115 Q44 -104 46 -88 Q44 -70 29 -59 Z" fill="#C43E5E" opacity="0.85" />
    <path d="M89 -115 Q74 -104 72 -88 Q74 -70 89 -59 Z" fill="#C43E5E" opacity="0.85" />
    <line stroke="#4A3520" strokeWidth="5" x1="59" x2="59" y1="-119" y2="-55" />
    <line stroke="#4A3520" strokeWidth="5" x1="25" x2="93" y1="-87" y2="-87" />
    <rect fill="#6B4A2E" height="10" rx="3" width="84" x="17" y="-52" />
    <path d="M38 -52 L46 -30 L72 -30 L80 -52 Z" fill="#B4562E" />
    {[-14, 0, 14].map((dx, i) => (
      <g key={`f${i}`}>
        <path d={`M59 -52 Q${59 + dx} -68 ${59 + dx * 1.5} -76`} fill="none" stroke="#2E7D46" strokeLinecap="round" strokeWidth="4" />
        <circle cx={59 + dx * 1.5} cy="-79" fill={i % 2 ? '#E86A8A' : '#F6C94E'} r="7" />
      </g>
    ))}
    {/* plants at base */}
    {[-128, 128, 104].map((px, i) => (
      <path d={`M${px} 0 Q${px - 12} -30 ${px - 20} -44 M${px} 0 Q${px} -34 ${px + 2} -52 M${px} 0 Q${px + 13} -28 ${px + 22} -40`}
        fill="none" key={`p${i}`} stroke="#2E6B3E" strokeLinecap="round" strokeWidth="5" />
    ))}
  </g>
  );
};

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};

/* ---------- S1: monsoon veranda, boy catching drops, big ? ---------- */
const Scene1: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const qP = prog(frame, START[0] * fps + 46, 26);
  const boyX = portrait ? -320 : -540;
  const boyScale = portrait ? 1.85 : 1.42;
  const feetY = 400;
  const handX = boyX + 190 * boyScale;
  const handY = feetY - 332 * boyScale + Math.sin(frame / 15) * 4 * boyScale;
  const roofY = portrait ? -492 : -424;
  return (
    <>
      <Bg background="linear-gradient(180deg,#33566E 0%,#4E7A96 40%,#7FA8BC 72%,#B9D2DC 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-760 + frame * 0.5} y={-700}><DCloud darkness={0.72} scale={4.25} /></At>
        <At x={180 + frame * 0.4} y={-790}><DCloud darkness={0.6} scale={3.52} /></At>
        <At x={760 + frame * 0.32} y={-660}><DCloud darkness={0.78} scale={3.05} /></At>
        <Svg>
          <path d="M-3000 330 L-2100 90 L-1400 -30 L-700 120 L100 10 L900 130 L1700 20 L3000 120 L3000 1100 L-3000 1100 Z" fill="#41657A" opacity="0.8" />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2300 350 Q-1200 210 -300 320 T 1400 300 T 2300 345 L2300 1100 L-2300 1100 Z" fill="#3E6B58" />
          <DTree scale={1.0} x={portrait ? 520 : 830} y={340} />
          <TinHouse scale={0.95} x={portrait ? 430 : 640} y={348} />
          <Village color="#33566B" opacity={0.8} scale={0.85} x0={-1250} x1={1250} y={322} />
          <Fence color="#5E4630" scale={0.9} x0={portrait ? 60 : 180} x1={portrait ? 640 : 1010} y={392} />
          <Grass color="#2A5A44" frame={frame} h={30} n={30} x0={-980} x1={1020} y={368} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* wet courtyard + puddles */}
          <path d="M-2600 340 Q0 315 2600 340 L2600 1700 L-2600 1700 Z" fill="#5E7A72" />
          <path d="M-2600 430 Q0 400 2600 430 L2600 1700 L-2600 1700 Z" fill="#4C665E" />
          <Puddle frame={frame} r={200} x={-660} y={486} />
          <Puddle frame={frame} r={275} x={90} y={540} />
          <Puddle frame={frame} r={185} x={710} y={482} />
          <Puddle frame={frame} r={350} x={-40} y={648} />
          <SplashField frame={frame} n={26} x0={-980} x1={1020} y={428} />
          <Stones dx={92} dy={26} n={4} x={330} y={560} />
          <Grass color="#33584C" frame={frame} h={38} n={34} x0={-1000} x1={1040} y={452} />
          {/* veranda: back wall, pillars, tin roof, lamp, bucket, floor slab */}
          <g>
            <rect fill="#8A7A62" height="920" width="430" x={boyX - 400} y="-520" />
            {Array.from({length: 12}, (_, i) => (
              <line key={i} opacity="0.35" stroke="#6E5E48" strokeWidth="4" x1={boyX - 400} x2={boyX + 30} y1={-470 + i * 76} y2={-470 + i * 76} />
            ))}
            <rect fill="#FFE9A8" height="150" rx="8" stroke="#4A3520" strokeWidth="10" width="140" x={boyX - 352} y="-212" />
            <path d={`M${boyX - 348} -208 Q${boyX - 314} -164 ${boyX - 318} -108 L${boyX - 348} -70 Z`} fill="#C43E5E" opacity="0.85" />
            <line stroke="#4A3520" strokeWidth="7" x1={boyX - 282} x2={boyX - 282} y1="-212" y2="-62" />
            <circle cx={boyX - 282} cy="-137" fill="#FFE9A8" opacity="0.32" r="120" />
            <rect fill="#6B4A2E" height="940" width="40" x={boyX - 352} y="-520" />
            <rect fill="#8A6238" height="940" width="14" x={boyX - 352} y="-520" />
            <rect fill="#6B4A2E" height="940" width="40" x={boyX + 430} y="-520" />
            <rect fill="#8A6238" height="940" width="14" x={boyX + 430} y="-520" />
            <rect fill="#54381F" height="26" width="52" x={boyX - 358} y="-486" />
            <rect fill="#54381F" height="26" width="52" x={boyX + 424} y="-486" />
            <polygon fill="#5E6E7A" points={`${boyX - 430},${roofY} ${boyX + 520},${roofY} ${boyX + 580},${roofY - 94} ${boyX - 370},${roofY - 94}`} />
            <polygon fill="#42525E" points={`${boyX - 430},${roofY} ${boyX + 520},${roofY} ${boyX + 528},${roofY + 24} ${boyX - 422},${roofY + 24}`} />
            {Array.from({length: 19}, (_, i) => (
              <line key={i} opacity="0.5" stroke="#33424E" strokeWidth="6" x1={boyX - 400 + i * 50} x2={boyX - 358 + i * 50} y1={roofY - 4} y2={roofY - 88} />
            ))}
            {Array.from({length: 9}, (_, i) => (
              <path d={`M${boyX - 320 + i * 104} ${roofY - 28} q5 24 -2 40`} fill="none" key={`rust${i}`} opacity="0.35"
                stroke="#9A5A34" strokeLinecap="round" strokeWidth="8" />
            ))}
            <line stroke="#3A2C1E" strokeWidth="5" x1={boyX + 330} x2={boyX + 330} y1={roofY} y2={roofY + 68} />
            <circle cx={boyX + 330} cy={roofY + 88} fill="#FFE9A8" opacity="0.3" r="58" />
            <path d={`M${boyX + 306} ${roofY + 64} L${boyX + 354} ${roofY + 64} L${boyX + 344} ${roofY + 108} L${boyX + 316} ${roofY + 108} Z`} fill="#2E3A42" />
            <circle cx={boyX + 330} cy={roofY + 90} fill="#FFE9A8" r="17" />
            {/* hanging plant */}
            <line stroke="#3A2C1E" strokeWidth="4" x1={boyX + 448} x2={boyX + 448} y1={roofY} y2={roofY + 62} />
            <path d={`M${boyX + 416} ${roofY + 62} L${boyX + 480} ${roofY + 62} L${boyX + 466} ${roofY + 108} L${boyX + 430} ${roofY + 108} Z`} fill="#B4562E" />
            {[-26, -8, 10, 26].map((dx, i) => (
              <path d={`M${boyX + 448} ${roofY + 64} Q${boyX + 448 + dx} ${roofY + 100} ${boyX + 448 + dx * 1.5} ${roofY + 136}`} fill="none" key={i}
                stroke="#2E7D46" strokeLinecap="round" strokeWidth="6" />
            ))}
            {/* bucket catching drips + wet floor slab */}
            <path d={`M${boyX + 330} 400 L${boyX + 344} 322 L${boyX + 424} 322 L${boyX + 438} 400 Z`} fill="#33566E" />
            <ellipse cx={boyX + 384} cy="324" fill="#9CC8DE" rx="40" ry="9" />
            <rect fill="#7A6E60" height="30" width="980" x={boyX - 420} y="400" />
            {Array.from({length: 10}, (_, i) => (
              <line key={`slab${i}`} opacity="0.4" stroke="#574C40" strokeWidth="4" x1={boyX - 330 + i * 98} x2={boyX - 330 + i * 98} y1="400" y2="430" />
            ))}
            <ellipse cx={boyX + 60} cy="408" fill="#BFE3F2" opacity="0.35" rx="330" ry="13" />
            {/* drips off roof edge */}
            {Array.from({length: 9}, (_, i) => {
              const ph = ((frame * 0.03 + i * 0.17) % 1);
              return <line key={i} opacity={0.85 * (1 - ph)} stroke="#D8F1FC" strokeLinecap="round" strokeWidth="4.4"
                x1={boyX - 330 + i * 104} x2={boyX - 330 + i * 104} y1={roofY + 30 + ph * 720} y2={roofY + 64 + ph * 720} />;
            })}
          </g>
          {/* detailed boy, arm stretched into rain */}
          <g transform={`translate(${boyX} ${feetY}) scale(${boyScale})`}>
            <Boy frame={frame} />
          </g>
          {/* drops landing on palm */}
          {[0, 1, 2].map((k) => {
            const ph = ((frame * 0.028 + k * 0.36) % 1);
            return <Drop key={k} opacity={ph < 0.85 ? 1 : 0} r={14} x={handX - 20 + k * 22} y={handY - 230 + ph * 212} />;
          })}
          <ellipse cx={handX + 8} cy={handY - 6} fill="#BFE3F2" opacity="0.75" rx="40" ry="9" />
        </Svg>
        <Rain count={110} frame={frame} opacity={0.6} x0={portrait ? -700 : -1050} x1={portrait ? 700 : 1050} />
      </Layer>
      {/* big question mark */}
      <Layer z={0}>
      <At x={portrait ? 330 : 430} y={-300}>
        <div style={{
          color: '#F6C94E', fontFamily: font, fontSize: 300, fontWeight: 700, lineHeight: 1,
          opacity: qP, textShadow: '0 10px 34px rgba(0,0,0,0.45), 0 0 60px rgba(246,201,78,0.5)',
          transform: `scale(${0.6 + 0.4 * qP}) rotate(${Math.sin(frame / 14) * 4}deg)`,
        }}>?</div>
      </At>
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S2: rooftop clothesline, vapour off wet clothes ---------- */
const Scene2: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const dryP = prog(frame, START[1] * fps + 40, 70);
  const sway = Math.sin(frame / 17) * 3.2;
  return (
    <>
      <Bg background="linear-gradient(180deg,#1B7FC4 0%,#4DB2E8 42%,#A5DCF6 76%,#EAF8FD 100%)" opacity={opacity} />
      <Layer z={1500}>
        <Sun r={88} x={portrait ? 430 : 700} y={-430} />
        <At x={-820 + frame * 0.45} y={-720}><DCloud scale={1.76} /></At>
        <At x={240 + frame * 0.35} y={-800}><DCloud scale={1.39} /></At>
        <Svg>
          {/* city skyline */}
          {Array.from({length: 14}, (_, i) => {
            const h = 190 + ((i * 137) % 240);
            return (
              <g key={i}>
                <rect fill={i % 2 ? '#6490B0' : '#7AA6C2'} height={h} width="150" x={-1400 + i * 205} y={330 - h} />
                {Array.from({length: 8}, (_, k) => (
                  <rect fill="#DFF2FC" height="20" key={k} opacity="0.75" width="24" x={-1378 + i * 205 + (k % 3) * 44} y={352 - h + Math.floor(k / 3) * 52} />
                ))}
              </g>
            );
          })}
        </Svg>
        <GlidingBirds count={4} frame={frame} startX={-800} y={-380} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* rooftop floor + parapet */}
          <path d="M-2600 330 L2600 330 L2600 1700 L-2600 1700 Z" fill="#B98A68" />
          {Array.from({length: 10}, (_, i) => (
            <line key={i} opacity="0.35" stroke="#8A6248" strokeWidth="5" x1={-1500 + i * 330} x2={-1900 + i * 420} y1="340" y2="760" />
          ))}
          <rect fill="#D8C4AC" height="86" width="5200" x="-2600" y="248" />
          <rect fill="#C4AC8E" height="18" width="5200" x="-2600" y="248" />
          {/* rooftop props: dish, potted plants, bucket, railing, tile sheen */}
          <g transform={`translate(${portrait ? -500 : -880} 248)`}>
            <path d="M0 0 L14 -120" stroke="#5A6B7A" strokeLinecap="round" strokeWidth="12" />
            <path d="M-86 -196 Q0 -118 96 -196 Q40 -236 0 -238 Q-46 -236 -86 -196 Z" fill="#D8E2E8" />
            <path d="M-86 -196 Q0 -118 96 -196" fill="none" stroke="#93A8B4" strokeWidth="7" />
            <line stroke="#5A6B7A" strokeWidth="7" x1="4" x2="52" y1="-196" y2="-238" />
            <circle cx="56" cy="-240" fill="#33566E" r="11" />
          </g>
          {[[-700, 1], [-620, 0.8], [520, 0.95], [610, 0.75]].map(([px, ps], i) => (
            <g key={i} transform={`translate(${portrait ? px * 0.72 : px} 330) scale(${ps})`}>
              <ellipse cx="8" cy="6" fill="#5E4230" opacity="0.35" rx="52" ry="10" />
              <path d="M-40 -64 L40 -64 L30 0 L-30 0 Z" fill="#B4562E" />
              <rect fill="#9A4622" height="14" rx="4" width="88" x="-44" y="-72" />
              {[-30, -12, 6, 24].map((dx, k) => (
                <path d={`M0 -70 Q${dx} -118 ${dx * 1.7} ${-142 - (k % 2) * 22}`} fill="none" key={k}
                  stroke={k % 2 ? '#2E7D46' : '#3E9A56'} strokeLinecap="round" strokeWidth="9" />
              ))}
              <circle cx="-26" cy="-128" fill="#E86A8A" r="10" /><circle cx="30" cy="-140" fill="#F6C94E" r="9" />
            </g>
          ))}
          <g transform={`translate(${portrait ? 300 : 470} 330)`}>
            <path d="M-42 0 L-34 -76 L34 -76 L42 0 Z" fill="#2E8FD6" />
            <ellipse cx="0" cy="-76" fill="#BFE3F2" rx="34" ry="8" />
            <path d="M-34 -76 Q0 -118 34 -76" fill="none" stroke="#5A6B7A" strokeWidth="6" />
          </g>
          {Array.from({length: 12}, (_, i) => (
            <line key={`tile${i}`} opacity="0.28" stroke="#8A6248" strokeWidth="4" x1={-1500 + i * 270} x2={1500} y1={368 + i * 34} y2={368 + i * 34} />
          ))}
          {/* water tank + pipes */}
          <g transform={`translate(${portrait ? 470 : 760} 330)`}>
            <rect fill="#33566E" height="230" rx="16" width="210" x="-105" y="-250" />
            <ellipse cx="0" cy="-250" fill="#46687F" rx="105" ry="24" />
            <rect fill="#E8A33D" height="34" width="210" x="-105" y="-196" />
            <path d="M-105 -60 L-190 -60 L-190 0" fill="none" stroke="#5A6B7A" strokeWidth="16" />
          </g>
          {/* clothesline poles + lines */}
          <rect fill="#5A4632" height="470" width="16" x={portrait ? -560 : -820} y="-140" />
          <rect fill="#5A4632" height="470" width="16" x={portrait ? 430 : 620} y="-140" />
          <path d={`M${portrait ? -552 : -812} -128 Q0 ${-96 + sway} ${portrait ? 438 : 628} -128`} fill="none" stroke="#3A3A42" strokeWidth="5" />
          <path d={`M${portrait ? -552 : -812} -52 Q0 ${-24 + sway} ${portrait ? 438 : 628} -52`} fill="none" stroke="#3A3A42" strokeWidth="4" opacity="0.7" />
        </Svg>
        {/* clothes: saree, shirt, pants, towel — sway + lighten as they dry */}
        <Svg>
          <g transform={`translate(${portrait ? -430 : -640} -118) rotate(${sway})`}>
            <path d="M-95 0 L95 0 L82 300 Q0 326 -82 300 Z" fill="#C43E5E" />
            <path d="M-95 0 L95 0 L90 74 Q0 96 -90 74 Z" fill="#E86A8A" />
            {Array.from({length: 5}, (_, i) => (
              <circle cx={-60 + i * 30} cy={140 + (i % 2) * 60} fill="#F6C94E" key={i} opacity="0.85" r="11" />
            ))}
            <path d="M-82 300 Q0 326 82 300 L80 268 Q0 292 -80 268 Z" fill="#8E2A44" />
            {[-58, -24, 12, 48].map((fx, i) => (
              <path d={`M${fx} 8 Q${fx + (i % 2 ? 9 : -9)} 150 ${fx} 292`} fill="none" key={i} opacity="0.35" stroke="#7A2438" strokeLinecap="round" strokeWidth="6" />
            ))}
            <rect fill="#3A3A42" height="26" width="12" x="-78" y="-16" /><rect fill="#3A3A42" height="26" width="12" x="66" y="-16" />
          </g>
          <g transform={`translate(${portrait ? -140 : -300} -108) rotate(${-sway * 0.8})`}>
            <path d="M-70 0 L-128 58 L-84 104 L-66 78 L-66 238 L66 238 L66 78 L84 104 L128 58 L70 0 Q0 34 -70 0 Z" fill="#2E8FD6" />
            <path d="M-66 150 L66 150 L66 238 L-66 238 Z" fill="#1B6FC4" opacity="0.55" />
            {[-40, -8, 26].map((fx, i) => (
              <path d={`M${fx} 22 Q${fx + (i % 2 ? 8 : -8)} 130 ${fx} 230`} fill="none" key={i} opacity="0.35" stroke="#144E86" strokeLinecap="round" strokeWidth="6" />
            ))}
            <rect fill="#3A3A42" height="26" width="12" x="-52" y="-16" /><rect fill="#3A3A42" height="26" width="12" x="40" y="-16" />
          </g>
          <g transform={`translate(${portrait ? 130 : 60} -104) rotate(${sway * 0.7})`}>
            <path d="M-72 0 L72 0 L62 300 L16 300 L0 120 L-16 300 L-62 300 Z" fill="#3E5E4A" />
            <rect fill="#2E4638" height="30" width="144" x="-72" y="0" />
            <path d="M-38 36 Q-34 170 -40 292 M38 36 Q34 170 40 292" fill="none" opacity="0.4" stroke="#22382A" strokeLinecap="round" strokeWidth="6" />
            <rect fill="#3A3A42" height="26" width="12" x="-56" y="-16" /><rect fill="#3A3A42" height="26" width="12" x="44" y="-16" />
          </g>
          <g transform={`translate(${portrait ? 360 : 400} -110) rotate(${-sway})`}>
            <rect fill="#F2E4C4" height="210" rx="8" width="150" x="-75" y="0" />
            {[0, 1, 2, 3].map((i) => (
              <rect fill={i % 2 ? '#E86A8A' : '#4DB2E8'} height="22" key={i} width="150" x="-75" y={26 + i * 46} />
            ))}
            <rect fill="#3A3A42" height="26" width="12" x="-58" y="-16" /><rect fill="#3A3A42" height="26" width="12" x="46" y="-16" />
          </g>
          {/* wet sheen fading as clothes dry */}
          <ellipse cx={portrait ? -80 : -140} cy="336" fill="#5E4230" opacity="0.3" rx="620" ry="20" />
          <ellipse cx={portrait ? -80 : -140} cy="330" fill="#7FB6D9" opacity={0.5 * (1 - dryP)} rx="560" ry="30" />
        </Svg>
        <Vapor frame={frame} height={330} opacity={0.55 + dryP * 0.45} xs={portrait ? [-430, -140, 130, 360] : [-640, -300, 60, 400]} y={-140} />
        <FlowDots
          active={dryP} count={7} ctrl={{x: portrait ? -60 : -120, y: -430}} fps={fps} frame={frame}
          from={{x: portrait ? -200 : -320, y: -150}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #BFE3F2 70%)', borderRadius: '50%', boxShadow: '0 0 14px rgba(255,255,255,.9)', height: 16, width: 16}} />}
          to={{x: portrait ? 240 : 420, y: -520}} travelSeconds={2.0}
        />
        <ContactShadow opacity={0.3} width={900} x={portrait ? -60 : -140} y={338} />
        {portrait ? (
          <Svg>
            {/* foreground laundry basket + big plant fill portrait floor band */}
            <g transform="translate(-405 695)">
              <ellipse cx="14" cy="10" fill="#5E4230" opacity="0.35" rx="150" ry="20" />
              <path d="M-128 -150 L128 -150 L102 0 L-102 0 Z" fill="#A87E4E" />
              {[-84, -42, 0, 42, 84].map((bx, i) => (
                <line key={i} opacity="0.5" stroke="#7A5A34" strokeWidth="7" x1={bx} x2={bx * 0.8} y1="-146" y2="-6" />
              ))}
              <path d="M-128 -104 L118 -104 M-116 -54 L110 -54" opacity="0.5" stroke="#7A5A34" strokeWidth="7" />
              <ellipse cx="-52" cy="-158" fill="#E86A8A" rx="62" ry="30" />
              <ellipse cx="34" cy="-166" fill="#4DB2E8" rx="70" ry="34" />
              <ellipse cx="86" cy="-150" fill="#F2E4C4" rx="48" ry="26" />
            </g>
            <g transform="translate(470 780) scale(1.7)">
              <ellipse cx="10" cy="8" fill="#5E4230" opacity="0.35" rx="66" ry="13" />
              <path d="M-46 -78 L46 -78 L36 0 L-36 0 Z" fill="#B4562E" />
              <rect fill="#9A4622" height="16" rx="5" width="100" x="-50" y="-88" />
              {[-36, -14, 8, 30].map((dx, k) => (
                <path d={`M0 -86 Q${dx} -150 ${dx * 1.8} ${-186 - (k % 2) * 30}`} fill="none" key={k}
                  stroke={k % 2 ? '#2E7D46' : '#3E9A56'} strokeLinecap="round" strokeWidth="11" />
              ))}
              <circle cx="-40" cy="-168" fill="#E86A8A" r="13" /><circle cx="44" cy="-188" fill="#F6C94E" r="12" />
            </g>
          </Svg>
        ) : null}
      </Layer>
      <Callout anchor={{x: portrait ? -140 : -300, y: 60, z: 0}} color="#F6C94E" dx={portrait ? -24 : -160} dy={-330} fontFamily={font} progress={window01(frame, START[1] * fps + 66, START[2] * fps + 4, 22, 14)}>
        পানি বাষ্প হয়ে ওঠে
      </Callout>
    </>
  );
};

/* ---------- S3: midday river, vapour rising off water ---------- */
const Scene3: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const vapP = prog(frame, START[2] * fps + 30, 60);
  return (
    <>
      <Bg background="linear-gradient(180deg,#0E6FB8 0%,#3FA9E0 40%,#9AD6F7 74%,#E2F4FC 100%)" opacity={opacity} />
      <Layer z={1500}>
        <Sun r={100} x={portrait ? -420 : -680} y={-420} />
        <At x={-300 + frame * 0.4} y={-740}><DCloud scale={1.67} /></At>
        <At x={620 + frame * 0.32} y={-680}><DCloud scale={1.39} /></At>
        <Svg>
          <path d="M-3000 300 L-2200 30 L-1600 -110 L-950 80 L-300 -60 L450 90 L1150 -80 L1850 60 L3000 -20 L3000 1000 L-3000 1000 Z" fill="#6FA3C4" opacity="0.8" />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <defs><SvgLit base="#4A8972" id="pc3-hill" /></defs>
          <path d="M-2300 340 Q-1300 150 -400 300 T 1300 275 T 2300 330 L2300 1000 L-2300 1000 Z" fill="url(#pc3-hill)" />
          <DTree scale={0.95} x={portrait ? -520 : -840} y={325} />
          <DTree flip scale={0.9} x={portrait ? 540 : 870} y={320} />
          <TinHouse scale={0.8} x={portrait ? 400 : 660} y={330} />
          <Village color="#4A7A94" opacity={0.75} scale={0.8} x0={-1200} x1={500} y={318} />
          <Fence color="#5E7A52" scale={0.8} x0={portrait ? -620 : -1020} x1={portrait ? -180 : -420} y={352} />
          <Grass color="#2E6B4A" frame={frame} h={30} n={28} x0={-1000} x1={1040} y={336} />
        </Svg>
        <GlidingBirds count={4} frame={frame} startX={-750} y={-360} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* river */}
          <defs>
            <linearGradient id="pc3-river" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5FC4EE" /><stop offset="0.45" stopColor="#2E8FD6" /><stop offset="1" stopColor="#155E96" />
            </linearGradient>
          </defs>
          <path d="M-2600 330 Q0 300 2600 330 L2600 1700 L-2600 1700 Z" fill="url(#pc3-river)" />
          {/* sun glitter */}
          {Array.from({length: 30}, (_, i) => (
            <rect fill="#FFF2C4" height="6" key={i} opacity={0.3 + ((i + Math.floor(frame / 9)) % 3) * 0.22} rx="3"
              width={46 + (i % 4) * 26} x={-880 + ((i * 263) % 1760)} y={352 + ((i * 71) % 300)} />
          ))}
          {/* gentle wave lines */}
          {[0, 1, 2, 3].map((r) => (
            <path d={`M-1200 ${400 + r * 78} Q-600 ${382 + r * 78 + Math.sin((frame + r * 20) / 15) * 7} 0 ${400 + r * 78} T 1200 ${400 + r * 78}`}
              fill="none" key={r} opacity="0.4" stroke="#D8F1FC" strokeWidth="5" />
          ))}
          {/* boat with boatman */}
          <g transform={`translate(${portrait ? 190 : 300} ${400 + Math.sin(frame / 18) * 6}) scale(1.3)`}>
            <path d="M-170 0 Q0 44 170 0 L128 52 Q0 82 -128 52 Z" fill="#6B4A2E" />
            <path d="M-170 0 Q0 44 170 0 L158 18 Q0 58 -158 18 Z" fill="#8A6238" />
            {[-120, -70, -20, 30, 80].map((px, i) => (
              <line key={i} opacity="0.45" stroke="#4A3220" strokeWidth="4" x1={px} x2={px + 14} y1="10" y2="46" />
            ))}
            <path d="M96 -6 L132 -6 L126 22 L102 22 Z" fill="#A87E4E" />
            <path d="M100 4 L128 4 M102 14 L126 14" stroke="#7A5A34" strokeWidth="3.4" />
            <circle cx="-30" cy="-58" fill="#C98A5A" r="24" />
            <circle cx="-38" cy="-56" fill="#1E1A16" r="3.4" /><circle cx="-20" cy="-56" fill="#1E1A16" r="3.4" />
            <path d="M-38 -44 Q-29 -38 -20 -44" fill="none" stroke="#7A4A2E" strokeLinecap="round" strokeWidth="3.4" />
            <ellipse cx="-44" cy="-47" fill="#E88A6A" opacity="0.55" rx="7" ry="4.4" />
            <path d="M-58 -66 Q-30 -92 -2 -66 L4 -58 L-64 -58 Z" fill="#E8DCC2" />
            <path d="M-52 -34 Q-30 -46 -8 -34 L-2 8 L-58 8 Z" fill="#3E7D5B" />
            <path d={`M-8 -28 Q44 -18 74 ${-44 + Math.sin(frame / 13) * 14}`} fill="none" stroke="#B97A4E" strokeLinecap="round" strokeWidth="15" />
            <line stroke="#5A4632" strokeLinecap="round" strokeWidth="9" x1="74" x2="128" y1={-44 + Math.sin(frame / 13) * 14} y2={44 + Math.sin(frame / 13) * 8} />
            <ellipse cx="132" cy="52" fill="none" opacity="0.6" rx={26 + Math.sin(frame / 13) * 8} ry="8" stroke="#D8F1FC" strokeWidth="4" />
          </g>
          {/* lily pads + flowers */}
          {[[-560, 448], [-330, 492], [640, 466], [820, 428], [-760, 500]].map(([lx, ly], i) => (
            <g key={i}>
              <ellipse cx={lx} cy={ly + 6} fill="#0E3A5E" opacity="0.35" rx="58" ry="13" />
              <path d={`M${lx} ${ly} L${lx + 54} ${ly - 8} A56 15 0 1 0 ${lx + 54} ${ly + 10} Z`} fill="#2E8A56" />
              <path d={`M${lx} ${ly} L${lx + 54} ${ly - 8} A56 15 0 1 0 ${lx + 54} ${ly + 10} Z`} fill="none" opacity="0.4" stroke="#1E5E3A" strokeWidth="3" />
              {i % 2 === 0 ? (
                <g transform={`translate(${lx - 16} ${ly - 8})`}>
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse cx={Math.cos(a * 0.01745) * 11} cy={Math.sin(a * 0.01745) * 6} fill="#F2A0C4" key={a} rx="11" ry="7"
                      transform={`rotate(${a} ${Math.cos(a * 0.01745) * 11} ${Math.sin(a * 0.01745) * 6})`} />
                  ))}
                  <circle cx="0" cy="0" fill="#F6C94E" r="6" />
                </g>
              ) : null}
            </g>
          ))}
          {/* cattails */}
          {Array.from({length: 9}, (_, i) => (
            <g key={`cat${i}`}>
              <path d={`M${760 + i * 34} 486 Q${766 + i * 34 + Math.sin((frame + i * 11) / 16) * 6} 420 ${772 + i * 34} ${384 + (i % 3) * 14}`}
                fill="none" stroke="#2E6B4A" strokeLinecap="round" strokeWidth="5" />
              <rect fill="#6B4A2E" height="42" rx="9" width="15" x={764 + i * 34} y={368 + (i % 3) * 14} />
            </g>
          ))}
          {/* reeds */}
          {Array.from({length: 16}, (_, i) => (
            <path d={`M${-920 + i * 46} 470 Q${-914 + i * 46 + Math.sin((frame + i * 9) / 17) * 7} 410 ${-906 + i * 46} ${368 + (i % 3) * 16}`}
              fill="none" key={i} opacity="0.9" stroke="#2E6B4A" strokeLinecap="round" strokeWidth="5" />
          ))}
        </Svg>
        <Vapor frame={frame} height={380} opacity={0.35 + vapP * 0.65} xs={portrait ? [-460, -230, 0, 230, 460] : [-720, -420, -120, 180, 480, 740]} y={320} />
        <FlowDots
          active={vapP} count={8} ctrl={{x: -80, y: -160}} fps={fps} frame={frame}
          from={{x: portrait ? -380 : -560, y: 300}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #BFE3F2 70%)', borderRadius: '50%', boxShadow: '0 0 14px rgba(255,255,255,.9)', height: 16, width: 16}} />}
          to={{x: portrait ? 200 : 340, y: -430}} travelSeconds={2.2}
        />
        <FlowDots
          active={vapP} count={8} ctrl={{x: 320, y: -120}} fps={fps} frame={frame + 16}
          from={{x: portrait ? 340 : 560, y: 300}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #BFE3F2 70%)', borderRadius: '50%', boxShadow: '0 0 14px rgba(255,255,255,.9)', height: 16, width: 16}} />}
          to={{x: portrait ? 420 : 680, y: -470}} travelSeconds={2.2}
        />
      </Layer>
      <Callout anchor={{x: 60, y: 120, z: 0}} color="#8FD4FF" dx={portrait ? -190 : -170} dy={-310} fontFamily={font} progress={window01(frame, START[2] * fps + 70, START[3] * fps + 4, 22, 14)}>
        নদী-সাগরের পানিও বাষ্প হয়
      </Callout>
    </>
  );
};

/* ---------- S4: inside the sky, vapour condenses into droplets/cloud ---------- */
const Scene4: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const formP = prog(frame, START[3] * fps + 36, 66);
  const cloudScale = 0.55 + formP * 0.95;
  return (
    <>
      <Bg background="linear-gradient(180deg,#0A3D7A 0%,#1B6FC4 38%,#5FB4E8 72%,#CDEAFB 100%)" opacity={opacity} />
      <Layer z={1600}>
        {Array.from({length: 34}, (_, i) => (
          <At key={i} x={-1150 + ((i * 431) % 2300)} y={-780 + ((i * 167) % 300)}>
            <div style={{background: '#FFFFFF', borderRadius: '50%', height: 4, opacity: 0.3 + (i % 3) * 0.2, width: 4}} />
          </At>
        ))}
        <Svg>
          <path d="M-2200 -420 Q0 -540 2200 -420 L2200 -320 Q0 -430 -2200 -320 Z" fill="#9AD6F7" opacity="0.16" />
          <path d="M-2200 -260 Q0 -370 2200 -260 L2200 -130 Q0 -230 -2200 -130 Z" fill="#C4EAFB" opacity="0.18" />
          {/* far earth far below */}
          <path d="M-2800 820 Q0 430 2800 820 L2800 2700 L-2800 2700 Z" fill="#2E7D5B" opacity="0.85" />
          <path d="M-2800 820 Q0 430 2800 820" fill="none" opacity="0.8" stroke="#BDE7F7" strokeWidth="9" />
          <ellipse cx="-650" cy="660" fill="#3FAE7A" opacity="0.7" rx="460" ry="66" />
          <ellipse cx="700" cy="690" fill="#35785A" opacity="0.7" rx="540" ry="74" />
          <path d="M-900 760 Q-200 640 500 720 T 1500 700" fill="none" opacity="0.8" stroke="#5FC4EE" strokeWidth="26" />
        </Svg>
        <At x={-880 + frame * 0.4} y={-240}><DCloud scale={1.29} /></At>
        <At x={780 + frame * 0.34} y={-320}><DCloud scale={1.15} /></At>
        <Svg>
          {/* patchwork fields + river on the earth far below, behind cloud sea */}
          {[['#3E8A5E', -1400, 712, 760], ['#57A86E', -600, 728, 700], ['#2E7D52', 140, 716, 760], ['#6EB87E', 940, 732, 700]].map(([fc, fx, fy, fw], i) => (
            <rect fill={fc as string} height="240" key={i} opacity="0.75" width={fw as number} x={fx as number} y={fy as number} />
          ))}
          <path d="M-1500 812 Q-500 758 300 802 T 1500 794" fill="none" opacity="0.75" stroke="#5FC4EE" strokeLinecap="round" strokeWidth="22" />
        </Svg>
        <At x={-760 + frame * 0.3} y={620}><DCloud scale={1.9} /></At>
        <At x={60 + frame * 0.24} y={700}><DCloud scale={2.2} /></At>
        <At x={840 + frame * 0.28} y={620}><DCloud scale={1.8} /></At>

      </Layer>
      <Layer blur z={0}>
        <Svg>
          {[-520, -180, 180, 520].map((lx, i) => (
            <polygon fill="#FFF6D8" key={i} opacity={0.07 + (i % 2) * 0.035}
              points={`${lx - 60},-640 ${lx + 60},-640 ${lx + 230},360 ${lx - 230},360`} />
          ))}
        </Svg>
        {/* vapour wisps streaming up into the forming cloud */}
        <Vapor frame={frame} height={420} opacity={0.85 * (1 - formP * 0.45)} xs={portrait ? [-330, -110, 110, 330] : [-480, -240, 0, 240, 480]} y={330} />
        <Svg>
          {/* droplets condensing: grow + drift together */}
          {Array.from({length: 26}, (_, i) => {
            const ang = i * 2.4;
            const spread = (1 - formP * 0.72) * (300 + (i % 5) * 62);
            const x = Math.cos(ang) * spread * 1.25 + Math.sin((frame + i * 29) / 24) * 12;
            const y = -190 + Math.sin(ang) * spread * 0.52 + Math.cos((frame + i * 19) / 28) * 9;
            const r = (7 + (i % 4) * 4) * (0.55 + formP * 0.9);
            return <Drop key={i} opacity={0.35 + formP * 0.65} r={r} x={x} y={y} />;
          })}
          {/* cold sparkles */}
          {Array.from({length: 18}, (_, i) => {
            const tw = 0.35 + 0.65 * Math.abs(Math.sin((frame + i * 23) / 15));
            const x = -760 + ((i * 337) % 1520);
            const y = -520 + ((i * 191) % 480);
            return (
              <g key={i} opacity={tw * (0.4 + formP * 0.6)} stroke="#EAF6FC" strokeLinecap="round" strokeWidth="4">
                <line x1={x - 13} x2={x + 13} y1={y} y2={y} />
                <line x1={x} x2={x} y1={y - 13} y2={y + 13} />
              </g>
            );
          })}
        </Svg>
        {/* the cloud being born */}
        <At x={Math.sin(frame / 30) * 18} y={-210}>
          <div style={{opacity: 0.25 + formP * 0.75, transform: `scale(${cloudScale})`}}>
            <DCloud scale={1.35} />
          </div>
        </At>
        <FlowDots
          active={formP} count={7} ctrl={{x: -300, y: 60}} fps={fps} frame={frame}
          from={{x: portrait ? -420 : -620, y: 320}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #8FD4FF 70%)', borderRadius: '50%', boxShadow: '0 0 15px rgba(143,212,255,.95)', height: 16, width: 16}} />}
          to={{x: -120, y: -170}} travelSeconds={1.9}
        />
      </Layer>
      <Callout anchor={{x: 0, y: -210, z: 0}} color="#8FD4FF" dx={portrait ? -170 : -430} dy={-250} fontFamily={font} progress={window01(frame, START[3] * fps + 72, START[4] * fps + 4, 22, 14)}>
        ঠান্ডায় ফোঁটা জমে মেঘ
      </Callout>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S5: black cloud over village, heavy rain (split shot) ---------- */
const Scene5: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const heavyP = prog(frame, START[4] * fps + 34, 50);
  const flash = Math.max(0, 1 - Math.abs(p - 0.58) * 22) * 0.5;
  const shot2 = prog(frame, START[4] * fps + 74, 30);
  return (
    <div style={{inset: 0, position: 'absolute', transform: `scale(${1 + shot2 * 0.16}) translateY(${shot2 * 26}px)`, transformOrigin: '50% 62%'}}>
      <Bg background="linear-gradient(180deg,#26343F 0%,#3D5468 42%,#637E92 74%,#93ACBC 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-720 + frame * 0.55} y={-720}><DCloud darkness={0.92} scale={5.0} /></At>
        <At x={220 + frame * 0.46} y={-800}><DCloud darkness={0.85} scale={4.25} /></At>
        <At x={820 + frame * 0.38} y={-690}><DCloud darkness={0.95} scale={3.61} /></At>
        <Svg>
          {/* lightning bolt at flash moment */}
          <polygon fill="#FFE98A" opacity={flash * 1.6} points="330,-560 250,-300 318,-300 210,-40 430,-330 352,-330 440,-560" />
          <path d="M-3000 330 L-2100 110 L-1300 0 L-500 130 L400 30 L1200 140 L2100 40 L3000 130 L3000 1000 L-3000 1000 Z" fill="#33485A" opacity="0.85" />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2300 350 Q-1200 230 -300 330 T 1400 315 T 2300 350 L2300 1000 L-2300 1000 Z" fill="#33523F" />
          <DTree scale={1.0} x={portrait ? -540 : -870} y={340} />
          <DTree flip scale={0.92} x={portrait ? 560 : 900} y={338} />
          <Village color="#2A4252" opacity={0.85} scale={0.85} x0={-1250} x1={1250} y={338} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <path d="M-2600 345 Q0 320 2600 345 L2600 1700 L-2600 1700 Z" fill="#47634E" />
          <path d="M-2600 460 Q0 430 2600 460 L2600 1700 L-2600 1700 Z" fill="#3A5540" />
          {/* village houses with rain bouncing off tin roofs */}
          <TinHouse roof="#647684" scale={1.15} wall="#E2D2B2" x={portrait ? -330 : -560} y={400} />
          <TinHouse flip roof="#75879A" scale={1.3} wall="#EFE0C2" x={portrait ? 280 : 420} y={420} />
          <TinHouse roof="#5A6B7A" scale={0.9} wall="#D8C8A8" x={portrait ? 40 : -40} y={372} />
          {/* roof splash sparkles */}
          {Array.from({length: 26}, (_, i) => {
            const ph = ((frame * 0.045 + i * 0.13) % 1);
            const hx = (portrait ? -330 : -560) + ((i * 97) % 300) - 150 + (i > 16 ? (portrait ? 610 : 980) : 0);
            const hy = (i > 16 ? 150 : 132) + Math.abs(((i * 97) % 300) - 150) * 0.36;
            return (
              <g key={i} opacity={(1 - ph) * (0.22 + heavyP * 0.4)} stroke="#EAF6FC" strokeLinecap="round" strokeWidth="2.8">
                <line x1={hx} x2={hx - 9} y1={hy} y2={hy - 13 - ph * 9} />
                <line x1={hx} x2={hx + 9} y1={hy} y2={hy - 13 - ph * 9} />
              </g>
            );
          })}
          {/* flooded path + big puddles */}
          <path d="M-260 700 Q0 470 300 700 L520 900 L-520 900 Z" fill="#6E8A94" opacity="0.85" />
          <Puddle frame={frame} r={225} warm x={-660} y={536} />
          <Puddle frame={frame} r={255} warm x={580} y={556} />
          <Puddle frame={frame} r={315} x={-40} y={662} />
          <SplashField frame={frame} n={30} x0={-1020} x1={1060} y={452} />
          <Fence color="#4A3A28" scale={0.95} x0={portrait ? -640 : -1040} x1={portrait ? -420 : -830} y={478} />
          <Fence color="#4A3A28" scale={0.95} x0={portrait ? 430 : 840} x1={portrait ? 650 : 1060} y={478} />
          <Grass color="#2A4A38" frame={frame} h={36} n={36} x0={-1040} x1={1080} y={462} />
          <Stones dx={88} dy={28} n={4} x={-140} y={560} />
          {/* heavy drops falling from cloud base */}
          {Array.from({length: 12}, (_, i) => {
            const ph = ((frame * 0.02 + i * 0.19) % 1);
            return <Drop key={i} opacity={heavyP * (1 - ph * 0.4)} r={15 + (i % 3) * 5} x={-820 + i * 150} y={-430 + ph * 560} />;
          })}
        </Svg>
        <Rain count={150} frame={frame} opacity={0.5 + heavyP * 0.35} slant={44} x0={portrait ? -720 : -1080} x1={portrait ? 720 : 1080} y1={480} />
      </Layer>
      {flash > 0.02 ? <div style={{background: '#FFF6D8', inset: 0, opacity: flash, position: 'absolute'}} /> : null}
      <Callout anchor={{x: portrait ? 280 : 420, y: 90, z: 0}} color="#F6C94E" dx={portrait ? -300 : -240} dy={-300} fontFamily={font} progress={window01(frame, START[4] * fps + 80, START[5] * fps + 4, 22, 14)}>
        ভারী ফোঁটা ঝরে পড়ে
      </Callout>
    </div>
  );
};

/* ---------- S6: field + river, water soaking in and flowing back ---------- */
const Scene6: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const flowP = prog(frame, START[5] * fps + 26, 64);
  return (
    <>
      <Bg background="linear-gradient(180deg,#2E7AB8 0%,#63B4E4 42%,#B4E0F4 78%,#EAF8FD 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-780 + frame * 0.42} y={-700}><DCloud darkness={0.35} scale={1.85} /></At>
        <At x={420 + frame * 0.34} y={-780}><DCloud darkness={0.25} scale={1.48} /></At>
        <Sun r={76} x={portrait ? 460 : 760} y={-400} />
        <Svg>
          <path d="M-3000 320 L-2100 80 L-1400 -40 L-650 110 L150 0 L950 120 L1750 10 L3000 110 L3000 1000 L-3000 1000 Z" fill="#6FA3C4" opacity="0.75" />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <defs><SvgLit base="#52936B" id="pc6-hill" /></defs>
          <path d="M-2300 345 Q-1300 190 -400 320 T 1300 300 T 2300 340 L2300 1000 L-2300 1000 Z" fill="url(#pc6-hill)" />
          <DTree scale={0.95} x={portrait ? -530 : -850} y={335} />
          <TinHouse scale={0.85} x={portrait ? -380 : -620} y={345} />
          <Village color="#6E97A8" opacity={0.5} scale={0.8} x0={-300} x1={1250} y={330} />
          <Grass color="#3E7D4A" frame={frame} h={28} n={26} x0={-1000} x1={1040} y={342} />
        </Svg>
        <GlidingBirds count={3} frame={frame} startX={-700} y={-340} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* green field with crop rows */}
          <path d="M-2600 278 Q0 255 2600 278 L2600 1700 L-2600 1700 Z" fill="#5FA84E" />
          {Array.from({length: 15}, (_, i) => (
            <path d={`M${-1050 + i * 150} 290 Q${-1150 + i * 165} 460 ${-1280 + i * 185} 720`} fill="none" key={i} opacity="0.4" stroke="#3E7D34" strokeWidth="9" />
          ))}
          {Array.from({length: 44}, (_, i) => (
            <circle cx={-920 + ((i * 211) % 1500)} cy={306 + ((i * 83) % 200)} fill={i % 3 ? '#FFE98A' : '#FFFFFF'} key={i} opacity="0.9" r={4 + (i % 3)} />
          ))}
          {/* fence, haystack, scarecrow */}
          <Fence color="#7A5A38" scale={0.9} x0={portrait ? -640 : -1040} x1={portrait ? -360 : -700} y={404} />
          <g transform={`translate(${portrait ? 300 : 190} 350) scale(0.82)`}>
            <ellipse cx="16" cy="6" fill="#2E4A28" opacity="0.35" rx="96" ry="15" />
            <path d="M-84 0 Q-70 -118 0 -132 Q70 -118 84 0 Z" fill="#D8A84E" />
            {[-56, -28, 0, 28, 56].map((hx, i) => (
              <path d={`M${hx} -4 Q${hx * 0.8} -70 ${hx * 0.4} -122`} fill="none" key={i} opacity="0.55"
                stroke="#A87E34" strokeLinecap="round" strokeWidth="5" />
            ))}
            <path d="M-84 -34 Q0 -52 84 -34" fill="none" opacity="0.5" stroke="#A87E34" strokeWidth="6" />
          </g>
          <g transform={`translate(${portrait ? -450 : -715} 404)`}>
            <ellipse cx="10" cy="6" fill="#2E4A28" opacity="0.35" rx="62" ry="11" />
            <rect fill="#6B4A2E" height="196" width="13" x="-6" y="-196" />
            <line stroke="#6B4A2E" strokeLinecap="round" strokeWidth="11" x1="-78" x2="78" y1="-158" y2="-146" />
            <path d="M-34 -196 L34 -196 L44 -104 L-44 -104 Z" fill="#C43E5E" />
            <path d="M-34 -196 L34 -196 L38 -158 L-38 -158 Z" fill="#E86A8A" />
            {[-70, -52, 52, 70].map((hx, i) => (
              <path d={`M${hx} ${-154 + Math.abs(hx) * 0.08} q${hx > 0 ? 14 : -14} 16 ${hx > 0 ? 20 : -20} 34`} fill="none" key={i}
                stroke="#E8C86A" strokeLinecap="round" strokeWidth="6" />
            ))}
            <circle cx="0" cy="-222" fill="#E8DCC2" r="27" />
            <circle cx="-10" cy="-226" fill="#3A2C1E" r="3.6" /><circle cx="10" cy="-226" fill="#3A2C1E" r="3.6" />
            <path d="M-11 -211 Q0 -204 11 -211" fill="none" stroke="#3A2C1E" strokeLinecap="round" strokeWidth="3.6" />
            <ellipse cx="0" cy="-244" fill="#D8A84E" rx="46" ry="11" />
            <path d="M-26 -244 Q0 -282 26 -244 Z" fill="#E8BC5E" />
          </g>
          {/* stream channels running to the river (right) */}
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <path d={`M${portrait ? -560 : -900} ${336 + r * 52} Q-200 ${314 + r * 48} ${portrait ? 330 : 560} ${348 + r * 46}`}
                fill="none" opacity="0.85" stroke="#3FA9E0" strokeLinecap="round" strokeWidth={17 - r * 3} />
              <path d={`M${portrait ? -560 : -900} ${336 + r * 52} Q-200 ${314 + r * 48} ${portrait ? 330 : 560} ${348 + r * 46}`}
                fill="none" opacity={flowP} stroke="#D8F1FC" strokeDasharray="26 30" strokeDashoffset={-frame * 4.5} strokeLinecap="round" strokeWidth="6" />
            </g>
          ))}
          {/* river on the right flowing away */}
          <path d={`M${portrait ? 330 : 560} 278 Q${portrait ? 560 : 900} 330 ${portrait ? 700 : 1150} 430 L${portrait ? 700 : 1150} 900 L${portrait ? 260 : 430} 900 Q${portrait ? 300 : 500} 510 ${portrait ? 330 : 560} 278 Z`} fill="#2E8FD6" />
          {[0, 1, 2, 3].map((r) => (
            <path d={`M${(portrait ? 400 : 640) + r * 90} 380 Q${(portrait ? 470 : 740) + r * 90} 560 ${(portrait ? 430 : 680) + r * 96} 820`}
              fill="none" key={r} opacity="0.55" stroke="#BFE3F2" strokeDasharray="30 34" strokeDashoffset={-frame * 5.5} strokeLinecap="round" strokeWidth="7" />
          ))}
          {/* soil cross-section strip: water soaking down */}
          <g>
            <rect fill="#6B4A2E" height="150" width={portrait ? 1080 : 1500} x={portrait ? -660 : -980} y="424" />
            <rect fill="#7A5636" height="26" width={portrait ? 1080 : 1500} x={portrait ? -660 : -980} y="424" />
            {Array.from({length: 22}, (_, i) => (
              <circle cx={(portrait ? -620 : -940) + ((i * 173) % (portrait ? 1000 : 1420))} cy={466 + ((i * 61) % 66)} fill="#54381F" key={i} opacity="0.8" r={7 + (i % 3) * 4} />
            ))}
            {Array.from({length: 9}, (_, i) => {
              const ph = ((frame * 0.014 + i * 0.16) % 1);
              const x = (portrait ? -560 : -860) + i * (portrait ? 118 : 158);
              return <Drop key={i} opacity={flowP * Math.sin(ph * Math.PI)} r={12} x={x} y={436 + ph * 68} />;
            })}
            <path d={`M${portrait ? -660 : -980} 560 L${portrait ? 420 : 520} 560`} opacity="0.7" stroke="#3FA9E0" strokeWidth="10" />
            {Array.from({length: 8}, (_, i) => {
              const rx = (portrait ? -580 : -900) + i * (portrait ? 132 : 176);
              return (
                <path d={`M${rx} 428 q-8 34 -22 52 M${rx} 428 q2 38 -4 62 M${rx} 428 q12 30 24 46`} fill="none" key={`root${i}`}
                  opacity="0.75" stroke="#C8A878" strokeLinecap="round" strokeWidth="4" />
              );
            })}
            <rect fill="#54381F" height="16" opacity="0.65" width={portrait ? 1080 : 1500} x={portrait ? -660 : -980} y="500" />
          </g>
        </Svg>
        <Rain count={46} frame={frame} opacity={0.34 * (1 - flowP * 0.6)} x0={portrait ? -680 : -1020} x1={portrait ? 680 : 1020} y1={400} />
        <FlowDots
          active={flowP} count={7} ctrl={{x: -120, y: 318}} fps={fps} frame={frame}
          from={{x: portrait ? -520 : -840, y: 354}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #E3F3FF, #2FA4FF 70%)', borderRadius: '50%', boxShadow: '0 0 15px rgba(47,164,255,.95)', height: 17, width: 17}} />}
          to={{x: portrait ? 470 : 760, y: 460}} travelSeconds={2.0}
        />
      </Layer>
      <Callout anchor={{x: portrait ? -160 : -260, y: 400, z: 0}} color="#8FD4FF" dx={portrait ? -170 : -190} dy={-330} fontFamily={font} progress={window01(frame, START[5] * fps + 68, START[6] * fps + 4, 22, 14)}>
        মাটিতে ঢোকে, নদীতে গড়ায়
      </Callout>
    </>
  );
};

/* ---------- S7: seashore morning, cycle starts again, circular arrow ---------- */
const Scene7: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const arrowP = prog(frame, START[6] * fps + 34, 58);
  const cx = portrait ? 330 : 495;
  const cy = portrait ? -300 : -248;
  const R = portrait ? 150 : 158;
  const a0 = -Math.PI * 0.72;
  const a1 = a0 + arrowP * Math.PI * 1.72;
  const arcPts = Array.from({length: 40}, (_, i) => {
    const a = a0 + (i / 39) * (a1 - a0);
    return `${i === 0 ? 'M' : 'L'}${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}`;
  }).join(' ');
  const tipX = cx + Math.cos(a1) * R;
  const tipY = cy + Math.sin(a1) * R;
  const tipAng = (a1 * 180) / Math.PI + 90;
  return (
    <>
      <Bg background="linear-gradient(180deg,#7A9FD8 0%,#E8A87A 34%,#F6C48A 56%,#FBE3B8 78%,#FFF3D8 100%)" opacity={opacity} />
      <Layer z={1500}>
        <Sun r={105} warm={0.75} x={portrait ? -380 : -620} y={-90} />
        <At x={-200 + frame * 0.36} y={-720}><DCloud scale={1.57} /></At>
        <At x={700 + frame * 0.3} y={-640}><DCloud scale={1.26} /></At>
        <Svg>
          <path d="M-3000 300 L-2200 90 L-1500 0 L-800 120 L-100 30 L700 130 L1500 40 L3000 120 L3000 900 L-3000 900 Z" fill="#8A7A9E" opacity="0.55" />
        </Svg>
        <GlidingBirds count={5} frame={frame} speed={1.15} startX={-800} y={-330} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* sea */}
          <defs>
            <linearGradient id="pc7-sea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#F2B27A" /><stop offset="0.3" stopColor="#4E9AC4" /><stop offset="1" stopColor="#155E96" />
            </linearGradient>
          </defs>
          <path d="M-2600 238 Q0 212 2600 238 L2600 1700 L-2600 1700 Z" fill="url(#pc7-sea)" />
          {/* sun path glitter */}
          {Array.from({length: 26}, (_, i) => (
            <rect fill="#FFE9A8" height="7" key={i} opacity={0.35 + ((i + Math.floor(frame / 8)) % 3) * 0.2} rx="4"
              width={70 + i * 13} x={(portrait ? -380 : -620) - 35 - i * 6 + Math.sin((frame + i * 17) / 10) * 16} y={262 + i * 24} />
          ))}
          {/* rolling waves with foam */}
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <path d={`M-1400 ${368 + r * 104} Q-700 ${338 + r * 104 + Math.sin((frame + r * 26) / 16) * 10} 0 ${368 + r * 104} T 1400 ${368 + r * 104}`}
                fill="none" opacity="0.5" stroke="#D8F1FC" strokeWidth="7" />
              <path d={`M-1400 ${390 + r * 104} Q-700 ${364 + r * 104 + Math.sin((frame + r * 26 + 12) / 16) * 10} 0 ${390 + r * 104} T 1400 ${390 + r * 104}`}
                fill="none" opacity="0.32" stroke="#FFFFFF" strokeWidth="12" />
            </g>
          ))}
          {/* beach corner + palm */}
          <path d={`M${portrait ? 240 : 520} 900 Q${portrait ? 420 : 820} 540 ${portrait ? 700 : 1250} 500 L${portrait ? 700 : 1250} 900 Z`} fill="#EED9AE" />
          <path d={`M${portrait ? 240 : 520} 900 Q${portrait ? 420 : 820} 540 ${portrait ? 700 : 1250} 500 L${portrait ? 700 : 1250} 900 Z`} fill="#EED9AE" opacity="0.55" />
          {/* foam scallops at shoreline */}
          {Array.from({length: 9}, (_, i) => (
            <ellipse cx={(portrait ? 330 : 640) + i * 74} cy={668 - i * 17 + Math.sin((frame + i * 19) / 14) * 6}
              fill="#FFFFFF" key={`foam${i}`} opacity={0.55 + (i % 3) * 0.14} rx={44 - i * 2} ry="11" />
          ))}
          {/* shells + starfish */}
          {[[560, 620], [700, 572], [860, 636], [980, 540]].map(([sx, sy], i) => (
            <g key={`sh${i}`} transform={`translate(${portrait ? sx - 300 : sx} ${sy})`}>
              <path d="M-20 8 A22 22 0 0 1 20 8 Z" fill={i % 2 ? '#F2C4D4' : '#FFF0D8'} />
              {[-12, 0, 12].map((dx, k) => (
                <line key={k} opacity="0.6" stroke="#C48A9A" strokeWidth="3" x1="0" x2={dx} y1="8" y2="-12" />
              ))}
            </g>
          ))}
          <g transform={`translate(${portrait ? 400 : 750} 690)`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse cx={Math.cos((a - 90) * 0.01745) * 24} cy={Math.sin((a - 90) * 0.01745) * 24} fill="#E8863E" key={a}
                rx="26" ry="12" transform={`rotate(${a} ${Math.cos((a - 90) * 0.01745) * 24} ${Math.sin((a - 90) * 0.01745) * 24})`} />
            ))}
            <circle cx="0" cy="0" fill="#F2A65C" r="13" />
          </g>
          <Grass color="#7A9A52" frame={frame} h={30} n={16} x0={portrait ? 340 : 720} x1={portrait ? 640 : 1140} y={560} />
          <g transform={`translate(${portrait ? 450 : 715} 528) scale(0.92)`}>
            <path d="M0 0 Q-16 -190 34 -330" fill="none" stroke="#7A5636" strokeLinecap="round" strokeWidth="30" />
            {[-2.7, -2.0, -1.25, -0.5, 0.15, 0.8].map((a, i) => (
              <path d={`M34 -330 Q${34 + Math.cos(a) * 150} ${-330 + Math.sin(a) * 90 - 40} ${34 + Math.cos(a) * 250} ${-330 + Math.sin(a) * 150 + 66 + Math.sin(frame / 15 + i) * 8}`}
                fill="none" key={i} stroke="#2E7D4A" strokeLinecap="round" strokeWidth="17" />
            ))}
            <circle cx="18" cy="-318" fill="#6B4A2E" r="17" /><circle cx="50" cy="-310" fill="#7A5636" r="15" />
            {[-2.7, -2.0, -1.25, -0.5, 0.15, 0.8].map((a, i) => (
              <path d={`M34 -330 Q${34 + Math.cos(a) * 150} ${-330 + Math.sin(a) * 90 - 52} ${34 + Math.cos(a) * 238} ${-330 + Math.sin(a) * 150 + 52}`}
                fill="none" key={`lf${i}`} opacity="0.65" stroke="#57A95C" strokeLinecap="round" strokeWidth="7" />
            ))}
            {[-14, 0, 14].map((dx, i) => (
              <path d={`M${dx} -6 Q${dx - 6} -160 ${18 + dx} -322`} fill="none" key={`bk${i}`} opacity="0.45"
                stroke="#54381F" strokeLinecap="round" strokeWidth="5" />
            ))}
          </g>
          {/* small fishing boat */}
          <g transform={`translate(${portrait ? -190 : -270} ${332 + Math.sin(frame / 17) * 7}) scale(1.18)`}>
            <path d="M-120 0 Q0 32 120 0 L92 40 Q0 62 -92 40 Z" fill="#7A3E2E" />
            <rect height="120" width="8" x="-4" y="-120" fill="#5A4632" />
            <polygon fill="#FFF6E2" points="6,-116 6,-10 84,-10" />
            <polygon fill="#F2D8A8" points="-8,-104 -8,-10 -64,-10" />
          </g>
          {/* cycle arrow */}
          {arrowP > 0.02 ? (
            <g opacity={Math.min(1, arrowP * 2)}>
              <path d={arcPts} fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="17" opacity="0.45" />
              <path d={arcPts} fill="none" stroke="#F6C94E" strokeLinecap="round" strokeWidth="10" />
              <polygon fill="#F6C94E" points="0,-30 24,20 -24,20" transform={`translate(${tipX} ${tipY}) rotate(${tipAng})`} />
              <Drop r={30} x={cx} y={cy + 6} />
            </g>
          ) : null}
        </Svg>
        <Vapor frame={frame} height={340} opacity={0.5 + p * 0.5} tint="#FFF6E2" xs={portrait ? [-460, -230, 0, 200] : [-740, -460, -180, 100, 380]} y={242} />
        <FlowDots
          active={arrowP} count={7} ctrl={{x: cx - 260, y: cy + 190}} fps={fps} frame={frame}
          from={{x: portrait ? -60 : 120, y: 238}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF6E2, #F6C94E 70%)', borderRadius: '50%', boxShadow: '0 0 15px rgba(246,201,78,.95)', height: 16, width: 16}} />}
          to={{x: cx - 40, y: cy + 130}} travelSeconds={1.9}
        />
      </Layer>
      <Callout anchor={{x: cx, y: cy, z: 0}} color="#F6C94E" dx={portrait ? -330 : -200} dy={-270} fontFamily={font} progress={window01(frame, START[6] * fps + 62, START[7] * fps + 4, 22, 14)}>
        চক্র আবার শুরু
      </Callout>
    </>
  );
};

/* ---------- S8: cloud close-up carrying its water cargo ---------- */
const Scene8: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const carryP = prog(frame, START[7] * fps + 22, 60);
  const cloudX = interpolate(p, [0, 1], [portrait ? -190 : -330, portrait ? 190 : 330]);
  const bob = Math.sin(frame / 15) * 13;
  return (
    <>
      <Bg background="linear-gradient(180deg,#1468B0 0%,#3FA9E0 44%,#9AD6F7 78%,#E2F4FC 100%)" opacity={opacity} />
      <Layer z={1500}>
        <Sun r={80} x={portrait ? -460 : -780} y={-460} />
        <At x={-900 + frame * 0.4} y={-700}><DCloud scale={1.48} /></At>
        <At x={760 + frame * 0.32} y={-760}><DCloud scale={1.22} /></At>
        <Svg>
          <path d="M-3000 340 L-2100 120 L-1350 20 L-550 140 L350 40 L1150 150 L1950 50 L3000 140 L3000 1000 L-3000 1000 Z" fill="#6FA3C4" opacity="0.7" />
        </Svg>
        <GlidingBirds count={3} frame={frame} startX={-650} y={-300} />
      </Layer>
      <Layer z={800}>
        <Svg>
          <path d="M-2300 400 Q-1200 290 -300 385 T 1400 370 T 2300 400 L2300 1000 L-2300 1000 Z" fill="#4A8972" />
          <TinHouse scale={0.72} x={portrait ? -420 : -700} y={408} />
          <TinHouse flip scale={0.66} x={portrait ? 430 : 720} y={402} />
          <DTree scale={0.8} x={portrait ? 250 : 470} y={400} />
          <DTree flip scale={0.75} x={portrait ? -250 : -460} y={402} />
          {/* river ribbon below */}
          <path d="M-1400 470 Q-500 420 200 462 T 1400 450" fill="none" opacity="0.85" stroke="#3FA9E0" strokeLinecap="round" strokeWidth="30" />
          {/* patchwork fields below */}
          {[['#7AB84E', -1400, 448, 620], ['#D8C85E', -760, 458, 560], ['#5FA84E', -180, 450, 640], ['#8AC86A', 480, 460, 920]].map(([fc, fx, fy, fw], i) => (
            <g key={i}>
              <rect fill={fc as string} height={portrait ? 1150 : 190} opacity="0.92" width={fw as number} x={fx as number} y={fy as number} />
              {Array.from({length: 6}, (_, k) => (
                <line key={k} opacity="0.35" stroke="#3E6B34" strokeWidth="5"
                  x1={(fx as number) + 30 + k * ((fw as number) / 6)} x2={(fx as number) + 6 + k * ((fw as number) / 6)}
                  y1={(fy as number) + 8} y2={(fy as number) + 182} />
              ))}
            </g>
          ))}
          <Village color="#3D6B52" opacity={0.8} scale={0.75} x0={-1150} x1={1150} y={450} />
          <Grass color="#2E6B4A" frame={frame} h={26} n={24} x0={-1000} x1={1040} y={446} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* motion streaks */}
          {Array.from({length: 8}, (_, i) => {
            const x = cloudX - 430 - ((frame * 7 + i * 130) % 340);
            return <line key={i} opacity={0.4} stroke="#FFFFFF" strokeLinecap="round" strokeWidth="7"
              x1={x} x2={x + 110} y1={-330 + i * 62} y2={-330 + i * 62} />;
          })}
          {/* cargo drops hanging under cloud on little strings */}
          {[-190, -95, 0, 95, 190].map((dx, i) => {
            const swing = Math.sin((frame + i * 21) / 13) * 14;
            const dropY = 96 + (i % 2) * 44 + carryP * 26;
            return (
              <g key={i} opacity={0.35 + carryP * 0.65}>
                <line stroke="#EAF6FC" strokeDasharray="7 8" strokeWidth="4"
                  x1={cloudX + dx} x2={cloudX + dx + swing} y1={-128 + bob} y2={-128 + bob + dropY - 34} />
                <Drop r={27 + (i % 3) * 6} x={cloudX + dx + swing} y={-128 + bob + dropY} />
              </g>
            );
          })}
          {/* a few drops released gently behind */}
          {[0, 1, 2].map((k) => {
            const ph = ((frame * 0.016 + k * 0.34) % 1);
            return <Drop key={k} opacity={carryP * (1 - ph)} r={15} x={cloudX - 260 - k * 70} y={-40 + ph * 330} />;
          })}
        </Svg>
        {/* hero cloud */}
        <At x={cloudX} y={-215 + bob}>
          <DCloud scale={1.9} />
        </At>
        {/* friendly face on the cloud */}
        <Svg>
          <g transform={`translate(${cloudX} ${-228 + bob})`}>
            <circle cx="-58" cy="-6" fill="#17384A" r="11" />
            <circle cx="58" cy="-6" fill="#17384A" r="11" />
            <circle cx="-54" cy="-11" fill="#FFFFFF" r="4" />
            <circle cx="62" cy="-11" fill="#FFFFFF" r="4" />
            <path d="M-34 34 Q0 62 34 34" fill="none" stroke="#17384A" strokeLinecap="round" strokeWidth="8" />
            <ellipse cx="-104" cy="30" fill="#F2A0B5" opacity="0.75" rx="24" ry="14" />
            <ellipse cx="104" cy="30" fill="#F2A0B5" opacity="0.75" rx="24" ry="14" />
          </g>
        </Svg>
      </Layer>
      <Callout anchor={{x: cloudX, y: -215 + bob, z: 0}} color="#F6C94E" dx={portrait ? -84 : -230} dy={-300} fontFamily={font} progress={window01(frame, START[7] * fps + 58, START[8] * fps + 4, 22, 14)}>
        বানায় না, বয়ে আনে
      </Callout>
    </>
  );
};

/* ---------- S9: three-panel rule scene বাষ্প↑ / মেঘ / বৃষ্টি↓ ---------- */
const Scene9: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const sway = idle(frame, 2, 1);
  const panels = portrait
    ? [{x: 0, y: -512}, {x: 0, y: -168}, {x: 0, y: 176}]
    : [{x: -560, y: -22}, {x: 0, y: -22}, {x: 560, y: -22}];
  const pw = portrait ? 780 : 500;
  const ph = portrait ? 318 : 516;
  const labels = ['বাষ্প ওঠে ↑', 'মেঘ জমে', 'বৃষ্টি নামে ↓'];
  const labelColors = ['#FFB35C', '#8FD4FF', '#7FE0C4'];
  return (
    <>
      <Bg background="linear-gradient(180deg,#0E4A7A 0%,#1B7FC4 42%,#5FB4E8 78%,#B4E0F4 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-820 + frame * 0.4} y={-740}><DCloud scale={1.67} /></At>
        <At x={620 + frame * 0.3} y={-700}><DCloud scale={1.39} /></At>
        <Svg>
          <path d="M-3000 420 L-2000 220 L-1100 140 L-200 250 L700 150 L1600 260 L3000 180 L3000 1100 L-3000 1100 Z" fill="#2E5E7A" opacity="0.6" />
          <path d="M-2600 470 Q0 430 2600 470 L2600 2700 L-2600 2700 Z" fill="#2E6B52" />
          <Village color="#26506B" opacity={0.7} scale={0.85} x0={-1250} x1={1250} y={452} />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {panels.map((pn, i) => {
            const appear = prog(frame, START[8] * fps + 10 + i * 26, 24);
            return (
              <g key={i} opacity={appear} transform={`translate(${pn.x} ${pn.y + (1 - appear) * 46})`}>
                <rect fill="rgba(6,30,52,0.72)" height={ph} rx="30" stroke="rgba(255,255,255,0.4)" strokeWidth="3" width={pw} x={-pw / 2} y={-ph / 2} />
                <clipPath id={`pc9-clip-${i}`}><rect height={ph - 8} rx="27" width={pw - 8} x={-pw / 2 + 4} y={-ph / 2 + 4} /></clipPath>
                <g clipPath={`url(#pc9-clip-${i})`}>
                  {i === 0 ? (
                    <>
                      <rect fill="#8FD4F2" height={ph} width={pw} x={-pw / 2} y={-ph / 2} />
                      <circle cx={pw / 2 - 90} cy={-ph / 2 + 92} fill="#FFE9A8" opacity="0.55" r="78" />
                      <circle cx={pw / 2 - 90} cy={-ph / 2 + 92} fill="#FFE07A" r="46" />
                      {Array.from({length: 8}, (_, k) => (
                        <line key={k} opacity="0.55" stroke="#FFF0B8" strokeLinecap="round" strokeWidth="7"
                          x1={pw / 2 - 90 + Math.cos(k * 0.785) * 58} x2={pw / 2 - 90 + Math.cos(k * 0.785) * 84}
                          y1={-ph / 2 + 92 + Math.sin(k * 0.785) * 58} y2={-ph / 2 + 92 + Math.sin(k * 0.785) * 84} />
                      ))}
                      <ellipse cx={-pw / 2 + 110} cy={-ph / 2 + 76} fill="#FFFFFF" opacity="0.9" rx="66" ry="26" />
                      <ellipse cx={-pw / 2 + 150} cy={-ph / 2 + 62} fill="#FFFFFF" opacity="0.9" rx="48" ry="24" />
                      <path d={`M${-pw / 2} ${ph / 2 - 96} Q0 ${ph / 2 - 128} ${pw / 2} ${ph / 2 - 96} L${pw / 2} ${ph / 2} L${-pw / 2} ${ph / 2} Z`} fill="#2E8FD6" />
                      {[-150, -50, 50, 150].map((dx, k) => {
                        const phh = ((frame * 0.016 + k * 0.27) % 1);
                        return (
                          <g key={k} opacity={Math.sin(phh * Math.PI)}>
                            <path d={`M${dx} ${ph / 2 - 104} C ${dx - 30} ${ph / 2 - 190}, ${dx + 32} ${ph / 2 - 250}, ${dx} ${ph / 2 - 104 - phh * (ph - 210)}`}
                              fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="26" opacity="0.35" />
                            <path d={`M${dx} ${ph / 2 - 104} C ${dx - 18} ${ph / 2 - 190}, ${dx + 20} ${ph / 2 - 250}, ${dx} ${ph / 2 - 104 - phh * (ph - 210)}`}
                              fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="10" opacity="0.65" />
                            <ellipse cx={dx} cy={ph / 2 - 112 - phh * (ph - 210)} fill="#FFFFFF" opacity="0.4" rx={26 + phh * 16} ry={15 + phh * 9} />
                          </g>
                        );
                      })}
                    </>
                  ) : i === 1 ? (
                    <>
                      <rect fill="#4E9AC4" height={ph} width={pw} x={-pw / 2} y={-ph / 2} />
                      {Array.from({length: 14}, (_, k) => {
                        const ang = k * 2.4;
                        const spread = 130 + (k % 4) * 34;
                        return <Drop key={k} opacity={0.8} r={11 + (k % 3) * 4}
                          x={Math.cos(ang) * spread * 1.15} y={-30 + Math.sin(ang) * spread * 0.5} />;
                      })}
                    </>
                  ) : (
                    <>
                      <rect fill="#5E7A96" height={ph} width={pw} x={-pw / 2} y={-ph / 2} />
                      {[[-150, 66, 62], [-70, 48, 78], [24, 40, 88], [116, 52, 72], [180, 70, 54]].map(([cx, cy, r], k) => (
                        <circle cx={cx} cy={-ph / 2 + cy} fill="#54687E" key={k} r={r} />
                      ))}
                      {[[-96, 44, 52], [6, 30, 62], [96, 42, 50]].map(([cx, cy, r], k) => (
                        <circle cx={cx} cy={-ph / 2 + cy} fill="#8FA9BA" key={`t${k}`} r={r} />
                      ))}
                      <ellipse cx="10" cy={-ph / 2 + 92} fill="#42566B" opacity="0.72" rx="180" ry="19" />
                      <path d={`M${-pw / 2} ${ph / 2 - 84} Q0 ${ph / 2 - 112} ${pw / 2} ${ph / 2 - 84} L${pw / 2} ${ph / 2} L${-pw / 2} ${ph / 2} Z`} fill="#3E6B4A" />
                      {Array.from({length: 30}, (_, k) => {
                        const yy = -ph / 2 + 96 + ((k * 149 + frame * 13) % (ph - 190));
                        const xx = -pw / 2 + 30 + ((k * 197) % (pw - 60));
                        return <line key={k} opacity="0.75" stroke="#D8F1FC" strokeLinecap="round" strokeWidth="4" x1={xx} x2={xx + 7} y1={yy} y2={yy + 36} />;
                      })}
                      {[0, 1, 2].map((k) => {
                        const phh = ((frame * 0.024 + k * 0.36) % 1);
                        return <ellipse cx={-130 + k * 130} cy={ph / 2 - 58} fill="none" key={k} opacity={0.8 * (1 - phh)}
                          rx={9 + phh * 40} ry={(9 + phh * 40) * 0.3} stroke="#EAF6FC" strokeWidth="3.4" />;
                      })}
                      <g transform={`translate(${-pw / 2 + 96} ${ph / 2 - 66}) scale(0.52)`}>
                        <rect fill="#E8DCC2" height="120" width="170" x="-85" y="-120" />
                        <polygon fill="#647684" points="-112,-118 0,-192 112,-118 92,-118 0,-172 -92,-118" />
                        <rect fill="#FFE9A8" height="48" stroke="#4A3520" strokeWidth="6" width="50" x="14" y="-96" />
                        <rect fill="#5A4632" height="82" width="44" x="-66" y="-82" />
                      </g>
                      <ellipse cx={pw / 2 - 104} cy={ph / 2 - 44} fill="#9CC8DE" opacity="0.9" rx="82" ry="16" />
                      <ellipse cx={pw / 2 - 104} cy={ph / 2 - 48} fill="#FFFFFF" opacity="0.5" rx="40" ry="7" />
                    </>
                  )}
                </g>
              </g>
            );
          })}
          {/* arrows between panels */}
          {!portrait ? [0, 1].map((i) => {
            const ap = prog(frame, START[8] * fps + 34 + i * 26, 20);
            const x = i === 0 ? -292 : 268;
            return (
              <g key={i} opacity={ap} transform={`translate(${x + Math.sin(frame / 12) * 7} -22)`}>
                <path d="M-34 0 L22 0" stroke="#F6C94E" strokeLinecap="round" strokeWidth="15" />
                <polygon fill="#F6C94E" points="16,-26 58,0 16,26" />
              </g>
            );
          }) : null}
        </Svg>
        {/* middle panel hero cloud */}
        <At x={panels[1].x} y={panels[1].y - 40}>
          <div style={{opacity: prog(frame, START[8] * fps + 36, 24), transform: `rotate(${sway.rot}deg) scale(0.92)`}}>
            <DCloud scale={1.05} />
          </div>
        </At>
        <Svg>
          {panels.map((pn, i) => {
            const appear = prog(frame, START[8] * fps + 16 + i * 26, 22);
            return (
              <g key={i} opacity={appear}>
                <rect fill="rgba(6,26,44,0.88)" height="72" rx="36" stroke={labelColors[i]} strokeWidth="3"
                  width={portrait ? 360 : 330} x={pn.x - (portrait ? 180 : 165)} y={pn.y + ph / 2 - 42} />
                <text fill="#FFFFFF" fontFamily={font} fontSize="42" textAnchor="middle" x={pn.x} y={pn.y + ph / 2 + 9}>
                  {labels[i]}
                </text>
              </g>
            );
          })}
        </Svg>
        <Svg>
          <Grass color="#1E4A38" frame={frame} h={40} n={36} x0={-1040} x1={1080} y={portrait ? 470 : 500} />
          <Fence color="#2A4A3E" scale={0.9} x0={portrait ? -620 : -1040} x1={portrait ? -400 : -820} y={portrait ? 500 : 528} />
          <Fence color="#2A4A3E" scale={0.9} x0={portrait ? 400 : 820} x1={portrait ? 620 : 1040} y={portrait ? 500 : 528} />
        </Svg>
        <GlidingBirds count={3} frame={frame} speed={1.1} startX={-700} y={portrait ? -700 : -430} />
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/** Cinema finish: warm bloom + vignette + cached film grain (fast to render). */
const Grade: React.FC = () => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    <div style={{background: 'radial-gradient(circle at 18% 12%, rgba(255,244,204,0.16) 0%, transparent 48%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(5,18,28,0.34) 100%)', inset: 0, position: 'absolute'}} />
    <div
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")",
        inset: 0,
        mixBlendMode: 'overlay',
        opacity: 0.055,
        position: 'absolute',
      }}
    />
  </div>
);

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];
/** Per-scene camera character: angle/direction changes every scene. */
const CAM = [
  {dx: 90, dy: -18, roll: 0.6},
  {dx: -110, dy: 14, roll: -0.7},
  {dx: 120, dy: -24, roll: 0.5},
  {dx: -70, dy: -44, roll: -0.5},
  {dx: 60, dy: 20, roll: 0.8},
  {dx: 130, dy: -12, roll: -0.6},
  {dx: -120, dy: -20, roll: 0.6},
  {dx: 150, dy: -16, roll: -0.4},
  {dx: -50, dy: -26, roll: 0.4},
];

const Panir: React.FC<{portrait?: boolean}> = ({portrait}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const t = frame / fps;
  const sceneIdx = START.reduce((acc, s, i) => (t >= s - 0.001 ? i : acc), 0);
  const sceneStart = sceneIdx === 0 ? 0 : START[sceneIdx];
  const sceneEnd = sceneIdx < 8 ? START[sceneIdx + 1] : TOTAL;
  const p = Math.min(1, Math.max(0, (t - sceneStart) / (sceneEnd - sceneStart)));
  const fadeIn = sceneIdx === 0 ? 1 : Math.min(1, (t - sceneStart) / 0.34 + 1);
  const prevOpacity = sceneIdx === 0 ? 0 : Math.max(0, 1 - (t - sceneStart + 0.34) / 0.34);
  const cam = CAM[sceneIdx];
  const camera = {
    x: -cam.dx / 2 + cam.dx * p,
    y: (portrait ? -60 : 8) + cam.dy * p,
    zoom: portrait ? 0.92 : 1.03,
    dolly: 150 * p,
    roll: Math.sin(p * Math.PI) * cam.roll,
    focusZ: 0,
  };
  const titleP = window01(frame, 4, START[1] * fps - 8, 18, 16);
  const ruleP = prog(frame, START[8] * fps + 14, 30);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - START[i]} opacity={opacity} p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#1B5E8A" camera={camera}>
      {portrait && sceneIdx !== 0 && sceneIdx !== 3 && sceneIdx !== 8 ? (
        <Layer z={1500}>
          <At x={-520 + frame * 0.35} y={-1380}><DCloud darkness={sceneIdx === 4 ? 0.85 : 0.08} scale={3.1} /></At>
          <At x={560 + frame * 0.28} y={-1240}><DCloud darkness={sceneIdx === 4 ? 0.8 : 0.05} scale={2.6} /></At>
        </Layer>
      ) : null}
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      {sceneIdx !== 3 && sceneIdx !== 8 ? (
        <Layer blur fadeNear={false} haze={false} z={-300}>
          <ForeLeaves frame={frame} portrait={portrait} />
        </Layer>
      ) : null}
      <ScreenLayer>
        <Grade />
        {/* hook title */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(6, 32, 52, 0.8)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderLeft: '8px solid #d4af37',
            borderRadius: 18,
            left: portrait ? 48 : 64,
            opacity: titleP,
            padding: '14px 28px 17px',
            position: 'absolute',
            top: portrait ? 262 : 58,
            transform: `translateY(${(1 - titleP) * -18}px)`,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>বিজ্ঞান · পানির চক্র</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 58 : 54, lineHeight: 1.2}}>বৃষ্টি আসে কোথা থেকে?</div>
          <div style={{color: '#BFE3F2', fontFamily: font, fontSize: portrait ? 36 : 30}}>মেঘ কি নিজে পানি বানায়?</div>
        </div>
        {/* progress dots */}
        <div style={{background: 'rgba(6,26,44,0.55)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999, display: 'flex', gap: 12, left: undefined, padding: '10px 16px', position: 'absolute', right: portrait ? 48 : 64, top: portrait ? 200 : 52}}>
          {START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 14, width: 14}} />
          ))}
        </div>
        {/* rule card */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(6, 30, 48, 0.87)',
            border: '2px solid #d4af37',
            borderRadius: 20,
            left: '50%',
            opacity: ruleP,
            padding: portrait ? '18px 24px 22px' : '20px 46px 24px',
            position: 'absolute',
            textAlign: 'center',
            top: portrait ? 250 : 92,
            transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
            width: portrait ? 920 : undefined,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>এক লাইনে মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 40 : 46, lineHeight: 1.35}}>
            <span style={{color: '#FFB35C'}}>বাষ্প ওঠে</span>, <span style={{color: '#8FD4FF'}}>মেঘ জমে</span>,{' '}
            <span style={{color: '#7FE0C4'}}>বৃষ্টি নামে</span>, আবার শুরু
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const PanirChokro: React.FC = () => <Panir />;
export const PanirChokroShorts: React.FC = () => <Panir portrait />;
