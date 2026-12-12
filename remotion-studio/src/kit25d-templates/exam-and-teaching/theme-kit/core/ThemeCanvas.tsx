import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../../../../kit25d/font";
import { BgStyleId, getTheme, ThemeId } from "./themes";

interface ThemeCanvasProps {
  themeId: ThemeId;
  bgStyle?: BgStyleId;
  bgImageSrc?: string;
  bgOverlayOpacity?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const hexToRgba = (hex: string, alpha: number): string => {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(99, 102, 241, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
};

const BOKEH_ORBS = [
  { x: 14, y: 22, size: 320, speed: 0.35, accent: 0 },
  { x: 82, y: 18, size: 380, speed: 0.25, accent: 1 },
  { x: 48, y: 55, size: 280, speed: 0.42, accent: 0 },
  { x: 18, y: 78, size: 340, speed: 0.3, accent: 1 },
  { x: 86, y: 76, size: 300, speed: 0.38, accent: 0 },
  { x: 64, y: 32, size: 220, speed: 0.48, accent: 1 },
];

const STARS = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 73 + 17) % 96) + 2,
  y: ((i * 41 + 11) % 94) + 3,
  r: (i % 3) + 1.4,
  phase: i * 0.7,
  speed: 0.04 + (i % 5) * 0.015,
}));

