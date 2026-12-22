import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  CinemaGrade,
  ContactShadow,
  FlowCurve,
  FlowDots,
  GlidingBirds,
  idle,
  Layer,
  prog,
  RealisticTree,
  ScreenLayer,
  SmallHouse,
  Stage,
  SvgLit,
  useBanglaFont,
  VolumetricCloud,
  window01,
} from '../../kit25d';

/**
 * আকাশ নীল কেন, সূর্যাস্ত লাল কেন? (1920x1080 + 1080x1920, 30fps)
 * Audio-first: starts from measured Muse-TTS sentence durations
 * (~/workspace/muse-agent-sample/akash-neel-keno/timings.json).
 * Template scan: PrismLight25DDemo (prism/spectrum), AtmosphereLayers25DDemo
 * (sky bands/earth curve), kit25d blocks, PataSobujKenoV3 caption system.
 * 9 scenes, 3.91-4.97s each, environment changes every sentence.
 */
export const AKASH_TOTAL_FRAMES = 1153;
const START = [0.4, 4.66, 8.8, 13.32, 17.28, 21.37, 25.39, 29.3, 33.47];
const DUR = [3.94, 3.82, 4.2, 3.64, 3.77, 3.7, 3.59, 3.85, 4.572];
const TOTAL = 38.442;
const SPECTRUM = ['#FF3B3B', '#FF8C24', '#FFE033', '#38D96B', '#2FA4FF', '#5D5CFF', '#B84DFF'];

/** SKILL 08 caption cards: 2-6 words, <=34 chars, max 1 gold keyword per card. */
const CARDS: {text: string; kw?: string}[][] = [
  [{text: 'আকাশ নীল কেন?', kw: 'নীল'}, {text: 'আর সূর্য ডোবার সময়'}, {text: 'লালই বা কেন?', kw: 'লালই'}],
  [{text: 'সূর্যের সাদা আলোতে', kw: 'সাদা'}, {text: 'আসলে সব রঙের আলো', kw: 'রঙের'}, {text: 'মিশে থাকে।'}],
  [{text: 'বাতাসের ছোট ছোট অণু', kw: 'অণু'}, {text: 'নীল আলোকে সবদিকে', kw: 'নীল'}, {text: 'ছড়িয়ে দেয়।', kw: 'ছড়িয়ে'}],
  [{text: 'কিন্তু লাল আলো', kw: 'লাল'}, {text: 'কম ছড়ায়,'}, {text: 'প্রায় সোজা পথে', kw: 'সোজা'}, {text: 'এগিয়ে যায়।'}],
  [{text: 'দুপুরে সেই ছড়িয়ে পড়া'}, {text: 'নীল আলোই আমাদের', kw: 'নীল'}, {text: 'চোখে পৌঁছায়।', kw: 'চোখে'}],
  [{text: 'যেন ধুলোভরা ঘরে', kw: 'ধুলোভরা'}, {text: 'টর্চের আলো চারদিকে', kw: 'টর্চের'}, {text: 'ছড়িয়ে পড়ে।', kw: 'ছড়িয়ে'}],
  [{text: 'সূর্যাস্তে আলোকে', kw: 'সূর্যাস্তে'}, {text: 'অনেক বেশি বাতাস', kw: 'বাতাস'}, {text: 'পেরিয়ে আসতে হয়।'}],
  [{text: 'তখন নীল আলো', kw: 'নীল'}, {text: 'পথেই হারিয়ে যায়,'}, {text: 'লাল-কমলা পৌঁছায় চোখে।', kw: 'লাল-কমলা'}],
  [{text: 'মনে রাখো,'}, {text: 'নীল ছড়ায় আকাশ নীল,', kw: 'নীল'}, {text: 'লাল টেকে সূর্যাস্ত লাল।', kw: 'লাল'}],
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
          background: 'rgba(6, 22, 38, 0.84)',
          border: '1px solid rgba(255,255,255,0.25)',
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

const Sun: React.FC<{x: number; y: number; r?: number; warm?: number}> = ({x, y, r = 95, warm = 0}) => (
  <>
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
  </>
);

const Eye: React.FC<{x: number; y: number; iris: string; opacity: number; scale?: number}> = ({x, y, iris, opacity, scale = 1}) => (
  <At x={x} y={y}>
    <svg height={130 * scale} style={{opacity, overflow: 'visible'}} viewBox="0 0 220 130" width={220 * scale}>
      <path d="M8 65 Q110 -32 212 65 Q110 162 8 65 Z" fill="#FFFFFF" stroke="#17384A" strokeWidth="7" />
      <circle cx="110" cy="65" fill={iris} r="34" />
      <circle cx="110" cy="65" fill="#10222B" r="16" />
      <circle cx="122" cy="52" fill="#FFFFFF" r="7" />
    </svg>
  </At>
);

/** Air molecule: paired spheres (N2/O2 style) with lit gradient. */
const Molecule: React.FC<{x: number; y: number; r: number; hue?: string; opacity?: number; rot?: number}> = ({x, y, r, hue = '#1B6FC4', opacity = 1, rot = 0}) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle cx={-r * 0.62} cy={0} fill={hue} opacity="0.97" r={r} stroke="#E3F3FF" strokeWidth={r * 0.14} />
    <circle cx={r * 0.62} cy={0} fill={hue} opacity="0.78" r={r * 0.86} stroke="#E3F3FF" strokeWidth={r * 0.12} />
    <circle cx={-r * 0.95} cy={-r * 0.38} fill="#FFFFFF" opacity="0.85" r={r * 0.3} />
    <circle cx={r * 0.32} cy={-r * 0.34} fill="#FFFFFF" opacity="0.7" r={r * 0.24} />
  </g>
);

const Bg: React.FC<{background: string; opacity: number}> = ({background, opacity}) => (
  <div style={{background, inset: 0, opacity, position: 'absolute'}} />
);

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};

