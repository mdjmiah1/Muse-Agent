import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { FULL_CAPTIONS } from "../captions";

const { fontFamily } = loadFont();

export const TornPaperCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = FULL_CAPTIONS.find(
    (c) => currentSec >= c.startSec && currentSec < c.endSec
  );

  if (!active) return null;

  const startFrame = Math.floor(active.startSec * fps);
  const pop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 240,
        left: 55,
        right: 55,
        display: "flex",
        justifyContent: "center",
        fontFamily,
        transform: `scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
        opacity: pop,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#f7f3e8",
          padding: "22px 40px",
          borderRadius: "10px 16px 12px 14px",
          boxShadow: "0 16px 32px rgba(0,0,0,0.38)",
          border: "2px solid #dfd5bf",
          transform: "rotate(-0.6deg)",
          textAlign: "center",
          lineHeight: 1.35,
        }}
      >
        <span
          style={{
            fontSize: 54,
            fontWeight: 700,
            color: "#1a1a1a",
          }}
        >
          {active.parts.map((part, idx) => (
            <span
              key={idx}
              style={{ color: part.highlight ? "#c92a2a" : "#1a1a1a" }}
            >
              {part.text}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};
