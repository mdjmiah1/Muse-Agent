import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, staticFile, Audio, useCurrentFrame, useVideoConfig } from "remotion";
import katex from "katex";
import "katex/dist/katex.min.css";
import { z } from "zod";
import { useBanglaFont } from "../../kit25d/font";

const fontFamily = '"Tiro Bangla", "Nirmala UI", "Noto Sans Bengali", sans-serif';

export const SIMPLE_INTEREST_KATEX_DURATION = 1298;

export const simpleInterestSchema = z.object({
  lang: z.enum(["bn", "en", "hi"]).default("bn"),
  enableAudio: z.boolean().default(true),
});

export type Lang = "bn" | "en" | "hi";
export type Props = z.infer<typeof simpleInterestSchema>;

// ---------- KaTeX ----------
// \Pp = yellow P, \Tp = yellow 2P
const tex = (s: string, display = false) =>
  katex.renderToString(s, {
    displayMode: display,
    throwOnError: false,
    macros: { "\\Pp": "{\\color{#ffe066}P}", "\\Tp": "{\\color{#ffe066}2P}" },
  });

// Text with inline math between $...$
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
    qt: "কোন মূলধন 10 বছরে দ্বিগুণ হলে, বার্ষিক সরল সুদের হার হবে—",
    ut: "আগে বুঝি, কী বলা হয়েছে",
    u1: r`ধরি, মূলধন $= \Pp$ টাকা`,
    u2: r`10 বছর পরে সুদাসল $= \Tp$`,
    u3: r`$\therefore$ সুদ = সুদাসল − মূলধন $= \Tp - \Pp = \Pp$`,
    ft: "সরল সুদের সূত্র",
    f1: r`$I$ = সুদ, $P$ = মূলধন`,
    f2: r`$R$ = বার্ষিক সুদের হার (%), $T$ = সময় (বছর)`,
    f3: r`এখানে: $I = P,\ T = 10$ বছর, $R = ?$`,
    st: "ধাপে ধাপে সমাধান",
    s2: r`দুই পাশ থেকে $\Pp$ কেটে দিই:`,
    at: "উত্তর",
    a1: r`সরল সুদের বার্ষিক হার $= 10\%$`,
    a2: r`শর্টকাট: দ্বিগুণ হতে $n$ বছর লাগলে হার $= \dfrac{100}{n}\%$`,
  },
  en: {
    q: "Question",
    qt: "A sum doubles in 10 years at simple interest. The annual rate is—",
    ut: "First, understand the problem",
    u1: r`Let the principal $= \Pp$`,
    u2: r`Amount after 10 years $= \Tp$`,
    u3: r`$\therefore$ Interest = Amount − Principal $= \Tp - \Pp = \Pp$`,
    ft: "Simple Interest Formula",
    f1: r`$I$ = Interest, $P$ = Principal`,
    f2: r`$R$ = Annual rate (%), $T$ = Time (years)`,
    f3: r`Here: $I = P,\ T = 10$ years, $R = ?$`,
    st: "Step-by-step Solution",
    s2: r`Cancel $\Pp$ from both sides:`,
    at: "Answer",
    a1: r`Annual simple interest rate $= 10\%$`,
    a2: r`Shortcut: doubles in $n$ years → rate $= \dfrac{100}{n}\%$`,
  },
  hi: {
    q: "प्रश्न",
    qt: "कोई मूलधन 10 वर्ष में दोगुना हो जाए, तो वार्षिक साधारण ब्याज की दर होगी—",
    ut: "पहले समझें, क्या दिया है",
    u1: r`माना मूलधन $= \Pp$ रुपये`,
    u2: r`10 वर्ष बाद मिश्रधन $= \Tp$`,
    u3: r`$\therefore$ ब्याज = मिश्रधन − मूलधन $= \Tp - \Pp = \Pp$`,
    ft: "साधारण ब्याज का सूत्र",
    f1: r`$I$ = ब्याज, $P$ = मूलधन`,
    f2: r`$R$ = वार्षिक दर (%), $T$ = समय (वर्ष)`,
    f3: r`यहाँ: $I = P,\ T = 10$ वर्ष, $R = ?$`,
    st: "चरण-दर-चरण हल",
    s2: r`दोनों ओर से $\Pp$ काटें:`,
    at: "उत्तर",
    a1: r`वार्षिक साधारण ब्याज दर $= 10\%$`,
    a2: r`शॉर्टकट: $n$ वर्ष में दोगुना → दर $= \dfrac{100}{n}\%$`,
  },
};

