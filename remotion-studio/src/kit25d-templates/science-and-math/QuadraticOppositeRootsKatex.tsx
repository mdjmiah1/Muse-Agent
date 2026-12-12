import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, Audio, useCurrentFrame, useVideoConfig } from "remotion";
import katex from "katex";
import "katex/dist/katex.min.css";
import { z } from "zod";
import { useBanglaFont } from "../../kit25d/font";

const fontFamily = '"Tiro Bangla", "Nirmala UI", "Noto Sans Bengali", sans-serif';

export const QUADRATIC_OPPOSITE_ROOTS_DURATION = 2586;

export const quadraticOppositeRootsSchema = z.object({
  lang: z.enum(["bn", "en", "hi"]).default("bn"),
  audioSrc: z.string().optional(),
});

export type Lang = "bn" | "en" | "hi";
export type Props = z.infer<typeof quadraticOppositeRootsSchema>;

// ---------- KaTeX ----------
const tex = (s: string, display = false) =>
  katex.renderToString(s, {
    displayMode: display,
    throwOnError: false,
    macros: {
      "\\Al": "{\\color{#ffe066}\\alpha}",
      "\\Be": "{\\color{#8ecae6}\\beta}",
      "\\mAl": "{\\color{#8ecae6}-\\alpha}",
    },
  });

const Rich: React.FC<{ s: string }> = ({ s }) => (
  <>
    {s.split(/(\$[^$]+\$)/).map((p, i) =>
      p.length > 1 && p.startsWith("$") ? (
        <span key={i} dangerouslySetInnerHTML={{ __html: tex(p.slice(1, -1)) }} />
      ) : (
        <React.Fragment key={i}>{p}</React.Fragment>
      )
    )}
  </>
);
const Tex: React.FC<{ t: string }> = ({ t }) => <div dangerouslySetInnerHTML={{ __html: tex(t, true) }} />;

// ---------- Text (math inside $...$) ----------
const r = String.raw;
const T: Record<Lang, Record<string, string>> = {
  bn: {
    q: "প্রশ্ন",
    qt: r`$ax^2 + bx + c = 0\ (a > 0)$ এর বীজ দুটি সমান কিন্তু বিপরীত চিহ্নযুক্ত হওয়ার শর্ত হবে—`,
    ut: "আগে বুঝি, বীজ দুটি কেমন",
    u1: r`ধরি, বীজ দুটি $\Al$ ও $\Be$`,
    u2: r`সমান মান কিন্তু বিপরীত চিহ্ন $\implies \Be = \mAl$`,
    u3: r`$\therefore$ বীজ দুটির যোগফল $= \Al + (\mAl) = 0$`,
    ft: "বীজ ও সহগের সম্পর্ক",
    f1: r`বীজ দুটির যোগফল $= -\dfrac{b}{a}$`,
    f2: r`বীজ দুটির গুণফল $= \dfrac{c}{a}$`,
    f3: r`এখানে $a > 0$ এবং $\Al \neq 0$`,
    st: "ধাপে ধাপে শর্ত নির্ণয়",
    s1: r`যোগফল $= 0 \implies -\dfrac{b}{a} = 0 \implies b = 0$`,
    s2: r`গুণফল $= \Al \cdot (\mAl) = -\Al^2$`,
    s3: r`যেহেতু $\Al \neq 0$, তাই $-\Al^2 < 0$ (ঋণাত্মক)`,
    s4: r`$\dfrac{c}{a} < 0$ এবং $a > 0 \implies c < 0$`,
    at: "উত্তর",
    a1: r`সঠিক শর্ত: $b = 0,\ c < 0$`,
    a2: r`শর্টকাট: যোগফল $0 \implies b = 0$, গুণফল ঋণাত্মক $\implies c < 0$`,
  },
  en: {
    q: "Question",
    qt: r`For $ax^2 + bx + c = 0\ (a > 0)$, the condition for equal roots with opposite signs is—`,
    ut: "First, understand the roots",
    u1: r`Let the roots be $\Al$ and $\Be$`,
    u2: r`Equal magnitude, opposite signs $\implies \Be = \mAl$`,
    u3: r`$\therefore$ Sum of roots $= \Al + (\mAl) = 0$`,
    ft: "Sum and Product of Roots",
    f1: r`Sum of roots $= -\dfrac{b}{a}$`,
    f2: r`Product of roots $= \dfrac{c}{a}$`,
    f3: r`Given $a > 0$ and $\Al \neq 0$`,
    st: "Step-by-step Condition",
    s1: r`Sum $= 0 \implies -\dfrac{b}{a} = 0 \implies b = 0$`,
    s2: r`Product $= \Al \cdot (\mAl) = -\Al^2$`,
    s3: r`Since $\Al \neq 0$, $-\Al^2 < 0$ (negative)`,
    s4: r`$\dfrac{c}{a} < 0$ with $a > 0 \implies c < 0$`,
    at: "Answer",
    a1: r`Condition: $b = 0,\ c < 0$`,
    a2: r`Shortcut: sum $= 0 \implies b = 0$; product $< 0 \implies c < 0$`,
  },
  hi: {
    q: "प्रश्न",
    qt: r`$ax^2 + bx + c = 0\ (a > 0)$ के मूल समान परंतु विपरीत चिह्न के होने की शर्त होगी—`,
    ut: "पहले समझें, मूल कैसे हैं",
    u1: r`माना मूल $\Al$ और $\Be$ हैं`,
    u2: r`समान मान, विपरीत चिह्न $\implies \Be = \mAl$`,
    u3: r`$\therefore$ मूलों का योगफल $= \Al + (\mAl) = 0$`,
    ft: "मूलों और गुणांकों का संबंध",
    f1: r`मूलों का योगफल $= -\dfrac{b}{a}$`,
    f2: r`मूलों का गुणनफल $= \dfrac{c}{a}$`,
    f3: r`यहाँ $a > 0$ तथा $\Al \neq 0$`,
    st: "चरण-दर-चरण शर्त",
    s1: r`योगफल $= 0 \implies -\dfrac{b}{a} = 0 \implies b = 0$`,
    s2: r`गुणनफल $= \Al \cdot (\mAl) = -\Al^2$`,
    s3: r`चूँकि $\Al \neq 0$, अतः $-\Al^2 < 0$ (ऋणात्मक)`,
    s4: r`$\dfrac{c}{a} < 0$ और $a > 0 \implies c < 0$`,
    at: "उत्तर",
    a1: r`सही शर्त: $b = 0,\ c < 0$`,
    a2: r`शॉर्टकट: योग $0 \implies b = 0$, गुणनफल ऋणात्मक $\implies c < 0$`,
  },
};

