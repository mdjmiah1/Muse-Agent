import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useBanglaFont } from "../../kit25d/font";
import { ProductReviewProps, ReelBgStyleId, getReelTimeline } from "./productReviewSchema";

export {
  REEL_BG_STYLES,
  defaultReviewProps,
  getReelTimeline,
  productReviewSchema,
  reelBgStyleSchema,
} from "./productReviewSchema";
export type { ReelBgStyleId } from "./productReviewSchema";

export const calculateProductReviewMetadata: CalculateMetadataFunction<ProductReviewProps> = ({
  props,
}) => ({
  durationInFrames: getReelTimeline(props).total,
});

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const MUTED = "#9AA6BA";
// Facebook Reels UI নিচে ও ডানে জায়গা নেয়: গুরুত্বপূর্ণ লেখা y≈1560-এর নিচে নেই
const SAFE_LEFT = 80;
const SAFE_W = 920;

// ---------- হেল্পার ----------
const toBn = (n: number | string) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);

const fitFont = (text: string, base: number, avail: number, maxLines: number) => {
  let s = base;
  while (s > 20 && Math.ceil((text.length * s * 0.6) / avail) > maxLines) s -= 2;
  return s;
};

// #RRGGBB + alpha(0-1) → #RRGGBBAA
const a = (hex: string, alpha: number) =>
  hex + Math.round(Math.min(1, Math.max(0, alpha)) * 255).toString(16).padStart(2, "0");

const box = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: "absolute",
  left: SAFE_LEFT,
  width: SAFE_W,
  top,
  textAlign: "center",
  ...extra,
});

// গ্লাস কার্ড: হালকা গ্রেডিয়েন্ট, উপরের কিনারায় হাইলাইট, গভীর ছায়া
const glass = (accent: string, strong = false): React.CSSProperties => ({
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)), linear-gradient(rgba(6,10,20,0.62), rgba(6,10,20,0.62))",
  border: "1.5px solid rgba(255,255,255,0.16)",
  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.28), 0 30px 80px rgba(0,0,0,0.55), 0 0 60px ${a(accent, strong ? 0.28 : 0.12)}`,
});

const gradText = (from: string, to: string): React.CSSProperties => ({
  background: `linear-gradient(180deg, ${from} 25%, ${to} 125%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
  textShadow: "none",
});