/* ---------- S1: midday field, sun starts descending ---------- */
const Scene1: React.FC<SceneProps> = ({frame, portrait, p, opacity}) => {
  const sunX = interpolate(p, [0, 1], [560, 700]);
  const sunY = interpolate(p, [0, 1], [-380, -215]);
  const warm = Math.max(0, (p - 0.55) / 0.45);
  return (
    <>
      <Bg background="linear-gradient(180deg,#0E5FA8 0%,#2E8FD6 42%,#8FD0F2 74%,#DFF4FB 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-1050 + frame * 0.55} y={-700}><VolumetricCloud scale={1.15} /></At>
        <At x={-120 + frame * 0.4} y={-790}><VolumetricCloud scale={0.85} /></At>
        <At x={420 + frame * 0.3} y={-640}><VolumetricCloud scale={0.7} /></At>
        <Svg>
          <path d="M-3000 300 L-2200 -40 L-1750 -190 L-1300 40 L-850 -130 L-400 80 L60 -90 L520 90 L1050 -170 L1520 -40 L2050 -200 L2620 40 L3000 -40 L3000 1500 L-3000 1500 Z" fill="#5E93B8" opacity="0.8" />
        </Svg>
        <Sun x={sunX} y={sunY} warm={warm} />
      </Layer>
      <Layer z={700}>
        <Svg>
          <defs><SvgLit base="#4A8972" id="ak1-hill" /></defs>
          <path d="M-2300 330 Q-1400 80 -500 280 T 1200 240 T 2300 290 L2300 1500 L-2300 1500 Z" fill="url(#ak1-hill)" />
          <RealisticTree scale={0.95} x={portrait ? -450 : -770} y={300} />
          <RealisticTree flip scale={0.9} x={portrait ? 470 : 830} y={305} />
          <SmallHouse scale={1.5} x={portrait ? -330 : -520} y={318} />
        </Svg>
        <GlidingBirds count={4} frame={frame} startX={-900} y={-430} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <defs>
            <linearGradient id="ak1-field" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#79C95F" /><stop offset="1" stopColor="#3E8438" />
            </linearGradient>
          </defs>
          <path d="M-2600 315 Q0 290 2600 315 L2600 1700 L-2600 1700 Z" fill="url(#ak1-field)" />
          {[-1200, -800, -420, 0, 420, 800, 1200].map((x) => (
            <path d={`M${x} 322 Q${x * 1.25} 520 ${x * 1.55} 760`} fill="none" key={x} opacity="0.35" stroke="#2E6B2A" strokeWidth="7" />
          ))}
          {Array.from({length: 42}, (_, i) => (
            <circle cx={-880 + ((i * 173) % 1760)} cy={345 + ((i * 67) % 190)} fill={i % 3 ? '#FFE98A' : '#FFFFFF'} key={i} opacity="0.9" r={4 + (i % 3)} />
          ))}
          {/* fence */}
          {Array.from({length: 13}, (_, i) => (
            <rect fill="#7A5230" height="52" key={i} width="10" x={-780 + i * 130} y="292" />
          ))}
          <rect fill="#8A6238" height="9" width="1620" x="-800" y="306" />
        </Svg>
        <ContactShadow opacity={0.3} width={240} x={portrait ? -330 : -520} y={322} />
      </Layer>
    </>
  );
};

