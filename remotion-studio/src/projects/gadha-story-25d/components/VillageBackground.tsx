import React from "react";
import { random, useCurrentFrame } from "remotion";

/* =========================================================
   Realistic village background for Camera25D scenes.
   Uses SVG lighting filters for mud, thatch and soil texture.
   Layers: SkyLayer, FarHillsLayer, VillageLayer, GroundLayer
   ========================================================= */

/* ---------------- SKY ---------------- */

export const SkyLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = -frame * 0.35;
  const sun = 1 + Math.sin(frame * 0.05) * 0.035;
  return (
    <div
      style={{
        position: "absolute",
        inset: -240,
        transform: "translateZ(-320px) scale(1.34)",
        overflow: "hidden",
        background:
          "linear-gradient(180deg, #5f9fc9 0%, #8dc0dc 28%, #bfe0e2 52%, #eef0cf 74%, #f8e9b8 100%)",
      }}
    >
      {/* sun */}
      <div
        style={{
          position: "absolute",
          top: 120,
          right: 150,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #ffffff 0%, #fff8d8 10%, #ffeeb0bb 26%, #ffe9a000 70%)",
          transform: `scale(${sun})`,
        }}
      />
      {/* god rays */}
      <div
        style={{
          position: "absolute",
          top: 330,
          right: 360,
          width: 640,
          height: 1100,
          background:
            "linear-gradient(200deg, rgba(255,246,200,0.3), rgba(255,246,200,0) 70%)",
          transform: "rotate(-20deg)",
          transformOrigin: "top right",
          filter: "blur(46px)",
        }}
      />
      {/* volumetric clouds from fractal noise */}
      <svg
        viewBox="0 0 2600 760"
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          width: 2600,
          height: 760,
          transform: `translateX(${drift - 200}px)`,
        }}
      >
        <defs>
          <filter id="vb-cloud-a" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.011" numOctaves="5" seed="11" />
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.1 0 0 0 -1.28" />
          </filter>
          <filter id="vb-cloud-b" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.011" numOctaves="5" seed="11" />
            <feColorMatrix type="matrix" values="0 0 0 0 .62  0 0 0 0 .72  0 0 0 0 .84  3.1 0 0 0 -1.1" />
          </filter>
          <linearGradient id="vb-cloud-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="vb-cloud-mask">
            <rect width="2600" height="760" fill="url(#vb-cloud-fade)" />
          </mask>
        </defs>
        <g mask="url(#vb-cloud-mask)">
          <rect width="2600" height="760" filter="url(#vb-cloud-b)" transform="translate(6,16)" opacity="0.7" />
          <rect width="2600" height="760" filter="url(#vb-cloud-a)" opacity="0.95" />
        </g>
      </svg>
      {/* horizon haze */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 760,
          height: 420,
          background:
            "linear-gradient(180deg, rgba(248,236,196,0) 0%, rgba(248,236,196,0.75) 100%)",
        }}
      />
    </div>
  );
};

/* ---------------- FAR HILLS / PADDY ---------------- */

export const FarHillsLayer: React.FC = () => (
  <svg
    viewBox="0 0 1400 420"
    style={{
      position: "absolute",
      top: 440,
      left: -200,
      width: 1500,
      height: 420,
      transform: "translateZ(-260px) scale(1.3)",
      filter: "blur(2.2px)",
    }}
  >
    <defs>
      <linearGradient id="vb-far1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a9c7ad" />
        <stop offset="1" stopColor="#c9dcb8" />
      </linearGradient>
      <linearGradient id="vb-far2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8cb48f" />
        <stop offset="1" stopColor="#b3cf9a" />
      </linearGradient>
      <filter id="vb-treeline" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="8" result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <path d="M0,190 Q240,100 470,160 T930,140 T1400,180 L1400,420 L0,420 Z" fill="url(#vb-far1)" />
    {/* distant tree line */}
    <path
      d="M0,215 Q200,175 420,205 T860,195 T1400,210 L1400,260 L0,260 Z"
      fill="#5f8a5c"
      opacity="0.85"
      filter="url(#vb-treeline)"
    />
    <path d="M0,255 Q300,200 640,245 T1400,235 L1400,420 L0,420 Z" fill="url(#vb-far2)" />
    {/* paddy field stripes */}
    {Array.from({ length: 9 }).map((_, i) => (
      <path
        key={i}
        d={`M0,${290 + i * 13} Q500,${272 + i * 12} 1400,${286 + i * 14}`}
        stroke={i % 2 ? "#7fae4c" : "#9cc766"}
        strokeWidth="7"
        fill="none"
        opacity="0.55"
      />
    ))}
  </svg>
);

