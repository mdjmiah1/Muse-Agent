import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
  type CalculateMetadataFunction,
} from "remotion";
import {useBanglaFont} from "../../kit25d";

/**
 * BlueprintXrayScannerTemplate
 * ----------------------------------------------------------
 * সায়ান লেজার স্ক্যান-বার বাঁ থেকে ডানে সরে গেলে বাইরের আবরণ
 * স্বচ্ছ এক্স-রে ব্লুপ্রিন্ট হয়ে ভেতরের ঘূর্ণায়মান অংশ ও প্রবাহ দেখায়।
 *
 * subject = "turbine" | "steam" | "fiber" | "all" (তিনটাই পরপর)
 *
 * নতুন সাবজেক্ট যোগ করতে: ১) একটা Scene কম্পোনেন্ট লিখুন (নিচের Turbine/Steam/Fiber দেখুন)
 * ২) SCENES ম্যাপে বসান  ৩) defaultProps-এ title ও labels দিন।
 *
 * Install:  npm i @remotion/google-fonts
 */


export type SubjectKey = "turbine" | "steam" | "fiber";

export type LabelDef = {
  /** যে বিন্দুতে লাইন শেষ হবে (SVG 1000x600 স্পেস) */
  x: number;
  y: number;
  /** টেক্সটের অবস্থান */
  tx: number;
  ty: number;
  text: string;
};

export type BlueprintXrayScannerProps = {
  subject: SubjectKey | "all";
  accentColor: string;
  bgColor: string;
  panelColor: string;
  /** স্ক্যান শেষ হতে কত ফ্রেম লাগবে */
  scanFrames: number;
  /** স্ক্যানের পর ব্লুপ্রিন্ট কত ফ্রেম ধরে থাকবে */
  holdFrames: number;
  showGrid: boolean;
  titles: Record<SubjectKey, {title: string; subtitle: string}>;
  labels: Record<SubjectKey, LabelDef[]>;
};