/* ---------- S2: prism lab (PrismLight25DDemo pattern) ---------- */
const Scene2: React.FC<SceneProps> = ({frame, fps, font, portrait, local, opacity}) => {
  const beamP = prog(frame, START[1] * fps + 8, 26);
  const refractP = prog(frame, START[1] * fps + 34, 40);
  return (
    <>
      <Bg background="radial-gradient(ellipse at 45% 42%, #16233C 0%, #0A1120 60%, #04070D 100%)" opacity={opacity} />
      <Layer z={1400}>
        {Array.from({length: 26}, (_, i) => (
          <At key={i} x={-950 + ((i * 331) % 1900) + Math.sin((frame + i * 20) / 36) * 16} y={-500 + ((i * 197) % 760)}>
            <div style={{background: '#DCEEFF', borderRadius: '50%', height: 5, opacity: 0.2, width: 5}} />
          </At>
        ))}
        <Svg>
          {Array.from({length: 9}, (_, i) => (
            <line key={i} opacity="0.14" stroke="#7FB6E8" strokeWidth="2" x1={-1600 + i * 400} x2={-1600 + i * 400} y1="-700" y2="230" />
          ))}
        </Svg>
      </Layer>
      <Layer z={220}>
        <Svg>
          <defs>
            <linearGradient id="ak2-table" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#22314E" /><stop offset="1" stopColor="#0A101C" />
            </linearGradient>
          </defs>
          <path d="M-1900 225 L1900 225 L1900 1000 L-1900 1000 Z" fill="url(#ak2-table)" />
          <line stroke="rgba(160,210,255,0.3)" strokeWidth="2" x1="-1900" x2="1900" y1="225" y2="225" />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <ContactShadow opacity={0.55} width={460} x={0} y={212} />
        <Svg>
          <defs>
            <filter height="240%" id="ak2-glow" width="240%" x="-70%" y="-70%"><feGaussianBlur stdDeviation="12" /></filter>
            <linearGradient id="ak2-glass" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#E6F5FF" stopOpacity="0.44" />
              <stop offset="0.45" stopColor="#8CC8F0" stopOpacity="0.18" />
              <stop offset="1" stopColor="#3D6B99" stopOpacity="0.34" />
            </linearGradient>
          </defs>
          <rect fill="#2A3852" height="76" rx="12" stroke="#6284B5" strokeWidth="3" width="116" x={portrait ? -700 : -800} y="-14" />
          <ellipse cx={portrait ? -584 : -684} cy="24" fill="#FFFDF2" filter="url(#ak2-glow)" opacity="0.95" rx="15" ry="27" />
          <line filter="url(#ak2-glow)" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="28" x1={portrait ? -584 : -684} x2={interpolate(beamP, [0, 1], [portrait ? -584 : -684, -108])} y1="24" y2="14" />
          <line stroke="#FFFFFF" strokeLinecap="round" strokeWidth="13" x1={portrait ? -584 : -684} x2={interpolate(beamP, [0, 1], [portrait ? -584 : -684, -108])} y1="24" y2="14" />
          {refractP > 0.02 ? (
            <g opacity={refractP}>
              {SPECTRUM.map((c, i) => (
                <polygon fill={c} key={c} opacity="0.5" points={`-108,14 96,${-96 + i * 32 - 10} 96,${-96 + i * 32 + 10}`} />
              ))}
              {SPECTRUM.map((c, i) => {
                const ex = interpolate(refractP, [0, 1], [96, portrait ? 500 : 610]);
                const ey = interpolate(refractP, [0, 1], [-96 + i * 32, -210 + i * 70]);
                return (
                  <React.Fragment key={c}>
                    <line filter="url(#ak2-glow)" stroke={c} strokeOpacity="0.5" strokeWidth="26" x1="96" x2={ex} y1={-96 + i * 32} y2={ey} />
                    <line stroke={c} strokeLinecap="round" strokeWidth="14" x1="96" x2={ex} y1={-96 + i * 32} y2={ey} />
                  </React.Fragment>
                );
              })}
            </g>
          ) : null}
          <g transform={`translate(${portrait ? 500 : 610} 0)`}>
            <rect fill="#182236" height="480" rx="14" stroke="#536B94" strokeWidth="3" width="40" x="0" y="-240" />
            {refractP > 0.5
              ? SPECTRUM.map((c, i) => <rect fill={c} height="62" key={c} opacity={(refractP - 0.5) * 2} rx="4" width="17" x="5" y={-217 + i * 62} />)
              : null}
          </g>
          <polygon fill="#3E6791" opacity="0.28" points="28,-220 226,184 -176,184" />
          <polygon fill="url(#ak2-glass)" points="0,-208 200,200 -200,200" stroke="#CFEAFF" strokeLinejoin="round" strokeWidth="4" />
          <line opacity="0.75" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="4" x1="-188" x2="-6" y1="188" y2="-195" />
          <line opacity="0.35" stroke="#A6DCFF" strokeLinecap="round" strokeWidth="3" x1="6" x2="186" y1="-195" y2="186" />
        </Svg>
        <FlowDots
          active={beamP} count={5} ctrl={{x: -400, y: 20}} fps={fps} frame={frame}
          from={{x: portrait ? -580 : -680, y: 24}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFFFFF, #FFE9A8 70%)', borderRadius: '50%', boxShadow: '0 0 14px rgba(255,240,190,.95)', height: 16, width: 16}} />}
          to={{x: -115, y: 14}} travelSeconds={1.1}
        />
      </Layer>
      <Callout anchor={{x: 330, y: -120, z: 0}} color="#F6C94E" dx={portrait ? -330 : -160} dy={-230} fontFamily={font} progress={window01(frame, START[1] * fps + 55, START[2] * fps + 4, 22, 14)}>
        সাদা আলো = সব রং
      </Callout>
      <div style={{display: 'none'}}>{local}</div>
    </>
  );
};

/* ---------- S3: atmosphere layers -> molecule scattering ---------- */
const MOLECULES: [number, number, number][] = [
  [-560, -260, 34], [-300, -380, 26], [-60, -300, 42], [220, -400, 28], [500, -300, 36],
  [-680, -40, 28], [-380, -90, 40], [60, -110, 30], [380, -80, 44], [660, -60, 30],
  [-520, 170, 30], [-180, 120, 36], [180, 170, 28], [540, 140, 38], [0, -520, 24],
];
const Scene3: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const zoomP = prog(frame, START[2] * fps + 20, 70);
  const scatterP = prog(frame, START[2] * fps + 55, 40);
  const cx = 60;
  const cy = -110;
  return (
    <>
      <Bg background="linear-gradient(180deg,#04122E 0%,#0B3D7A 34%,#2E8FD6 68%,#BDE7F7 100%)" opacity={opacity} />
      <Layer z={1600}>
        {Array.from({length: 40}, (_, i) => (
          <At key={i} x={-1100 + ((i * 419) % 2200)} y={-760 + ((i * 173) % 330)}>
            <div style={{background: '#FFFFFF', borderRadius: '50%', height: 4, opacity: 0.35 + (i % 3) * 0.2, width: 4}} />
          </At>
        ))}
        <Svg>
          {/* atmosphere bands (AtmosphereLayers pattern) */}
          <path d="M-2200 -430 Q0 -560 2200 -430 L2200 -330 Q0 -450 -2200 -330 Z" fill="#7FC4F2" opacity="0.16" />
          <path d="M-2200 -300 Q0 -420 2200 -300 L2200 -180 Q0 -290 -2200 -180 Z" fill="#9AD6F7" opacity="0.18" />
          <path d="M-2200 -150 Q0 -250 2200 -150 L2200 60 Q0 -30 -2200 60 Z" fill="#C4EAFB" opacity="0.2" />
          {/* earth curve */}
          <path d="M-2800 700 Q0 280 2800 700 L2800 1600 L-2800 1600 Z" fill="#2E7D5B" />
          <path d="M-2800 700 Q0 280 2800 700" fill="none" opacity="0.8" stroke="#BDE7F7" strokeWidth="10" />
          <ellipse cx="-700" cy="560" fill="#3FAE7A" opacity="0.7" rx="420" ry="70" />
          <ellipse cx="650" cy="580" fill="#35785A" opacity="0.7" rx="520" ry="80" />
        </Svg>
        <At x={-700 + frame * 0.35} y={-180}><VolumetricCloud scale={0.8} /></At>
        <At x={520 + frame * 0.3} y={-120}><VolumetricCloud scale={0.65} /></At>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* incoming white sunlight */}
          <line opacity={0.55} stroke="#FFFFFF" strokeLinecap="round" strokeWidth="30" x1="760" x2={cx + 60} y1="-560" y2={cy - 30} />
          <line stroke="#FFF6D8" strokeLinecap="round" strokeWidth="13" x1="760" x2={cx + 60} y1="-560" y2={cy - 30} />
          {/* scattered blue rays in all directions */}
          <g opacity={scatterP}>
            {Array.from({length: 14}, (_, i) => {
              const a = (i / 14) * Math.PI * 2 + 0.2;
              const len = (190 + (i % 4) * 55) * scatterP;
              return (
                <line
                  key={i} opacity={0.5 + (i % 3) * 0.16} stroke={i % 3 ? '#4DB2FF' : '#8FD4FF'}
                  strokeLinecap="round" strokeWidth={7 - (i % 3)}
                  x1={cx} x2={cx + Math.cos(a) * len} y1={cy} y2={cy + Math.sin(a) * len}
                />
              );
            })}
            <circle cx={cx} cy={cy} fill="none" opacity={0.5 * (1 - ((frame % 60) / 60))} r={70 + (frame % 60) * 3.4} stroke="#8FD4FF" strokeWidth="5" />
          </g>
          {MOLECULES.map(([x, y, r], i) => {
            const drift = Math.sin((frame + i * 31) / 34) * 12;
            const grow = i === 7 ? 1 + zoomP * 0.9 : 1;
            return <Molecule key={i} opacity={0.55 + (i % 3) * 0.18} r={r * grow} rot={i * 37 + frame * 0.15} x={x + drift} y={y + Math.cos((frame + i * 23) / 40) * 9} />;
          })}
        </Svg>
        <FlowDots
          active={scatterP} count={7} ctrl={{x: cx - 260, y: cy - 260}} fps={fps} frame={frame}
          from={{x: cx, y: cy}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #E3F3FF, #2FA4FF 70%)', borderRadius: '50%', boxShadow: '0 0 16px rgba(47,164,255,.95)', height: 17, width: 17}} />}
          to={{x: portrait ? -520 : -700, y: 190}} travelSeconds={1.6}
        />
        <FlowDots
          active={scatterP} count={7} ctrl={{x: cx + 300, y: cy - 240}} fps={fps} frame={frame + 14}
          from={{x: cx, y: cy}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #E3F3FF, #2FA4FF 70%)', borderRadius: '50%', boxShadow: '0 0 16px rgba(47,164,255,.95)', height: 17, width: 17}} />}
          to={{x: portrait ? 540 : 720, y: 160}} travelSeconds={1.6}
        />
      </Layer>
      <Callout anchor={{x: cx, y: cy, z: 0}} color="#8FD4FF" dx={portrait ? -180 : -420} dy={-210} fontFamily={font} progress={window01(frame, START[2] * fps + 62, START[3] * fps + 4, 22, 14)}>
        নীল আলো ছড়িয়ে পড়ে
      </Callout>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S4: red passes straight ---------- */
const Scene4: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const beamP = prog(frame, START[3] * fps + 14, 55);
  return (
    <>
      <Bg background="linear-gradient(180deg,#0A2C5E 0%,#1B5FA8 45%,#6FBCEC 82%,#D8F1FC 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-800 + frame * 0.35} y={-650}><VolumetricCloud scale={0.9} /></At>
        <At x={480 + frame * 0.3} y={-720}><VolumetricCloud scale={0.75} /></At>
        <Sun x={portrait ? -560 : -720} y={-360} r={80} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* faint scattered blue background */}
          {Array.from({length: 18}, (_, i) => (
            <line
              key={i} opacity="0.28" stroke="#8FD4FF" strokeLinecap="round" strokeWidth="5"
              x1={-700 + ((i * 211) % 1400)} x2={-700 + ((i * 211) % 1400) + Math.cos(i * 2.4) * 130}
              y1={-420 + ((i * 149) % 700)} y2={-420 + ((i * 149) % 700) + Math.sin(i * 2.4) * 130}
            />
          ))}
          {/* straight red/orange beams */}
          {[-190, -60, 70, 200].map((y, i) => (
            <React.Fragment key={y}>
              <line opacity={0.4 * beamP} stroke={i % 2 ? '#FF8C24' : '#FF3B3B'} strokeLinecap="round" strokeWidth="30" x1={portrait ? -620 : -800} x2={interpolate(beamP, [0, 1], [portrait ? -620 : -800, portrait ? 640 : 820])} y1={y - 90} y2={y + 60} />
              <line opacity={beamP} stroke={i % 2 ? '#FFA53B' : '#FF5147'} strokeLinecap="round" strokeWidth="13" x1={portrait ? -620 : -800} x2={interpolate(beamP, [0, 1], [portrait ? -620 : -800, portrait ? 640 : 820])} y1={y - 90} y2={y + 60} />
            </React.Fragment>
          ))}
          {MOLECULES.map(([x, y, r], i) => (
            <Molecule key={i} opacity={0.75} r={r * 0.82} rot={i * 41 - frame * 0.12} x={x + Math.sin((frame + i * 29) / 36) * 11} y={y + 40} />
          ))}
          <path d="M-2600 470 Q0 400 2600 470 L2600 1700 L-2600 1700 Z" fill="#3E7D5B" opacity="0.9" />
        </Svg>
        <FlowDots
          active={beamP} count={6} ctrl={{x: 0, y: -40}} fps={fps} frame={frame}
          from={{x: portrait ? -600 : -780, y: -150}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFE3D2, #FF3B3B 70%)', borderRadius: '50%', boxShadow: '0 0 16px rgba(255,59,59,.95)', height: 18, width: 18}} />}
          to={{x: portrait ? 620 : 800, y: 10}} travelSeconds={1.5}
        />
      </Layer>
      <Callout anchor={{x: 120, y: -60, z: 0}} color="#FFA53B" dx={portrait ? -160 : -80} dy={-300} fontFamily={font} progress={window01(frame, START[3] * fps + 40, START[4] * fps + 4, 22, 14)}>
        লাল কম ছড়ায়, সোজা যায়
      </Callout>
    </>
  );
};

/* ---------- S5: midday, scattered blue reaches eye ---------- */
const Scene5: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const eyeP = prog(frame, START[4] * fps + 30, 32);
  const eyeX = portrait ? -380 : -600;
  const eyeY = 40;
  return (
    <>
      <Bg background="linear-gradient(180deg,#0B63B4 0%,#35A0E0 44%,#A5DCF6 78%,#EAF8FD 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-950 + frame * 0.5} y={-720}><VolumetricCloud scale={1.05} /></At>
        <At x={150 + frame * 0.38} y={-800}><VolumetricCloud scale={0.8} /></At>
        <Sun x={620} y={-400} />
        <Svg>
          <path d="M-3000 320 L-2100 20 L-1600 -140 L-1100 70 L-600 -90 L-100 90 L500 -60 L1100 80 L1700 -120 L2400 30 L3000 -30 L3000 1500 L-3000 1500 Z" fill="#6FA3C4" opacity="0.75" />
        </Svg>
      </Layer>
      <Layer z={700}>
        <Svg>
          <defs><SvgLit base="#52936B" id="ak5-hill" /></defs>
          <path d="M-2300 350 Q-1300 130 -400 300 T 1300 270 T 2300 320 L2300 1500 L-2300 1500 Z" fill="url(#ak5-hill)" />
          <RealisticTree scale={1.0} x={portrait ? 470 : 800} y={320} />
          <SmallHouse roofColor="#3B6E8C" scale={1.4} x={portrait ? 330 : 540} y={335} />
        </Svg>
        <GlidingBirds count={3} frame={frame} startX={-700} y={-360} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <defs>
            <linearGradient id="ak5-field" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#83CE64" /><stop offset="1" stopColor="#438A3C" />
            </linearGradient>
          </defs>
          <path d="M-2600 335 Q0 312 2600 335 L2600 1700 L-2600 1700 Z" fill="url(#ak5-field)" />
          {/* scattered blue rays converging to eye */}
          {[[-520, -430], [-140, -500], [260, -460], [640, -330], [-700, -120], [420, -140]].map(([x, y], i) => (
            <line key={i} opacity={0.35 + eyeP * 0.4} stroke="#4DB2FF" strokeDasharray="16 14" strokeLinecap="round" strokeWidth="8" x1={x} x2={eyeX + 90} y1={y} y2={eyeY - 10} />
          ))}
          {MOLECULES.slice(0, 8).map(([x, y, r], i) => (
            <Molecule key={i} opacity={0.5} r={r * 0.6} rot={i * 53 + frame * 0.2} x={x} y={y - 60} />
          ))}
        </Svg>
        <FlowDots
          active={eyeP} count={6} ctrl={{x: -160, y: -330}} fps={fps} frame={frame}
          from={{x: 260, y: -450}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #E3F3FF, #2FA4FF 70%)', borderRadius: '50%', boxShadow: '0 0 16px rgba(47,164,255,.95)', height: 18, width: 18}} />}
          to={{x: eyeX + 95, y: eyeY - 8}} travelSeconds={1.7}
        />
        <Eye iris="#2FA4FF" opacity={eyeP} scale={1.25} x={eyeX} y={eyeY} />
      </Layer>
      <Callout anchor={{x: eyeX + 60, y: eyeY - 40, z: 0}} color="#8FD4FF" dx={portrait ? 60 : 130} dy={-230} fontFamily={font} progress={window01(frame, START[4] * fps + 58, START[5] * fps + 4, 22, 14)}>
        ছড়ানো নীল চোখে পৌঁছায়
      </Callout>
    </>
  );
};

/* ---------- S6: dusty room torch (everyday example) ---------- */
const Scene6: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const torchP = prog(frame, START[5] * fps + 16, 34);
  const tx = portrait ? -470 : -640;
  const ty = 60;
  return (
    <>
      <Bg background="linear-gradient(180deg,#2B2118 0%,#453322 55%,#241A12 100%)" opacity={opacity} />
      <Layer z={900}>
        <Svg>
          {/* wall panels + window with evening light */}
          <rect fill="#54402C" height="1200" width="5200" x="-2600" y="-800" />
          {Array.from({length: 12}, (_, i) => (
            <line key={i} opacity="0.35" stroke="#3A2C1E" strokeWidth="5" x1={-1600 + i * 290} x2={-1600 + i * 290} y1="-620" y2="300" />
          ))}
          <g transform={`translate(${portrait ? 380 : 560} -330)`}>
            <rect fill="#1E2C44" height="330" rx="10" stroke="#8A6B45" strokeWidth="14" width="270" x="-135" y="-165" />
            <rect fill="#F2A65A" height="150" opacity="0.85" width="242" x="-121" y="-8" />
            <circle cx="-40" cy="60" fill="#FFD98A" r="42" />
            <line stroke="#8A6B45" strokeWidth="10" x1="0" x2="0" y1="-165" y2="165" />
            <line stroke="#8A6B45" strokeWidth="10" x1="-135" x2="135" y1="0" y2="0" />
          </g>
          {/* shelf with books */}
          <g transform={`translate(${portrait ? -420 : -560} -380)`}>
            <rect fill="#6E4A2C" height="16" width="430" x="-215" y="60" />
            {['#B84D4D', '#3B6E8C', '#3FAE6B', '#E8A33D', '#7A4FD0', '#C45A42', '#2E8FD6'].map((c, i) => (
              <rect fill={c} height={86 + (i % 3) * 14} key={c} rx="4" width="38" x={-195 + i * 52} y={60 - (86 + (i % 3) * 14)} />
            ))}
          </g>
          {/* picture frame */}
          <g transform="translate(60 -400)">
            <rect fill="#7FB6D9" height="170" rx="8" stroke="#C9A227" strokeWidth="12" width="260" x="-130" y="-85" />
            <circle cx="62" cy="-38" fill="#FFE07A" r="28" />
            <path d="M-130 85 L-50 -10 L30 45 L80 0 L130 85 Z" fill="#4A8972" />
          </g>
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* floor + rug */}
          <path d="M-2600 300 L2600 300 L2600 1700 L-2600 1700 Z" fill="#33241A" />
          <ellipse cx="80" cy="430" fill="#7A3434" opacity="0.9" rx="620" ry="95" />
          <ellipse cx="80" cy="430" fill="none" opacity="0.6" rx="520" ry="72" stroke="#E8C98A" strokeWidth="6" />
          {/* table + chair silhouettes */}
          <g fill="#241812">
            <rect height="26" rx="6" width="560" x="120" y="215" />
            <rect height="150" width="26" x="155" y="240" />
            <rect height="150" width="26" x="620" y="240" />
            <rect height="190" rx="8" width="24" x="-60" y="60" />
            <rect height="24" rx="6" width="150" x="-60" y="215" />
            <rect height="150" width="22" x="-52" y="238" />
            <rect height="150" width="22" x="52" y="238" />
          </g>
          <rect fill="#E8DCC2" height="52" rx="5" transform="rotate(-6 330 190)" width="150" x="255" y="165" />
          {/* torch beam cone */}
          <polygon fill="#FFE9A8" opacity={0.34 * torchP} points={`${tx + 70},${ty - 16} ${portrait ? 620 : 820},${ty - 300} ${portrait ? 620 : 820},${ty + 300} ${tx + 70},${ty + 16}`} />
          <polygon fill="#FFF6D8" opacity={0.4 * torchP} points={`${tx + 70},${ty - 9} ${portrait ? 620 : 820},${ty - 165} ${portrait ? 620 : 820},${ty + 165} ${tx + 70},${ty + 9}`} />
          {/* dust particles glowing in beam */}
          <g opacity={torchP}>
            {Array.from({length: 60}, (_, i) => {
              const fx = ((i * 197 + frame * (0.5 + (i % 4) * 0.22)) % 1150) / 1150;
              const spread = 30 + fx * 250;
              const dy = Math.sin(i * 12.9) * spread + Math.sin((frame + i * 17) / 26) * 12;
              return (
                <circle
                  cx={tx + 90 + fx * (portrait ? 980 : 1330)} cy={ty + dy}
                  fill="#FFF2C4" key={i} opacity={0.35 + (i % 4) * 0.16} r={3 + (i % 4) * 1.6}
                />
              );
            })}
          </g>
          {/* torch body */}
          <g transform={`translate(${tx} ${ty}) rotate(-4)`}>
            <rect fill="#2E3A46" height="44" rx="12" width="120" x="-110" y="-22" />
            <polygon fill="#46586A" points="10,-30 62,-18 62,18 10,30" />
            <ellipse cx="62" cy="0" fill="#FFFDF2" rx="10" ry="19" />
            <rect fill="#E85D26" height="14" rx="6" width="34" x="-70" y="-32" />
          </g>
        </Svg>
        <ContactShadow opacity={0.45} width={620} x={400} y={398} />
      </Layer>
      <Callout anchor={{x: 60, y: -40, z: 0}} color="#FFE9A8" dx={portrait ? -140 : -120} dy={-300} fontFamily={font} progress={window01(frame, START[5] * fps + 52, START[6] * fps + 4, 22, 14)}>
        ধুলোয় আলো ছড়িয়ে পড়ে
      </Callout>
    </>
  );
};

