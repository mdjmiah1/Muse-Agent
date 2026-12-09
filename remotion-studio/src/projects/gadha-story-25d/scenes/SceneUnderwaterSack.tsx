import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";

type SceneUnderwaterSackProps = {
  durationInFrames: number;
  mode: "salt_dissolve" | "cotton_absorb";
};

export const SceneUnderwaterSack: React.FC<SceneUnderwaterSackProps> = ({
  durationInFrames,
  mode,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  const isSalt = mode === "salt_dissolve";
  const sackScale = isSalt
    ? interpolate(progress, [0, 1], [1.05, 0.78])
    : interpolate(progress, [0, 1], [0.92, 1.24]);
  const sackColor = isSalt
    ? "#c6a46e"
    : `rgb(${Math.round(interpolate(progress, [0, 1], [206, 102]))}, ${Math.round(
        interpolate(progress, [0, 1], [184, 96])
      )}, ${Math.round(interpolate(progress, [0, 1], [140, 82]))})`;

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={60} bgColor="#5b9199">
      {/* Underwater Gradient + Sunbeams */}
      <div
        style={{
          position: "absolute",
          inset: -200,
          background: "linear-gradient(180deg, #86bec2 0%, #5b97a1 45%, #3d717d 85%, #2b5059 100%)",
          transform: "translateZ(-250px) scale(1.28)",
        }}
      />
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.25,
          transform: "translateZ(-120px)",
        }}
      >
        <polygon points="180,0 360,0 160,1500 20,1500" fill="#ffffff" />
        <polygon points="520,0 720,0 560,1500 380,1500" fill="#ffffff" />
        <polygon points="820,0 960,0 880,1500 720,1500" fill="#ffffff" />
      </svg>

      {/* Riverbed Floor & Seaweed */}
      <div
        style={{
          position: "absolute",
          bottom: -80,
          left: -100,
          right: -100,
          height: 540,
          background: "linear-gradient(180deg, #a6885b 0%, #7f643e 55%, #5c4629 100%)",
          borderTop: "6px solid #bfa070",
          transform: "translateZ(20px)",
        }}
      />

      {/* Giant Underwater Sack */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: "translateZ(60px)",
        }}
      >
        {/* Swaying underwater weeds */}
        {[170, 210, 880, 920].map((wx, i) => {
          const sway = Math.sin(frame / 14 + i) * 14;
          return (
            <path
              key={wx}
              d={`M${wx},1460 Q${wx + sway},1340 ${wx + sway * 1.4},1220`}
              fill="none"
              stroke="#487542"
              strokeWidth="12"
              strokeLinecap="round"
            />
          );
        })}

        <g transform={`translate(540, 1260) scale(${sackScale}) translate(-540, -1260)`}>
          {/* Sack Body */}
          <rect
            x="220"
            y="1080"
            width="580"
            height="340"
            rx="120"
            fill={sackColor}
            stroke="#594326"
            strokeWidth="8"
          />
          {/* Woven Grid */}
          {[310, 400, 490, 580, 670, 740].map((gx) => (
            <line key={gx} x1={gx} y1="1086" x2={gx} y2="1414" stroke="#594326" strokeWidth="3" opacity="0.35" />
          ))}
          {[1150, 1220, 1290, 1360].map((gy) => (
            <line key={gy} x1="226" y1={gy} x2="794" y2={gy} stroke="#594326" strokeWidth="3" opacity="0.35" />
          ))}
          {/* Tied Neck */}
          <path d="M760,1135 L865,1035 L905,1075 L795,1195 Z" fill={sackColor} stroke="#594326" strokeWidth="7" />
          <line x1="788" y1="1105" x2="828" y2="1150" stroke="#47331a" strokeWidth="10" />
        </g>

        {/* Salt Dissolve Stream OR Water Absorb Arrows */}
        {isSalt ? (
          <g>
            {/* Dissolving salt smoke/stream */}
            {Array.from({ length: 14 }).map((_, i) => {
              const p = ((frame * 2.5 + i * 24) % 280) / 280;
              const cx = 860 - p * 80 + Math.sin(p * 10 + i) * 28;
              const cy = 1040 - p * 680;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={10 + p * 22}
                  fill="#ffffff"
                  opacity={(1 - p) * 0.72}
                />
              );
            })}
            {/* Rising Bubbles */}
            {Array.from({ length: 16 }).map((_, i) => {
              const p = ((frame * 3 + i * 35) % 420) / 420;
              const cx = 320 + (i % 6) * 85 + Math.sin(p * 8 + i) * 16;
              const cy = 1090 - p * 820;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={8 + (i % 4) * 6}
                  fill="rgba(255,255,255,0.22)"
                  stroke="rgba(255,255,255,0.82)"
                  strokeWidth="3"
                  opacity={1 - p * 0.85}
                />
              );
            })}
          </g>
        ) : (
          <g>
            {/* Water droplets being pulled INTO the cotton sack */}
            {Array.from({ length: 12 }).map((_, i) => {
              const p = ((frame * 3 + i * 25) % 120) / 120;
              const angle = (i / 12) * Math.PI * 2;
              const dist = interpolate(p, [0, 1], [380, 110]);
              const cx = 540 + Math.cos(angle) * dist;
              const cy = 1230 + Math.sin(angle) * dist * 0.65;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={10}
                  fill="#d4f3ff"
                  opacity={Math.sin(p * Math.PI) * 0.9}
                />
              );
            })}
          </g>
        )}
      </svg>
    </Camera25D>
  );
};