/* ---------------- TREES ---------------- */

const Palm: React.FC<{ x: number; y: number; s: number; ph: number; lean: number }> = ({ x, y, s, ph, lean }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f * 0.04 + ph) * 2.2;
  const topX = lean + sway * 1.5;
  const fronds = [-150, -118, -86, -52, -18, 18, 52, 86, 118, 150];
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx="6" cy="0" rx="34" ry="7" fill="#1d2a10" opacity="0.28" />
      <path d={`M-9,0 Q${lean * 0.2},-110 ${topX - 5},-230 L${topX + 5},-230 Q${lean * 0.2 + 10},-110 9,0 Z`} fill="#7a6644" />
      {Array.from({ length: 14 }).map((_, i) => {
        const t = (i + 1) / 15;
        return (
          <path
            key={i}
            d={`M${-9 + lean * 0.12 * t * 2},${-t * 225} q10,4 20,0`}
            stroke="#4d3f27"
            strokeWidth="2"
            fill="none"
            opacity="0.55"
          />
        );
      })}
      <g transform={`translate(${topX}, -232)`}>
        {fronds.map((a, i) => {
          const rot = a + sway * 2.5 + Math.sin(f * 0.06 + i) * 2;
          return (
            <g key={i} transform={`rotate(${rot})`}>
              <path d="M0,0 Q40,-70 118,-62 Q50,-52 0,0 Z" fill={i % 2 ? "#3f7a2c" : "#4f8d36"} />
              <path d="M0,0 Q60,-58 118,-62" stroke="#2c5a1e" strokeWidth="2" fill="none" />
            </g>
          );
        })}
        <circle cx="-6" cy="8" r="9" fill="#5b4a2a" />
        <circle cx="8" cy="10" r="9" fill="#6a5731" />
      </g>
    </g>
  );
};

const Banana: React.FC<{ x: number; y: number; s: number; ph: number }> = ({ x, y, s, ph }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="40" ry="7" fill="#1d2a10" opacity="0.25" />
      <rect x="-7" y="-70" width="14" height="70" rx="6" fill="#8aa35a" />
      {[-70, -35, 0, 35, 70].map((a, i) => {
        const r = a + Math.sin(f * 0.05 + ph + i) * 3;
        return (
          <g key={i} transform={`translate(0,-70) rotate(${r})`}>
            <path d="M0,0 Q-26,-60 0,-120 Q26,-60 0,0 Z" fill={i % 2 ? "#6fa43a" : "#7db647"} />
            <line x1="0" y1="0" x2="0" y2="-118" stroke="#3f6a22" strokeWidth="2" />
          </g>
        );
      })}
    </g>
  );
};

const Bush: React.FC<{ x: number; y: number; s: number; ph: number }> = ({ x, y, s, ph }) => {
  const f = useCurrentFrame();
  const rot = Math.sin(f * 0.03 + ph) * 1.3;
  const blobs = [
    [0, -26, 56, "#4a7a30"], [-44, 0, 40, "#587f35"], [46, 0, 42, "#436e2b"],
    [-14, -58, 34, "#6a9a42"], [26, -44, 30, "#76a84a"],
  ] as const;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx="6" cy="94" rx="76" ry="10" fill="#1d2a10" opacity="0.3" />
      <rect x="-10" y="20" width="20" height="74" rx="6" fill="#5b4126" />
      <g transform={`rotate(${rot} 0 40)`}>
        {blobs.map(([bx, by, r, c], i) => (
          <circle key={i} cx={bx} cy={by} r={r} fill={c} />
        ))}
        <circle cx="30" cy="-60" r="18" fill="#9bc86a" opacity="0.55" />
      </g>
    </g>
  );
};

/* ---------------- MUD HUT ---------------- */

const strands = (
  b0: number, b1: number, by: number, t0: number, t1: number, ty: number, n: number, seed: string
) =>
  Array.from({ length: n }).map((_, i) => {
    const t = i / (n - 1);
    const j = (random(`${seed}${i}`) - 0.5) * 7;
    return (
      <line
        key={i}
        x1={b0 + (b1 - b0) * t + j}
        y1={by}
        x2={t0 + (t1 - t0) * t}
        y2={ty}
        stroke={i % 3 === 0 ? "#5f4821" : i % 3 === 1 ? "#c2a35c" : "#927539"}
        strokeOpacity={0.6}
        strokeWidth={2.4}
      />
    );
  });