/* ---------- S7: sunset river, long air path ---------- */
const Scene7: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity}) => {
  const pathP = prog(frame, START[6] * fps + 18, 70);
  const sunX = portrait ? -500 : -640;
  const sunY = 55;
  return (
    <>
      <Bg background="linear-gradient(180deg,#2C2A5E 0%,#7A3E6E 34%,#D95F43 62%,#F6A44E 82%,#FFD98A 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-850 + frame * 0.3} y={-620}><VolumetricCloud darkness={0.65} scale={1.0} /></At>
        <At x={420 + frame * 0.25} y={-700}><VolumetricCloud darkness={0.55} scale={0.8} /></At>
        <Svg>
          <path d="M-3000 240 L-2100 40 L-1500 -60 L-900 90 L-300 -30 L400 80 L1100 -40 L1800 70 L3000 0 L3000 900 L-3000 900 Z" fill="#4A3560" opacity="0.85" />
        </Svg>
        <Sun r={105} warm={1} x={sunX} y={sunY} />
      </Layer>
      <Layer z={700}>
        <Svg>
          <path d="M-2300 300 Q-1200 190 -300 275 T 1400 260 T 2300 300 L2300 900 L-2300 900 Z" fill="#3A2A4A" />
          <RealisticTree scale={1.05} x={portrait ? 500 : 840} y={300} />
          <RealisticTree flip scale={0.85} x={portrait ? -540 : -880} y={295} />
        </Svg>
        <GlidingBirds count={5} frame={frame} speed={1.1} startX={-800} y={-300} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          {/* river */}
          <defs>
            <linearGradient id="ak7-river" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#E87A4E" /><stop offset="0.4" stopColor="#9A4A6E" /><stop offset="1" stopColor="#2C2A5E" />
            </linearGradient>
          </defs>
          <path d="M-2600 315 Q0 285 2600 315 L2600 1700 L-2600 1700 Z" fill="url(#ak7-river)" />
          {/* sun reflection shimmer */}
          {Array.from({length: 16}, (_, i) => (
            <rect
              fill="#FFD98A" height="7" key={i} opacity={0.35 + (i % 3) * 0.18} rx="4"
              width={90 + i * 16 + Math.sin((frame + i * 13) / 9) * 22}
              x={sunX - 45 - i * 8 + Math.sin((frame + i * 19) / 11) * 14} y={335 + i * 26}
            />
          ))}
          {/* boat silhouette */}
          <g fill="#1E1830" transform={`translate(${portrait ? 330 : 480} 360)`}>
            <path d="M-130 0 L130 0 L88 42 L-88 42 Z" />
            <rect height="95" width="9" x="-5" y="-95" />
            <polygon points="4,-92 4,-8 78,-8" fill="#2A2140" />
            <circle cx="-52" cy="-26" r="15" />
            <path d="M-66 -12 L-38 -12 L-34 2 L-70 2 Z" />
          </g>
          {/* reeds */}
          {Array.from({length: 22}, (_, i) => (
            <path
              d={`M${-900 + i * 86} 445 Q${-894 + i * 86 + Math.sin((frame + i * 9) / 18) * 6} 395 ${-888 + i * 86} ${352 + (i % 4) * 14}`}
              fill="none" key={i} opacity="0.85" stroke="#241A36" strokeLinecap="round" strokeWidth="4.5"
            />
          ))}
          {/* LONG air path: slanted band full of molecules */}
          <polygon fill="#BDE7F7" opacity={0.13 + pathP * 0.12} points={`${sunX + 60},${sunY - 60} ${portrait ? 600 : 800},-330 ${portrait ? 660 : 870},-240 ${sunX + 90},${sunY + 30}`} />
          <line opacity={pathP} stroke="#FFE9A8" strokeDasharray="22 16" strokeLinecap="round" strokeWidth="9" x1={sunX + 70} x2={interpolate(pathP, [0, 1], [sunX + 70, portrait ? 620 : 820])} y1={sunY - 18} y2={-285} />
          {Array.from({length: 20}, (_, i) => {
            const fx = i / 19;
            const x = sunX + 110 + fx * ((portrait ? 600 : 800) - sunX - 60);
            const y = sunY - 18 - fx * 267 + Math.sin(i * 7.3) * 24;
            return <Molecule key={i} opacity={0.35 + pathP * 0.55} r={17 + (i % 3) * 5} rot={i * 47 + frame * 0.18} x={x} y={y} />;
          })}
        </Svg>
        <FlowDots
          active={pathP} count={7} ctrl={{x: 60, y: -60}} fps={fps} frame={frame}
          from={{x: sunX + 80, y: sunY - 20}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFF2C4, #FF8C24 70%)', borderRadius: '50%', boxShadow: '0 0 16px rgba(255,140,36,.95)', height: 18, width: 18}} />}
          to={{x: portrait ? 610 : 810, y: -280}} travelSeconds={2.1}
        />
      </Layer>
      <Callout anchor={{x: 60, y: -170, z: 0}} color="#FFD98A" dx={portrait ? -170 : -140} dy={-190} fontFamily={font} progress={window01(frame, START[6] * fps + 58, START[7] * fps + 4, 22, 14)}>
        অনেক বেশি বাতাসের পথ
      </Callout>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

/* ---------- S8: blue lost, red-orange reaches eye ---------- */
const Scene8: React.FC<SceneProps> = ({frame, fps, font, portrait, opacity}) => {
  const fadeP = prog(frame, START[7] * fps + 20, 60);
  const eyeP = prog(frame, START[7] * fps + 48, 32);
  const eyeX = portrait ? 390 : 560;
  const eyeY = -60;
  const sunX = portrait ? -520 : -680;
  return (
    <>
      <Bg background="linear-gradient(180deg,#1E1B4A 0%,#5E2E5E 36%,#C44E3E 66%,#F68A3E 88%,#FFC46B 100%)" opacity={opacity} />
      <Layer z={1500}>
        <At x={-700 + frame * 0.28} y={-640}><VolumetricCloud darkness={0.7} scale={0.95} /></At>
        <At x={560 + frame * 0.22} y={-720}><VolumetricCloud darkness={0.6} scale={0.75} /></At>
        <Svg>
          <path d="M-3000 300 L-2000 90 L-1300 10 L-600 130 L200 40 L1000 140 L1900 50 L3000 130 L3000 1000 L-3000 1000 Z" fill="#33224A" opacity="0.9" />
        </Svg>
        <Sun r={110} warm={1} x={sunX} y={105} />
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <path d="M-2600 340 Q0 300 2600 340 L2600 1700 L-2600 1700 Z" fill="#241A36" />
          <RealisticTree scale={1.0} x={portrait ? -520 : -790} y={345} />
          {/* blue rays dying along the path */}
          {[-240, -150, -60].map((dy, i) => (
            <line
              key={dy} opacity={0.75 * (1 - fadeP)} stroke="#4DB2FF" strokeDasharray="18 16" strokeLinecap="round" strokeWidth="9"
              x1={sunX + 90} x2={interpolate(fadeP, [0, 1], [eyeX - 120, sunX + 330 + i * 60])} y1={120 + dy * 0.4} y2={eyeY + dy * 0.55}
            />
          ))}
          {/* scattered blue dots fading out */}
          {Array.from({length: 26}, (_, i) => {
            const fx = (i * 137 % 100) / 100;
            return (
              <circle
                cx={sunX + 160 + fx * ((portrait ? 760 : 1080))} cy={-260 + ((i * 89) % 330)}
                fill="#8FD4FF" key={i} opacity={0.65 * (1 - fadeP) * (1 - fx * 0.6)} r={5 + (i % 3) * 2}
              />
            );
          })}
          {/* red-orange beam surviving to the eye */}
          <line opacity={0.42 * eyeP} stroke="#FF7A2E" strokeLinecap="round" strokeWidth="34" x1={sunX + 95} x2={eyeX - 105} y1={128} y2={eyeY + 6} />
          <line opacity={eyeP} stroke="#FF9A3B" strokeLinecap="round" strokeWidth="15" x1={sunX + 95} x2={eyeX - 105} y1={128} y2={eyeY + 6} />
          <line opacity={0.85 * eyeP} stroke="#FF5147" strokeLinecap="round" strokeWidth="8" x1={sunX + 95} x2={eyeX - 105} y1={152} y2={eyeY + 26} />
          {Array.from({length: 14}, (_, i) => {
            const fx = i / 13;
            return (
              <Molecule
                key={i} opacity={0.8} r={16 + (i % 3) * 5} rot={i * 39 - frame * 0.15}
                x={sunX + 170 + fx * ((portrait ? 720 : 1040))} y={90 - fx * 130 + Math.sin(i * 6.1) * 40}
              />
            );
          })}
        </Svg>
        <FlowDots
          active={eyeP} count={6} ctrl={{x: 0, y: 30}} fps={fps} frame={frame}
          from={{x: sunX + 110, y: 130}}
          render={() => <div style={{background: 'radial-gradient(circle at 35% 35%, #FFE3C4, #FF7A2E 70%)', borderRadius: '50%', boxShadow: '0 0 18px rgba(255,122,46,.95)', height: 19, width: 19}} />}
          to={{x: eyeX - 100, y: eyeY + 6}} travelSeconds={1.8}
        />
        <Eye iris="#E87A2E" opacity={eyeP} scale={1.12} x={eyeX} y={eyeY} />
      </Layer>
      <Callout anchor={{x: -40, y: -200, z: 0}} color="#FFB35C" dx={portrait ? -180 : -150} dy={-170} fontFamily={font} progress={window01(frame, START[7] * fps + 66, START[8] * fps + 4, 22, 14)}>
        লাল-কমলা টিকে যায়
      </Callout>
    </>
  );
};

/* ---------- S9: split sky rule card ---------- */
const Scene9: React.FC<SceneProps> = ({frame, portrait, p, opacity}) => {
  const sway = idle(frame, 2, 1);
  return (
    <>
      <Bg
        background={
          portrait
            ? 'linear-gradient(180deg,#0B63B4 0%,#35A0E0 34%,#7A3E6E 62%,#E87A3E 100%)'
            : 'linear-gradient(90deg,#0B63B4 0%,#35A0E0 38%,#8A5A7E 62%,#E87A3E 100%)'
        }
        opacity={opacity}
      />
      <Layer z={1500}>
        <At x={-820 + frame * 0.4} y={-680}><VolumetricCloud scale={0.95} /></At>
        <At x={560 + frame * 0.28} y={-660}><VolumetricCloud darkness={0.55} scale={0.85} /></At>
        <Sun r={82} x={portrait ? -360 : -620} y={portrait ? -560 : -350} />
        <Sun r={92} warm={1} x={portrait ? 360 : 640} y={portrait ? 240 : 130} />
        <Svg>
          <path d="M-3000 330 L-2000 120 L-1200 30 L-400 150 L500 60 L1400 160 L2200 70 L3000 150 L3000 1100 L-3000 1100 Z" fill="#2E3A5E" opacity="0.55" />
        </Svg>
      </Layer>
      <Layer blur z={0}>
        <Svg>
          <path d="M-2600 360 Q0 325 2600 360 L2600 1700 L-2600 1700 Z" fill="#274435" />
          <RealisticTree scale={1.0} x={portrait ? -500 : -820} y={365} />
          <RealisticTree flip scale={1.0} x={portrait ? 510 : 850} y={365} />
          {/* blue scatter left / red straight right */}
          {Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return (
              <line
                key={i} opacity="0.55" stroke="#8FD4FF" strokeLinecap="round" strokeWidth="6"
                x1={portrait ? -360 : -470} x2={(portrait ? -360 : -470) + Math.cos(a) * (120 + (i % 3) * 36)}
                y1={-60} y2={-60 + Math.sin(a) * (120 + (i % 3) * 36)}
              />
            );
          })}
          <line opacity="0.9" stroke="#FF9A3B" strokeLinecap="round" strokeWidth="13" x1={portrait ? 560 : 760} x2={portrait ? 190 : 300} y1={105} y2={-30} />
          <line opacity="0.85" stroke="#FF5147" strokeLinecap="round" strokeWidth="8" x1={portrait ? 560 : 760} x2={portrait ? 190 : 300} y1={140} y2={8} />
          <g transform={`rotate(${sway.rot} 0 0)`}>
            <Molecule r={34} rot={frame * 0.4} x={portrait ? -360 : -470} y={-60} />
          </g>
        </Svg>
        <GlidingBirds count={4} frame={frame} speed={1.2} startX={-750} y={-280} />
      </Layer>
      <div style={{display: 'none'}}>{p}</div>
    </>
  );
};

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];

