import React from "react";
import { useCurrentFrame } from "remotion";

export type DonkeyMood = "relaxed" | "tired" | "happy" | "struggling" | "sad" | "hopeful";
export type SackType = "salt" | "heavy_salt" | "cotton_dry" | "cotton_wet";

type DonkeySVGProps = {
  mood?: DonkeyMood;
  sack?: SackType;
  sackCount?: number;
  sitting?: boolean;
  walking?: boolean;
  showTear?: boolean;
};

export const DonkeySVG: React.FC<DonkeySVGProps> = ({
  mood = "relaxed",
  sack = "salt",
  sackCount = 2,
  sitting = false,
  walking = false,
  showTear = false,
}) => {
  const frame = useCurrentFrame();
  const earTwitch = Math.sin(frame / 10) * (mood === "struggling" ? 6 : 2.5);
  const walkSwing = sitting || !walking ? 0 : Math.sin(frame / 6.5) * 18;
  const tailSwing = Math.sin(frame / 9) * 8;
  const blink = frame % 105 > 100;
  const tearY = (frame % 48) * 1.4;

  const isCotton = sack === "cotton_dry" || sack === "cotton_wet";
  const sackTop =
    sack === "cotton_wet"
      ? "#7c7769"
      : sack === "cotton_dry"
      ? "#e8d8b5"
      : sack === "heavy_salt"
      ? "#d4b47e"
      : "#e2c696";
  const sackBot =
    sack === "cotton_wet"
      ? "#524e44"
      : sack === "cotton_dry"
      ? "#c2ab7e"
      : sack === "heavy_salt"
      ? "#a88652"
      : "#b89662";
  const sackStroke = sack === "cotton_wet" ? "#3b372f" : "#6e512d";
  const puffColor = sack === "cotton_wet" ? "#b8c7cc" : "#ffffff";

  const clampedCount = Math.max(1, Math.min(5, sackCount));
  const headDrop = mood === "tired" || mood === "sad" || mood === "struggling" ? 16 : mood === "happy" ? -6 : 0;

  return (
    <svg
      viewBox="0 0 720 660"
      width="100%"
      height="100%"
      style={{ filter: "drop-shadow(0 12px 16px rgba(0,0,0,0.24))" }}
    >
      <defs>
        <linearGradient id="dkBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b5b1ab" />
          <stop offset="65%" stopColor="#94908a" />
          <stop offset="100%" stopColor="#75716c" />
        </linearGradient>
        <linearGradient id="dkHead" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bab6b0" />
          <stop offset="100%" stopColor="#8c8882" />
        </linearGradient>
        <linearGradient id="dkMuzzle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5efe4" />
          <stop offset="100%" stopColor="#d9cebe" />
        </linearGradient>
        <linearGradient id="dkSack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sackTop} />
          <stop offset="100%" stopColor={sackBot} />
        </linearGradient>
      </defs>

      {/* Contact ground shadow (when standing/walking) */}
      {!sitting && (
        <ellipse cx="315" cy="596" rx="185" ry="20" fill="rgba(25,22,18,0.22)" />
      )}

      {/* Tail */}
      <g transform={`rotate(${tailSwing} 138 368)`}>
        <path d="M142,366 Q94,415 108,468" fill="none" stroke="#6b6764" strokeWidth="12" strokeLinecap="round" />
        <ellipse cx="108" cy="474" rx="14" ry="21" fill="#363331" />
      </g>

      {/* Legs */}
      {sitting ? (
        <g opacity="0.6">
          <path d="M185,420 L120,510 L185,542" stroke="#6e6a67" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M235,430 L175,515 L235,545" stroke="#8a8581" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M420,425 L485,505 L430,542" stroke="#6e6a67" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M380,432 L445,512 L395,545" stroke="#8a8581" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      ) : (
        <g>
          <line x1="185" y1="425" x2={175 - walkSwing} y2="585" stroke="#6b6864" strokeWidth="28" strokeLinecap="round" />
          <rect x={160 - walkSwing} y="575" width="30" height="16" rx="5" fill="#2b2826" />
          <line x1="238" y1="430" x2={248 + walkSwing} y2="588" stroke="#96928d" strokeWidth="28" strokeLinecap="round" />
          <rect x={233 + walkSwing} y="578" width="30" height="16" rx="5" fill="#2b2826" />
          <line x1="382" y1="430" x2={372 - walkSwing} y2="585" stroke="#6b6864" strokeWidth="28" strokeLinecap="round" />
          <rect x={357 - walkSwing} y="575" width="30" height="16" rx="5" fill="#2b2826" />
          <line x1="430" y1="425" x2={440 + walkSwing} y2="588" stroke="#96928d" strokeWidth="28" strokeLinecap="round" />
          <rect x={425 + walkSwing} y="578" width="30" height="16" rx="5" fill="#2b2826" />
        </g>
      )}

      {/* Body with cel shading */}
      <rect x="140" y="318" width="332" height="134" rx="60" fill="url(#dkBody)" stroke="#4a4744" strokeWidth="4.2" />
      <ellipse cx="305" cy="340" rx="130" ry="18" fill="#ffffff" opacity="0.16" />
      <ellipse cx="305" cy="436" rx="115" ry="16" fill="#d9d5cf" opacity="0.38" />

      {/* Woven Side Basket */}
      <path d="M235,365 L375,365 L356,474 Q305,490 254,474 Z" fill="#cca76c" stroke="#664823" strokeWidth="4" />
      <rect x="230" y="358" width="150" height="14" rx="6" fill="#b38c4e" stroke="#664823" strokeWidth="3.5" />
      {[262, 288, 314, 340].map((x) => (
        <line key={x} x1={x} y1="372" x2={x + (x < 305 ? 6 : -6)} y2="474" stroke="#7d5a2d" strokeWidth="2.5" opacity="0.7" />
      ))}
      {[398, 426, 454].map((y) => (
        <line key={y} x1="244" y1={y} x2="366" y2={y} stroke="#7d5a2d" strokeWidth="2.5" opacity="0.7" />
      ))}

      {/* Striped Saddle Blanket */}
      <rect x="196" y="302" width="216" height="66" rx="13" fill="#ba322b" stroke="#471614" strokeWidth="4" />
      <rect x="199" y="318" width="210" height="11" fill="#f7ebd2" />
      <rect x="199" y="339" width="210" height="8" fill="#2b2422" />
      <rect x="294" y="300" width="18" height="178" rx="4" fill="#593f26" />

      {/* Stacked Sacks with Cel Shading */}
      <g>
        {Array.from({ length: clampedCount }).map((_, idx) => {
          const yBase = 264 - idx * 44;
          const wobble = Math.sin(frame / 12 + idx) * (mood === "struggling" ? 2.5 : 0.8);
          return (
            <g key={idx} transform={`translate(${wobble}, ${yBase})`}>
              <circle cx="282" cy="-6" r="14" fill={puffColor} />
              <circle cx="304" cy="-13" r="17" fill={puffColor} />
              <circle cx="326" cy="-6" r="13" fill={puffColor} />
              <rect x="208" y="0" width="192" height="48" rx="22" fill="url(#dkSack)" stroke={sackStroke} strokeWidth="4" />
              <rect x="228" y="6" width="152" height="9" rx="4" fill="#ffffff" opacity="0.22" />
              <path d="M210,12 L192,4 L194,44 L210,36 Z" fill="url(#dkSack)" stroke={sackStroke} strokeWidth="3.5" />
              <path d="M398,12 L416,4 L414,44 L398,36 Z" fill="url(#dkSack)" stroke={sackStroke} strokeWidth="3.5" />
              <line x1="224" y1="2" x2="224" y2="46" stroke="#5e4122" strokeWidth="4" />
              <line x1="384" y1="2" x2="384" y2="46" stroke="#5e4122" strokeWidth="4" />
              {!isCotton && (
                <line x1="255" y1="25" x2="355" y2="25" stroke={sackStroke} strokeWidth="2.2" strokeDasharray="8 6" opacity="0.52" />
              )}
            </g>
          );
        })}
      </g>

      {/* Neck & Head */}
      <g transform={`translate(0, ${headDrop})`}>
        <path d="M412,355 L468,236 L528,255 L476,385 Z" fill="url(#dkBody)" stroke="#4a4744" strokeWidth="4.2" strokeLinejoin="round" />
        {/* Mane */}
        <polygon points="442,272 421,257 449,253" fill="#363230" />
        <polygon points="454,248 433,233 462,231" fill="#363230" />
        <polygon points="468,224 451,209 478,213" fill="#363230" />

        {/* Back Ear */}
        <g transform={`rotate(${-14 + earTwitch} 488 216)`}>
          <ellipse cx="484" cy="148" rx="19" ry="68" fill="#8b8781" stroke="#4a4744" strokeWidth="4" />
          <ellipse cx="485" cy="150" rx="9.5" ry="48" fill="#e0bfb7" />
        </g>

        {/* Front Ear */}
        <g transform={`rotate(${12 - earTwitch} 516 218)`}>
          <ellipse cx="524" cy="152" rx="20" ry="70" fill="#a8a49e" stroke="#4a4744" strokeWidth="4" />
          <ellipse cx="524" cy="154" rx="10" ry="50" fill="#edd0c8" />
        </g>

        {/* Head */}
        <path
          d="M462,226 Q510,190 568,224 L626,296 Q640,328 604,352 L542,356 Q486,350 462,292 Z"
          fill="url(#dkHead)"
          stroke="#4a4744"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Soft cheek highlight */}
        <ellipse cx="516" cy="296" rx="24" ry="12" fill="#ffffff" opacity="0.16" />

        {/* Muzzle */}
        <path
          d="M554,274 Q608,266 626,302 Q636,334 598,354 L548,355 Q528,336 554,274 Z"
          fill="url(#dkMuzzle)"
          stroke="#4a4744"
          strokeWidth="3.8"
        />
        <ellipse cx="602" cy="312" rx="5.5" ry="4" fill="#36312e" />

        {/* Mouth */}
        {mood === "happy" || mood === "hopeful" ? (
          <path d="M562,334 Q584,349 606,334" fill="none" stroke="#36312e" strokeWidth="4" strokeLinecap="round" />
        ) : mood === "sad" || mood === "struggling" ? (
          <path d="M562,341 Q584,328 604,341" fill="none" stroke="#36312e" strokeWidth="4" strokeLinecap="round" />
        ) : (
          <path d="M565,336 Q584,339 602,336" fill="none" stroke="#36312e" strokeWidth="3.5" strokeLinecap="round" />
        )}

        {/* Expressive Eye */}
        {mood === "relaxed" || mood === "happy" || blink ? (
          <path
            d={mood === "happy" ? "M512,268 Q528,253 544,268" : "M512,266 Q528,278 544,266"}
            fill="none"
            stroke="#2b2623"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <ellipse cx="528" cy="264" rx="16" ry="13" fill="#ffffff" stroke="#36312e" strokeWidth="3" />
            <circle cx="531" cy="265" r="8" fill="#593a21" />
            <circle cx="531" cy="265" r="4" fill="#1a120c" />
            <circle cx="534" cy="261" r="2.8" fill="#ffffff" />
            {(mood === "tired" || mood === "sad" || mood === "struggling") && (
              <path d="M510,255 L546,262" stroke="#4a4744" strokeWidth="5.2" strokeLinecap="round" />
            )}
          </g>
        )}

        {/* Tear drop */}
        {(showTear || mood === "sad" || mood === "struggling") && (
          <path
            d={`M524,${282 + tearY} Q516,${296 + tearY} 524,${304 + tearY} Q532,${296 + tearY} 524,${282 + tearY} Z`}
            fill="#d9f4ff"
            stroke="#6bb5d4"
            strokeWidth="2"
            opacity={0.92 - tearY / 95}
          />
        )}
      </g>
    </svg>
  );
};

