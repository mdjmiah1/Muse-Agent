import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { useBanglaFont } from "../../../kit25d";
import { Camera25D } from "../components/Camera25D";
import { DonkeySVG } from "../components/DonkeySVG";
import { MerchantSVG } from "../components/MerchantSVG";

type SceneShopProps = {
  durationInFrames: number;
  mode: "grow_business" | "load_salt" | "load_cotton";
};

export const SceneShop: React.FC<SceneShopProps> = ({
  durationInFrames,
  mode,
}) => {
  const frame = useCurrentFrame();
  const fontFamily = useBanglaFont();
  const coinStacks = Math.min(8, Math.floor(interpolate(frame, [0, durationInFrames * 0.75], [1, 9], { extrapolateRight: "clamp" })));
  const flyingP = (frame % 48) / 48;
  const isCotton = mode === "load_cotton";
  const isLoading = mode === "load_salt" || mode === "load_cotton";

  return (
    <Camera25D durationInFrames={durationInFrames} startZ={0} endZ={55} bgColor="#7d5c3a">
      {/* Wooden Storehouse Wall & Shelves */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          background: "linear-gradient(180deg, #5e4124 0%, #7d5b37 52%, #a8875a 52%, #85653d 100%)",
          transform: "translateZ(-180px) scale(1.2)",
        }}
      />

      {/* Wooden Awning & Shelves SVG */}
      <svg
        viewBox="0 0 1080 1200"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 1200,
          transform: "translateZ(-90px) scale(1.08)",
        }}
      >
        {/* Awning roof */}
        <polygon points="0,0 1080,0 1080,260 0,260" fill="#a88454" stroke="#5c4223" strokeWidth="6" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={i * 80} y1="0" x2={i * 80} y2="260" stroke="#7d5c33" strokeWidth="4" opacity="0.55" />
        ))}
        {/* Shelves */}
        {[460, 680, 900].map((y) => (
          <g key={y}>
            <rect x="70" y={y} width="940" height="22" fill="#4f341b" />
            {[160, 490, 820].map((x, idx) => (
              <path
                key={x}
                d={`M${x},${y} L${x + 12},${y - 95} L${x + 68},${y - 95} L${x + 80},${y} Z`}
                fill={idx === 1 && y === 680 ? "#c76852" : "#e3cd94"}
                stroke="#5c4223"
                strokeWidth="3.5"
              />
            ))}
          </g>
        ))}

        {/* Hanging Warm Lanterns */}
        {[240, 840].map((lx) => (
          <g key={lx}>
            <line x1={lx} y1="260" x2={lx} y2="345" stroke="#362414" strokeWidth="4" />
            <circle cx={lx} cy="368" r="56" fill="#ffea99" opacity="0.28" />
            <rect x={lx - 20} y="345" width="40" height="44" rx="10" fill="#ffe794" stroke="#5c4223" strokeWidth="3.5" />
          </g>
        ))}

        {/* Growing Gold Coins (Business Growing Mode) */}
        {mode === "grow_business" && (
          <g>
            {Array.from({ length: coinStacks }).map((_, i) => (
              <g key={i}>
                <ellipse cx="480" cy={885 - i * 16} rx="28" ry="10" fill="#f5c542" stroke="#9e7410" strokeWidth="3" />
                <ellipse cx="550" cy={885 - Math.max(0, i - 1) * 16} rx="28" ry="10" fill="#f5c542" stroke="#9e7410" strokeWidth="3" />
                <ellipse cx="835" cy={885 - i * 15} rx="32" ry="11" fill="#f5c542" stroke="#9e7410" strokeWidth="3" />
              </g>
            ))}
          </g>
        )}

        {/* Flying Sack Arc when Loading */}
        {isLoading && (
          <g
            transform={`translate(${interpolate(flyingP, [0, 1], [290, 690])}, ${
              920 - Math.sin(flyingP * Math.PI) * 280
            })`}
          >
            <circle cx="0" cy="-12" r="22" fill="#ffffff" />
            <circle cx="24" cy="-8" r="18" fill="#ffffff" />
            <rect
              x="-52"
              y="-10"
              width="104"
              height="42"
              rx="18"
              fill={isCotton ? "#dfd0a8" : "#c7a36b"}
              stroke="#5c4223"
              strokeWidth="4"
            />
          </g>
        )}
      </svg>

      {/* Signboard: ব্যাপারীর দোকান */}
      <div
        style={{
          position: "absolute",
          top: 92,
          left: "50%",
          transform: "translateX(-50%) translateZ(20px)",
          background: "#f7eedb",
          border: "4px solid #7d5730",
          borderRadius: 16,
          padding: "14px 44px",
          fontFamily,
          fontSize: 44,
          fontWeight: 700,
          color: "#6b221a",
          boxShadow: "0 10px 22px rgba(0,0,0,0.35)",
        }}
      >
        ব্যাপারীর দোকান
      </div>

      {/* Merchant */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: 115,
          width: 310,
          height: 520,
          transform: "translateZ(50px)",
        }}
      >
        <MerchantSVG pose={isLoading ? "lift" : "stand"} facing="front" />
      </div>

      {/* Donkey */}
      <div
        style={{
          position: "absolute",
          top: 865,
          left: 445,
          width: 560,
          height: 510,
          transform: "translateZ(55px) scaleX(-1)",
        }}
      >
        <DonkeySVG
          mood={isCotton ? "happy" : mode === "load_salt" ? "tired" : "relaxed"}
          sack={isCotton ? "cotton_dry" : "heavy_salt"}
          sackCount={2}
          sitting={false}
          walking={false}
        />
      </div>

      {/* Floating Pink Hearts when Donkey Feels Loved (Cotton Mode) */}
      {isCotton && (
        <div style={{ position: "absolute", inset: 0, transform: "translateZ(90px)", pointerEvents: "none" }}>
          {[0, 1, 2].map((i) => {
            const p = ((frame + i * 24) % 72) / 72;
            const y = 890 - p * 230;
            const x = 520 + (i - 1) * 48 + Math.sin(p * 6) * 14;
            return (
              <svg
                key={i}
                viewBox="0 0 60 60"
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: 54,
                  height: 54,
                  opacity: Math.sin(p * Math.PI),
                }}
              >
                <path
                  d="M30,52 C14,38 6,28 6,18 C6,10 13,5 20,5 C25,5 28,8 30,12 C32,8 35,5 40,5 C47,5 54,10 54,18 C54,28 46,38 30,52 Z"
                  fill="#e85d75"
                />
              </svg>
            );
          })}
        </div>
      )}
    </Camera25D>
  );
};