const MudHut: React.FC<{
  x: number; y: number; w?: number; wall?: string; smoke?: boolean; seed: string;
}> = ({ x, y, w = 240, wall = "#b98b5e", smoke, seed }) => {
  const f = useCurrentFrame();
  const wh = 104;
  const sideW = 52;
  const eave = y - wh - 4;
  const ridge = y - 202;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g transform={`translate(${-x}, ${-y})`}>
        {/* cast shadow on ground (sun is right) */}
        <polygon
          points={`${x - 10},${y + 4} ${x + w + sideW},${y + 4} ${x + w + sideW - 90},${y + 26} ${x - 120},${y + 26}`}
          fill="#1a2208"
          opacity="0.3"
        />
        {/* plinth */}
        <rect x={x - 10} y={y - 8} width={w + 20} height="14" fill="#a07a54" filter="url(#vb-mud)" />
        {/* front wall */}
        <rect x={x} y={y - wh} width={w} height={wh} fill={wall} filter="url(#vb-mud)" />
        <rect x={x} y={y - wh} width={w} height={wh} fill="url(#vb-wall-shade)" />
        {/* eave shadow */}
        <rect x={x} y={y - wh} width={w} height="22" fill="url(#vb-eave)" />
        {/* side wall (sun-facing) */}
        <polygon
          points={`${x + w},${y - wh} ${x + w + sideW},${y - wh + 10} ${x + w + sideW},${y + 6} ${x + w},${y}`}
          fill="#d1a273"
          filter="url(#vb-mud)"
        />
        {/* door */}
        <g>
          <rect x={x + 30} y={y - 78} width="52" height="78" fill="#4a3220" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={x + 43 + i * 13} y1={y - 78} x2={x + 43 + i * 13} y2={y} stroke="#2c1d11" strokeWidth="2" />
          ))}
          <rect x={x + 26} y={y - 82} width="60" height="6" fill="#5e432a" />
          <circle cx={x + 74} cy={y - 38} r="2.6" fill="#d9b25a" />
          <rect x={x + 30} y={y - 78} width="52" height="78" fill="#000" opacity="0.18" />
        </g>
        {/* window with bamboo bars */}
        <rect x={x + 130} y={y - 76} width="56" height="46" fill="#1c130c" />
        <rect x={x + 126} y={y - 80} width="64" height="6" fill="#6a4b2c" />
        <rect x={x + 126} y={y - 32} width="64" height="6" fill="#6a4b2c" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={x + 136 + i * 11} y={y - 76} width="3.5" height="46" fill="#c9a85a" />
        ))}
        {/* damp bottom + stains */}
        <rect x={x} y={y - 26} width={w} height="26" fill="#3a2410" opacity="0.2" />
        <rect x={x + w} y={y - 24} width={sideW} height="30" fill="#3a2410" opacity="0.16" />
        {/* verandah posts */}
        {[x + 4, x + w - 8].map((px, i) => (
          <g key={i}>
            <rect x={px} y={y - wh - 4} width="8" height={wh + 8} fill="#7b5a34" />
            <rect x={px + 1} y={y - wh - 4} width="2.5" height={wh + 8} fill="#a68454" />
          </g>
        ))}
        {/* clay pots */}
        <ellipse cx={x + 112} cy={y - 14} rx="15" ry="14" fill="#b4562f" />
        <rect x={x + 103} y={y - 32} width="18" height="9" rx="3" fill="#a24a27" />
        <ellipse cx={x + 108} cy={y - 18} rx="4" ry="7" fill="#fff" opacity="0.12" />
        <ellipse cx={x + 200} cy={y + 2} rx="12" ry="9" fill="#9d4a29" />
        {/* hanging dried chillies */}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={x + 92 + i * 4} cy={y - 62 + (i % 2) * 6 + i * 3} rx="2.4" ry="6" fill="#c2281b" />
        ))}

        {/* ---- thatched roof ---- */}
        <g filter="url(#vb-rough)">
          {/* front plane */}
          <polygon
            points={`${x - 26},${eave + 10} ${x + w + 26},${eave + 10} ${x + w - 36},${ridge} ${x + 36},${ridge}`}
            fill="url(#vb-thatch)"
          />
          {strands(x - 24, x + w + 24, eave + 8, x + 38, x + w - 38, ridge + 4, 46, seed + "a")}
          {/* ragged lower fringe */}
          {Array.from({ length: 34 }).map((_, i) => {
            const fx = x - 24 + (i * (w + 48)) / 33;
            const len = 8 + random(`${seed}f${i}`) * 13;
            return (
              <line key={i} x1={fx} y1={eave + 6} x2={fx + (random(`${seed}g${i}`) - 0.5) * 6} y2={eave + 6 + len} stroke="#7b6130" strokeWidth="3.2" strokeLinecap="round" />
            );
          })}
          {/* side plane (sun-facing) */}
          <polygon
            points={`${x + w + 26},${eave + 10} ${x + w + sideW + 20},${eave + 20} ${x + w + 12},${ridge - 8} ${x + w - 36},${ridge}`}
            fill="#c9a557"
          />
          {strands(x + w + 24, x + w + sideW + 18, eave + 12, x + w - 34, x + w + 10, ridge - 3, 14, seed + "s")}
          {/* ridge straw bundle */}
          <rect x={x + 30} y={ridge - 7} width={w - 56} height="10" rx="5" fill="#6b5226" />
        </g>
        {/* under-eave dark gap */}
        <rect x={x - 24} y={eave + 16} width={w + 48} height="5" fill="#241708" opacity="0.5" />

        {smoke &&
          [0, 1, 2, 3].map((i) => {
            const t = ((f * 0.8 + i * 28) % 112) / 112;
            return (
              <circle
                key={i}
                cx={x + 70 + Math.sin(t * 6 + i) * 10 + t * 36}
                cy={ridge - 4 - t * 120}
                r={7 + t * 24}
                fill="#f2f2ee"
                opacity={0.5 * (1 - t)}
              />
            );
          })}
      </g>
    </g>
  );
};

