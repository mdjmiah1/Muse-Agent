import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type BackdropTheme = "day" | "hot" | "rain" | "sunset" | "misty";

type VillageBackdropProps = {
  durationInFrames: number;
  theme?: BackdropTheme;
  horizonY?: number;
  showBirds?: boolean;
};

const PALETTES: Record<
  BackdropTheme,
  {
    skyTop: string;
    skyMid: string;
    skyBot: string;
    sunCore: string;
    sunGlow: string;
    cloud: string;
    hillFar: string;
    hillMid: string;
    hillNear: string;
    treeDark: string;
    treeMid: string;
    treeLight: string;
    hutWall: string;
    hutRoof: string;
    hutShade: string;
  }
> = {
  day: {
    skyTop: "#7bb8d1",
    skyMid: "#cde4dc",
    skyBot: "#eef2de",
    sunCore: "#fffbe6",
    sunGlow: "rgba(255, 248, 205, 0.72)",
    cloud: "rgba(255, 255, 255, 0.78)",
    hillFar: "#9ab982",
    hillMid: "#88ae5d",
    hillNear: "#6f9845",
    treeDark: "#456b2a",
    treeMid: "#5f8c39",
    treeLight: "#82b34f",
    hutWall: "#e3ca9e",
    hutRoof: "#b38047",
    hutShade: "#8a5f31",
  },
  misty: {
    skyTop: "#9cc0c4",
    skyMid: "#d1e2db",
    skyBot: "#e5ece2",
    sunCore: "#fffdf0",
    sunGlow: "rgba(255, 252, 230, 0.55)",
    cloud: "rgba(255, 255, 255, 0.62)",
    hillFar: "#a2ba8d",
    hillMid: "#8ca86f",
    hillNear: "#779658",
    treeDark: "#4d6b39",
    treeMid: "#66874a",
    treeLight: "#84a660",
    hutWall: "#dec79f",
    hutRoof: "#a87c4b",
    hutShade: "#805c34",
  },
  hot: {
    skyTop: "#de7b2c",
    skyMid: "#f2b857",
    skyBot: "#fae3a5",
    sunCore: "#fff6bd",
    sunGlow: "rgba(255, 165, 30, 0.85)",
    cloud: "rgba(255, 240, 200, 0.5)",
    hillFar: "#c4ad5e",
    hillMid: "#b39947",
    hillNear: "#967f35",
    treeDark: "#5e6323",
    treeMid: "#7d8230",
    treeLight: "#9ea341",
    hutWall: "#e6c68a",
    hutRoof: "#ad6c32",
    hutShade: "#804d1f",
  },
  rain: {
    skyTop: "#3d4e59",
    skyMid: "#617480",
    skyBot: "#8b9ca3",
    sunCore: "transparent",
    sunGlow: "transparent",
    cloud: "rgba(62, 74, 84, 0.72)",
    hillFar: "#5a6e59",
    hillMid: "#4b6149",
    hillNear: "#3c523b",
    treeDark: "#2a3d27",
    treeMid: "#395234",
    treeLight: "#4c6945",
    hutWall: "#b0a289",
    hutRoof: "#6e563d",
    hutShade: "#4f3c29",
  },
  sunset: {
    skyTop: "#bf5839",
    skyMid: "#e8985a",
    skyBot: "#f7d494",
    sunCore: "#fff5c2",
    sunGlow: "rgba(255, 178, 82, 0.85)",
    cloud: "rgba(255, 224, 184, 0.65)",
    hillFar: "#998f52",
    hillMid: "#829148",
    hillNear: "#687d39",
    treeDark: "#3e5724",
    treeMid: "#577531",
    treeLight: "#799944",
    hutWall: "#deb985",
    hutRoof: "#9c6233",
    hutShade: "#73441f",
  },
};