// আলোর ঝলক (shine sweep) — parent-এ position:relative/absolute থাকতে হবে
const Shine: React.FC<{
  frame: number;
  start: number;
  dur?: number;
  radius?: number;
  opacity?: number;
}> = ({ frame, start, dur = 36, radius = 0, opacity = 0.35 }) => {
  if (frame < start || frame > start + dur) return null;
  const p = interpolate(frame, [start, start + dur], [-60, 160], CLAMP);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          bottom: "-20%",
          width: "26%",
          left: `${p}%`,
          transform: "skewX(-22deg)",
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,${opacity}), transparent)`,
        }}
      />
    </div>
  );
};

// ---------- লাইটিং লেয়ার (সব সিনের পেছনে) ----------
const BOKEH = [
  { x: 90, y: 420, r: 60, s: 0.5, c: 0 },
  { x: 900, y: 260, r: 90, s: 0.35, c: 1 },
  { x: 210, y: 1150, r: 110, s: 0.45, c: 2 },
  { x: 820, y: 1000, r: 70, s: 0.6, c: 0 },
  { x: 520, y: 1500, r: 130, s: 0.3, c: 1 },
  { x: 960, y: 1650, r: 80, s: 0.55, c: 2 },
  { x: 60, y: 1700, r: 90, s: 0.4, c: 1 },
  { x: 640, y: 640, r: 50, s: 0.7, c: 2 },
  { x: 330, y: 80, r: 100, s: 0.38, c: 0 },
];
const BEAMS = [
  { x: 100, rot: -20, w: 280, o: 0.1 },
  { x: 480, rot: 6, w: 380, o: 0.07 },
  { x: 840, rot: 24, w: 260, o: 0.09 },
];

type ReelBgConfig = {
  baseGradient: string;
  spotlightColor?: string;
  beamTint?: string;
  orbColors?: [string, string, string];
};

const getReelBgConfig = (bgStyle: ReelBgStyleId, accent: string, accent2: string): ReelBgConfig => {
  switch (bgStyle) {
    case "velvet-crimson":
      return {
        baseGradient: "radial-gradient(125% 75% at 50% 18%, #3B0D1E 0%, #170610 52%, #070206 100%)",
        spotlightColor: "#F43F5E",
        beamTint: "rgba(253, 164, 175, ",
        orbColors: ["#F43F5E", "#FDA4AF", "#F5C26B"],
      };
    case "luxury-gold":
      return {
        baseGradient: "radial-gradient(120% 72% at 50% 15%, #2D2111 0%, #120D07 52%, #050402 100%)",
        spotlightColor: "#F59E0B",
        beamTint: "rgba(253, 230, 138, ",
        orbColors: ["#F59E0B", "#FDE68A", "#FFFFFF"],
      };
    case "aurora-silk":
      return {
        baseGradient: "linear-gradient(165deg, #090D24 0%, #0E1B3A 46%, #040814 100%)",
        spotlightColor: "#22D3EE",
        beamTint: "rgba(165, 243, 252, ",
        orbColors: ["#22D3EE", "#A855F7", "#34D399"],
      };
    case "neon-cyber":
      return {
        baseGradient: "radial-gradient(115% 68% at 50% 18%, #0E2244 0%, #070F22 50%, #02050D 100%)",
        spotlightColor: "#38BDF8",
        beamTint: "rgba(56, 189, 248, ",
        orbColors: ["#38BDF8", "#818CF8", "#22D3EE"],
      };
    case "emerald-atelier":
      return {
        baseGradient: "radial-gradient(120% 74% at 50% 16%, #0B2E26 0%, #051814 52%, #020807 100%)",
        spotlightColor: "#10B981",
        beamTint: "rgba(167, 243, 208, ",
        orbColors: ["#10B981", "#6EE7B7", "#FDE68A"],
      };
    case "sunset-editorial":
      return {
        baseGradient: "radial-gradient(120% 72% at 50% 18%, #361529 0%, #190B18 52%, #08030A 100%)",
        spotlightColor: "#FB7185",
        beamTint: "rgba(253, 186, 116, ",
        orbColors: ["#FB7185", "#FDBA74", "#F59E0B"],
      };
    case "ocean-prism":
      return {
        baseGradient: "radial-gradient(120% 72% at 50% 16%, #0A2742 0%, #051426 52%, #020710 100%)",
        spotlightColor: "#06B6D4",
        beamTint: "rgba(186, 230, 253, ",
        orbColors: ["#06B6D4", "#60A5FA", "#E0F2FE"],
      };
    case "charcoal-minimal":
      return {
        baseGradient: "radial-gradient(120% 70% at 50% 18%, #1E2430 0%, #10141C 52%, #07090D 100%)",
        spotlightColor: "#94A3B8",
        beamTint: "rgba(226, 232, 240, ",
        orbColors: ["#94A3B8", accent2, "#FFFFFF"],
      };
    case "noir-spotlight":
    case "custom-image":
    default:
      return {
        baseGradient: "radial-gradient(120% 70% at 50% 16%, #1b2440 0%, #0a0f1d 46%, #03050a 100%)",
        spotlightColor: accent,
        beamTint: "rgba(255,255,255,",
        orbColors: [accent, accent2, "#FFFFFF"],
      };
  }
};

const Lighting: React.FC<{
  bgStyle: ReelBgStyleId;
  bgImageSrc?: string;
  bgOverlayOpacity: number;
  accent: string;
  accent2: string;
  k: number;
  lb: number;
  grain: boolean;
}> = ({ bgStyle, bgImageSrc, bgOverlayOpacity, accent, accent2, k, lb, grain }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sway = Math.sin(f / 70);
  const cfg = getReelBgConfig(bgStyle, accent, accent2);
  const cols = cfg.orbColors ?? [accent, accent2, "#FFFFFF"];
  const spotColor = cfg.spotlightColor ?? accent;
  const beamPrefix = cfg.beamTint ?? "rgba(255,255,255,";
  const kbScale = interpolate(f, [0, Math.max(1, durationInFrames)], [1.02, 1.09], CLAMP);

  return (
    <AbsoluteFill>
      {bgStyle === "custom-image" && bgImageSrc ? (
        <>
          <Img
            src={bgImageSrc}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${kbScale})`,
            }}
          />
          <AbsoluteFill style={{ backgroundColor: "#03050a", opacity: bgOverlayOpacity }} />
        </>
      ) : (
        <AbsoluteFill style={{ background: cfg.baseGradient }} />
      )}

      {/* বিশেষ প্রিসেট ব্যাকগ্রাউন্ড লেয়ার */}
      {bgStyle === "aurora-silk" && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              inset: -160,
              background: `
                radial-gradient(65% 42% at ${35 + sway * 16}% 24%, ${a("#22D3EE", 0.34 * k)}, transparent 70%),
                radial-gradient(65% 45% at ${65 - sway * 16}% 56%, ${a("#A855F7", 0.30 * k)}, transparent 72%),
                radial-gradient(60% 40% at 50% ${84 + sway * 8}%, ${a("#10B981", 0.22 * k)}, transparent 70%)
              `,
              filter: `blur(${48 * lb}px)`,
            }}
          />
        </AbsoluteFill>
      )}

      {bgStyle === "neon-cyber" && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              left: "-20%",
              right: "-20%",
              bottom: -140,
              height: "48%",
              transform: "perspective(820px) rotateX(64deg)",
              transformOrigin: "bottom center",
              backgroundImage: `
                linear-gradient(to right, ${a("#38BDF8", 0.32 * k)} 1.5px, transparent 1.5px),
                linear-gradient(to bottom, ${a("#818CF8", 0.28 * k)} 1.5px, transparent 1.5px)
              `,
              backgroundSize: "68px 68px",
              backgroundPosition: `0 ${(f * 2.5) % 68}px`,
              maskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 20%, transparent 98%)",
              WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 20%, transparent 98%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: ((f * 7) % 2100) - 80,
              height: 3,
              background: `linear-gradient(90deg, transparent, ${a("#38BDF8", 0.6 * k)}, transparent)`,
              boxShadow: `0 0 24px ${a("#38BDF8", 0.55 * k)}`,
            }}
          />
        </AbsoluteFill>
      )}

      {bgStyle === "ocean-prism" && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: -120 + idx * 360,
                top: -260,
                width: 320,
                height: 2400,
                transform: `rotate(${18 + sway * (2 + idx)}deg)`,
                background: `linear-gradient(180deg, ${a("#38BDF8", 0.16 * k)}, ${a("#22D3EE", 0.08 * k)}, transparent 82%)`,
                filter: `blur(${24 * lb}px)`,
                mixBlendMode: "screen",
              }}
            />
          ))}
        </AbsoluteFill>
      )}

      {bgStyle === "luxury-gold" && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(125deg, transparent 22%, ${a("#FDE68A", 0.09 * k)} 46%, ${a("#F59E0B", 0.06 * k)} 54%, transparent 78%)`,
              transform: `translateX(${sway * 45}px)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* উপরের রঙিন স্পটলাইট গ্লো */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 40% at 50% 6%, ${a(spotColor, 0.3 * k)}, transparent 70%)`,
        }}
      />
      {/* ভলিউমেট্রিক আলোর রশ্মি */}
      {BEAMS.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            top: -320,
            width: b.w,
            height: 2700,
            transformOrigin: "top center",
            transform: `rotate(${b.rot + sway * 3}deg)`,
            background: `linear-gradient(180deg, ${beamPrefix}${b.o * 0.7 * k}), transparent 75%)`,
            filter: `blur(${28 * lb}px)`,
            mixBlendMode: "screen",
          }}
        />
      ))}
      {/* ভাসমান বোকে */}
      {BOKEH.map((b, i) => {
        const y = ((((b.y - f * b.s * 1.4) % 2100) + 2100) % 2100) - 120;
        const o = (0.11 + 0.06 * Math.sin(f / 40 + i)) * k;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x - b.r,
              top: y - b.r,
              width: b.r * 2,
              height: b.r * 2,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${a(cols[b.c], o * 1.6)}, ${a(cols[b.c], o * 0.3)} 70%, transparent 72%)`,
              filter: `blur(${6 * lb}px)`,
            }}
          />
        );
      })}
      {/* ফিল্ম গ্রেইন */}
      {grain && (
        <svg
          width={1160}
          height={2000}
          style={{
            position: "absolute",
            left: -40,
            top: -40,
            opacity: 0.07,
            mixBlendMode: "overlay",
            transform: `translate(${(f % 5) * 3}px, ${(f % 7) * 2}px)`,
          }}
        >
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="1160" height="2000" filter="url(#grain)" />
        </svg>
      )}
      {/* পড়ার সুবিধার জন্য হালকা অন্ধকার স্ক্রিম: আলো শুধু ব্যাকগ্রাউন্ডে নরম থাকে */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,5,10,0.25), rgba(3,5,10,0.45) 40%, rgba(3,5,10,0.45) 75%, rgba(3,5,10,0.6))",
        }}
      />
      {/* ভিগনেট */}
      <AbsoluteFill
        style={{ background: "radial-gradient(90% 65% at 50% 45%, transparent 55%, rgba(0,0,0,0.7) 100%)" }}
      />
    </AbsoluteFill>
  );
};

