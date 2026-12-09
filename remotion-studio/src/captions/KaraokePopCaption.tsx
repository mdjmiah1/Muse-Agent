import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../kit25d";
import type { CaptionChunk } from "./types";

export type KaraokePopCaptionProps = {
  captions: CaptionChunk[];
  activeBgColor?: string;
  activeTextColor?: string;
  spokenTextColor?: string;
  upcomingTextColor?: string;
  highlightTextColor?: string;
  fontSize?: number;
  bottom?: number;
  maxWidth?: number;
  fontFamily?: string;
};

export const KaraokePopCaption: React.FC<KaraokePopCaptionProps> = ({
  captions,
  activeBgColor = "#FACC15",
  activeTextColor = "#0F172A",
  spokenTextColor = "#FFFFFF",
  upcomingTextColor = "rgba(255, 255, 255, 0.72)",
  highlightTextColor = "#FDE047",
  fontSize = 58,
  bottom = 220,
  maxWidth = 960,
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

  // Flatten caption parts into word tokens preserving highlight flags
  const tokens: { word: string; highlight: boolean }[] = [];
  for (const part of active.parts) {
    const words = part.text.trim().split(/\s+/).filter(Boolean);
    for (const w of words) {
      tokens.push({ word: w, highlight: Boolean(part.highlight) });
    }
  }
  if (tokens.length === 0) return null;

  const chunkDur = Math.max(0.2, active.endSec - active.startSec);
  const progress = Math.max(0, Math.min(0.9999, (currentSec - active.startSec) / chunkDur));
  const activeWordIdx = Math.floor(progress * tokens.length);

  const chunkStartFrame = Math.floor(active.startSec * fps);
  const chunkPop = spring({
    frame: frame - chunkStartFrame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const wordStartSec = active.startSec + (activeWordIdx / tokens.length) * chunkDur;
  const wordPop = spring({
    frame: frame - Math.floor(wordStartSec * fps),
    fps,
    config: { damping: 12, stiffness: 260 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom,
        left: 48,
        right: 48,
        display: "flex",
        justifyContent: "center",
        fontFamily: activeFont,
        opacity: chunkPop,
        transform: `translateY(${interpolate(chunkPop, [0, 1], [16, 0])}px)`,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px 16px",
          maxWidth,
          lineHeight: 1.32,
        }}
      >
        {tokens.map((tok, idx) => {
          const isActive = idx === activeWordIdx;
          const isSpoken = idx < activeWordIdx;
          const scale = isActive ? interpolate(wordPop, [0, 1], [0.92, 1.12]) : 1;

          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                fontSize,
                fontWeight: 800,
                padding: isActive ? "6px 20px" : "6px 6px",
                borderRadius: 16,
                backgroundColor: isActive ? activeBgColor : "transparent",
                color: isActive
                  ? activeTextColor
                  : tok.highlight
                  ? highlightTextColor
                  : isSpoken
                  ? spokenTextColor
                  : upcomingTextColor,
                transform: `scale(${scale})`,
                boxShadow: isActive ? "0 10px 26px rgba(250, 204, 21, 0.42)" : "none",
                textShadow: isActive
                  ? "none"
                  : "0 4px 14px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.95)",
              }}
            >
              {tok.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

