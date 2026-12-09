import React, {useId} from 'react';

/**
 * Returns a sanitized, React-unique SVG ID (e.g. for <linearGradient> or <filter>)
 * so multiple components or scenes never collide on duplicate `id` attributes.
 */
export const useSvgId = (prefix: string) => {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return `k25-${prefix}-${raw}`;
};

/**
 * One key light for the whole video: from the top-left.
 * Highlights go top-left, shading and shadows go bottom-right.
 */
export const LIGHT = {shadowDx: 0.35, shadowDy: 0.6};

const hexToRgb = (hex: string) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/** Lighten (amount > 0) or darken (amount < 0) a hex colour. Range −1…1. */
export const shade = (hex: string, amount: number) => {
  const target = amount >= 0 ? 255 : 0;
  const t = Math.abs(amount);
  const [r, g, b] = hexToRgb(hex).map((c) => Math.round(c + (target - c) * t));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

/** CSS fill lit from the top-left. */
export const litFill = (base: string) => `linear-gradient(135deg, ${shade(base, 0.22)} 0%, ${base} 55%, ${shade(base, -0.2)} 100%)`;

/** CSS drop-shadow by elevation (1 = resting card, 3 = lifted/emphasised). */
export const elevation = (level: 1 | 2 | 3) => {
  const d = [0, 6, 14, 26][level];
  return `drop-shadow(${Math.round(d * LIGHT.shadowDx)}px ${Math.round(d * LIGHT.shadowDy)}px ${d}px rgba(4, 20, 26, ${0.18 + level * 0.05}))`;
};

/**
 * SVG <linearGradient> lit from the top-left. Put inside <defs> and use
 * fill={`url(#${id})`}. Ids must be unique per composition.
 */
export const SvgLit: React.FC<{id: string; base: string; strength?: number}> = ({id, base, strength = 1}) => (
  <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
    <stop offset="0" stopColor={shade(base, 0.25 * strength)} />
    <stop offset="0.55" stopColor={base} />
    <stop offset="1" stopColor={shade(base, -0.22 * strength)} />
  </linearGradient>
);

/** Soft ambient-occlusion shadow that grounds an object on a surface. */
export const ContactShadow: React.FC<{x: number; y: number; width: number; opacity?: number}> = ({x, y, width, opacity = 0.35}) => (
  <div
    style={{
      background: `radial-gradient(ellipse at center, rgba(3,18,22,${opacity}) 0%, rgba(3,18,22,${opacity * 0.45}) 45%, transparent 72%)`,
      height: width * 0.2,
      left: x - width / 2,
      position: 'absolute',
      top: y - width * 0.1,
      width,
    }}
  />
);

/**
 * Final screen-space cinema finish: subtle paper/film grain, soft edge vignette
 * and warm top-left key-light atmospheric bloom. Place as the last child inside
 * <ScreenLayer> so it unifies all 2.5D depth planes.
 */
export const CinemaGrade: React.FC<{grain?: number; vignette?: number; warmBloom?: number}> = ({
  grain = 0.04,
  vignette = 0.32,
  warmBloom = 0.14,
}) => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    {warmBloom > 0 ? (
      <div
        style={{
          background: `radial-gradient(circle at 18% 12%, rgba(255,244,204,${warmBloom}) 0%, transparent 48%)`,
          inset: 0,
          position: 'absolute',
        }}
      />
    ) : null}
    {vignette > 0 ? (
      <div
        style={{
          background: `radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(5,18,28,${vignette}) 100%)`,
          inset: 0,
          position: 'absolute',
        }}
      />
    ) : null}
    {grain > 0 ? (
      <svg height="100%" style={{inset: 0, mixBlendMode: 'overlay', opacity: grain, position: 'absolute'}} width="100%">
        <filter id="kit25d-cinema-grain">
          <feTurbulence baseFrequency="0.72" numOctaves="2" stitchTiles="stitch" type="fractalNoise" />
        </filter>
        <rect filter="url(#kit25d-cinema-grain)" height="100%" width="100%" />
      </svg>
    ) : null}
  </div>
);