const C = { bg: "#1f2e28", card: "rgba(244,241,232,0.06)", text: "#f4f1e8", muted: "#b8c1b8", accent: "#8ecae6", good: "#a7e8a0", warn: "#ffe066" };
const options = [["(a)", "5%"], ["(b)", "10%"], ["(c)", "15%"], ["(d)", "20%"]];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- Classic chalkboard (dark): wooden frame, slate board, chalk dust smudges, grain ----------
const GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";
// Board slate: sits behind the content and moves slower than it (parallax). Scaled up so edges never show.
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

// Wooden frame: static, drawn on top of everything
const BoardFrame: React.FC = () => {
  const { width, height } = useVideoConfig();
  const fr = Math.round(Math.min(width, height) * 0.035);
  return (
    <AbsoluteFill style={{ boxSizing: "border-box", border: `${fr}px solid #5b3a22`, borderImage: "linear-gradient(135deg, #7a4f2b, #4a2e18 60%, #6b4423) 1", boxShadow: "inset 0 0 100px rgba(0,0,0,0.7)", pointerEvents: "none" }} />
  );
};

// ---------- Camera: keyframes [frame, scale, x (fraction of width), y (fraction of height)].
// Used only where a zoom helps (P-cancel step, correct answer); other scenes stay static. ----------
type Cam = { s: number; x: number; y: number };
type Key = [number, number, number, number];
const STATIC: Key[] = [[0, 1, 0, 0], [1, 1, 0, 0]];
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

// ---------- Format-aware scale: 1 for 16:9, 0.85 for 9:16 ----------
const useK = () => {
  const { width, height } = useVideoConfig();
  return height > width ? 0.85 : 1;
};

// Chalk-writing reveal: text is uncovered left-to-right at an uneven, hand-like pace, with a chalk stub and dust at the writing edge.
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

const L: React.FC<{ d: number; dur?: number; size?: number; color?: string; children: React.ReactNode }> = ({ d, dur = 40, size = 56, color = C.text, children }) => {
  const k = useK();
  return <Pop d={d} chalk={dur} style={{ fontSize: size * k, color, marginBottom: 28 * k, lineHeight: 1.5 }}>{children}</Pop>;
};

const Grid: React.FC<{ highlight?: boolean }> = ({ highlight }) => {
  const f = useCurrentFrame();
  const k = useK();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 * k }}>
      {options.map(([key, v], i) => {
        const right = highlight && key === "(b)";
        const box = (
          <div style={{ background: right ? C.good : C.card, border: right ? "none" : `${3 * k}px dashed rgba(244,241,232,0.5)`, color: right ? C.bg : highlight ? C.muted : C.text, opacity: highlight && !right ? 0.45 : 1, borderRadius: 20 * k, padding: `${26 * k}px ${36 * k}px`, fontSize: 50 * k, fontWeight: right ? 700 : 400, transform: right ? `scale(${1 + 0.08 * interpolate(f, [10, 30], [0, 1], clamp)})` : undefined }}>
            {key} {v} {right ? "✓" : ""}
          </div>
        );
        return highlight ? <div key={key}>{box}</div> : <Pop key={key} d={100 + i * 10}>{box}</Pop>;
      })}
    </div>
  );
};

type S = { t: Record<string, string> };

const Question: React.FC<S> = ({ t }) => (
  <Scene title={t.q}>
    <L d={6} dur={70} size={54}>{t.qt}</L>
    <div style={{ marginTop: 30 }}><Grid /></div>
  </Scene>
);

