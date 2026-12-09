import React from "react";
import { useCurrentFrame } from "remotion";

export type MerchantPose = "walk" | "stand" | "lift" | "laugh" | "suspicious";

type MerchantSVGProps = {
  pose?: MerchantPose;
  facing?: "left" | "right" | "front";
};

export const MerchantSVG: React.FC<MerchantSVGProps> = ({
  pose = "stand",
  facing = "front",
}) => {
  const frame = useCurrentFrame();
  const walkSwing = pose === "walk" ? Math.sin(frame / 6.5) * 18 : 0;
  const laughBounce = pose === "laugh" ? Math.sin(frame / 3.5) * 6 : 0;
  const liftWave = pose === "lift" ? Math.sin(frame / 10) * 16 : 0;
  const flip = facing === "left" ? -1 : 1;

  return (
    <svg
      viewBox="0 0 260 440"
      width="100%"
      height="100%"
      style={{
        filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.24))",
        transform: `scaleX(${flip}) translateY(${laughBounce}px)`,
      }}
    >
      <defs>
        <radialGradient id="mcSkin" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#e3af84" />
          <stop offset="100%" stopColor="#bd8559" />
        </radialGradient>
        <linearGradient id="mcKurta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fad05c" />
          <stop offset="100%" stopColor="#deab33" />
        </linearGradient>
        <linearGradient id="mcVest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7d4f2e" />
          <stop offset="100%" stopColor="#52311a" />
        </linearGradient>
      </defs>

      {/* Contact Shadow */}
      <ellipse cx="130" cy="416" rx="54" ry="11" fill="rgba(25,20,15,0.24)" />

      {/* Legs & Shoes */}
      <g>
        <line x1="108" y1="308" x2={106 - walkSwing} y2="405" stroke="#c89265" strokeWidth="18" strokeLinecap="round" />
        <ellipse cx={106 - walkSwing} cy="412" rx="19" ry="8.5" fill="#4f2d16" />
        <line x1="152" y1="308" x2={154 + walkSwing} y2="405" stroke="#b57f54" strokeWidth="18" strokeLinecap="round" />
        <ellipse cx={154 + walkSwing} cy="412" rx="19" ry="8.5" fill="#4f2d16" />
      </g>

      {/* Pleated White Dhoti */}
      <rect x="86" y="252" width="88" height="72" rx="10" fill="#faf7f0" stroke="#857c6d" strokeWidth="3.5" />
      <rect x="86" y="252" width="88" height="12" fill="rgba(120,105,80,0.18)" />
      {[104, 122, 138, 156].map((x) => (
        <line key={x} x1={x} y1="258" x2={x} y2="322" stroke="#d9d1c1" strokeWidth="2.4" />
      ))}

      {/* Yellow Kurta */}
      <rect x="78" y="148" width="104" height="118" rx="20" fill="url(#mcKurta)" stroke="#755312" strokeWidth="3.5" />

      {/* Detailed Brown Waistcoat with Gold Trim & Buttons */}
      <path d="M84,152 L119,152 L119,246 L84,246 Z" fill="url(#mcVest)" stroke="#3b2110" strokeWidth="3" />
      <path d="M141,152 L176,152 L176,246 L141,246 Z" fill="url(#mcVest)" stroke="#3b2110" strokeWidth="3" />
      <line x1="115" y1="154" x2="115" y2="244" stroke="#e6c068" strokeWidth="2" opacity="0.7" />
      <line x1="145" y1="154" x2="145" y2="244" stroke="#e6c068" strokeWidth="2" opacity="0.7" />
      {[175, 200, 225].map((by) => (
        <circle key={by} cx="111" cy={by} r="3" fill="#f5d57a" />
      ))}

      {/* Arms with Sleeve Cuffs */}
      {pose === "lift" ? (
        <g>
          <path d={`M82,166 L42,${96 + liftWave}`} stroke="url(#mcKurta)" strokeWidth="22" strokeLinecap="round" fill="none" />
          <circle cx="42" cy={94 + liftWave} r="12" fill="url(#mcSkin)" stroke="#6b4528" strokeWidth="2" />
          <path d={`M178,166 L218,${96 - liftWave}`} stroke="url(#mcKurta)" strokeWidth="22" strokeLinecap="round" fill="none" />
          <circle cx="218" cy={94 - liftWave} r="12" fill="url(#mcSkin)" stroke="#6b4528" strokeWidth="2" />
        </g>
      ) : (
        <g>
          <path
            d={`M82,168 L${62 + walkSwing * 0.6},225 L${pose === "suspicious" || pose === "laugh" ? 105 : 70 + walkSwing * 0.6},232`}
            stroke="url(#mcKurta)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx={pose === "suspicious" || pose === "laugh" ? 108 : 70 + walkSwing * 0.6} cy="232" r="11" fill="url(#mcSkin)" stroke="#6b4528" strokeWidth="2" />
          <path
            d={`M178,168 L${198 - walkSwing * 0.6},225 L${pose === "suspicious" || pose === "laugh" ? 155 : 190 - walkSwing * 0.6},232`}
            stroke="url(#mcKurta)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx={pose === "suspicious" || pose === "laugh" ? 152 : 190 - walkSwing * 0.6} cy="232" r="11" fill="url(#mcSkin)" stroke="#6b4528" strokeWidth="2" />
        </g>
      )}

      {/* Ears, Neck & Sculpted Head */}
      <circle cx="90" cy="98" r="9" fill="#c99165" stroke="#634024" strokeWidth="2.5" />
      <circle cx="170" cy="98" r="9" fill="#c99165" stroke="#634024" strokeWidth="2.5" />
      <rect x="118" y="128" width="24" height="26" rx="8" fill="#b88257" />
      <circle cx="130" cy="96" r="41" fill="url(#mcSkin)" stroke="#634024" strokeWidth="3.5" />

      {/* Traditional Maroon Cap with Gold Trim */}
      <path d="M89,82 Q130,32 171,82 Z" fill="#a62b2c" stroke="#521213" strokeWidth="3.5" />
      <rect x="87" y="74" width="86" height="11" rx="5" fill="#731d1e" />
      <line x1="92" y1="79" x2="168" y2="79" stroke="#f0c869" strokeWidth="2.2" />

      {/* Eyebrows & Eyes */}
      {pose === "laugh" ? (
        <g>
          <path d="M108,96 Q116,87 124,96" fill="none" stroke="#261910" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M136,96 Q144,87 152,96" fill="none" stroke="#261910" strokeWidth="3.8" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M107,85 Q116,81 124,85" fill="none" stroke="#2b1e16" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M136,85 Q144,81 153,85" fill="none" stroke="#2b1e16" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="116" cy="95" r="4.8" fill="#21160f" />
          <circle cx="117.5" cy="93.5" r="1.5" fill="#ffffff" />
          <circle cx="144" cy="95" r="4.8" fill="#21160f" />
          <circle cx="145.5" cy="93.5" r="1.5" fill="#ffffff" />
        </g>
      )}

      {/* Subtle Nose & Mustache */}
      <path d="M130,96 L128,105 L133,106" fill="none" stroke="#8a5a36" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M109,113 Q120,104 130,112 Q140,104 151,113" fill="none" stroke="#291c14" strokeWidth="5.2" strokeLinecap="round" />

      {/* Mouth */}
      {pose === "laugh" ? (
        <path d="M117,120 Q130,136 143,120 Z" fill="#6b1d1d" />
      ) : (
        <path d="M122,122 Q130,126 138,122" fill="none" stroke="#4a2b18" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  );
};

type VillagerSVGProps = {
  shirtColor: string;
  isWoman?: boolean;
  clapPhase?: number;
};

export const VillagerSVG: React.FC<VillagerSVGProps> = ({
  shirtColor,
  isWoman = false,
  clapPhase = 0,
}) => {
  const frame = useCurrentFrame();
  const clap = Math.sin(frame / 4 + clapPhase) * 11;

  return (
    <svg viewBox="0 0 220 400" width="100%" height="100%" style={{ filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.22))" }}>
      <ellipse cx="110" cy="382" rx="42" ry="9" fill="rgba(25,20,15,0.2)" />
      {/* Legs */}
      <line x1="92" y1="290" x2="90" y2="375" stroke="#b57c52" strokeWidth="14" strokeLinecap="round" />
      <line x1="128" y1="290" x2="130" y2="375" stroke="#b57c52" strokeWidth="14" strokeLinecap="round" />
      {/* Outfit */}
      {isWoman ? (
        <>
          <path d="M72,145 L148,145 L162,338 L58,338 Z" fill={shirtColor} stroke="#2a2624" strokeWidth="3" />
          {/* Saree pallu & gold zari border */}
          <path d="M76,145 L146,232 L124,252 L68,165 Z" fill="#ffffff" opacity="0.22" />
          <line x1="60" y1="326" x2="160" y2="326" stroke="#f0c869" strokeWidth="4" opacity="0.82" />
        </>
      ) : (
        <>
          <rect x="76" y="242" width="68" height="65" rx="8" fill="#f7f4ec" stroke="#7d7668" strokeWidth="3" />
          <rect x="70" y="142" width="80" height="108" rx="18" fill={shirtColor} stroke="#2a2624" strokeWidth="3" />
        </>
      )}
      {/* Clapping arms */}
      <path d={`M72,165 L${88 + clap},215`} stroke={shirtColor} strokeWidth="16" strokeLinecap="round" />
      <path d={`M148,165 L${132 - clap},215`} stroke={shirtColor} strokeWidth="16" strokeLinecap="round" />
      <circle cx={96 + clap} cy="218" r="9.5" fill="#cf956a" stroke="#634024" strokeWidth="1.8" />
      <circle cx={124 - clap} cy="218" r="9.5" fill="#cf956a" stroke="#634024" strokeWidth="1.8" />
      {/* Ears & Head */}
      <circle cx="76" cy="98" r="7" fill="#c2885d" />
      <circle cx="144" cy="98" r="7" fill="#c2885d" />
      <circle cx="110" cy="96" r="35" fill="#d49b70" stroke="#5c3a21" strokeWidth="3" />
      <path d="M75,88 Q110,46 145,88 Q110,70 75,88 Z" fill="#211a16" />
      {isWoman && (
        <>
          <circle cx="110" cy="58" r="14" fill="#211a16" />
          <circle cx="110" cy="84" r="3.2" fill="#d62828" />
        </>
      )}
      <circle cx="98" cy="96" r="4" fill="#1e1510" />
      <circle cx="122" cy="96" r="4" fill="#1e1510" />
      <path d="M100,113 Q110,124 120,113" fill="none" stroke="#452414" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
};