const C = { bg: "#1f2e28", card: "rgba(244,241,232,0.06)", text: "#f4f1e8", muted: "#b8c1b8", accent: "#8ecae6", good: "#a7e8a0", warn: "#ffe066" };
const options: [string, string][] = [
  ["(a)", r`$b = 0, c = 0$`],
  ["(b)", r`$b = 0, c > 0$`],
  ["(c)", r`$b = 0, c < 0$`],
  ["(d)", r`$b > 0, c = 0$`],
];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

type Cam = { s: number; x: number; y: number };
type Key = [number, number, number, number];
const STATIC: Key[] = [[0, 1, 0, 0], [1, 1, 0, 0]];

const BoardBack: React.FC<{ cam: Cam }> = ({ cam }) => {
  const smudge = (l: string, t: string, w: string, h: string, rot: number, op: number): React.CSSProperties => ({
    position: "absolute", left: l, top: t, width: w, height: h, transform: `rotate(${rot}deg)`, filter: "blur(36px)",
    background: `radial-gradient(ellipse, rgba(255,255,255,${op}), transparent 70%)`,
  });
  return (
    <AbsoluteFill style={{ background: "#17231f", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${cam.x * 0.3}px, ${cam.y * 0.3}px) scale(${1.12 + (cam.s - 1) * 0.4})`, background: "radial-gradient(90% 70% at 30% 20%, #2c3f37 0%, #1f2e28 55%, #17231f 100%)" }}>
        <div style={smudge("5%", "58%", "65%", "24%", -8, 0.08)} />
        <div style={smudge("45%", "6%", "55%", "18%", 6, 0.06)} />
        <div style={smudge("-5%", "-4%", "40%", "30%", 20, 0.05)} />
        <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.09, mixBlendMode: "overlay" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const BoardFrame: React.FC = () => {
  const { width, height } = useVideoConfig();
  const fr = Math.round(Math.min(width, height) * 0.035);
  return (
    <AbsoluteFill style={{ boxSizing: "border-box", border: `${fr}px solid #5b3a22`, borderImage: "linear-gradient(135deg, #7a4f2b, #4a2e18 60%, #6b4423) 1", boxShadow: "inset 0 0 100px rgba(0,0,0,0.7)", pointerEvents: "none" }} />
  );
};

const useCam = (keys: Key[]): Cam => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const o = { easing: Easing.inOut(Easing.cubic), ...clamp };
  const fr = keys.map((k) => k[0]);
  return {
    s: interpolate(f, fr, keys.map((k) => k[1]), o),
    x: interpolate(f, fr, keys.map((k) => k[2]), o) * width,
    y: interpolate(f, fr, keys.map((k) => k[3]), o) * height,
  };
};

const useK = () => {
  const { width, height } = useVideoConfig();
  return height > width ? 0.85 : 1;
};