export const ThemeCanvas: React.FC<ThemeCanvasProps> = ({
  themeId,
  bgStyle = "theme-default",
  bgImageSrc,
  bgOverlayOpacity = 0.55,
  children,
  style,
}) => {
  useBanglaFont();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const theme = getTheme(themeId);
  const isLight = theme.mode === "light";

  const driftA = Math.sin(frame / 55);
  const driftB = Math.cos(frame / 70);
  const kbProgress = Math.min(1, frame / Math.max(1, durationInFrames));

  const getPatternStyle = (): React.CSSProperties => {
    const s = theme.patternSize;
    const c = theme.patternColor;

    switch (theme.patternType) {
      case "dots":
        return {
          backgroundImage: `radial-gradient(${c} 1.8px, transparent 1.8px)`,
          backgroundSize: `${s}px ${s}px`,
        };
      case "grid":
      case "blueprint":
        return {
          backgroundImage: `
            linear-gradient(to right, ${c} 1px, transparent 1px),
            linear-gradient(to bottom, ${c} 1px, transparent 1px)
          `,
          backgroundSize: `${s}px ${s}px`,
        };
      case "graph":
        return {
          backgroundImage: `
            linear-gradient(to right, ${c} 1px, transparent 1px),
            linear-gradient(to bottom, ${c} 1px, transparent 1px),
            linear-gradient(to right, ${c} 2px, transparent 2px),
            linear-gradient(to bottom, ${c} 2px, transparent 2px)
          `,
          backgroundSize: `${s}px ${s}px, ${s}px ${s}px, ${s * 5}px ${s * 5}px, ${s * 5}px ${s * 5}px`,
        };
      case "diagonal":
        return {
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            ${c},
            ${c} 2px,
            transparent 2px,
            transparent ${s}px
          )`,
        };
      case "stars":
        return {
          backgroundImage: `
            radial-gradient(1.5px 1.5px at 20px 30px, ${c}, transparent),
            radial-gradient(2px 2px at 65px 70px, ${c}, transparent),
            radial-gradient(1px 1px at 40px 80px, ${c}, transparent)
          `,
          backgroundSize: `${s}px ${s}px`,
        };
      case "cork":
        return {
          backgroundImage: `
            radial-gradient(${c} 1.5px, transparent 1.5px),
            radial-gradient(rgba(255, 235, 205, 0.14) 1px, transparent 1px)
          `,
          backgroundSize: `${s}px ${s}px`,
          backgroundPosition: `0 0, ${s / 2}px ${s / 2}px`,
        };
      default:
        return {};
    }
  };

  const renderBgLayer = () => {
    const a1 = theme.accentPrimary;
    const a2 = theme.accentSecondary;

    switch (bgStyle) {
      case "aurora-glow":
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <div
              style={{
                position: "absolute",
                inset: -140,
                background: `
                  radial-gradient(52% 44% at ${28 + driftA * 10}% ${22 + driftB * 8}%, ${hexToRgba(a1, isLight ? 0.22 : 0.34)} 0%, transparent 70%),
                  radial-gradient(48% 42% at ${74 - driftB * 10}% ${74 + driftA * 8}%, ${hexToRgba(a2, isLight ? 0.20 : 0.32)} 0%, transparent 72%),
                  radial-gradient(40% 35% at 50% ${50 + driftA * 6}%, ${hexToRgba(a1, isLight ? 0.10 : 0.16)} 0%, transparent 70%)
                `,
                filter: "blur(36px)",
              }}
            />
          </AbsoluteFill>
        );

      case "spotlight-stage":
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <div
              style={{
                position: "absolute",
                left: "18%",
                top: -220,
                width: "26%",
                height: 1500,
                transformOrigin: "top center",
                transform: `rotate(${-14 + driftA * 2.5}deg)`,
                background: `linear-gradient(180deg, ${hexToRgba(a1, isLight ? 0.16 : 0.28)}, transparent 76%)`,
                filter: "blur(32px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: "18%",
                top: -220,
                width: "26%",
                height: 1500,
                transformOrigin: "top center",
                transform: `rotate(${14 - driftB * 2.5}deg)`,
                background: `linear-gradient(180deg, ${hexToRgba(a2, isLight ? 0.14 : 0.24)}, transparent 76%)`,
                filter: "blur(32px)",
              }}
            />
            <AbsoluteFill
              style={{
                background: `radial-gradient(60% 38% at 50% 8%, ${hexToRgba(a1, isLight ? 0.16 : 0.26)}, transparent 72%)`,
              }}
            />
          </AbsoluteFill>
        );

      case "floating-bokeh":
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            {BOKEH_ORBS.map((orb, idx) => {
              const color = orb.accent === 0 ? a1 : a2;
              const x = orb.x + Math.sin(frame / 48 + idx) * 3.5;
              const y = orb.y + Math.cos(frame / 54 + idx * 1.3) * 4;
              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: `${x}%`,
                    top: `${y}%`,
                    width: orb.size,
                    height: orb.size,
                    marginLeft: -orb.size / 2,
                    marginTop: -orb.size / 2,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${hexToRgba(color, isLight ? 0.22 : 0.28)} 0%, ${hexToRgba(color, isLight ? 0.06 : 0.08)} 60%, transparent 74%)`,
                    filter: "blur(8px)",
                  }}
                />
              );
            })}
          </AbsoluteFill>
        );

      case "cyber-grid": {
        const sweepY = ((frame * 5) % 1240) - 80;
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <div
              style={{
                position: "absolute",
                left: "-15%",
                right: "-15%",
                bottom: -140,
                height: "62%",
                transform: "perspective(900px) rotateX(62deg)",
                transformOrigin: "bottom center",
                backgroundImage: `
                  linear-gradient(to right, ${hexToRgba(a1, isLight ? 0.22 : 0.34)} 1.5px, transparent 1.5px),
                  linear-gradient(to bottom, ${hexToRgba(a2, isLight ? 0.18 : 0.28)} 1.5px, transparent 1.5px)
                `,
                backgroundSize: "72px 72px",
                backgroundPosition: `0 ${(frame * 2.2) % 72}px`,
                maskImage: "linear-gradient(to top, rgba(0,0,0,0.9) 25%, transparent 98%)",
                WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.9) 25%, transparent 98%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: sweepY,
                height: 3,
                background: `linear-gradient(90deg, transparent, ${hexToRgba(a1, isLight ? 0.35 : 0.65)}, ${hexToRgba(a2, isLight ? 0.35 : 0.65)}, transparent)`,
                boxShadow: `0 0 24px ${hexToRgba(a1, isLight ? 0.25 : 0.55)}`,
              }}
            />
          </AbsoluteFill>
        );
      }

      case "nebula-particles":
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <AbsoluteFill
              style={{
                background: `
                  radial-gradient(45% 40% at 22% 28%, ${hexToRgba(a1, isLight ? 0.15 : 0.24)}, transparent 72%),
                  radial-gradient(45% 40% at 78% 72%, ${hexToRgba(a2, isLight ? 0.14 : 0.22)}, transparent 72%)
                `,
              }}
            />
            {STARS.map((star, idx) => {
              const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(frame * star.speed + star.phase));
              const col = idx % 2 === 0 ? a1 : a2;
              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    width: star.r * 2.4,
                    height: star.r * 2.4,
                    borderRadius: "50%",
                    backgroundColor: hexToRgba(isLight ? col : "#FFFFFF", isLight ? alpha * 0.65 : alpha),
                    boxShadow: `0 0 ${star.r * 5}px ${hexToRgba(col, alpha * 0.8)}`,
                  }}
                />
              );
            })}
          </AbsoluteFill>
        );

      case "gradient-mesh":
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <AbsoluteFill
              style={{
                background: `
                  radial-gradient(50% 50% at ${16 + driftA * 6}% ${18 + driftB * 6}%, ${hexToRgba(a1, isLight ? 0.24 : 0.36)} 0%, transparent 65%),
                  radial-gradient(50% 50% at ${84 - driftA * 6}% ${20 - driftB * 6}%, ${hexToRgba(a2, isLight ? 0.22 : 0.32)} 0%, transparent 65%),
                  radial-gradient(55% 50% at ${24 - driftB * 6}% ${84 + driftA * 6}%, ${hexToRgba(a2, isLight ? 0.18 : 0.28)} 0%, transparent 68%),
                  radial-gradient(55% 50% at ${82 + driftB * 6}% ${82 - driftA * 6}%, ${hexToRgba(a1, isLight ? 0.20 : 0.30)} 0%, transparent 68%)
                `,
              }}
            />
          </AbsoluteFill>
        );

      case "editorial-waves": {
        const shift = (frame * 1.4) % 480;
        const waveStrokeA = hexToRgba(a1, isLight ? 0.16 : 0.24);
        const waveStrokeB = hexToRgba(a2, isLight ? 0.14 : 0.22);
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
              <g transform={`translate(${-shift * 0.25}, 0)`}>
                <path
                  d="M-200 760 C 260 660, 620 880, 1080 760 C 1500 650, 1780 860, 2240 750 L 2240 1120 L -200 1120 Z"
                  fill={hexToRgba(a1, isLight ? 0.08 : 0.12)}
                />
                <path
                  d="M-200 840 C 320 940, 680 720, 1140 840 C 1560 950, 1840 740, 2240 850 L 2240 1120 L -200 1120 Z"
                  fill={hexToRgba(a2, isLight ? 0.07 : 0.11)}
                />
                <path
                  d="M-200 760 C 260 660, 620 880, 1080 760 C 1500 650, 1780 860, 2240 750"
                  fill="none"
                  stroke={waveStrokeA}
                  strokeWidth="2.5"
                />
                <path
                  d="M-200 840 C 320 940, 680 720, 1140 840 C 1560 950, 1840 740, 2240 850"
                  fill="none"
                  stroke={waveStrokeB}
                  strokeWidth="2"
                />
              </g>
            </svg>
          </AbsoluteFill>
        );
      }

      case "custom-image":
        if (!bgImageSrc) return null;
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <Img
              src={bgImageSrc}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(kbProgress, [0, 1], [1.02, 1.09])})`,
              }}
            />
            <AbsoluteFill
              style={{
                backgroundColor: theme.bgBase,
                opacity: bgOverlayOpacity,
              }}
            />
          </AbsoluteFill>
        );

      case "theme-default":
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bgBase,
        backgroundImage: theme.bgGradient,
        fontFamily: theme.fontBody,
        color: theme.textPrimary,
        overflow: "hidden",
      }}
    >
      {bgStyle === "custom-image" && bgImageSrc ? (
        renderBgLayer()
      ) : (
        <>
          <AbsoluteFill style={{ ...getPatternStyle(), pointerEvents: "none" }} />
          {renderBgLayer()}
        </>
      )}

      {(theme.patternType === "paper-grain" || theme.patternType === "cork") && (
        <AbsoluteFill
          style={{
            opacity: theme.patternType === "cork" ? 0.45 : 0.35,
            pointerEvents: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.20'/%3E%3C/svg%3E")`,
          }}
        />
      )}

      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(circle at center, transparent 56%, rgba(0,0,0,${theme.vignetteOpacity}) 100%)`,
        }}
      />

      <AbsoluteFill style={style}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
