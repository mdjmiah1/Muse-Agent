import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeyMood, DonkeySVG, SackType } from "../components/DonkeySVG";

type SceneRiverProps = {
  durationInFrames: number;
  mood: DonkeyMood;
  sack: SackType;
  showBubbles?: boolean;
  darkAtmosphere?: boolean;
};

export const SceneRiver: React.FC<SceneRiverProps> = ({
  durationInFrames,
  mood,
  sack,
  showBubbles = true,
  darkAtmosphere = false,
}) => {
  const frame = useCurrentFrame();
  const cloudDrift = interpolate(frame, [0, durationInFrames], [-60, 80]);
  const donkeyBob = Math.sin(frame / 14) * (mood === "struggling" ? 12 : 7);
  const rippleScale = 1 + Math.sin(frame / 12) * 0.05;

  const skyGrad = darkAtmosphere
    ? "linear-gradient(180deg, #5f717a 0%, #8e9ea3 50%, #b3bdb8 75%)"
    : "linear-gradient(180deg, #9ec5cf 0%, #dbe8dc 45%, #e8ecd9 60%)";

  return (
    <Camera25D durationInFrames={durationInFrames} bgColor={darkAtmosphere ? "#6a7b82" : "#b8d4d8"}>
      {/* LAYER 1: Sky & Sun */}
      <div
        style={{
          position: "absolute",
          inset: -260,
          background: skyGrad,
          transform: "translateZ(-350px) scale(1.38)",
        }}
      >
        {!darkAtmosphere && (
          <div
            style={{
              position: "absolute",
              top: 260,
              right: 260,
              width: 150,
              height: 150,
              borderRadius: "50%",
              background: "radial-gradient(circle, #fffbe6 30%, #fffbe600 75%)",
              boxShadow: "0 0 90px 30px rgba(255, 250, 220, 0.7)",
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 240 + cloudDrift,
            width: 280,
            height: 75,
            borderRadius: 50,
            background: darkAtmosphere ? "rgba(70,80,88,0.55)" : "rgba(255,255,255,0.65)",
            filter: "blur(10px)",
          }}
        />
      </div>

      {/* LAYER 2: Distant Village */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: -180,
          right: -180,
          height: 500,
          transform: "translateZ(-200px) scale(1.22)",
          filter: "blur(1.2px)",
        }}
      >
        <svg viewBox="0 0 1400 500" width="100%" height="100%">
          <path d="M0,250 Q350,150 700,230 T1400,210 L1400,500 L0,500 Z" fill={darkAtmosphere ? "#6d7d59" : "#a3bd76"} />
          <path d="M0,300 Q450,250 900,310 T1400,290 L1400,500 L0,500 Z" fill={darkAtmosphere ? "#566945" : "#84a85a"} />
          <g transform="translate(410, 185)">
            <rect x="20" y="65" width="110" height="75" fill="#d9be91" />
            <polygon points="0,70 75,5 150,70" fill="#a87e4b" />
            <rect x="62" y="95" width="26" height="45" fill="#4f3824" />
          </g>
          <g transform="translate(820, 195) scale(0.88)">
            <rect x="20" y="65" width="110" height="75" fill="#d9be91" />
            <polygon points="0,70 75,5 150,70" fill="#9c7342" />
            <rect x="62" y="95" width="26" height="45" fill="#4f3824" />
          </g>
        </svg>
      </div>

      {/* LAYER 3: River Surface */}
      <div
        style={{
          position: "absolute",
          top: 840,
          left: -140,
          right: -140,
          height: 680,
          background: darkAtmosphere
            ? "linear-gradient(180deg, #5d838c 0%, #3d6370 50%, #2b4a57 100%)"
            : "linear-gradient(180deg, #98c7c7 0%, #6ea8b0 45%, #518794 100%)",
          transform: "translateZ(-60px) scale(1.08)",
        }}
      >
        <svg viewBox="0 0 1200 600" width="100%" height="100%" style={{ opacity: 0.45 }}>
          <ellipse cx="600" cy="310" rx={280 * rippleScale} ry={38 * rippleScale} fill="none" stroke="#ffffff" strokeWidth="4" />
          <ellipse cx="600" cy="310" rx={360 * rippleScale} ry={52 * rippleScale} fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="18 14" />
        </svg>
      </div>

      {/* LAYER 4: Hero Donkey in River */}
      <div
        style={{
          position: "absolute",
          top: (mood === "struggling" ? 810 : 760) + donkeyBob,
          left: 190,
          width: 700,
          height: 620,
          transform: "translateZ(0px)",
          filter: "drop-shadow(0px 24px 18px rgba(20, 45, 55, 0.4))",
        }}
      >
        <DonkeySVG mood={mood} sack={sack} sitting={true} />
        {showBubbles && (
          <svg
            viewBox="0 0 700 620"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
          >
            {[0, 1, 2, 3].map((i) => {
              const progress = ((frame + i * 35) % 90) / 90;
              const cy = 340 - progress * 170;
              const cx = 240 + i * 48 + Math.sin(progress * 6) * 12;
              const opacity = interpolate(progress, [0, 0.2, 0.8, 1], [0, 0.85, 0.7, 0]);
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={7 + (i % 2) * 5}
                  fill="rgba(255,255,255,0.35)"
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="2.5"
                  opacity={opacity}
                />
              );
            })}
          </svg>
        )}
      </div>

      {/* LAYER 5: Foreground Bank */}
      <div
        style={{
          position: "absolute",
          bottom: -140,
          left: -200,
          right: -200,
          height: 540,
          background: "linear-gradient(180deg, #9c7d55 0%, #6e5435 100%)",
          transform: "translateZ(120px) scale(0.92)",
          boxShadow: "0 -20px 50px rgba(0,0,0,0.3)",
        }}
      />
    </Camera25D>
  );
};
