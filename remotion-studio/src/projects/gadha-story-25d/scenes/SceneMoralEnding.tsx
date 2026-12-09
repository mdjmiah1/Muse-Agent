import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../../../kit25d";
import { Camera25D } from "../components/Camera25D";
import { DonkeySVG } from "../components/DonkeySVG";
import { FarHillsLayer, GroundLayer, SkyLayer, VillageLayer } from "../components/VillageBackground";

type SceneMoralEndingProps = {
  durationInFrames: number;
};

export const SceneMoralEnding: React.FC<SceneMoralEndingProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fontFamily = useBanglaFont();

  const clickFrame = Math.min(40, Math.floor(durationInFrames * 0.48));
  const isClicked = frame >= clickFrame;
  const handY = interpolate(frame, [8, clickFrame - 6, clickFrame, clickFrame + 14], [140, 0, -14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnPop = spring({
    frame: Math.max(0, frame - clickFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={70} bgColor="#e09454">
      {/* Golden Hour Sunset Filter over Realistic Village */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          filter: "sepia(0.38) hue-rotate(-14deg) saturate(1.32) brightness(0.96)",
        }}
      >
        <SkyLayer />
        <FarHillsLayer />
        <VillageLayer />
        <GroundLayer />
      </div>

      {/* Smiling Donkey */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: 200,
          width: 660,
          height: 590,
          transform: "translateZ(40px)",
        }}
      >
        <DonkeySVG mood="happy" sack="cotton_dry" sackCount={1} sitting={false} walking={false} />
      </div>

      {/* Interactive Subscribe Pill Button */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: "50%",
          transform: `translateX(-50%) translateZ(95px) scale(${
            isClicked ? interpolate(btnPop, [0, 1], [0.92, 1.06]) : 1
          })`,
          background: isClicked
            ? "linear-gradient(135deg, #2f855a 0%, #226644 100%)"
            : "linear-gradient(135deg, #e03a2b 0%, #b82418 100%)",
          color: "#ffffff",
          fontFamily,
          fontSize: 48,
          fontWeight: 700,
          padding: "24px 64px",
          borderRadius: 999,
          boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
          border: "4px solid rgba(255,255,255,0.7)",
          whiteSpace: "nowrap",
        }}
      >
        {isClicked ? "✓ সাবস্ক্রাইব করা হয়েছে" : "+ সাবস্ক্রাইব করুন"}
      </div>

      {/* Animated Hand Pointer Clicking Button */}
      <svg
        viewBox="0 0 180 240"
        style={{
          position: "absolute",
          top: 455 + handY,
          left: 660,
          width: 165,
          height: 220,
          transform: "translateZ(115px)",
          filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.28))",
        }}
      >
        <rect x="64" y="138" width="76" height="86" rx="14" fill="#d4b05d" stroke="#6e541f" strokeWidth="5" />
        <rect x="74" y="65" width="26" height="90" rx="13" fill="#d9a679" stroke="#634024" strokeWidth="4.5" />
        <rect x="52" y="95" width="96" height="65" rx="22" fill="#d9a679" stroke="#634024" strokeWidth="4.5" />
      </svg>
    </Camera25D>
  );
};