const ThatchedHut: React.FC<{
  x: number;
  y: number;
  scale?: number;
  wall: string;
  roof: string;
  shade: string;
}> = ({ x, y, scale = 1, wall, roof, shade }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Ground contact shadow */}
    <ellipse cx="78" cy="142" rx="84" ry="12" fill="rgba(25,35,15,0.24)" />
    {/* Mud Wall */}
    <rect x="20" y="68" width="116" height="74" rx="3" fill={wall} stroke="#694d2c" strokeWidth="2.8" />
    {/* Under-eave shadow */}
    <rect x="20" y="68" width="116" height="12" fill="rgba(60,38,16,0.22)" />
    {/* Wooden Door */}
    <rect x="64" y="96" width="28" height="46" rx="3" fill="#4f331d" stroke="#2e1c0e" strokeWidth="2.2" />
    <line x1="78" y1="96" x2="78" y2="142" stroke="#362111" strokeWidth="1.8" />
    <circle cx="84" cy="120" r="2.2" fill="#d9b468" />
    {/* Small Window */}
    <rect x="33" y="96" width="20" height="20" rx="2" fill="#3b2615" stroke="#694d2c" strokeWidth="2" />
    <line x1="43" y1="96" x2="43" y2="116" stroke="#8c6840" strokeWidth="1.8" />
    <line x1="33" y1="106" x2="53" y2="106" stroke="#8c6840" strokeWidth="1.8" />
    {/* Thatched Roof */}
    <path d="M-2,74 L78,4 L158,74 Q78,80 -2,74 Z" fill={roof} stroke="#5c3d1e" strokeWidth="3" strokeLinejoin="round" />
    {/* Roof shadow side */}
    <path d="M78,4 L158,74 Q118,77 78,76 Z" fill={shade} opacity="0.42" />
    {/* Straw thatch texture lines */}
    {[24, 48, 78, 108, 132].map((tx) => (
      <line key={tx} x1="78" y1="10" x2={tx} y2="73" stroke="#5c3d1e" strokeWidth="1.6" opacity="0.38" />
    ))}
    {/* Roof ridge cap */}
    <ellipse cx="78" cy="7" rx="14" ry="5" fill={shade} />
  </g>
);

const LayeredTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  sway: number;
  dark: string;
  mid: string;
  light: string;
}> = ({ x, y, scale = 1, sway, dark, mid, light }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="58" cy="222" rx="46" ry="10" fill="rgba(20,30,12,0.22)" />
    {/* Trunk */}
    <path d="M46,222 L51,122 L65,122 L70,222 Z" fill="#6b4628" stroke="#422914" strokeWidth="2.5" />
    <path d="M58,155 L82,126" stroke="#6b4628" strokeWidth="7" strokeLinecap="round" />
    {/* Foliage Cluster with gentle wind sway */}
    <g transform={`rotate(${sway} 58 135)`}>
      <circle cx="58" cy="96" r="56" fill={dark} />
      <circle cx="24" cy="112" r="38" fill={mid} />
      <circle cx="92" cy="110" r="40" fill={dark} />
      <circle cx="56" cy="76" r="44" fill={mid} />
      <circle cx="42" cy="64" r="28" fill={light} opacity="0.88" />
      <circle cx="76" cy="84" r="24" fill={light} opacity="0.55" />
    </g>
  </g>
);