const Understand: React.FC<S> = ({ t }) => {
  const f = useCurrentFrame();
  const k = useK();
  const g = interpolate(f, [60, 105], [0, 1], clamp);
  const bar = (h: number, bg: string, label: string) => (
    <div style={{ width: 200 * k, height: h * k, background: bg, borderRadius: 12, textAlign: "center", fontSize: 40 * k, paddingTop: 36 * k, color: C.bg, fontWeight: 700, boxSizing: "border-box" }}>{label}</div>
  );
  return (
    <Scene title={t.ut}>
      <L d={5} dur={40}><Rich s={t.u1} /></L>
      <L d={51} dur={45}><Rich s={t.u2} /></L>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 60 * k, height: 260 * k, margin: "10px 0 20px" }}>
        {bar(120, C.accent, "P")}
        {bar(120 + 120 * g, C.good, "2P")}
      </div>
      <L d={121} dur={80} color={C.good}><Rich s={t.u3} /></L>
    </Scene>
  );
};

const Formula: React.FC<S> = ({ t }) => {
  const k = useK();
  return (
    <Scene title={t.ft}>
      <Pop d={47} chalk={50} style={{ fontSize: 100 * k, textAlign: "center", color: C.warn, margin: `${20 * k}px 0 ${50 * k}px` }}>
        <div className="mid"><Tex t={String.raw`I = \dfrac{P \times R \times T}{100}`} /></div>
      </Pop>
      <L d={70} dur={40} size={46}><Rich s={t.f1} /></L>
      <L d={100} dur={40} size={46}><Rich s={t.f2} /></L>
      <L d={153} dur={45} size={46} color={C.accent}><Rich s={t.f3} /></L>
    </Scene>
  );
};

const Solve: React.FC<S> = ({ t }) => (
  <Scene title={t.st} cam={[[0,1,0,0],[125,1,0,0],[145,1.07,0,0],[200,1.07,0,0],[225,1,0,0]]}>
    <L d={5} dur={30} size={42}><Tex t={String.raw`\Pp = \dfrac{\Pp \times R \times 10}{100}`} /></L>
    <L d={111} dur={40} size={40}><Rich s={t.s2} /></L>
    {/* P cancelled on both sides */}
    <L d={135} dur={35} size={42} color={C.warn}><Tex t={String.raw`\cancel{P} = \dfrac{\cancel{P} \times R \times 10}{100}`} /></L>
    <L d={177} dur={30} size={42}><Tex t={String.raw`1 = \dfrac{R \times 10}{100}`} /></L>
    <L d={257} dur={25} size={42}><Tex t={String.raw`R \times 10 = 100`} /></L>
    <L d={327} dur={30} size={54} color={C.good}><Tex t={String.raw`R = \dfrac{100}{10} = 10`} /></L>
  </Scene>
);

const Answer: React.FC<S> = ({ t }) => {
  const k = useK();
  return (
    <Scene title={t.at} cam={[[0,1,0,0],[14,1.08,0,0.04],[50,1.08,0,0.04],[70,1,0,0]]}>
      <Grid highlight />
      <Pop d={45} chalk={40} style={{ fontSize: 58 * k, marginTop: 50 * k, color: C.good, textAlign: "center" }}><Rich s={t.a1} /></Pop>
      <Pop d={95} chalk={50} style={{ fontSize: 48 * k, marginTop: 20 * k, color: C.muted, textAlign: "center" }}><Rich s={t.a2} /></Pop>
    </Scene>
  );
};

export const SimpleInterestKatex: React.FC<Props> = ({ lang = "bn", enableAudio = true }) => {
  useBanglaFont();
  const t = T[lang] ?? T.bn;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {enableAudio && (
        <>
          <Audio src={staticFile("audio/simple-interest-vo.wav")} />
          <Audio src={staticFile("audio/simple-interest-sfx.wav")} />
        </>
      )}
      <Sequence from={0} durationInFrames={171}><Question t={t} /></Sequence>
      <Sequence from={171} durationInFrames={216}><Understand t={t} /></Sequence>
      <Sequence from={387} durationInFrames={276}><Formula t={t} /></Sequence>
      <Sequence from={663} durationInFrames={375}><Solve t={t} /></Sequence>
      <Sequence from={1038} durationInFrames={260}><Answer t={t} /></Sequence>
    </AbsoluteFill>
  );
};

