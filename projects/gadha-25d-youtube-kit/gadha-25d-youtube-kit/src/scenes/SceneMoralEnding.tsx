import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeySVG } from "../components/DonkeySVG";

export const SceneMoralEnding: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const glow = 0.65 + Math.sin(frame / 18) * 0.15;
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames],
    [1, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <Camera25D
      durationInFrames={durationInFrames}
      startZ={0}
      endZ={110}
      startRotateY={-1.5}
      endRotateY={1.5}
      bgColor="#2d2638"
    >
      {/* Sunset Emotional Sky */}
      <div
        style={{
          position: "absolute",
          inset: -260,
          background:
            "linear-gradient(180deg, #2b2338 0%, #6b3f52 45%, #d47b59 80%, #f0b27a 100%)",
          transform: "translateZ(-320px) scale(1.36)",
          opacity: fadeOut,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 620,
            left: 380,
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "radial-gradient(circle, #ffe4b5 20%, transparent 75%)",
            opacity: glow,
          }}
        />
      </div>

      {/* Silhouette Horizon */}
      <div
        style={{
          position: "absolute",
          top: 980,
          left: -200,
          right: -200,
          height: 980,
          background: "linear-gradient(180deg, #33242b 0%, #171014 100%)",
          transform: "translateZ(-50px) scale(1.08)",
        }}
      />

      {/* Tired Donkey Silhouette / Emotional Close */}
      <div
        style={{
          position: "absolute",
          top: 720,
          left: 190,
          width: 700,
          height: 620,
          transform: "translateZ(0px)",
          filter: "brightness(0.85) drop-shadow(0px 25px 25px rgba(0,0,0,0.6))",
        }}
      >
        <DonkeySVG mood="sad" sack="heavy_salt" sitting={false} />
      </div>
    </Camera25D>
  );
};