export const defaultProps: BlueprintXrayScannerProps = {
  subject: "all",
  accentColor: "#22e6ff",
  bgColor: "#02070c",
  panelColor: "#05131f",
  scanFrames: 150,
  holdFrames: 120,
  showGrid: true,
  titles: {
    turbine: {title: "জলবিদ্যুৎ টারবাইন", subtitle: "পানির শক্তি যেভাবে বিদ্যুৎ হয়"},
    steam: {title: "বাষ্পীয় ইঞ্জিন", subtitle: "বাষ্প থেকে গতির জন্ম"},
    fiber: {title: "অপটিক্যাল ফাইবার", subtitle: "আলোর গতিতে তথ্যের যাত্রা"},
  },
  labels: {
    turbine: [
      {x: 150, y: 300, tx: 30, ty: 170, text: "পেনস্টক (পানির পাইপ)"},
      {x: 630, y: 70, tx: 690, ty: 45, text: "জেনারেটর"},
      {x: 560, y: 182, tx: 740, ty: 150, text: "গাইড ভ্যান"},
      {x: 610, y: 335, tx: 770, ty: 340, text: "রানার (ঘূর্ণায়মান ব্লেড)"},
      {x: 560, y: 520, tx: 730, ty: 530, text: "ড্রাফট টিউব"},
    ],
    steam: [
      {x: 155, y: 200, tx: 40, ty: 140, text: "চিমনি"},
      {x: 200, y: 340, tx: 80, ty: 490, text: "বয়লার"},
      {x: 400, y: 200, tx: 300, ty: 110, text: "বাষ্প পাইপ"},
      {x: 500, y: 360, tx: 420, ty: 450, text: "সিলিন্ডার ও পিস্টন"},
      {x: 720, y: 360, tx: 600, ty: 520, text: "কানেক্টিং রড"},
      {x: 900, y: 300, tx: 790, ty: 130, text: "ফ্লাইহুইল"},
    ],
    fiber: [
      {x: 500, y: 190, tx: 400, ty: 110, text: "বাইরের জ্যাকেট"},
      {x: 300, y: 225, tx: 100, ty: 120, text: "অ্যারামিড সুতা"},
      {x: 700, y: 262, tx: 760, ty: 130, text: "ক্ল্যাডিং"},
      {x: 500, y: 300, tx: 470, ty: 480, text: "কোর (আলোর পথ)"},
      {x: 800, y: 312, tx: 800, ty: 510, text: "আলোর স্পন্দন"},
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const W = 1000;
const H = 600;
const LEAD = 12; // স্ক্যান শুরুর আগের ফ্রেম

type Mode = "solid" | "blueprint";
type SceneProps = {mode: Mode; accent: string; t: number};

/** solid মোডে ধাতব রং, blueprint মোডে স্বচ্ছ আউটলাইন */
const sty = (mode: Mode, accent: string, solid: string) =>
  mode === "solid"
    ? {fill: solid, stroke: "#0a0d12", strokeWidth: 2}
    : {
        fill: accent,
        fillOpacity: 0.06,
        stroke: accent,
        strokeWidth: 2,
        strokeLinejoin: "round" as const,
      };

const ln = (accent: string, w = 1.5, op = 1) => ({
  stroke: accent,
  strokeWidth: w,
  strokeOpacity: op,
  fill: "none",
});

/* ------------------------------------------------------------------ */
/* Scene 1: জলবিদ্যুৎ টারবাইন                                          */
/* ------------------------------------------------------------------ */

const Turbine: React.FC<SceneProps> = ({mode, accent, t}) => {
  const s = (c: string) => sty(mode, accent, c);
  const spin = t * 5;
  const bp = mode === "blueprint";
  return (
    <g>
      {/* generator */}
      <rect x={490} y={40} width={140} height={110} rx={10} {...s("#6b4f3a")} />
      {/* penstock */}
      <rect x={0} y={235} width={400} height={130} {...s("#4a5663")} />
      {/* volute casing */}
      <circle cx={560} cy={300} r={160} {...s("#59677a")} />
      {/* draft tube */}
      <path d="M500 455 L620 455 L690 575 L430 575 Z" {...s("#3f4a57")} />
      {!bp &&
        Array.from({length: 12}).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <circle
              key={i}
              cx={560 + 148 * Math.cos(a)}
              cy={300 + 148 * Math.sin(a)}
              r={6}
              fill="#2b323b"
            />
          );
        })}

      {bp && (
        <g>
          {/* পানির প্রবাহ */}
          {[265, 300, 335].map((y) => (
            <line
              key={y}
              x1={0}
              y1={y}
              x2={400}
              y2={y}
              stroke={accent}
              strokeWidth={3}
              strokeDasharray="24 16"
              strokeDashoffset={-t * 5}
            />
          ))}
          {/* ভলিউট ঘূর্ণি প্রবাহ */}
          <circle
            cx={560}
            cy={300}
            r={138}
            fill="none"
            stroke={accent}
            strokeWidth={3}
            strokeDasharray="20 14"
            strokeDashoffset={-t * 4}
            strokeOpacity={0.8}
          />
          {/* গাইড ভ্যান */}
          {Array.from({length: 12}).map((_, i) => (
            <line
              key={i}
              x1={560}
              y1={182}
              x2={546}
              y2={205}
              transform={`rotate(${i * 30} 560 300)`}
              {...ln(accent, 3)}
            />
          ))}
          {/* শ্যাফট */}
          <rect x={550} y={150} width={20} height={116} {...ln(accent, 2)} />
          {Array.from({length: 5}).map((_, i) => {
            const y = 158 + ((i * 22 + t * 1.5) % 104);
            return <line key={i} x1={550} y1={y} x2={570} y2={y + 6} {...ln(accent, 1.5, 0.7)} />;
          })}
          {/* রানার */}
          <g transform={`rotate(${spin} 560 300)`}>
            {Array.from({length: 9}).map((_, i) => (
              <path
                key={i}
                d="M560 266 Q 600 220 575 188"
                transform={`rotate(${i * 40} 560 300)`}
                fill={accent}
                fillOpacity={0.15}
                stroke={accent}
                strokeWidth={2.5}
              />
            ))}
            <circle cx={560} cy={300} r={34} fill={accent} fillOpacity={0.2} stroke={accent} strokeWidth={2.5} />
            <line x1={535} y1={300} x2={585} y2={300} {...ln(accent, 2)} />
            <line x1={560} y1={275} x2={560} y2={325} {...ln(accent, 2)} />
          </g>
          {/* জেনারেটরের ভেতরে রোটর */}
          <circle cx={560} cy={95} r={42} {...ln(accent, 2)} />
          <g transform={`rotate(${spin} 560 95)`}>
            {Array.from({length: 6}).map((_, i) => (
              <g key={i} transform={`rotate(${i * 60} 560 95)`}>
                <line x1={560} y1={83} x2={560} y2={62} {...ln(accent, 2)} />
                <circle cx={560} cy={59} r={5} fill={accent} fillOpacity={0.5} stroke={accent} />
              </g>
            ))}
            <circle cx={560} cy={95} r={12} {...ln(accent, 2)} />
          </g>
          {/* ড্রাফট টিউবের প্রবাহ */}
          {[535, 560, 585].map((x) => (
            <line
              key={x}
              x1={x}
              y1={455}
              x2={x + (x - 560) * 1.2}
              y2={575}
              stroke={accent}
              strokeWidth={3}
              strokeDasharray="18 14"
              strokeDashoffset={-t * 5}
            />
          ))}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 2: বাষ্পীয় ইঞ্জিন                                             */
/* ------------------------------------------------------------------ */

const Steam: React.FC<SceneProps> = ({mode, accent, t}) => {
  const s = (c: string) => sty(mode, accent, c);
  const bp = mode === "blueprint";
  const th = t * 0.1;
  const cx0 = 800;
  const cy0 = 360;
  const R = 60;
  const L = 200;
  const px = cx0 + R * Math.cos(th);
  const py = cy0 + R * Math.sin(th);
  const cross = px - Math.sqrt(L * L - (py - cy0) ** 2);
  const pist = cross - 130;
  const deg = (th * 180) / Math.PI;
  const pipe = "M300 230 V200 H510 V325";
  return (
    <g>
      {/* chimney, boiler, dome */}
      <rect x={130} y={165} width={50} height={100} {...s("#3a3f46")} />
      <rect x={60} y={260} width={330} height={160} rx={70} {...s("#7a2e22")} />
      <circle cx={300} cy={255} r={26} {...s("#b08a3c")} />
      {/* steam pipe */}
      <path
        d={pipe}
        fill="none"
        stroke={bp ? accent : "#8a8f96"}
        strokeWidth={bp ? 6 : 12}
        strokeOpacity={bp ? 0.5 : 1}
      />
      {/* cylinder, guide, housing */}
      <rect x={400} y={325} width={220} height={70} {...s("#4d5560")} />
      <rect x={620} y={338} width={80} height={44} {...s("#3d4650")} />
      <circle cx={cx0} cy={cy0} r={135} {...s("#3d4650")} />

      {bp && (
        <g>
          {/* অগ্নিনল ও আগুন */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1={95}
              y1={292 + i * 26}
              x2={375}
              y2={292 + i * 26}
              stroke={accent}
              strokeWidth={2.5}
              strokeDasharray="16 10"
              strokeDashoffset={-t * 3}
            />
          ))}
          <circle cx={92} cy={345} r={20 + 5 * Math.sin(t * 0.3)} fill="#ff9a3c" fillOpacity={0.35} />
          {/* বাষ্প প্রবাহ */}
          <path
            d={pipe}
            fill="none"
            stroke="#ffffff"
            strokeWidth={4}
            strokeDasharray="10 14"
            strokeDashoffset={-t * 4}
            strokeOpacity={0.9}
          />
          {/* পিস্টন, রড, ক্রসহেড */}
          <rect x={pist - 6} y={330} width={12} height={60} fill={accent} fillOpacity={0.4} stroke={accent} strokeWidth={2} />
          <line x1={pist} y1={360} x2={cross} y2={360} stroke={accent} strokeWidth={6} />
          <rect x={cross - 14} y={345} width={28} height={30} fill={accent} fillOpacity={0.3} stroke={accent} strokeWidth={2} />
          {/* কানেক্টিং রড ও ক্র্যাঙ্ক */}
          <line x1={cross} y1={360} x2={px} y2={py} stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <line x1={cx0} y1={cy0} x2={px} y2={py} stroke={accent} strokeWidth={5} />
          <circle cx={px} cy={py} r={8} fill={accent} fillOpacity={0.5} stroke={accent} strokeWidth={2} />
          {/* ফ্লাইহুইল */}
          <g transform={`rotate(${deg} ${cx0} ${cy0})`}>
            <circle cx={cx0} cy={cy0} r={118} {...ln(accent, 3)} />
            <circle cx={cx0} cy={cy0} r={104} {...ln(accent, 1.5, 0.6)} />
            {Array.from({length: 6}).map((_, i) => (
              <line
                key={i}
                x1={cx0}
                y1={cy0}
                x2={cx0}
                y2={cy0 - 118}
                transform={`rotate(${i * 60} ${cx0} ${cy0})`}
                {...ln(accent, 3)}
              />
            ))}
            <circle cx={cx0} cy={cy0 - 90} r={10} fill={accent} fillOpacity={0.4} stroke={accent} strokeWidth={2} />
            <circle cx={cx0} cy={cy0} r={22} fill={accent} fillOpacity={0.2} stroke={accent} strokeWidth={2.5} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 3: অপটিক্যাল ফাইবার                                           */
/* ------------------------------------------------------------------ */

const Fiber: React.FC<SceneProps> = ({mode, accent, t}) => {
  const bp = mode === "blueprint";
  const s = (c: string) => sty(mode, accent, c);
  const zig = Array.from({length: 16})
    .map((_, i) => `${i === 0 ? "M" : "L"}${60 + i * 60} ${i % 2 === 0 ? 285 : 315}`)
    .join(" ");
  return (
    <g>
      <rect x={60} y={180} width={880} height={240} rx={30} {...s("#e8a317")} />
      {!bp && (
        <g>
          <rect x={60} y={290} width={880} height={20} fill="#c98a0c" />
          {[160, 420, 680].map((x) => (
            <rect key={x} x={x} y={180} width={10} height={240} fill="#8a5a05" />
          ))}
        </g>
      )}
      {bp && (
        <g>
          <rect x={60} y={215} width={880} height={170} rx={20} {...ln(accent, 1.5, 0.8)} />
          {[225, 237, 363, 375].map((y) => (
            <line
              key={y}
              x1={70}
              y1={y}
              x2={930}
              y2={y}
              stroke={accent}
              strokeWidth={2}
              strokeOpacity={0.6}
              strokeDasharray="6 8"
              strokeDashoffset={-t}
            />
          ))}
          <rect x={60} y={250} width={880} height={100} fill={accent} fillOpacity={0.08} stroke={accent} strokeWidth={2} />
          <rect x={60} y={285} width={880} height={30} fill={accent} fillOpacity={0.25} stroke={accent} strokeWidth={2} />
          <path d={zig} {...ln(accent, 1.5, 0.5)} strokeDasharray="4 6" />
          {Array.from({length: 6}).map((_, i) => {
            const x = 60 + ((t * 7 + i * 150) % 880);
            const ph = (x / 60) % 2;
            const y = 285 + (ph < 1 ? ph : 2 - ph) * 30;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={14} fill={accent} fillOpacity={0.25} />
                <circle cx={x} cy={y} r={6} fill="#eaffff" />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

const SCENES: Record<SubjectKey, React.FC<SceneProps>> = {
  turbine: Turbine,
  steam: Steam,
  fiber: Fiber,
};

/* ------------------------------------------------------------------ */
/* Stage: একটা সাবজেক্টের পুরো স্ক্যান অ্যানিমেশন                      */
/* ------------------------------------------------------------------ */

const ScanStage: React.FC<
  BlueprintXrayScannerProps & {subject: SubjectKey; total: number}
> = ({subject, accentColor: accent, bgColor, panelColor, scanFrames, showGrid, titles, labels, total}) => {
  const frame = useCurrentFrame();
  const fontFamily = useBanglaFont();
  const Scene = SCENES[subject];

  const p = interpolate(frame, [LEAD, LEAD + scanFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scanX = interpolate(p, [0, 1], [-12, W + 12]);
  const laserOp = interpolate(p, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);
  const fade = interpolate(frame, [0, 10, total - 10, total], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pct = Math.round(p * 100);

  return (
    <AbsoluteFill style={{opacity: fade, fontFamily}}>
      {/* শিরোনাম */}
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#eaffff",
          zIndex: 10,
        }}
      >
        <div style={{fontSize: 54, lineHeight: 1.15, fontWeight: 700, textShadow: `0 0 24px ${accent}`}}>
          {titles[subject].title}
        </div>
        <div style={{fontSize: 26, color: accent, marginTop: 4}}>{titles[subject].subtitle}</div>
      </div>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 140,
          paddingBottom: 78,
        }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} style={{width: 1366, height: 820, overflow: "visible"}}>
          <defs>
            <clipPath id="xray">
              <rect x={0} y={0} width={Math.max(0, scanX)} height={H} />
            </clipPath>
            <filter id="glow" x="-200%" y="-20%" width="500%" height="140%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="trail" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor={accent} stopOpacity="0" />
              <stop offset="1" stopColor={accent} stopOpacity="0.35" />
            </linearGradient>
            <pattern id="gridS" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
            </pattern>
            <pattern id="gridL" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M100 0H0V100" fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* বাস্তব (solid) স্তর */}
          <rect width={W} height={H} fill="#0b1118" />
          <Scene mode="solid" accent={accent} t={frame} />

          {/* এক্স-রে (blueprint) স্তর, লেজারের বাঁ দিকে */}
          <g clipPath="url(#xray)">
            <rect width={W} height={H} fill={panelColor} />
            {showGrid && (
              <g>
                <rect width={W} height={H} fill="url(#gridS)" />
                <rect width={W} height={H} fill="url(#gridL)" />
              </g>
            )}
            <Scene mode="blueprint" accent={accent} t={frame} />
            <rect x={scanX - 140} y={0} width={140} height={H} fill="url(#trail)" opacity={laserOp} />
          </g>

          {/* লেজার বার */}
          <g opacity={laserOp}>
            <rect x={scanX - 7} y={-10} width={14} height={H + 20} fill={accent} opacity={0.35} />
            <g filter="url(#glow)">
              <rect x={scanX - 2} y={-10} width={4} height={H + 20} fill="#eaffff" />
            </g>
          </g>

          {/* লেবেল: লেজার পার হলে ফুটে ওঠে */}
          {labels[subject].map((l, i) => {
            const op = interpolate(scanX, [l.x, l.x + 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g key={i} opacity={op}>
                <line x1={l.x} y1={l.y} x2={l.tx} y2={l.ty} stroke={accent} strokeWidth={1.5} />
                <circle cx={l.x} cy={l.y} r={5} fill={accent} />
                <text
                  x={l.tx}
                  y={l.ty - 8}
                  fill="#eaffff"
                  fontSize={26}
                  fontWeight={500}
                  style={{fontFamily}}
                >
                  {l.text}
                </text>
              </g>
            );
          })}

          {/* ফ্রেমের কোণা */}
          <rect x={0} y={0} width={W} height={H} fill="none" stroke={accent} strokeOpacity={0.6} strokeWidth={2} />
        </svg>
      </AbsoluteFill>

      {/* HUD */}
      <div
        style={{
          position: "absolute",
          bottom: 26,
          width: "100%",
          textAlign: "center",
          color: accent,
          fontSize: 28,
          letterSpacing: 3,
        }}
      >
        {pct < 100 ? `স্ক্যানিং… ${pct}%` : "স্ক্যান সম্পূর্ণ"}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Template (এটাই Composition-এ বসাবেন)                                */
/* ------------------------------------------------------------------ */

export const BlueprintXrayScannerTemplate: React.FC<Partial<BlueprintXrayScannerProps>> = (
  incoming,
) => {
  const props = {...defaultProps, ...incoming};
  const list: SubjectKey[] =
    props.subject === "all" ? ["turbine", "steam", "fiber"] : [props.subject];
  const per = LEAD + props.scanFrames + props.holdFrames;

  return (
    <AbsoluteFill style={{backgroundColor: props.bgColor}}>
      {list.map((s, i) => (
        <Sequence key={s} from={i * per} durationInFrames={per}>
          <ScanStage {...props} subject={s} total={per} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/** Composition-এ calculateMetadata হিসেবে দিলে দৈর্ঘ্য নিজে থেকে ঠিক হবে */
export const calculateBlueprintMetadata: CalculateMetadataFunction<
  Partial<BlueprintXrayScannerProps>
> = ({props}) => {
  const merged = {...defaultProps, ...props};
  return {
    durationInFrames:
      (merged.subject === "all" ? 3 : 1) * (LEAD + merged.scanFrames + merged.holdFrames),
  };
};

/*
// Root.tsx
import {Composition} from "remotion";
import {
  BlueprintXrayScannerTemplate,
  calculateBlueprintMetadata,
  defaultProps,
} from "./BlueprintXrayScannerTemplate";

<Composition
  id="BlueprintXray"
  component={BlueprintXrayScannerTemplate}
  width={1920}
  height={1080}
  fps={30}
  durationInFrames={1}
  defaultProps={defaultProps}
  calculateMetadata={calculateBlueprintMetadata}
/>
*/
