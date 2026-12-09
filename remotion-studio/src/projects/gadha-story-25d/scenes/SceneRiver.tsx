import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { DonkeyMood, DonkeySVG, SackType } from "../components/DonkeySVG";
import { MerchantPose, MerchantSVG } from "../components/MerchantSVG";
import { FarHillsLayer, SkyLayer, VillageLayer } from "../components/VillageBackground";

type SceneRiverProps = {
  durationInFrames: number;
  mood: DonkeyMood;
  sack: SackType;
  sackCount?: number;
  sitting?: boolean;
  walkingAcross?: boolean;
  showBubbles?: boolean;
  showSplash?: boolean;
  darkAtmosphere?: boolean;
  merchantPose?: MerchantPose;
};

export const SceneRiver: React.FC<SceneRiverProps> = ({
  durationInFrames,
  mood,
  sack,
  sackCount = 2,
  sitting = true,
  walkingAcross = false,
  showBubbles = true,
  showSplash = false,
  darkAtmosphere = false,
  merchantPose,
}) => {
  const frame = useCurrentFrame();
  const donkeyBob = sitting ? Math.sin(frame / 14) * (mood === "struggling" ? 10 : 6) : Math.sin(frame / 8) * 3;
  const rippleScale = 1 + Math.sin(frame / 12) * 0.06;
  const walkX = walkingAcross ? interpolate(frame, [0, durationInFrames], [-160, 260]) : 0;

  return (
    <Camera25D durationInFrames={durationInFrames} bgColor={darkAtmosphere ? "#546873" : "#8dc0dc"}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          filter: darkAtmosphere ? "brightness(0.72) saturate(0.55) contrast(1.08)" : "none",
        }}
      >
        <SkyLayer />
        <FarHillsLayer />
        <VillageLayer />
      </div>

      {/* LAYER 3: Translucent River Surface with Ripples & Sparkles */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: -140,
          right: -140,
          height: 620,
          background: darkAtmosphere
            ? "linear-gradient(180deg, #507580 0%, #375b68 48%, #223f4a 100%)"
            : "linear-gradient(180deg, #8ec9cc 0%, #64a3ad 48%, #477e8c 100%)",
          borderTop: "3px solid rgba(255,255,255,0.45)",
          transform: "translateZ(-60px) scale(1.08)",
        }}
      >
        <svg viewBox="0 0 1200 600" width="100%" height="100%" style={{ opacity: 0.62 }}>
          <ellipse cx={600 + walkX * 0.7} cy="295" rx={280 * rippleScale} ry={38 * rippleScale} fill="none" stroke="#ffffff" strokeWidth="4" />
          <ellipse cx={600 + walkX * 0.7} cy="295" rx={375 * rippleScale} ry={55 * rippleScale} fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="18 14" />
          {[
            [260, 175], [920, 210], [340, 405], [860, 390], [600, 145],
          ].map(([sx, sy], i) => {
            const twinkle = 0.4 + Math.sin(frame / 9 + i * 1.7) * 0.5;
            return (
              <path
                key={i}
                d={`M${sx},${sy - 13} L${sx + 3},${sy - 3} L${sx + 13},${sy} L${sx + 3},${sy + 3} L${sx},${sy + 13} L${sx - 3},${sy + 3} L${sx - 13},${sy} L${sx - 3},${sy - 3} Z`}
                fill="#ffffff"
                opacity={twinkle}
              />
            );
          })}
        </svg>
      </div>

      {/* LAYER 4: Hero Donkey in River */}
      <div
        style={{
          position: "absolute",
          top: (sitting ? 775 : 705) + donkeyBob,
          left: (merchantPose ? 270 : 185) + walkX,
          width: merchantPose ? 620 : 710,
          height: merchantPose ? 560 : 640,
          transform: "translateZ(40px)",
        }}
      >
        <DonkeySVG mood={mood} sack={sack} sackCount={sackCount} sitting={sitting} walking={walkingAcross} />
      </div>

      {merchantPose && (
        <div
          style={{
            position: "absolute",
            top: 905,
            left: 110,
            width: 320,
            height: 520,
            transform: "translateZ(95px)",
          }}
        >
          <MerchantSVG pose={merchantPose} facing="front" />
        </div>
      )}

      {/* LAYER 5: Water Foreground Veil, Splash & Bubbles */}
      <div
        style={{
          position: "absolute",
          top: 1095,
          left: -80,
          right: -80,
          height: 360,
          background: "linear-gradient(180deg, rgba(110,168,176,0.22) 0%, rgba(65,118,130,0.55) 100%)",
          borderTop: "3px solid rgba(255,255,255,0.45)",
          transform: "translateZ(80px)",
          pointerEvents: "none",
        }}
      />

      {showSplash && (
        <svg
          viewBox="0 0 1080 500"
          style={{
            position: "absolute",
            top: 860,
            left: 0,
            width: "100%",
            height: 500,
            transform: "translateZ(100px)",
            pointerEvents: "none",
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => {
            const p = ((frame + i * 9) % 36) / 36;
            const x = 380 + i * 75 + (i - 2) * p * 45;
            const y = 260 - Math.sin(p * Math.PI) * 115;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={10 + (1 - p) * 8}
                ry={16 + (1 - p) * 10}
                fill="#e6f9ff"
                opacity={Math.sin(p * Math.PI) * 0.88}
              />
            );
          })}
        </svg>
      )}

      {showBubbles && (
        <div style={{ position: "absolute", inset: 0, transform: "translateZ(110px)", pointerEvents: "none" }}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const bY = (frame * 2.2 + i * 70) % 240;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  bottom: 580 + bY,
                  left: 340 + i * 72,
                  width: 14 + (i % 3) * 6,
                  height: 14 + (i % 3) * 6,
                  borderRadius: "50%",
                  border: "2.5px solid rgba(255,255,255,0.78)",
                  background: "rgba(255,255,255,0.22)",
                  opacity: 1 - bY / 240,
                }}
              />
            );
          })}
        </div>
      )}

      {/* LAYER 6: Earthy Riverbank Foreground */}
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -120,
          right: -120,
          height: 560,
          background: "linear-gradient(180deg, #9c7e57 0%, #7c603d 45%, #574126 100%)",
          borderTop: "6px solid #ba996d",
          transform: "translateZ(120px)",
        }}
      />
    </Camera25D>
  );
};
