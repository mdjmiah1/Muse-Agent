import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Camera25D } from "../components/Camera25D";

type SceneModernMoralProps = {
  durationInFrames: number;
  vignette: "kitchen" | "commute" | "dining" | "sofa";
};

export const SceneModernMoral: React.FC<SceneModernMoralProps> = ({
  durationInFrames,
  vignette,
}) => {
  const frame = useCurrentFrame();

  if (vignette === "kitchen") {
    const wipe = Math.sin(frame / 10) * 14;
    return (
      <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={50} bgColor="#e8dfd1">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* Kitchen Wall */}
          <rect width="1080" height="1920" fill="#ebe2d3" />
          {/* Top Shelves & Jars */}
          {[220, 420].map((sy) => (
            <g key={sy}>
              <rect x="60" y={sy} width="960" height="18" fill="#8c6844" />
              {[140, 320, 520, 740, 900].map((jx, i) => (
                <rect
                  key={jx}
                  x={jx}
                  y={sy - 88}
                  width="64"
                  height="88"
                  rx="10"
                  fill={i % 3 === 0 ? "#c96f55" : i % 3 === 1 ? "#d9c290" : "#8aa899"}
                  stroke="#5c4228"
                  strokeWidth="3"
                />
              ))}
            </g>
          ))}
          {/* Tiled Backsplash */}
          <rect x="0" y="620" width="1080" height="440" fill="#dce6e8" />
          {Array.from({ length: 12 }).map((_, c) =>
            Array.from({ length: 5 }).map((__, r) => (
              <rect
                key={`${c}-${r}`}
                x={c * 90}
                y={620 + r * 88}
                width="90"
                height="88"
                fill={(c + r) % 2 === 0 ? "#f7f9fa" : "#dbe7eb"}
                stroke="#c2d4d9"
                strokeWidth="2"
              />
            ))
          )}
          {/* Kitchen Counter */}
          <rect x="0" y="1060" width="1080" height="860" fill="#78583c" />
          <rect x="0" y="1060" width="1080" height="24" fill="#543a24" />
          {/* Steaming Pot on Stove */}
          <rect x="700" y="965" width="170" height="90" rx="14" fill="#596266" stroke="#2d3336" strokeWidth="4" />
          {[0, 1, 2].map((i) => {
            const p = ((frame * 2 + i * 28) % 90) / 90;
            return (
              <path
                key={i}
                d={`M${745 + i * 38},${950 - p * 120} Q${730 + i * 38},${920 - p * 120} ${750 + i * 38},${890 - p * 120}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="6"
                strokeLinecap="round"
                opacity={(1 - p) * 0.75}
              />
            );
          })}
          {/* Mother in Green Saree Wiping Sweat */}
          <g transform="translate(360, 740)">
            {/* Saree Body */}
            <path d="M55,155 L205,155 L228,620 L32,620 Z" fill="#6ea685" stroke="#2f4f3c" strokeWidth="4" />
            <path d="M58,155 L200,340 L165,375 L46,190 Z" fill="#a2cfaf" opacity="0.55" />
            {/* Head */}
            <circle cx="130" cy="86" r="54" fill="#c98c63" stroke="#593820" strokeWidth="4" />
            <path d="M76,76 Q130,18 184,76 Q130,52 76,76 Z" fill="#211a16" />
            <circle cx="130" cy="24" r="22" fill="#211a16" />
            {/* Tired closed eyes */}
            <path d="M104,88 Q114,96 124,88" fill="none" stroke="#241913" strokeWidth="4" strokeLinecap="round" />
            <path d="M138,88 Q148,96 158,88" fill="none" stroke="#241913" strokeWidth="4" strokeLinecap="round" />
            <path d="M120,114 Q130,108 140,114" fill="none" stroke="#472818" strokeWidth="3.5" strokeLinecap="round" />
            {/* Arm wiping forehead */}
            <path
              d={`M196,195 L235,135 L${155 + wipe},72`}
              fill="none"
              stroke="#c98c63"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </Camera25D>
    );
  }

  if (vignette === "commute") {
    const walkX = interpolate(frame, [0, durationInFrames], [180, 460]);
    const step = Math.sin(frame / 7) * 20;
    return (
      <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={45} bgColor="#d4c7b4">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill="#d9cebe" />
          {/* Night City Window */}
          <rect x="440" y="180" width="520" height="620" fill="#465c78" stroke="#f0ebe1" strokeWidth="18" />
          {[480, 560, 660, 760, 840].map((bx, i) => (
            <rect
              key={bx}
              x={bx}
              y={440 + (i % 3) * 55}
              width="72"
              height={360 - (i % 3) * 55}
              fill="#2c3a4f"
            />
          ))}
          <line x1="700" y1="180" x2="700" y2="800" stroke="#f0ebe1" strokeWidth="14" />
          <line x1="440" y1="490" x2="960" y2="490" stroke="#f0ebe1" strokeWidth="14" />
          {/* Doorway & Bookshelf */}
          <rect x="40" y="420" width="240" height="740" fill="#bfb29f" stroke="#857766" strokeWidth="8" />
          {/* Red Carpet Floor */}
          <rect x="0" y="1160" width="1080" height="760" fill="#8c302e" />
          <rect x="0" y="1160" width="1080" height="26" fill="#63201e" />
          {/* Tired Commuter Walking Home */}
          <g transform={`translate(${walkX}, 780)`}>
            {/* Backpack */}
            <rect x="-36" y="140" width="66" height="120" rx="18" fill="#6b4a2b" stroke="#3b2614" strokeWidth="4" />
            {/* Legs */}
            <line x1="45" y1="305" x2={40 - step} y2="475" stroke="#4f5d75" strokeWidth="28" strokeLinecap="round" />
            <line x1="75" y1="305" x2={80 + step} y2="475" stroke="#3c475c" strokeWidth="28" strokeLinecap="round" />
            {/* Blue Shirt */}
            <rect x="20" y="125" width="84" height="190" rx="22" fill="#8fb8de" stroke="#3d5a78" strokeWidth="4" />
            {/* Drooping Head */}
            <circle cx="88" cy="78" r="46" fill="#c98c63" stroke="#593820" strokeWidth="4" />
            <path d="M46,62 Q88,20 130,62 Z" fill="#211a16" />
            <circle cx="110" cy="82" r="4.5" fill="#1e1510" />
            <path d="M98,104 Q112,96 122,106" fill="none" stroke="#472818" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      </Camera25D>
    );
  }

  if (vignette === "dining") {
    return (
      <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={45} bgColor="#e0d5be">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill="#e6dcc6" />
          {/* Hanging Lamp */}
          <line x1="540" y1="0" x2="540" y2="210" stroke="#4f4a44" strokeWidth="6" />
          <polygon points="480,250 600,250 565,205 515,205" fill="#6fa382" />
          <circle cx="540" cy="280" r="240" fill="#fff5cc" opacity="0.22" />
          {/* Family Seated Behind Table */}
          {[
            { x: 155, color: "#7aa6cc", r: 42 },
            { x: 380, color: "#e899a8", r: 34 },
            { x: 600, color: "#f5f5f5", r: 42 },
          ].map((m, i) => (
            <g key={i} transform={`translate(${m.x}, 780)`}>
              <rect x="-52" y="88" width="104" height="160" rx="26" fill={m.color} stroke="#3b3633" strokeWidth="3.5" />
              <circle cx="0" cy="34" r={m.r} fill="#c98c63" stroke="#593820" strokeWidth="3.5" />
              <path d={`M-${m.r},24 Q0,-${m.r * 0.6} ${m.r},24 Z`} fill="#211a16" />
              <circle cx="-12" cy="36" r="4" fill="#1e1510" />
              <circle cx="12" cy="36" r="4" fill="#1e1510" />
              <path d="M-10,54 Q0,64 10,54" fill="none" stroke="#472818" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          {/* Checkered Dining Table */}
          <rect x="65" y="1010" width="840" height="440" rx="8" fill="#f7f4ec" stroke="#b8ae9c" strokeWidth="4" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1={65 + i * 60} y1="1010" x2={65 + i * 60} y2="1450" stroke="#e08982" strokeWidth="2.5" opacity="0.5" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1="65" y1={1010 + i * 62} x2="905" y2={1010 + i * 62} stroke="#e08982" strokeWidth="2.5" opacity="0.5" />
          ))}
          {/* Plates */}
          {[155, 380, 600].map((px) => (
            <ellipse key={px} cx={px} cy="1008" rx="46" ry="14" fill="#ffffff" stroke="#b5afa4" strokeWidth="3" />
          ))}
          {/* Mother Standing Tiredly Beside Table */}
          <g transform="translate(830, 825)">
            <path d="M-45,95 L45,95 L60,560 L-60,560 Z" fill="#6ea685" stroke="#2f4f3c" strokeWidth="4" />
            <circle cx="0" cy="34" r="44" fill="#c98c63" stroke="#593820" strokeWidth="4" />
            <path d="M-44,24 Q0,-22 44,24 Z" fill="#211a16" />
            <circle cx="0" cy="-14" r="16" fill="#211a16" />
            <circle cx="-12" cy="36" r="4" fill="#1e1510" />
            <circle cx="12" cy="36" r="4" fill="#1e1510" />
            <path d="M-10,56 Q0,52 10,56" fill="none" stroke="#472818" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      </Camera25D>
    );
  }

  // Vignette: "sofa" — Son giving water glass to smiling mother
  const handReach = interpolate(frame, [0, 35], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={45} bgColor="#ddd5c5">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect width="1080" height="1920" fill="#e2dac9" />
        {/* Window */}
        <rect x="240" y="160" width="600" height="440" fill="#7089a6" stroke="#f5f1e8" strokeWidth="16" />
        <line x1="540" y1="160" x2="540" y2="600" stroke="#f5f1e8" strokeWidth="12" />
        <line x1="240" y1="380" x2="840" y2="380" stroke="#f5f1e8" strokeWidth="12" />
        {/* Blue Sofa */}
        <rect x="70" y="740" width="940" height="460" rx="45" fill="#4f6d99" stroke="#2d4363" strokeWidth="6" />
        <rect x="70" y="980" width="940" height="190" rx="28" fill="#5e7fae" stroke="#2d4363" strokeWidth="5" />
        {/* Red Floor Carpet */}
        <rect x="0" y="1220" width="1080" height="700" fill="#99322f" />
        {/* Mother Smiling on Left */}
        <g transform="translate(310, 725)">
          <path d="M-55,115 L55,115 L72,490 L-72,490 Z" fill="#6ea685" stroke="#2f4f3c" strokeWidth="4" />
          <circle cx="0" cy="48" r="48" fill="#c98c63" stroke="#593820" strokeWidth="4" />
          <path d="M-48,38 Q0,-16 48,38 Z" fill="#211a16" />
          <circle cx="0" cy="-6" r="18" fill="#211a16" />
          <path d="M-20,50 Q-12,42 -4,50" fill="none" stroke="#241913" strokeWidth="4" strokeLinecap="round" />
          <path d="M4,50 Q12,42 20,50" fill="none" stroke="#241913" strokeWidth="4" strokeLinecap="round" />
          <path d="M-14,70 Q0,84 14,70" fill="none" stroke="#472818" strokeWidth="4" strokeLinecap="round" />
        </g>
        {/* Son Handing Glass of Water */}
        <g transform="translate(720, 720)">
          <rect x="-56" y="110" width="112" height="190" rx="26" fill="#f7f7f7" stroke="#595959" strokeWidth="4" />
          <rect x="-50" y="295" width="100" height="150" rx="14" fill="#3d5475" />
          <circle cx="0" cy="46" r="48" fill="#c98c63" stroke="#593820" strokeWidth="4" />
          <path d="M-48,32 L-32,-12 L-12,18 L0,-18 L14,18 L34,-12 L48,32 Z" fill="#211a16" />
          <circle cx="-14" cy="48" r="4.5" fill="#1e1510" />
          <circle cx="14" cy="48" r="4.5" fill="#1e1510" />
          <path d="M-12,68 Q0,80 12,68" fill="none" stroke="#472818" strokeWidth="3.5" strokeLinecap="round" />
          {/* Reaching Arm + Water Glass */}
          <line
            x1="-54"
            y1="150"
            x2={interpolate(handReach, [0, 1], [-120, -245])}
            y2="185"
            stroke="#c98c63"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <rect
            x={interpolate(handReach, [0, 1], [-150, -280])}
            y="150"
            width="36"
            height="54"
            rx="6"
            fill="#b8e7ff"
            stroke="#5ea8cc"
            strokeWidth="3.5"
          />
        </g>
      </svg>
    </Camera25D>
  );
};