const Akash: React.FC<{portrait?: boolean}> = ({portrait}) => {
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
  const camera = {
    x: -55 + 110 * p,
    y: (portrait ? -130 : 8) - 26 * p,
    zoom: portrait ? 0.7 : 1,
    dolly: 150 * p,
    roll: Math.sin(p * Math.PI) * 0.7,
    focusZ: 0,
  };
  const titleP = window01(frame, 4, START[1] * fps - 8, 18, 16);
  const ruleP = prog(frame, START[8] * fps + 14, 30);
  const renderScene = (i: number, opacity: number) => {
    const C = SCENES[i];
    return <C font={font} fps={fps} frame={frame} local={t - START[i]} opacity={opacity} p={i === sceneIdx ? p : 1} portrait={portrait} />;
  };
  return (
    <Stage background="#0B3D7A" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(sceneIdx - 1, prevOpacity) : null}
      {renderScene(sceneIdx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <CinemaGrade grain={0.04} vignette={0.26} warmBloom={0.14} />
        {/* hook title */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(6, 30, 52, 0.8)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderLeft: '8px solid #d4af37',
            borderRadius: 18,
            left: portrait ? 48 : 96,
            opacity: titleP,
            padding: '18px 34px 22px',
            position: 'absolute',
            top: portrait ? 270 : 104,
            transform: `translateY(${(1 - titleP) * -18}px)`,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 26, letterSpacing: 1}}>বিজ্ঞান · আলো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 58 : 64, lineHeight: 1.2}}>আকাশ নীল কেন?</div>
          <div style={{color: '#FFD9A8', fontFamily: font, fontSize: 34}}>সূর্যাস্ত লাল কেন?</div>
        </div>
        {/* progress dots */}
        <div style={{display: 'flex', gap: 12, left: portrait ? 48 : undefined, position: 'absolute', right: portrait ? undefined : 96, top: portrait ? 540 : 52}}>
          {START.map((_, i) => (
            <div key={i} style={{background: i <= sceneIdx ? '#d4af37' : 'rgba(255,255,255,0.4)', borderRadius: '50%', height: 14, width: 14}} />
          ))}
        </div>
        {/* rule card */}
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(6, 26, 44, 0.87)',
            border: '2px solid #d4af37',
            borderRadius: 20,
            left: '50%',
            opacity: ruleP,
            padding: portrait ? '18px 24px 22px' : '20px 46px 24px',
            position: 'absolute',
            textAlign: 'center',
            top: portrait ? 300 : 116,
            transform: `translateX(-50%) translateY(${(1 - ruleP) * -22}px) scale(${0.94 + 0.06 * ruleP})`,
            width: portrait ? 920 : undefined,
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 28}}>এক লাইনে মনে রাখো</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 40 : 46, lineHeight: 1.35}}>
            <span style={{color: '#8FD4FF'}}>নীল ছড়ায়</span> আকাশ নীল,{' '}
            <span style={{color: '#FFB35C'}}>লাল টেকে</span> সূর্যাস্ত লাল
          </div>
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const AkashNeelKeno: React.FC = () => <Akash />;
export const AkashNeelKenoShorts: React.FC = () => <Akash portrait />;