const Pop: React.FC<{ d?: number; chalk?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ d = 0, chalk, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ref = React.useRef<HTMLDivElement>(null);
  const [wh, setWh] = React.useState<[number, number]>([0, 0]);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (el && (el.offsetWidth !== wh[0] || el.offsetHeight !== wh[1])) setWh([el.offsetWidth, el.offsetHeight]);
  });
  if (!chalk) {
    const s = spring({ frame: f - d, fps, config: { damping: 14, stiffness: 120 } });
    return <div style={{ opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 40}px) scale(${0.9 + 0.1 * s})`, clipPath: `inset(-20px ${Math.max(0, 1 - s) * 100}% -20px -20px)`, ...style }}>{children}</div>;
  }
  const t = Math.min(1, Math.max(0, (f - d) / chalk));
  const p = Math.min(1, Math.max(0, t * t * (3 - 2 * t) * 0.3 + t * 0.7 + 0.014 * Math.sin(t * 38) * t * (1 - t) * 4));
  const [w, h] = wh;
  const x = p * (w + 26);
  const writing = t > 0 && t < 1;
  const mask = t >= 1 ? "none" : `linear-gradient(90deg, #000 ${x - 26}px, transparent ${x}px)`;
  const tipY = h * 0.62 + Math.sin(f * 1.9) * 3;
  const dust = [0, 1, 2, 3, 4, 5].map((i) => {
    const age = (f * 1.3 + i * 7) % 16;
    const r1 = Math.sin(i * 12.9898 + Math.floor(f / 3) * 4.1) * 0.5;
    return <div key={i} style={{ position: "absolute", left: x - 6 + r1 * 22, top: tipY + 10 + age * 2.2, width: 3 + (i % 3), height: 3 + (i % 3), borderRadius: "50%", background: "#f4f1e8", opacity: (1 - age / 16) * 0.7 }} />;
  });
  return (
    <div style={{ ...style, opacity: t > 0 ? 1 : 0 }}>
      <div style={{ position: "relative", display: "inline-block", verticalAlign: "top" }}>
        <div ref={ref} style={{ padding: "0.3em 0.15em", margin: "-0.3em -0.15em", WebkitMaskImage: mask, maskImage: mask }}>{children}</div>
        {writing && (
          <>
            <div style={{ position: "absolute", left: x - 4, top: tipY - 6, width: 12, height: 34, borderRadius: 4, background: "#f4f1e8", transform: "rotate(32deg)", boxShadow: "0 0 8px rgba(255,255,255,0.6)", textShadow: "none" }} />
            {dust}
          </>
        )}
      </div>
    </div>
  );
};

const Scene: React.FC<{ title: string; cam?: Key[]; children: React.ReactNode }> = ({ title, cam: keys = STATIC, children }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const k = useK();
  const isPortrait = height > width;
  const cam = useCam(keys);
  return (
    <AbsoluteFill style={{ fontFamily, color: C.text, textShadow: "0 0 3px rgba(255,255,255,0.35)", opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>
      <BoardBack cam={cam} />
      <style>{`.katex-display{margin:0.1em 0}.katex-display>.katex{text-align:left}.mid .katex-display>.katex{text-align:center}`}</style>
      <AbsoluteFill style={{ boxSizing: "border-box", padding: isPortrait ? "140px 84px" : `${110 * k}px ${150 * k}px`, justifyContent: "center", transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
        <Pop chalk={14} style={{ fontSize: 64 * k, fontWeight: 700, color: C.accent, marginBottom: 40 * k, paddingBottom: 12 * k, borderBottom: `${3 * k}px dashed rgba(244,241,232,0.45)`, alignSelf: "flex-start" }}>{title}</Pop>
        {children}
      </AbsoluteFill>
      <BoardFrame />
    </AbsoluteFill>
  );
};

const L: React.FC<{ d: number; dur?: number; size?: number; color?: string; children: React.ReactNode }> = ({ d, dur = 40, size = 54, color = C.text, children }) => {
  const k = useK();
  return <Pop d={d} chalk={dur} style={{ fontSize: size * k, color, marginBottom: 24 * k, lineHeight: 1.5 }}>{children}</Pop>;
};

const Grid: React.FC<{ highlight?: boolean }> = ({ highlight }) => {
  const f = useCurrentFrame();
  const k = useK();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 * k }}>
      {options.map(([key, v], i) => {
        const right = highlight && key === "(c)";
        const box = (
          <div style={{ background: right ? C.good : C.card, border: right ? "none" : `${3 * k}px dashed rgba(244,241,232,0.5)`, color: right ? C.bg : highlight ? C.muted : C.text, opacity: highlight && !right ? 0.45 : 1, borderRadius: 20 * k, padding: `${24 * k}px ${34 * k}px`, fontSize: 48 * k, fontWeight: right ? 700 : 400, transform: right ? `scale(${1 + 0.08 * interpolate(f, [10, 30], [0, 1], clamp)})` : undefined, display: "flex", alignItems: "center", gap: 16 * k }}>
            <span>{key}</span>
            <Rich s={v} />
            {right ? <span>✓</span> : null}
          </div>
        );
        return highlight ? <div key={key}>{box}</div> : <Pop key={key} d={260 + i * 18}>{box}</Pop>;
      })}
    </div>
  );
};

type S = { t: Record<string, string> };

// Scene 1: 0s - 14.75s (frames 0..442)
const Question: React.FC<S> = ({ t }) => (
  <Scene title={t.q}>
    <L d={12} dur={160} size={50}><Rich s={t.qt} /></L>
    <div style={{ marginTop: 24 }}><Grid /></div>
  </Scene>
);

// Scene 2: 14.75s - 33.50s (frames 442..1005, dur 563)
const Understand: React.FC<S> = ({ t }) => {
  const f = useCurrentFrame();
  const k = useK();
  const g = interpolate(f, [170, 260], [0, 1], clamp);
  return (
    <Scene title={t.ut}>
      <L d={10} dur={75}><Rich s={t.u1} /></L>
      <L d={120} dur={110}><Rich s={t.u2} /></L>
      <div style={{ display: "flex", alignItems: "center", gap: 40 * k, height: 140 * k, margin: "8px 0 18px" }}>
        <div style={{ width: 170 * k, height: 96 * k, background: C.warn, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 * k, color: C.bg, fontWeight: 700 }}>
          +α
        </div>
        <div style={{ width: 170 * k * g, height: 96 * k, background: C.accent, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 * k, color: C.bg, fontWeight: 700, overflow: "hidden" }}>
          -α
        </div>
      </div>
      <L d={340} dur={120} color={C.good}><Rich s={t.u3} /></L>
    </Scene>
  );
};

// Scene 3: 33.50s - 43.50s (frames 1005..1305, dur 300)
const Formula: React.FC<S> = ({ t }) => {
  const k = useK();
  return (
    <Scene title={t.ft}>
      <Pop d={10} chalk={45} style={{ fontSize: 72 * k, textAlign: "center", color: C.warn, margin: `${14 * k}px 0 ${36 * k}px` }}>
        <div className="mid"><Tex t={String.raw`ax^2 + bx + c = 0`} /></div>
      </Pop>
      <L d={75} dur={75} size={46}><Rich s={t.f1} /></L>
      <L d={170} dur={75} size={46}><Rich s={t.f2} /></L>
      <L d={245} dur={45} size={46} color={C.accent}><Rich s={t.f3} /></L>
    </Scene>
  );
};

// Scene 4: 43.50s - 72.50s (frames 1305..2175, dur 870)
const Solve: React.FC<S> = ({ t }) => (
  <Scene title={t.st} cam={[[0,1,0,0],[410,1,0,0],[440,1.06,0,0],[760,1.06,0,0],[800,1,0,0]]}>
    <L d={10} dur={130} size={44} color={C.good}><Rich s={t.s1} /></L>
    <L d={260} dur={120} size={44}><Rich s={t.s2} /></L>
    <L d={450} dur={140} size={44} color={C.warn}><Rich s={t.s3} /></L>
    <L d={680} dur={130} size={48} color={C.good}><Rich s={t.s4} /></L>
  </Scene>
);

// Scene 5: 72.50s - 86.17s (frames 2175..2586, dur 411)
const Answer: React.FC<S> = ({ t }) => {
  const k = useK();
  return (
    <Scene title={t.at} cam={[[0,1,0,0],[18,1.08,0,0.04],[90,1.08,0,0.04],[120,1,0,0]]}>
      <Grid highlight />
      <Pop d={40} chalk={70} style={{ fontSize: 56 * k, marginTop: 46 * k, color: C.good, textAlign: "center" }}><Rich s={t.a1} /></Pop>
      <Pop d={165} chalk={120} style={{ fontSize: 44 * k, marginTop: 18 * k, color: C.muted, textAlign: "center" }}><Rich s={t.a2} /></Pop>
    </Scene>
  );
};

export const QuadraticOppositeRootsKatex: React.FC<Props> = ({ lang = "bn", audioSrc }) => {
  useBanglaFont();
  const t = T[lang] ?? T.bn;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {audioSrc ? <Audio src={audioSrc} /> : null}
      <Sequence from={0} durationInFrames={442}><Question t={t} /></Sequence>
      <Sequence from={442} durationInFrames={563}><Understand t={t} /></Sequence>
      <Sequence from={1005} durationInFrames={300}><Formula t={t} /></Sequence>
      <Sequence from={1305} durationInFrames={870}><Solve t={t} /></Sequence>
      <Sequence from={2175} durationInFrames={411}><Answer t={t} /></Sequence>
    </AbsoluteFill>
  );
};
