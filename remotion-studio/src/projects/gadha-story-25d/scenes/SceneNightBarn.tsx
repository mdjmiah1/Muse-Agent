import React from "react";
import { useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeySVG } from "../components/DonkeySVG";

type SceneNightBarnProps = {
  durationInFrames: number;
};

export const SceneNightBarn: React.FC<SceneNightBarnProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={60} bgColor="#1b263b">
      {/* Night Sky & Glowing Full Moon */}
      <div
        style={{
          position: "absolute",
          inset: -240,
          background: "linear-gradient(180deg, #10192b 0%, #1d2d44 50%, #2c3e4f 75%)",
          transform: "translateZ(-320px) scale(1.34)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 280,
            right: 260,
            width: 190,
            height: 190,
            borderRadius: "50%",
            background: "radial-gradient(circle, #fffce0 45%, #f5e6a8 75%)",
            boxShadow: "0 0 110px 35px rgba(255, 248, 200, 0.45)",
          }}
        />
      </div>

      {/* Twinkling Stars */}
      <svg
        viewBox="0 0 1080 900"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 900,
          transform: "translateZ(-220px) scale(1.2)",
        }}
      >
        {[
          [140, 180], [280, 120], [420, 210], [560, 150], [680, 240],
          [190, 340], [360, 310], [520, 380], [740, 360], [920, 190],
        ].map(([sx, sy], i) => (
          <circle
            key={i}
            cx={sx}
            cy={sy}
            r={3.5 + (i % 3)}
            fill="#fffbe6"
            opacity={0.45 + Math.sin(frame / 10 + i * 1.4) * 0.45}
          />
        ))}
      </svg>

      {/* Dark Ground & Wooden Barn */}
      <div
        style={{
          position: "absolute",
          top: 960,
          left: -120,
          right: -120,
          bottom: -100,
          background: "linear-gradient(180deg, #2d3d34 0%, #1f2b24 100%)",
          transform: "translateZ(-80px) scale(1.08)",
        }}
      />

      <svg
        viewBox="0 0 1080 1200"
        style={{
          position: "absolute",
          top: 460,
          left: 0,
          width: "100%",
          height: 1200,
          transform: "translateZ(-30px)",
        }}
      >
        {/* Wooden Barn */}
        <polygon points="0,330 390,150 780,330" fill="#4a311f" stroke="#291a10" strokeWidth="6" />
        <rect x="40" y="330" width="700" height="540" fill="#63422b" stroke="#291a10" strokeWidth="6" />
        {[140, 240, 340, 440, 540, 640].map((bx) => (
          <line key={bx} x1={bx} y1="330" x2={bx} y2="870" stroke="#402818" strokeWidth="4" />
        ))}
      </svg>

      {/* Lonely Donkey Still Carrying Heavy Load */}
      <div
        style={{
          position: "absolute",
          top: 845,
          left: 165,
          width: 660,
          height: 590,
          transform: "translateZ(50px)",
          filter: "brightness(0.84)",
        }}
      >
        <DonkeySVG mood="sad" sack="heavy_salt" sackCount={2} sitting={false} walking={false} showTear={true} />
      </div>
    </Camera25D>
  );
};
