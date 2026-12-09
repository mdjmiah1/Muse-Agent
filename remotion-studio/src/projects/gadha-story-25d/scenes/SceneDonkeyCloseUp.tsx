import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeyFrontFaceSVG } from "../components/DonkeySVG";
import { FarHillsLayer, SkyLayer, VillageLayer } from "../components/VillageBackground";

type SceneDonkeyCloseUpProps = {
  durationInFrames: number;
  mood?: "sad" | "hopeful" | "closed";
  showTear?: boolean;
};

export const SceneDonkeyCloseUp: React.FC<SceneDonkeyCloseUpProps> = ({
  durationInFrames,
  mood = "sad",
  showTear = false,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame / 18) * 8;
  const rippleR = 1 + Math.sin(frame / 14) * 0.05;
  const zoom = interpolate(frame, [0, durationInFrames], [0.96, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={70} bgColor="#8dc0dc">
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", filter: "blur(2.5px) saturate(0.88)" }}>
        <SkyLayer />
        <FarHillsLayer />
        <VillageLayer />
      </div>

      {/* Translucent River Surface */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: -120,
          right: -120,
          bottom: -100,
          background: "linear-gradient(180deg, #96c7c9 0%, #6ba3ad 42%, #4a7d8a 100%)",
          borderTop: "3px solid rgba(255,255,255,0.42)",
          transform: "translateZ(-60px) scale(1.08)",
        }}
      />

      {/* Water Ripples + Sparkles */}
      <svg
        viewBox="0 0 1080 760"
        style={{
          position: "absolute",
          top: 900,
          left: 0,
          width: "100%",
          height: 760,
          transform: "translateZ(-20px)",
        }}
      >
        <ellipse cx="540" cy="240" rx={280 * rippleR} ry={46 * rippleR} fill="none" stroke="#ffffff" strokeWidth="4.5" opacity="0.6" />
        <ellipse cx="540" cy="240" rx={375 * rippleR} ry={66 * rippleR} fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.4" />
        {[
          [180, 320], [880, 290], [260, 480], [820, 490], [540, 420],
        ].map(([sx, sy], i) => (
          <path
            key={i}
            d={`M${sx},${sy - 13} L${sx + 3},${sy - 3} L${sx + 13},${sy} L${sx + 3},${sy + 3} L${sx},${sy + 13} L${sx - 3},${sy + 3} L${sx - 13},${sy} L${sx - 3},${sy - 3} Z`}
            fill="#ffffff"
            opacity={0.45 + Math.sin(frame / 10 + i) * 0.42}
          />
        ))}
      </svg>

      {/* Hero Front Face Close-Up */}
      <div
        style={{
          position: "absolute",
          top: 410 + breathe,
          left: 140,
          width: 800,
          height: 880,
          transform: `translateZ(60px) scale(${zoom})`,
        }}
      >
        <DonkeyFrontFaceSVG mood={mood} showTear={showTear} />
      </div>
    </Camera25D>
  );
};
