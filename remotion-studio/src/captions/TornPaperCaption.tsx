import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../kit25d";
import type { CaptionChunk } from "./types";

export type TornPaperCaptionProps = {
  captions: CaptionChunk[];
  highlightColor?: string;
  textColor?: string;
  paperTopColor?: string;
  paperBottomColor?: string;
  paperBorderColor?: string;
  fontSize?: number;
  bottom?: number;
  maxWidth?: number;
  fontFamily?: string;
};

export const TornPaperCaption: React.FC<TornPaperCaptionProps> = ({
  captions,
  highlightColor = "#c92a2a",
  textColor = "#1a1714",
  paperTopColor = "#fdfaf1",
  paperBottomColor = "#efe7d4",
  paperBorderColor = "#d8ccb2",
  fontSize = 56,
  bottom = 225,
  maxWidth = 920,
  fontFamily,
}) => {
  const defaultFont = useBanglaFont();
  const activeFont = fontFamily ?? defaultFont;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeIdx = captions.findIndex(
    (c) => currentSec >= c.startSec && currentSec < c.endSec
  );
  if (activeIdx === -1) return null;

  const active = captions[activeIdx];
  const startFrame = Math.floor(active.startSec * fps);
  const pop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 13, stiffness: 220 },
  });

  const tilt = activeIdx % 2 === 0 ? -0.9 : 0.7;

  return (
    <div
      style={{
        position: "absolute",
        bottom,
        left: 50,
        right: 50,
        display: "flex",
        justifyContent: "center",
        fontFamily: activeFont,
        transform: `scale(${interpolate(pop, [0, 1], [0.84, 1])}) translateY(${interpolate(pop, [0, 1], [18, 0])}px) rotate(${tilt}deg)`,
        opacity: pop,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          position: "relative",
          padding: "26px 54px",
          maxWidth,
          textAlign: "center",
          lineHeight: 1.36,
          filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.42))",
        }}
      >
        <svg
          viewBox="0 0 800 160"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
          }}
        >
          <defs>
            <linearGradient id="tornPaperGradReusable" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={paperTopColor} />
              <stop offset="100%" stopColor={paperBottomColor} />
            </linearGradient>
          </defs>
          <path
            d="M14,10 L65,5 L125,11 L195,4 L265,9 L345,5 L425,10 L515,4 L600,9 L685,5 L748,11 L788,7
               L796,28 L787,52 L795,78 L786,106 L794,132 L784,152
               L725,148 L655,155 L580,149 L495,156 L410,149 L325,155 L240,148 L155,155 L78,149 L16,154
               L5,130 L13,104 L6,76 L14,50 L7,26 Z"
            fill="url(#tornPaperGradReusable)"
            stroke={paperBorderColor}
            strokeWidth="2.5"
          />
        </svg>

        <span
          style={{
            fontSize,
            fontWeight: 800,
            color: textColor,
            letterSpacing: "0.2px",
          }}
        >
          {active.parts.map((part, pIdx) => (
            <span
              key={pIdx}
              style={{
                color: part.color ?? (part.highlight ? highlightColor : textColor),
              }}
            >
              {part.text}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};
