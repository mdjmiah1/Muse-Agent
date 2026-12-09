import React from "react";
import { useCurrentFrame } from "remotion";

export type DonkeyMood = "relaxed" | "tired" | "happy" | "struggling" | "sad";
export type SackType = "salt" | "heavy_salt" | "cotton_dry" | "cotton_wet";

type DonkeySVGProps = {
  mood?: DonkeyMood;
  sack?: SackType;
  sitting?: boolean;
};

export const DonkeySVG: React.FC<DonkeySVGProps> = ({
  mood = "relaxed",
  sack = "salt",
  sitting = false,
}) => {
  const frame = useCurrentFrame();
  const earTwitch = Math.sin(frame / 11) * (mood === "struggling" ? 6 : 2.5);
  const walkSwing = sitting ? 0 : Math.sin(frame / 7) * 16;
  const tearY = (frame % 45) * 1.6;
  const blink = frame % 110 > 104;

  const sackColor =
    sack === "cotton_dry"
      ? "#f4f1ea"
      : sack === "cotton_wet"
      ? "#7f969e"
      : "#d6ba86";
  const sackScaleY =
    sack === "cotton_wet" || sack === "heavy_salt" ? 1.45 : 1.0;

  return (
    <svg viewBox="0 0 700 620" width="100%" height="100%">
      {/* Legs */}
      {sitting ? (
        <g opacity="0.45">
          <path
            d="M170,380 L110,480 L170,515"
            stroke="#6b6865"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M420,380 L485,480 L430,515"
            stroke="#6b6865"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g>
          <line
            x1="190"
            y1="400"
            x2={180 - walkSwing}
            y2="555"
            stroke="#73706c"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <line
            x1="245"
            y1="405"
            x2={255 + walkSwing}
            y2="555"
            stroke="#8a8682"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <line
            x1="365"
            y1="405"
            x2={355 - walkSwing}
            y2="555"
            stroke="#73706c"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <line
            x1="415"
            y1="400"
            x2={425 + walkSwing}
            y2="555"
            stroke="#8a8682"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Body */}
      <ellipse
        cx="300"
        cy="360"
        rx="175"
        ry="95"
        fill="#9c9995"
        stroke="#5c5956"
        strokeWidth="5"
      />

      {/* Saddle Blanket */}
      <rect
        x="185"
        y="280"
        width="210"
        height="65"
        rx="14"
        fill="#a83b36"
        stroke="#4d201d"
        strokeWidth="4"
      />
      <rect x="185" y="302" width="210" height="12" fill="#e6c47a" />

      {/* Sack */}
      <g transform={`translate(290, 255) scale(1, ${sackScaleY}) translate(-290, -255)`}>
        <ellipse
          cx="290"
          cy="255"
          rx="96"
          ry="36"
          fill={sackColor}
          stroke="#6b5839"
          strokeWidth="4"
        />
        <line x1="252" y1="220" x2="252" y2="290" stroke="#785d38" strokeWidth="5" />
        <line x1="328" y1="220" x2="328" y2="290" stroke="#785d38" strokeWidth="5" />
      </g>

      {/* Neck & Head */}
      <path
        d="M410,330 L475,205 L540,245 L460,375 Z"
        fill="#9c9995"
        stroke="#5c5956"
        strokeWidth="5"
      />

      {/* Ears */}
      <g transform={`rotate(${earTwitch}, 485, 200)`}>
        <ellipse
          cx="470"
          cy="120"
          rx="16"
          ry="78"
          transform="rotate(-14, 470, 120)"
          fill="#9c9995"
          stroke="#5c5956"
          strokeWidth="5"
        />
        <ellipse
          cx="515"
          cy="125"
          rx="16"
          ry="78"
          transform="rotate(14, 515, 125)"
          fill="#9c9995"
          stroke="#5c5956"
          strokeWidth="5"
        />
      </g>

      {/* Face */}
      <ellipse
        cx="535"
        cy="265"
        rx="68"
        ry="46"
        transform="rotate(24, 535, 265)"
        fill="#9c9995"
        stroke="#5c5956"
        strokeWidth="5"
      />
      <ellipse
        cx="575"
        cy="285"
        rx="36"
        ry="32"
        transform="rotate(24, 575, 285)"
        fill="#e3ddd3"
        stroke="#5c5956"
        strokeWidth="4"
      />

      {/* Eyes by Mood */}
      {mood === "relaxed" || blink ? (
        <path
          d="M500,245 Q518,256 534,244"
          stroke="#3b3835"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      ) : mood === "happy" ? (
        <path
          d="M500,250 Q518,236 534,250"
          stroke="#3b3835"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      ) : (
        <g>
          <circle cx="518" cy="245" r="8" fill="#2b2927" />
          <circle cx="520" cy="242" r="2.5" fill="#ffffff" />
          {/* Sad/tired eyebrow */}
          <line
            x1="504"
            y1="234"
            x2="532"
            y2="226"
            stroke="#3b3835"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Tear drop for sad/struggling mood */}
      {(mood === "sad" || mood === "struggling") && (
        <ellipse
          cx="518"
          cy={260 + tearY}
          rx="5"
          ry="8"
          fill="#6ec6ff"
          opacity={1 - tearY / 75}
        />
      )}
    </svg>
  );
};