/* ---------------- VILLAGE LAYER ---------------- */

export const VillageLayer: React.FC = () => (
  <svg
    viewBox="0 0 1400 700"
    style={{
      position: "absolute",
      top: 430,
      left: -180,
      width: 1440,
      height: 700,
      transform: "translateZ(-180px) scale(1.2)",
      filter: "blur(0.6px)",
      overflow: "visible",
    }}
  >
    <defs>
      <filter id="vb-mud" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.5 0.3" numOctaves="4" seed="4" result="n" />
        <feDiffuseLighting in="n" lightingColor="#ffffff" surfaceScale="2.6" result="l">
          <feDistantLight azimuth="40" elevation="58" />
        </feDiffuseLighting>
        <feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.3" k2="0" k3="0" k4="0" result="m" />
        <feComposite in="m" in2="SourceAlpha" operator="in" />
      </filter>
      <filter id="vb-rough" x="-5%" y="-5%" width="110%" height="115%">
        <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" seed="2" result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <linearGradient id="vb-thatch" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#a8884a" />
        <stop offset="1" stopColor="#d6b96d" />
      </linearGradient>
      <linearGradient id="vb-wall-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2a180a" stopOpacity="0.22" />
        <stop offset="0.6" stopColor="#2a180a" stopOpacity="0.05" />
        <stop offset="1" stopColor="#2a180a" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="vb-eave" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1c1006" stopOpacity="0.6" />
        <stop offset="1" stopColor="#1c1006" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="vb-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4eecb" stopOpacity="0" />
        <stop offset="0.5" stopColor="#f4eecb" stopOpacity="0.16" />
        <stop offset="1" stopColor="#f4eecb" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="vb-hill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9bbf62" />
        <stop offset="1" stopColor="#7c9f4c" />
      </linearGradient>
    </defs>

    <path d="M0,250 Q350,170 700,240 T1400,220 L1400,700 L0,700 Z" fill="url(#vb-hill)" />
    <path d="M0,300 Q420,250 800,300 T1400,290 L1400,700 L0,700 Z" fill="#6f9440" opacity="0.65" />

    {/* background trees */}
    <Palm x={120} y={330} s={0.85} ph={0} lean={-18} />
    <Palm x={600} y={318} s={1} ph={1.6} lean={16} />
    <Palm x={1310} y={330} s={0.95} ph={3} lean={-10} />
    <Banana x={540} y={336} s={0.9} ph={0.5} />
    <Bush x={1180} y={250} s={0.9} ph={2} />

    {/* huts */}
    <MudHut x={190} y={352} w={236} wall="#b98b5e" smoke seed="h1" />
    <MudHut x={800} y={348} w={250} wall="#c29a6c" seed="h2" />
    <Banana x={780} y={352} s={0.8} ph={2} />
    <Banana x={1100} y={346} s={1} ph={4} />

    {/* bamboo fence */}
    {Array.from({ length: 11 }).map((_, i) => (
      <g key={i}>
        <rect x={500 + i * 24} y={318} width="6" height="42" fill="#a98b4e" />
        <rect x={500 + i * 24} y={318} width="2" height="42" fill="#d9bf7a" />
      </g>
    ))}
    <rect x="498" y="328" width="268" height="5" fill="#8d7040" />
    <rect x="498" y="344" width="268" height="5" fill="#8d7040" />
    {/* atmospheric haze at depth */}
    <rect y="200" width="1400" height="300" fill="url(#vb-haze)" />
  </svg>
);

