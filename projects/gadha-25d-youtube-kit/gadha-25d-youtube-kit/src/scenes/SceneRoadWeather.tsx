import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeyMood, DonkeySVG, SackType } from "../components/DonkeySVG";

type SceneRoadProps = {
  durationInFrames: number;
  weather: "hot" | "rain" | "normal";
  mood: DonkeyMood;
  sack: SackType;
};

export const SceneRoadWeather: React.FC<SceneRoadProps> = ({
  durationInFrames,
  weather,
  mood,
  sack,
}) => {
  const frame = useCurrentFrame();
  const walkX = interpolate(frame, [0, durationInFrames], [-80, 120]);
  const bgShift = interpolate(frame, [0, durationInFrames], [0, -140]);

  const skyBg =
    weather === "hot"
      ? "linear-gradient(180deg, #e89b48 0%, #f5cf84 55%, #f7e4b5 100%)"
      : weather === "rain"
      ? "linear-gradient(180deg, #3c4d59 0%, #627582 55%, #84949e 100%)"
      : "linear-gradient(180deg, #8ec5d6 0%, #d4e8df 60%, #edf2dc 100%)";

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={-20} endZ={70} bgColor="#d8c39e">
      {/* LAYER 1: Sky */}
      <div
        style={{
          position: "absolute",
          inset: -260,
          background: skyBg,
          transform: "translateZ(-340px) scale(1.38)",
        }}
      >
        {weather === "hot" && (
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 420,
              width: 210,
              height: 210,
              borderRadius: "50%",
              background: "radial-gradient(circle, #fff3b0 25%, #ff9f1c 70%, transparent 100%)",
              boxShadow: "0 0 120px 50px rgba(255, 165, 30, 0.6)",
            }}
          />
        )}
      </div>

      {/* LAYER 2: Moving Village Horizon */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: -260 + bgShift,
          width: 1700,
          height: 520,
          transform: "translateZ(-180px) scale(1.2)",
          filter: "blur(1px)",
        }}
      >
        <svg viewBox="0 0 1700 520" width="100%" height="100%">
          <path d="M0,260 Q400,180 850,250 T1700,220 L1700,520 L0,520 Z" fill={weather === "rain" ? "#4c6345" : "#8fae62"} />
          <g transform="translate(260, 120)">
            <rect x="40" y="130" width="22" height="90" fill="#5e422e" />
            <circle cx="51" cy="85" r="70" fill={weather === "rain" ? "#3c5434" : "#5e853c"} />
          </g>
          <g transform="translate(1050, 135)">
            <rect x="40" y="130" width="22" height="90" fill="#5e422e" />
            <circle cx="51" cy="85" r="65" fill={weather === "rain" ? "#3c5434" : "#5e853c"} />
          </g>
        </svg>
      </div>

      {/* LAYER 3: Dirt Road */}
      <div
        style={{
          position: "absolute",
          top: 960,
          left: -180,
          right: -180,
          height: 980,
          background:
            weather === "rain"
              ? "linear-gradient(180deg, #6e5e4b 0%, #4a3f32 100%)"
              : "linear-gradient(180deg, #c9a775 0%, #99794c 100%)",
          transform: "translateZ(-40px) scale(1.06)",
        }}
      />

      {/* LAYER 4: Walking Donkey */}
      <div
        style={{
          position: "absolute",
          top: 740,
          left: 160 + walkX,
          width: 680,
          height: 600,
          transform: "translateZ(0px)",
          filter: "drop-shadow(0px 28px 16px rgba(0, 0, 0, 0.32))",
        }}
      >
        <DonkeySVG mood={mood} sack={sack} sitting={false} />
      </div>

      {/* LAYER 5: Rain Overlay (if rain) */}
      {weather === "rain" && (
        <div
          style={{
            position: "absolute",
            inset: -100,
            transform: "translateZ(100px)",
            pointerEvents: "none",
          }}
        >
          <svg viewBox="0 0 1080 1920" width="100%" height="100%">
            {Array.from({ length: 42 }).map((_, i) => {
              const x = (i * 73) % 1080;
              const y = ((frame * 42 + i * 190) % 2000) - 80;
              return (
                <line
                  key={i}
                  x1={x}
                  y1={y}
                  x2={x - 14}
                  y2={y + 65}
                  stroke="rgba(210, 230, 245, 0.55)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        </div>
      )}
    </Camera25D>
  );
};