// সিন র‍্যাপার: ফেড + ব্লার-ইন/আউট + ধীর ক্যামেরা পুশ
const Scene: React.FC<{ duration: number; children: React.ReactNode }> = ({ duration, children }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 12], [0, 1], CLAMP);
  const outP = interpolate(f, [duration - 10, duration], [1, 0], CLAMP);
  const blur = (1 - inP) * 14 + (1 - outP) * 10;
  const dolly = interpolate(f, [0, duration], [1, 1.045], CLAMP) * (1 + (1 - inP) * 0.04);
  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(inP, outP),
        filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
        transform: `scale(${dolly})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Stars: React.FC<{ value: number; color: string; size: number }> = ({ value, color, size }) => (
  <div style={{ display: "flex", gap: 6 }}>
    {[1, 2, 3, 4, 5].map((i) => {
      const fill = Math.min(1, Math.max(0, value - (i - 1)));
      return (
        <div key={i} style={{ position: "relative", width: size, height: size, fontSize: size, lineHeight: 1 }}>
          <span style={{ color: "rgba(255,255,255,0.18)" }}>★</span>
          <span
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: `${fill * 100}%`,
              overflow: "hidden",
              color,
              textShadow: `0 0 14px ${a(color, 0.6)}`,
            }}
          >
            ★
          </span>
        </div>
      );
    })}
  </div>
);

// ---------- সিন ১: হুক ----------
const Hook: React.FC<{ p: ProductReviewProps }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, accent2 } = p;
  const pop = spring({ frame: f - 4, fps, config: { damping: 11, stiffness: 140 } });
  const flare = interpolate(f, [4, 26], [0, 1], CLAMP);
  const flareO = interpolate(f, [26, 70], [1, 0.2], CLAMP);
  const bar = interpolate(f, [18, 40], [0, 1], CLAMP);
  const si = spring({ frame: f - 34, fps, config: { damping: 14, stiffness: 120 } });
  const eb = interpolate(f, [0, 14], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 470,
          width: 800,
          height: 760,
          background: `radial-gradient(50% 50% at 50% 50%, ${a(accent, 0.24)}, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />
      {/* অ্যানামরফিক লেন্স ফ্লেয়ার */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 430,
          width: 1080,
          height: 5,
          transform: `scaleX(${flare})`,
          opacity: flareO,
          background: `linear-gradient(90deg, transparent, ${a(accent2, 0.7)} 20%, #FFFFFF 50%, ${a(accent2, 0.7)} 80%, transparent)`,
          boxShadow: `0 0 40px 10px ${a(accent, 0.5)}`,
          filter: "blur(1.5px)",
        }}
      />
      {/* ঘামের ফোঁটা */}
      {[0, 1, 2, 3, 4].map((i) => {
        const y = ((f * 7 + i * 380) % 2000) - 120;
        return (
          <svg
            key={i}
            width={44}
            height={44}
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              left: 120 + i * 190,
              top: y,
              opacity: 0.4,
              filter: `drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 10px ${a(accent, 0.4)})`,
            }}
          >
            <path d="M12 2C12 2 4 12 4 17a8 8 0 0 0 16 0C20 12 12 2 12 2Z" fill={accent} />
          </svg>
        );
      })}

      <div
        style={box(520, {
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: "0.4em",
          color: accent2,
          opacity: eb,
        })}
      >
        {p.eyebrow}
      </div>
      <div
        style={box(590, {
          fontSize: fitFont(p.hookText, 120, SAFE_W, 2),
          fontWeight: 800,
          lineHeight: 1.35,
          opacity: pop,
          transform: `scale(${interpolate(pop, [0, 1], [0.6, 1])})`,
          filter: `drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 30px ${a(accent, 0.275)})`,
          ...gradText("#FFFFFF", accent2),
        })}
      >
        {p.hookText}
      </div>
      <div
        style={{
          position: "absolute",
          left: 320,
          top: 940,
          width: 440 * bar,
          height: 8,
          borderRadius: 6,
          background: `linear-gradient(90deg, ${accent}, ${accent2})`,
          boxShadow: `0 0 24px ${a(accent, 0.7)}`,
        }}
      />
      {p.hookSub && (
        <div
          style={box(990, {
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.4,
            color: accent2,
            opacity: si,
            transform: `translateY(${interpolate(si, [0, 1], [30, 0])}px)`,
          })}
        >
          {p.hookSub}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- সিন ২: প্রোডাক্ট পরিচয় ----------
const Intro: React.FC<{ p: ProductReviewProps }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, accent2 } = p;
  const card = spring({ frame: f, fps, config: { damping: 15, stiffness: 100 } });
  const t1 = spring({ frame: f - 18, fps, config: { damping: 15, stiffness: 120 } });
  const t2 = spring({ frame: f - 30, fps, config: { damping: 15, stiffness: 120 } });
  const line = interpolate(f, [26, 56], [0, 1], CLAMP);
  const float = Math.sin(f / 18) * 8;
  const halo = 0.8 + 0.2 * Math.sin(f / 22);

  const inner = p.imageSrc ? (
    <Img src={p.imageSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  ) : (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 56,
        boxSizing: "border-box",
        fontSize: 42,
        lineHeight: 1.5,
        color: MUTED,
      }}
    >
      <div
        style={{
          border: `4px dashed ${a("#9AA6BA", 0.4)}`,
          borderRadius: 40,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        প্রোডাক্টের ছবি এখানে বসবে
        <br />
        (imageSrc দাও)
      </div>
    </div>
  );

  return (
    <AbsoluteFill>
      {/* পেছনের রিম-লাইট হ্যালো */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 90,
          width: 1000,
          height: 1000,
          background: `radial-gradient(circle, ${a(accent, 0.42 * halo)}, transparent 62%)`,
          opacity: card,
          filter: "blur(10px)",
        }}
      />
      {/* মেঝের ছায়া ও আলোর রেখা */}
      <div
        style={{
          position: "absolute",
          left: 220,
          top: 940,
          width: 640,
          height: 46,
          borderRadius: "50%",
          background: "rgba(0,0,0,0.7)",
          filter: "blur(22px)",
          opacity: card,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 954,
          width: 600,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${a(accent2, 0.8)}, transparent)`,
          opacity: card,
        }}
      />

      {/* প্রোডাক্ট কার্ড */}
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 240,
          width: 700,
          height: 700,
          borderRadius: 52,
          overflow: "hidden",
          ...glass(accent, true),
          opacity: card,
          transform: `translateY(${interpolate(card, [0, 1], [220, 0]) + float}px) scale(${interpolate(card, [0, 1], [0.85, 1])})`,
        }}
      >
        {inner}
        <Shine frame={f} start={40} dur={40} radius={52} opacity={0.3} />
      </div>

      {/* প্রতিফলন */}
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 962 + float,
          width: 700,
          height: 150,
          overflow: "hidden",
          opacity: 0.2 * card,
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1), transparent)",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1), transparent)",
        }}
      >
        <div style={{ width: 700, height: 700, borderRadius: 52, overflow: "hidden", transform: "scaleY(-1)" }}>
          {inner}
        </div>
      </div>

      {/* ব্র্যান্ড ওয়ার্ডমার্ক / লোগো */}
      <div
        style={box(1040, {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          opacity: t1,
          transform: `translateY(${interpolate(t1, [0, 1], [30, 0])}px)`,
        })}
      >
        {p.logoSrc ? (
          <Img src={p.logoSrc} style={{ height: 84, objectFit: "contain" }} />
        ) : (
          <div
            style={{
              position: "relative",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "0.18em",
              paddingLeft: "0.18em",
              filter: `drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 24px ${a(accent, 0.3)})`,
              ...gradText("#FFFFFF", accent2),
            }}
          >
            {p.brand}
          </div>
        )}
      </div>

      {/* সোনালি ডিভাইডার */}
      <div
        style={{
          position: "absolute",
          left: 540 - 180,
          top: 1146,
          width: 360 * line,
          height: 3,
          background: `linear-gradient(90deg, ${accent}, ${accent2})`,
        }}
      />

      <div
        style={box(1176, {
          fontSize: fitFont(p.productName, 56, SAFE_W, 2),
          fontWeight: 800,
          lineHeight: 1.35,
          opacity: t2,
          transform: `translateY(${interpolate(t2, [0, 1], [30, 0])}px)`,
        })}
      >
        {p.productName}
      </div>

      {p.colorName && (
        <div
          style={box(1350, {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
            fontSize: 36,
            fontWeight: 600,
            color: MUTED,
            opacity: t2,
          })}
        >
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 30%, #555, #0a0a0a)",
              border: "3px solid #CBD5E1",
              display: "inline-block",
            }}
          />
          {p.colorName}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- সিন ৩: ফিচার ----------
const Features: React.FC<{ p: ProductReviewProps }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, accent2, features } = p;
  const CARD_H = 236;
  const GAP = 32;
  const TOP = 360;
  const head = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
  const lastStart = 18 + (features.length - 1) * 24;
  const foot = interpolate(f, [lastStart + 20, lastStart + 36], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 80,
          width: 600,
          height: 500,
          background: `radial-gradient(50% 50% at 50% 50%, ${a(accent, 0.2)}, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />
      <div
        style={box(230, {
          fontSize: 64,
          fontWeight: 800,
          lineHeight: 1.4,
          opacity: head,
          transform: `translateY(${interpolate(head, [0, 1], [-30, 0])}px)`,
          filter: `drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 24px ${a(accent, 0.25)})`,
          ...gradText("#FFFFFF", accent2),
        })}
      >
        {p.featuresTitle}
      </div>

      {features.map((ft, i) => {
        const st = 18 + i * 24;
        const pr = spring({ frame: f - st, fps, config: { damping: 15, stiffness: 120 } });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: SAFE_LEFT,
              top: TOP + i * (CARD_H + GAP),
              width: SAFE_W,
              height: CARD_H,
              borderRadius: 36,
              ...glass(accent),
              display: "flex",
              alignItems: "center",
              gap: 34,
              padding: "0 44px 0 52px",
              boxSizing: "border-box",
              opacity: pr,
              transform: `translateX(${interpolate(pr, [0, 1], [120, 0])}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 36,
                bottom: 36,
                width: 7,
                borderRadius: 4,
                background: `linear-gradient(180deg, ${accent}, ${accent2})`,
                boxShadow: `0 0 20px ${a(accent, 0.7)}`,
              }}
            />
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                color: "#0B1120",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 50,
                fontWeight: 800,
                flexShrink: 0,
                boxShadow: `0 0 30px ${a(accent, 0.6)}`,
              }}
            >
              ✓
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: fitFont(ft.title, 52, 680, 2),
                  fontWeight: 800,
                  lineHeight: 1.35,
                }}
              >
                {ft.title}
              </div>
              {ft.note && (
                <div style={{ fontSize: 30, lineHeight: 1.4, color: MUTED, marginTop: 6 }}>{ft.note}</div>
              )}
            </div>
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 16,
                fontSize: 34,
                fontWeight: 800,
                lineHeight: 1.4,
                color: a("#FFFFFF", 0.22),
              }}
            >
              {toBn(`0${i + 1}`)}
            </div>
            <Shine frame={f} start={st + 8} dur={34} radius={36} opacity={0.12} />
          </div>
        );
      })}

      {p.featuresFootnote && (
        <div
          style={box(TOP + features.length * (CARD_H + GAP) + 4, {
            fontSize: 28,
            lineHeight: 1.4,
            color: MUTED,
            opacity: foot,
          })}
        >
          {p.featuresFootnote}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- সিন ৪: আমার অভিজ্ঞতা ----------
const Experience: React.FC<{ p: ProductReviewProps }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, accent2 } = p;
  const card = spring({ frame: f, fps, config: { damping: 15, stiffness: 110 } });
  const ratingIn = spring({ frame: f - 22 - p.experienceLines.length * 28, fps, config: { damping: 15, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 200,
          width: 800,
          height: 900,
          background: `radial-gradient(50% 50% at 50% 50%, ${a(accent, 0.22)}, transparent 70%)`,
          filter: "blur(24px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: SAFE_LEFT,
          top: 400,
          width: SAFE_W,
          borderRadius: 48,
          ...glass(accent, true),
          padding: "30px 56px 56px",
          boxSizing: "border-box",
          opacity: card,
          transform: `scale(${interpolate(card, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            fontSize: 200,
            fontWeight: 800,
            lineHeight: 0.9,
            height: 120,
            ...gradText(accent2, accent),
          }}
        >
          “
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.4, color: accent2, marginBottom: 20 }}>
          {p.experienceTitle}
        </div>
        {p.experienceLines.map((line, i) => {
          const pr = spring({ frame: f - (22 + i * 28), fps, config: { damping: 15, stiffness: 120 } });
          return (
            <div
              key={i}
              style={{
                fontSize: fitFont(line, 48, SAFE_W - 112, 3),
                fontWeight: 700,
                lineHeight: 1.5,
                marginBottom: 14,
                opacity: pr,
                transform: `translateY(${interpolate(pr, [0, 1], [30, 0])}px)`,
              }}
            >
              {line}
            </div>
          );
        })}

        {(p.ownRating !== undefined || p.verdict) && (
          <div
            style={{
              marginTop: 26,
              paddingTop: 26,
              borderTop: "1.5px solid rgba(255,255,255,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              opacity: ratingIn,
              transform: `translateY(${interpolate(ratingIn, [0, 1], [20, 0])}px)`,
            }}
          >
            {p.ownRating !== undefined && (
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Stars value={p.ownRating * ratingIn} color={accent2} size={54} />
                <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.4, color: accent2 }}>
                  {toBn(p.ownRating)}/৫
                </div>
              </div>
            )}
            {p.verdict && (
              <div
                style={{
                  padding: "8px 26px",
                  borderRadius: 999,
                  border: `2px solid ${a(accent2, 0.7)}`,
                  background: a(accent2, 0.12),
                  fontSize: 32,
                  fontWeight: 700,
                  lineHeight: 1.4,
                  color: accent2,
                }}
              >
                {p.verdict}
              </div>
            )}
          </div>
        )}
        <Shine frame={f} start={16} dur={40} radius={48} opacity={0.1} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- সিন ৫: দাম ও CTA ----------
const Cta: React.FC<{ p: ProductReviewProps }> = ({ p }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, accent2 } = p;
  const lb = spring({ frame: f, fps, config: { damping: 15, stiffness: 120 } });
  const pr = spring({ frame: f - 10, fps, config: { damping: 10, stiffness: 150 } });
  const bt = spring({ frame: f - 34, fps, config: { damping: 12, stiffness: 140 } });
  const q = spring({ frame: f - 54, fps, config: { damping: 15, stiffness: 120 } });
  const pulse = 1 + 0.03 * Math.sin(f / 5);
  const loop = f >= 40 ? (f - 40) % 70 : -1;
  const initial = (p.channelName ?? "").replace(/^\[/, "").trim().charAt(0) || "★";

  return (
    <AbsoluteFill>
      {/* দামের ওপর স্পটলাইট কোন */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 0,
          width: 900,
          height: 900,
          background: `radial-gradient(50% 50% at 50% 45%, ${a(accent2, 0.22)}, transparent 70%)`,
          opacity: pr,
          filter: "blur(16px)",
        }}
      />
      <div style={box(370, { fontSize: 44, fontWeight: 700, lineHeight: 1.4, color: MUTED, opacity: lb })}>
        {p.priceLabel}
      </div>
      <div
        style={box(430, {
          fontSize: 190,
          fontWeight: 800,
          lineHeight: 1.3,
          opacity: pr,
          transform: `scale(${interpolate(pr, [0, 1], [0.5, 1])})`,
          filter: `drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 40px ${a(accent2, 0.25)})`,
          ...gradText("#FFFFFF", accent2),
        })}
      >
        {p.price}
      </div>
      {p.priceNote && (
        <div style={box(690, { fontSize: 30, lineHeight: 1.4, color: MUTED, opacity: pr })}>*{p.priceNote}</div>
      )}

      {/* CTA বাটন */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 780,
          width: 800,
          height: 140,
          borderRadius: 70,
          background: `linear-gradient(135deg, ${accent}, ${accent2})`,
          color: "#0B1120",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.4,
          opacity: bt,
          transform: `scale(${interpolate(bt, [0, 1], [0.7, 1]) * pulse})`,
          boxShadow: `0 0 60px ${a(accent, 0.6)}, inset 0 2px 0 rgba(255,255,255,0.4)`,
        }}
      >
        {p.cta} ↓
        <Shine frame={loop} start={0} dur={36} radius={70} opacity={0.5} />
      </div>

      {p.ctaQuestion && (
        <div
          style={box(1000, {
            fontSize: fitFont(p.ctaQuestion, 52, SAFE_W, 3),
            fontWeight: 700,
            lineHeight: 1.45,
            opacity: q,
            transform: `translateY(${interpolate(q, [0, 1], [30, 0])}px)`,
          })}
        >
          {p.ctaQuestion}
        </div>
      )}

      {/* ফলো কার্ড */}
      {p.channelName && (
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 1230,
            width: 800,
            height: 120,
            borderRadius: 60,
            ...glass(accent),
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "0 36px 0 24px",
            boxSizing: "border-box",
            opacity: q,
            transform: `translateY(${interpolate(q, [0, 1], [30, 0])}px)`,
          }}
        >
          {p.channelLogoSrc ? (
            <Img src={p.channelLogoSrc} style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }} />
          ) : (
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                color: "#0B1120",
                fontSize: 44,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {initial}
            </div>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 26, lineHeight: 1.4, color: MUTED }}>{p.followText}</div>
            <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.35 }}>{p.channelName}</div>
          </div>
          <div
            style={{
              padding: "8px 26px",
              borderRadius: 999,
              background: accent,
              fontSize: 30,
              fontWeight: 800,
              lineHeight: 1.4,
              color: "#fff",
            }}
          >
            ফলো
          </div>
        </div>
      )}

      {p.disclosure && (
        <div style={box(1385, { display: "flex", justifyContent: "center", opacity: q })}>
          <div
            style={{
              padding: "8px 28px",
              borderRadius: 999,
              border: "2px solid rgba(154,166,186,0.5)",
              fontSize: 28,
              lineHeight: 1.4,
              color: MUTED,
            }}
          >
            {p.disclosure}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- মূল কম্পোজিশন ----------
export const ProductReviewReel: React.FC<ProductReviewProps> = (props) => {
  const fontFamily = useBanglaFont();
  const frame = useCurrentFrame();
  const tl = getReelTimeline(props);
  const { accent, accent2 } = props;
  const scenes = [Hook, Intro, Features, Experience, Cta];

  // সিনের মাঝের সীমায় আলোর ঝলক (light leak)
  const leak = Math.max(
    0,
    ...tl.starts.slice(1).map((b) => interpolate(frame, [b - 10, b, b + 14], [0, 0.5, 0], CLAMP))
  );
  const cap = props.captions.find((c) => frame >= c.from && frame <= c.to);
  const capO = cap
    ? Math.min(
        interpolate(frame, [cap.from, cap.from + 6], [0, 1], CLAMP),
        interpolate(frame, [cap.to - 6, cap.to], [1, 0], CLAMP)
      )
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#03050a",
        fontFamily,
        color: "#F8FAFC",
        textShadow: "0 2px 12px rgba(0,0,0,0.55)",
      }}
    >
      <Lighting
        bgStyle={props.bgStyle}
        bgImageSrc={props.bgImageSrc}
        bgOverlayOpacity={props.bgOverlayOpacity}
        accent={accent}
        accent2={accent2}
        k={props.lightIntensity}
        lb={props.lightBlur}
        grain={props.grain}
      />

      {props.musicSrc && <Audio src={props.musicSrc} volume={props.musicVolume} />}
      {props.voiceSrc && <Audio src={props.voiceSrc} />}
      {props.whooshSrc &&
        tl.starts.map((s, i) => (
          <Sequence key={`wh-${i}`} from={Math.max(0, s - 6)} durationInFrames={45} layout="none">
            <Audio src={props.whooshSrc as string} />
          </Sequence>
        ))}
      {props.popSrc &&
        props.features.map((_, i) => (
          <Sequence key={`pop-${i}`} from={tl.starts[2] + 18 + i * 24} durationInFrames={30} layout="none">
            <Audio src={props.popSrc as string} />
          </Sequence>
        ))}

      {/* সিন-ট্রানজিশনের আলোর ঝলক (লেখার পেছনে) */}
      <AbsoluteFill
        style={{
          opacity: leak,
          mixBlendMode: "screen",
          background: `radial-gradient(70% 50% at 20% 30%, ${a(accent2, 0.9)}, transparent 70%), radial-gradient(60% 45% at 85% 70%, ${a(accent, 0.8)}, transparent 70%)`,
        }}
      />

      {scenes.map((S, i) => (
        <Sequence key={i} from={tl.starts[i]} durationInFrames={tl.durations[i]}>
          <Scene duration={tl.durations[i]}>
            <S p={props} />
          </Scene>
        </Sequence>
      ))}

      {/* ক্যাপশন */}
      {cap && (
        <div style={box(1470, { opacity: capO, transform: `translateY(${(1 - capO) * 14}px)` })}>
          <div
            style={{
              display: "inline-block",
              maxWidth: SAFE_W,
              padding: "14px 34px",
              borderRadius: 28,
              background: "rgba(0,0,0,0.72)",
              border: "1.5px solid rgba(255,255,255,0.14)",
              fontSize: fitFont(cap.text, 40, SAFE_W - 68, 2),
              fontWeight: 700,
              lineHeight: 1.45,
              boxSizing: "border-box",
            }}
          >
            {cap.text}
          </div>
        </div>
      )}

      {/* উপরের HUD: প্রোগ্রেস বার + ব্র্যান্ড/চ্যানেল ওয়াটারমার্ক */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: SAFE_LEFT,
          width: SAFE_W,
          height: 6,
          borderRadius: 3,
          background: "rgba(255,255,255,0.14)",
        }}
      >
        <div
          style={{
            width: `${Math.min(100, (frame / tl.total) * 100)}%`,
            height: "100%",
            borderRadius: 3,
            background: `linear-gradient(90deg, ${accent}, ${accent2})`,
            boxShadow: `0 0 18px ${a(accent, 0.8)}`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 124,
          left: SAFE_LEFT,
          width: SAFE_W,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: 0.92,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {props.channelLogoSrc && (
            <Img
              src={props.channelLogoSrc}
              style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }}
            />
          )}
          {props.channelName && (
            <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.4, color: "#E2E8F0" }}>
              {props.channelName}
            </div>
          )}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: "0.3em",
            lineHeight: 1.4,
            color: accent2,
          }}
        >
          {props.brand}
        </div>
      </div>
    </AbsoluteFill>
  );
};