/* ---------------- GROUND ---------------- */

export const GroundLayer: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 960,
      left: -120,
      right: -120,
      bottom: -100,
      transform: "translateZ(-60px) scale(1.08)",
    }}
  >
    <svg viewBox="0 0 1320 1100" preserveAspectRatio="xMidYMin slice" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="vb-soil-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9a06a" />
          <stop offset="0.5" stopColor="#9a7d4c" />
          <stop offset="1" stopColor="#6e5632" />
        </linearGradient>
        <filter id="vb-soil" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.1" numOctaves="5" seed="3" result="n" />
          <feDiffuseLighting in="n" lightingColor="#ffffff" surfaceScale="3" result="l">
            <feDistantLight azimuth="40" elevation="52" />
          </feDiffuseLighting>
          <feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.25" k2="0" k3="0" k4="0" />
        </filter>
        <filter id="vb-fine" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0.5 -0.12" />
        </filter>
      </defs>
      <rect width="1320" height="1100" fill="url(#vb-soil-g)" filter="url(#vb-soil)" />
      <rect width="1320" height="1100" filter="url(#vb-fine)" opacity="0.6" />
      {/* cart tracks */}
      <path d="M-20,260 Q500,120 1340,230" stroke="#6c5430" strokeWidth="14" fill="none" opacity="0.3" />
      <path d="M-20,300 Q520,170 1340,280" stroke="#6c5430" strokeWidth="10" fill="none" opacity="0.22" />
      {/* grass edge near horizon */}
      {Array.from({ length: 90 }).map((_, i) => {
        const gx = random(`gx${i}`) * 1320;
        const gy = 6 + random(`gy${i}`) * 40;
        const h = 14 + random(`gh${i}`) * 22;
        return (
          <path
            key={i}
            d={`M${gx},${gy + h} q${(random(`gs${i}`) - 0.5) * 14},${-h * 0.6} ${(random(`gt${i}`) - 0.5) * 18},${-h}`}
            stroke={i % 2 ? "#6c9a3e" : "#86b050"}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      {/* pebbles */}
      {Array.from({ length: 70 }).map((_, i) => (
        <ellipse
          key={i}
          cx={random(`px${i}`) * 1320}
          cy={80 + random(`py${i}`) * 1000}
          rx={2 + random(`pr${i}`) * 5}
          ry={1.4 + random(`pq${i}`) * 3}
          fill={i % 3 ? "#8b7248" : "#cdb88a"}
          opacity="0.6"
        />
      ))}
      <rect width="1320" height="300" fill="url(#vb-grass-blend)" />
      <rect width="360" height="1100" fill="url(#vb-grass-l)" />
      <rect x="960" width="360" height="1100" fill="url(#vb-grass-r)" />
      <rect width="1320" height="120" fill="url(#vb-soil-haze)" />
      <linearGradient id="vb-grass-blend" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#86a653" />
        <stop offset="0.4" stopColor="#8aa656" stopOpacity="0.75" />
        <stop offset="1" stopColor="#8aa656" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="vb-grass-l" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7b9a4a" stopOpacity="0.85" />
        <stop offset="1" stopColor="#7b9a4a" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="vb-grass-r" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#7b9a4a" stopOpacity="0.85" />
        <stop offset="1" stopColor="#7b9a4a" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="vb-soil-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f1e6b8" stopOpacity="0.45" />
        <stop offset="1" stopColor="#f1e6b8" stopOpacity="0" />
      </linearGradient>
    </svg>
  </div>
);
