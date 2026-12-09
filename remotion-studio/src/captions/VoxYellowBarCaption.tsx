import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../kit25d";
import type { CaptionChunk } from "./types";

export type VoxYellowBarCaptionProps = {
  captions: CaptionChunk[];
  accentColor?: string;
  bgColor?: string;
  textColor?: string;
  highlightTextColor?: string;
  fontSize?: number;
  bottom?: number;
  maxWidth?: number;
  fontFamily?: string;
};

export const VoxYellowBarCaption: React.FC<VoxYellowBarCaptionProps> = ({
  captions,
  accentColor = "#F6C94E",
  bgColor = "rgba(11, 17, 28, 0.88)",
  textColor = "#F8FAFC",
  highlightTextColor = "#0F172A",
  fontSize = 48,
  bottom = 110,
  maxWidth = 1120,
  fontFamily,
}) => {
  const defaultFont = useBanglaFont();
  const activeFont = fontFamily ?? defaultFont;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = captions.find(
    (c) => currentSec >= c.startSec && currentSec < c.endSec
  );
  if (!active) return null;

  const startFrame = Math.floor(active.startSec * fps);
  const localF = Math.max(0, frame - startFrame);

  const barGrow = spring({
    frame: localF,
    fps,
    config: { damping: 16, stiffness: 210 },
  });
  const wipe = interpolate(localF, [3, 15], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hlSweep = interpolate(localF, [10, 24], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        fontFamily: activeFont,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "stretch",
          maxWidth,
          backgroundColor: bgColor,
          borderRadius: "4px 14px 14px 4px",
          boxShadow: "0 18px 36px rgba(0, 0, 0, 0.45)",
          backdropFilter: "blur(8px)",
          overflow: "hidden",
          clipPath: `inset(-10px ${wipe}% -14px 0)`,
        }}
      >
        {/* Signature Vox Yellow Accent Bar */}
        <div
          style={{
            width: 10,
            backgroundColor: accentColor,
            transform: `scaleY(${barGrow})`,
            transformOrigin: "bottom",
            boxShadow: `0 0 18px ${accentColor}88`,
            flexShrink: 0,
          }}
        />

        {/* Editorial Text with Animated Yellow Highlighter Sweep */}
        <div
          style={{
            padding: "20px 36px 24px 30px",
            fontSize,
            fontWeight: 700,
            lineHeight: 1.38,
            color: textColor,
            textAlign: "left",
          }}
        >
          {active.parts.map((part, idx) => {
            if (!part.highlight) {
              return (
                <span key={idx} style={{ color: part.color ?? textColor }}>
                  {part.text}
                </span>
              );
            }
            return (
              <span
                key={idx}
                style={{
                  position: "relative",
                  display: "inline",
                  padding: "2px 12px 4px 12px",
                  margin: "0 4px",
                  borderRadius: 6,
                  color: highlightTextColor,
                  backgroundImage: `linear-gradient(90deg, ${accentColor} ${hlSweep}%, transparent ${hlSweep}%)`,
                  boxDecorationBreak: "clone",
                  WebkitBoxDecorationBreak: "clone",
                }}
              >
                {part.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