export const VillageBackdrop: React.FC<VillageBackdropProps> = ({
  durationInFrames,
  theme = "day",
  horizonY = 410,
  showBirds = true,
}) => {
  const frame = useCurrentFrame();
  const p = PALETTES[theme];
  const cloudDrift1 = interpolate(frame, [0, durationInFrames], [-70, 95]);
  const cloudDrift2 = interpolate(frame, [0, durationInFrames], [90, -60]);
  const treeSway = Math.sin(frame / 18) * 1.6;
  const birdX = interpolate(frame, [0, durationInFrames], [120, 960]);

  return (
    <>
      {/* LAYER 1: Rich Multi-Stop Sky + Sun + Soft Clouds */}
      <div
        style={{
          position: "absolute",
          inset: -260,
          background: `linear-gradient(180deg, ${p.skyTop} 0%, ${p.skyMid} 44%, ${p.skyBot} 68%)`,
          transform: "translateZ(-340px) scale(1.38)",
        }}
      >
        {theme !== "rain" && (
          <div
            style={{
              position: "absolute",
              top: theme === "sunset" ? 500 : 250,
              right: theme === "sunset" ? 320 : 250,
              width: theme === "hot" ? 210 : 165,
              height: theme === "hot" ? 210 : 165,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${p.sunCore} 32%, transparent 78%)`,
              boxShadow: `0 0 130px 45px ${p.sunGlow}`,
            }}
          />
        )}

        {/* Multi-puff Cloud 1 */}
        <svg
          viewBox="0 0 360 120"
          style={{
            position: "absolute",
            top: 310,
            left: 170 + cloudDrift1,
            width: 340,
            height: 115,
            filter: "blur(3px)",
          }}
        >
          <ellipse cx="140" cy="72" rx="88" ry="28" fill={p.cloud} />
          <circle cx="115" cy="54" r="34" fill={p.cloud} />
          <circle cx="165" cy="48" r="40" fill={p.cloud} />
          <circle cx="212" cy="64" r="28" fill={p.cloud} />
        </svg>

        {/* Multi-puff Cloud 2 */}
        <svg
          viewBox="0 0 360 120"
          style={{
            position: "absolute",
            top: 410,
            right: 160 + cloudDrift2,
            width: 280,
            height: 95,
            opacity: 0.8,
            filter: "blur(4px)",
          }}
        >
          <ellipse cx="150" cy="72" rx="82" ry="24" fill={p.cloud} />
          <circle cx="125" cy="56" r="30" fill={p.cloud} />
          <circle cx="176" cy="52" r="34" fill={p.cloud} />
        </svg>

        {/* Distant Flying Birds */}
        {showBirds && theme !== "rain" && (
          <svg
            viewBox="0 0 1080 300"
            style={{
              position: "absolute",
              top: 350,
              left: 160,
              width: 1080,
              height: 300,
              opacity: 0.45,
            }}
          >
            {[0, 1, 2].map((i) => {
              const bx = birdX + i * 38;
              const by = 80 + i * 22 + Math.sin(frame / 6 + i) * 6;
              const flap = Math.sin(frame / 4 + i * 1.4) * 7;
              return (
                <path
                  key={i}
                  d={`M${bx - 12},${by + flap} Q${bx - 5},${by - 7} ${bx},${by} Q${bx + 5},${by - 7} ${bx + 12},${by + flap}`}
                  fill="none"
                  stroke="#3b4d42"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        )}
      </div>

      {/* LAYER 2: 3-Depth Rolling Hills + Detailed Thatched Huts + Swaying Trees */}
      <div
        style={{
          position: "absolute",
          top: horizonY,
          left: -180,
          right: -180,
          height: 560,
          transform: "translateZ(-195px) scale(1.22)",
        }}
      >
        <svg viewBox="0 0 1440 560" width="100%" height="100%">
          {/* Far misty hill */}
          <path d="M0,245 Q360,135 720,220 T1440,195 L1440,560 L0,560 Z" fill={p.hillFar} />
          {/* Mid hill */}
          <path d="M0,290 Q420,215 860,285 T1440,260 L1440,560 L0,560 Z" fill={p.hillMid} />
          {/* Near grassy bank */}
          <path d="M0,348 Q480,315 960,355 T1440,340 L1440,560 L0,560 Z" fill={p.hillNear} />

          {/* Left & Right Layered Trees */}
          <LayeredTree x={110} y={102} scale={1.06} sway={treeSway} dark={p.treeDark} mid={p.treeMid} light={p.treeLight} />
          <LayeredTree x={255} y={150} scale={0.72} sway={-treeSway} dark={p.treeDark} mid={p.treeMid} light={p.treeLight} />
          <LayeredTree x={1095} y={108} scale={1.12} sway={treeSway * 0.8} dark={p.treeDark} mid={p.treeMid} light={p.treeLight} />
          <LayeredTree x={985} y={162} scale={0.68} sway={-treeSway * 0.9} dark={p.treeDark} mid={p.treeMid} light={p.treeLight} />

          {/* Detailed Thatched Village Huts */}
          <ThatchedHut x={390} y={182} scale={1.02} wall={p.hutWall} roof={p.hutRoof} shade={p.hutShade} />
          <ThatchedHut x={810} y={196} scale={0.86} wall={p.hutWall} roof={p.hutRoof} shade={p.hutShade} />

          {/* Swaying Grass Tufts */}
          {Array.from({ length: 28 }).map((_, i) => {
            const gx = 45 + i * 50;
            const gy = 398 + (i % 3) * 14;
            const lean = Math.sin(frame / 14 + i) * 3;
            return (
              <g key={i} opacity="0.65">
                <line x1={gx} y1={gy} x2={gx - 5 + lean} y2={gy - 16} stroke={p.treeDark} strokeWidth="2.6" strokeLinecap="round" />
                <line x1={gx} y1={gy} x2={gx + 5 + lean} y2={gy - 14} stroke={p.treeDark} strokeWidth="2.4" strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
      </div>
    </>
  );
};