type DonkeyFrontFaceProps = {
  mood?: "sad" | "hopeful" | "closed";
  showTear?: boolean;
};

export const DonkeyFrontFaceSVG: React.FC<DonkeyFrontFaceProps> = ({
  mood = "sad",
  showTear = false,
}) => {
  const frame = useCurrentFrame();
  const earSway = Math.sin(frame / 16) * 2.2;
  const blink = mood === "closed" || frame % 115 > 109;
  const tearDrop = (frame % 65) * 2.6;

  return (
    <svg
      viewBox="0 0 600 660"
      width="100%"
      height="100%"
      style={{ filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.25))" }}
    >
      <defs>
        <linearGradient id="dfHead" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b5b0aa" />
          <stop offset="100%" stopColor="#8a857f" />
        </linearGradient>
        <linearGradient id="dfMuzzle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5efe6" />
          <stop offset="100%" stopColor="#ddd2c2" />
        </linearGradient>
      </defs>

      {/* Left Ear */}
      <g transform={`rotate(${-24 + earSway} 200 220)`}>
        <ellipse cx="165" cy="140" rx="45" ry="134" fill="#9a958f" stroke="#47433f" strokeWidth="5" />
        <ellipse cx="168" cy="146" rx="23" ry="94" fill="#ebd6c8" />
      </g>
      {/* Right Ear */}
      <g transform={`rotate(${24 - earSway} 400 220)`}>
        <ellipse cx="435" cy="140" rx="45" ry="134" fill="#9a958f" stroke="#47433f" strokeWidth="5" />
        <ellipse cx="432" cy="146" rx="23" ry="94" fill="#ebd6c8" />
      </g>

      {/* Mane tufts */}
      {[-34, -20, -6, 8, 22, 36].map((dx, i) => (
        <polygon key={i} points={`${296 + dx},185 ${288 + dx},144 ${308 + dx},184`} fill="#3b3632" />
      ))}

      {/* Main Head */}
      <path d="M190,228 Q300,146 410,228 L394,455 Q300,522 206,455 Z" fill="url(#dfHead)" stroke="#47433f" strokeWidth="5" />
      {/* Forehead highlight + diamond */}
      <ellipse cx="300" cy="212" rx="68" ry="22" fill="#ffffff" opacity="0.14" />
      <polygon points="300,222 316,256 300,290 284,256" fill="#f2ece2" />

      {/* Muzzle */}
      <path d="M204,392 Q300,350 396,392 L386,474 Q300,544 214,474 Z" fill="url(#dfMuzzle)" stroke="#47433f" strokeWidth="4.5" />
      {/* Soft rosy cheeks */}
      <ellipse cx="222" cy="366" rx="18" ry="10" fill="#d99a8c" opacity="0.28" />
      <ellipse cx="378" cy="366" rx="18" ry="10" fill="#d99a8c" opacity="0.28" />

      {/* Nostrils */}
      <ellipse cx="258" cy="458" rx="11" ry="8" fill="#2b2623" />
      <ellipse cx="342" cy="458" rx="11" ry="8" fill="#2b2623" />

      {/* Mouth */}
      <path
        d={mood === "hopeful" ? "M264,492 Q300,510 336,492" : "M268,496 Q300,489 332,496"}
        fill="none"
        stroke="#38322f"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Expressive Multi-Layer Eyes */}
      {[244, 356].map((cx, i) => (
        <g key={cx}>
          {blink ? (
            <path d={`M${cx - 28},326 Q${cx},339 ${cx + 28},326`} fill="none" stroke="#2b2623" strokeWidth="5" strokeLinecap="round" />
          ) : (
            <g>
              <ellipse cx={cx} cy="322" rx="29" ry="20" fill="#ffffff" stroke="#36312e" strokeWidth="3.5" />
              <circle cx={cx} cy="322" r="14.5" fill="#633f21" />
              <circle cx={cx} cy="322" r="7.5" fill="#1a120c" />
              <circle cx={cx + 5} cy="316" r="4" fill="#ffffff" />
              <circle cx={cx - 6} cy="327" r="2" fill="#ffffff" opacity="0.7" />
              {/* Eyelashes & Sad Brow */}
              <path
                d={
                  i === 0
                    ? `M${cx - 33},305 Q${cx},296 ${cx + 28},308`
                    : `M${cx - 28},308 Q${cx},296 ${cx + 33},305`
                }
                fill="none"
                stroke="#36312e"
                strokeWidth="4.8"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      ))}

      {/* Rolling Tear Drop */}
      {showTear && (
        <path
          d={`M238,${350 + tearDrop} Q224,${374 + tearDrop} 238,${388 + tearDrop} Q252,${374 + tearDrop} 238,${350 + tearDrop} Z`}
          fill="#e6f8ff"
          stroke="#7bc2de"
          strokeWidth="2.5"
          opacity={Math.max(0, 1 - tearDrop / 170)}
        />
      )}
    </svg>
  );
};
