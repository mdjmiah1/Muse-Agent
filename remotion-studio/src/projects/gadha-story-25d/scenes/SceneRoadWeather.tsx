import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeyMood, DonkeySVG, SackType } from "../components/DonkeySVG";
import { MerchantSVG } from "../components/MerchantSVG";
import { FarHillsLayer, GroundLayer, SkyLayer, VillageLayer } from "../components/VillageBackground";

type SceneRoadWeatherProps = {
  durationInFrames: number;
  weather: "normal" | "hot" | "rain" | "flowers" | "sunset";
  mood: DonkeyMood;
  sack: SackType;
  sackCount?: number;
  stackUp?: boolean;
  showMerchant?: boolean;
  showThoughtBubble?: boolean;
};

export const SceneRoadWeather: React.FC<SceneRoadWeatherProps> = ({
  durationInFrames,
  weather,
  mood,
  sack,
  sackCount = 2,
  stackUp = false,
  showMerchant = false,
  showThoughtBubble = false,
}) => {
  const frame = useCurrentFrame();
  const isWalking = !showThoughtBubble;
  const walkX = isWalking ? interpolate(frame, [0, durationInFrames], [-90, 95]) : 0;
  const bob = isWalking ? Math.abs(Math.sin(frame / 6.5)) * 11 : Math.sin(frame / 18) * 3;
  const dynamicSacks = stackUp
    ? Math.min(5, Math.floor(interpolate(frame, [0, durationInFrames * 0.85], [2, 5.6], { extrapolateRight: "clamp" })))
    : sackCount;

  const envFilter =
    weather === "hot"
      ? "sepia(0.32) saturate(1.35) brightness(1.06)"
      : weather === "rain"
      ? "brightness(0.68) saturate(0.45) contrast(1.08)"
      : weather === "sunset"
      ? "sepia(0.38) hue-rotate(-14deg) saturate(1.3)"
      : "none";

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={75} bgColor="#8dc0dc">
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", filter: envFilter }}>
        <SkyLayer />
        <FarHillsLayer />
        <VillageLayer />
        <GroundLayer />
      </div>

      {/* Blooming Colorful Flowers along path */}
      {weather === "flowers" && (
        <svg
          viewBox="0 0 1080 180"
          style={{
            position: "absolute",
            top: 1320,
            left: 0,
            width: "100%",
            height: 180,
            transform: "translateZ(60px)",
          }}
        >
          {["#f794a4", "#ffffff", "#ffe17d", "#f794a4", "#ffffff", "#ffe17d"].map((color, i) => {
            const x = 110 + i * 170;
            const scale = 0.86 + Math.sin(frame / 10 + i) * 0.14;
            return (
              <g key={i} transform={`translate(${x}, 90) scale(${scale})`}>
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <circle key={deg} cx={Math.cos((deg * Math.PI) / 180) * 18} cy={Math.sin((deg * Math.PI) / 180) * 18} r="11" fill={color} />
                ))}
                <circle cx="0" cy="0" r="10" fill="#f5b82e" />
              </g>
            );
          })}
        </svg>
      )}

      {/* Thought Bubble */}
      {showThoughtBubble && (
        <svg
          viewBox="0 0 1080 600"
          style={{
            position: "absolute",
            top: 225,
            left: 0,
            width: "100%",
            height: 600,
            transform: "translateZ(75px)",
          }}
        >
          <circle cx="315" cy="515" r="16" fill="#ffffff" opacity="0.92" />
          <circle cx="355" cy="465" r="24" fill="#ffffff" opacity="0.95" />
          <g filter="drop-shadow(0 14px 26px rgba(0,0,0,0.22))">
            <ellipse cx="480" cy="240" rx="232" ry="150" fill="#ffffff" />
            <circle cx="320" cy="260" r="95" fill="#ffffff" />
            <circle cx="640" cy="260" r="95" fill="#ffffff" />
            <circle cx="480" cy="145" r="110" fill="#ffffff" />
          </g>
          <path
            d="M495,215 C465,185 445,165 445,142 C445,124 460,112 475,112 C486,112 492,119 495,128 C498,119 504,112 515,112 C530,112 545,124 545,142 C545,165 525,185 495,215 Z"
            fill="#ef476f"
            transform={`translate(0, ${Math.sin(frame / 8) * 6})`}
          />
          <rect x="360" y="255" width="90" height="44" rx="18" fill="#9c9892" />
          <line x1="378" y1="295" x2="378" y2="338" stroke="#6e6a66" strokeWidth="10" strokeLinecap="round" />
          <line x1="432" y1="295" x2="432" y2="338" stroke="#6e6a66" strokeWidth="10" strokeLinecap="round" />
          <circle cx="458" cy="242" r="24" fill="#a8a49e" />
          <rect x="520" y="246" width="46" height="58" rx="10" fill="#f2c44c" />
          <rect x="524" y="294" width="38" height="32" fill="#f5f2e9" />
          <circle cx="543" cy="222" r="20" fill="#d19a6e" />
          <path d="M523,215 Q543,192 563,215 Z" fill="#9e2a2b" />
        </svg>
      )}

      {/* Hero Donkey on Road */}
      <div
        style={{
          position: "absolute",
          top: 790 - bob,
          left: (showMerchant ? 95 : 190) + walkX,
          width: showMerchant ? 620 : 690,
          height: showMerchant ? 560 : 620,
          transform: "translateZ(40px)",
        }}
      >
        <DonkeySVG mood={mood} sack={sack} sackCount={dynamicSacks} sitting={false} walking={isWalking} />
      </div>

      {/* Merchant */}
      {showMerchant && (
        <div
          style={{
            position: "absolute",
            top: 865 - (isWalking ? bob * 0.8 : 0),
            left: (showThoughtBubble ? 720 : 685) + walkX,
            width: 280,
            height: 480,
            transform: "translateZ(55px)",
          }}
        >
          <MerchantSVG pose={showThoughtBubble ? "stand" : "walk"} facing={showThoughtBubble ? "front" : "right"} />
        </div>
      )}

      {/* Rain Overlay */}
      {weather === "rain" && (
        <svg
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transform: "translateZ(100px)",
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: 46 }).map((_, i) => {
            const rx = ((i * 89 + frame * 11) % 1180) - 50;
            const ry = (i * 157 + frame * 44) % 1920;
            return (
              <line
                key={i}
                x1={rx}
                y1={ry}
                x2={rx - 14}
                y2={ry + 54}
                stroke="rgba(220,242,255,0.72)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      )}
    </Camera25D>
  );
};
