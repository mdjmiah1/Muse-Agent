import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";
import { MerchantSVG, VillagerSVG } from "../components/MerchantSVG";
import { SkyLayer, FarHillsLayer, VillageLayer, GroundLayer } from "../components/VillageBackground";

type SceneVillageCrowdProps = {
  durationInFrames: number;
};

export const SceneVillageCrowd: React.FC<SceneVillageCrowdProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const laughBounce = Math.sin(frame * 0.55) * 6;
  const merchantScale = 1 + Math.sin(frame * 0.18) * 0.006;
  const bob = (p: number) => Math.abs(Math.sin(frame * 0.4 + p)) * -9;

  const specks = Array.from({ length: 26 }).map((_, i) => {
    const sp = 0.25 + random(`sp${i}`) * 0.7;
    return {
      i,
      x: (random(`sx${i}`) * 1100 + frame * sp * 1.6) % 1180,
      y: 620 + random(`sy${i}`) * 560 + Math.sin(frame * 0.04 + i) * 14 - ((frame * sp * 0.5) % 90),
      r: 1.6 + random(`sr${i}`) * 2.6,
      o: 0.25 + random(`so${i}`) * 0.4,
    };
  });

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={65} bgColor="#bdd6c8">
      {/* Realistic background */}
      <SkyLayer />
      <FarHillsLayer />
      <VillageLayer />
      <GroundLayer />

      {/* Contact shadow pool under crowd */}
      <div
        style={{
          position: "absolute", top: 1150, left: 120, width: 840, height: 120,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(40,25,10,0.42), rgba(40,25,10,0) 70%)",
          transform: "translateZ(10px)",
        }}
      />

      {/* Clapping villagers around merchant */}
      <div style={{ position: "absolute", top: 790 + bob(0), left: 25, width: 225, height: 410, transform: "translateZ(20px)" }}>
        <VillagerSVG shirtColor="#8c2d2d" clapPhase={0} />
      </div>
      <div style={{ position: "absolute", top: 780 + bob(1.2), left: 195, width: 230, height: 410, transform: "translateZ(25px)" }}>
        <VillagerSVG shirtColor="#2d6a4f" clapPhase={1.2} />
      </div>
      <div style={{ position: "absolute", top: 780 + bob(2.4), left: 660, width: 230, height: 410, transform: "translateZ(25px)" }}>
        <VillagerSVG shirtColor="#6a4c93" isWoman={true} clapPhase={2.4} />
      </div>
      <div style={{ position: "absolute", top: 790 + bob(0.8), left: 830, width: 225, height: 410, transform: "translateZ(20px)" }}>
        <VillagerSVG shirtColor="#a44a3f" clapPhase={0.8} />
      </div>

      {/* Warm key light behind merchant */}
      <div
        style={{
          position: "absolute", top: 700, left: 300, width: 480, height: 640,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(255,240,190,0.5), rgba(255,240,190,0) 68%)",
          transform: "translateZ(40px)",
        }}
      />

      {/* Merchant */}
      <div
        style={{
          position: "absolute", top: 775 + laughBounce, left: 385, width: 310, height: 520,
          transform: `translateZ(55px) scale(${merchantScale})`, transformOrigin: "50% 100%",
        }}
      >
        <MerchantSVG pose="laugh" facing="front" />
      </div>

      {/* Foreground villagers */}
      <div style={{ position: "absolute", top: 900 + bob(1.8), left: 90, width: 255, height: 455, transform: "translateZ(75px)" }}>
        <VillagerSVG shirtColor="#1d6f72" isWoman={true} clapPhase={1.8} />
      </div>
      <div style={{ position: "absolute", top: 910 + bob(3.0), left: 735, width: 255, height: 455, transform: "translateZ(75px)" }}>
        <VillagerSVG shirtColor="#588157" clapPhase={3.0} />
      </div>

      {/* Foreground grass (blurred, parallax) */}
      <svg viewBox="0 0 1080 200" style={{ position: "absolute", top: 1330, left: 0, width: 1080, height: 200, transform: "translateZ(110px)", filter: "blur(1.5px)" }}>
        {Array.from({ length: 28 }).map((_, i) => {
          const x = i * 39 + random(`g${i}`) * 20;
          const h = 40 + random(`gh${i}`) * 50;
          const s = Math.sin(frame * 0.07 + i) * 4;
          return (
            <path key={i} d={`M${x},200 Q${x + s},${200 - h * 0.6} ${x + s * 1.6},${200 - h}`}
              stroke={i % 2 ? "#4f7a30" : "#6b9a40"} strokeWidth="5" fill="none" strokeLinecap="round" />
          );
        })}
      </svg>

      {/* Sunlit dust */}
      <svg viewBox="0 0 1180 1400" style={{ position: "absolute", top: 0, left: 0, width: 1180, height: 1400, transform: "translateZ(90px)", pointerEvents: "none" }}>
        {specks.map((s) => (
          <circle key={s.i} cx={s.x} cy={s.y} r={s.r} fill="#fff6c8" opacity={s.o} />
        ))}
      </svg>

      {/* Cinematic grade: warm highlights + vignette */}
      <div
        style={{
          position: "absolute", inset: -200, pointerEvents: "none", transform: "translateZ(130px)",
          background: "radial-gradient(ellipse at 50% 55%, rgba(255,226,160,0.12) 0%, rgba(30,20,5,0) 55%, rgba(30,20,5,0.38) 100%)",
        }}
      />
      <div style={{ position: "absolute", inset: -300, background: "#000", opacity: 1 - fade, transform: "translateZ(140px)", pointerEvents: "none" }} />
    </Camera25D>
  );
};
