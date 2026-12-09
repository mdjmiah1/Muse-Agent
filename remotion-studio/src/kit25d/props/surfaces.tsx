import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

export type BackdropTheme = 'cosmos' | 'physics' | 'biology' | 'literature' | 'quiz';

const THEMES: Record<
  BackdropTheme,
  {
    bg: string;
    orbA: string;
    orbB: string;
    grid: string;
    beam: string;
  }
> = {
  biology: {
    beam: 'rgba(52, 211, 153, 0.14)',
    bg: 'radial-gradient(ellipse at 25% 18%, #0E3543 0%, #071E2B 48%, #040F1A 100%)',
    grid: 'rgba(110, 231, 183, 0.08)',
    orbA: 'rgba(16, 185, 129, 0.24)',
    orbB: 'rgba(56, 189, 248, 0.18)',
  },
  cosmos: {
    beam: 'rgba(125, 211, 252, 0.14)',
    bg: 'radial-gradient(ellipse at 22% 16%, #14365B 0%, #091B33 50%, #040C18 100%)',
    grid: 'rgba(147, 197, 253, 0.08)',
    orbA: 'rgba(56, 189, 248, 0.24)',
    orbB: 'rgba(129, 140, 248, 0.20)',
  },
  literature: {
    beam: 'rgba(251, 191, 36, 0.12)',
    bg: 'radial-gradient(ellipse at 22% 16%, #282452 0%, #131634 52%, #070A1A 100%)',
    grid: 'rgba(196, 181, 253, 0.08)',
    orbA: 'rgba(167, 139, 250, 0.24)',
    orbB: 'rgba(245, 158, 11, 0.18)',
  },
  physics: {
    beam: 'rgba(56, 189, 248, 0.15)',
    bg: 'radial-gradient(ellipse at 24% 16%, #133256 0%, #081A31 50%, #040B16 100%)',
    grid: 'rgba(125, 211, 252, 0.09)',
    orbA: 'rgba(56, 189, 248, 0.26)',
    orbB: 'rgba(245, 158, 11, 0.16)',
  },
  quiz: {
    beam: 'rgba(250, 204, 21, 0.13)',
    bg: 'radial-gradient(ellipse at 50% 15%, #16395E 0%, #091C34 54%, #050E1D 100%)',
    grid: 'rgba(253, 224, 71, 0.07)',
    orbA: 'rgba(56, 189, 248, 0.22)',
    orbB: 'rgba(250, 204, 21, 0.16)',
  },
};

/**
 * Cinema-grade animated educational studio backdrop.
 * Combines directional top-left key light beam, slowly drifting ambient depth orbs,
 * crisp subtle dot/blueprint grid, and anti-banding radial atmosphere.
 */
export const StudioBackdrop: React.FC<{
  frame: number;
  theme?: BackdropTheme;
  gridStyle?: 'dots' | 'blueprint' | 'none';
}> = ({frame, gridStyle = 'dots', theme = 'cosmos'}) => {
  const t = THEMES[theme];
  const driftX = Math.sin(frame / 75) * 42;
  const driftY = Math.cos(frame / 90) * 28;
  const drift2X = Math.cos(frame / 85) * 48;
  const drift2Y = Math.sin(frame / 70) * 32;

  return (
    <AbsoluteFill style={{background: t.bg, overflow: 'hidden', pointerEvents: 'none'}}>
      {/* Directional Top-Left Key Light Cone (matches kit25d key light) */}
      <div
        style={{
          background: `radial-gradient(ellipse at 18% 12%, ${t.beam} 0%, rgba(0,0,0,0) 62%)`,
          inset: 0,
          position: 'absolute',
        }}
      />

      {/* Slowly Drifting Ambient Bokeh Orbs */}
      <div
        style={{
          background: `radial-gradient(circle, ${t.orbA} 0%, rgba(0,0,0,0) 70%)`,
          filter: 'blur(36px)',
          height: 680,
          left: -120 + driftX,
          position: 'absolute',
          top: -110 + driftY,
          width: 680,
        }}
      />
      <div
        style={{
          background: `radial-gradient(circle, ${t.orbB} 0%, rgba(0,0,0,0) 70%)`,
          bottom: -160 + drift2Y,
          filter: 'blur(42px)',
          height: 760,
          position: 'absolute',
          right: -130 + drift2X,
          width: 760,
        }}
      />

      {/* Crisp Subtle Dot or Blueprint Grid */}
      {gridStyle === 'dots' ? (
        <div
          style={{
            backgroundImage: `radial-gradient(${t.grid} 1.5px, transparent 1.5px)`,
            backgroundSize: '44px 44px',
            inset: 0,
            maskImage: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.12) 85%)',
            position: 'absolute',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.12) 85%)',
          }}
        />
      ) : gridStyle === 'blueprint' ? (
        <div
          style={{
            backgroundImage: `linear-gradient(${t.grid} 1px, transparent 1px), linear-gradient(90deg, ${t.grid} 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            inset: 0,
            maskImage: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.8) 15%, rgba(0,0,0,0.08) 85%)',
            position: 'absolute',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.8) 15%, rgba(0,0,0,0.08) 85%)',
          }}
        />
      ) : null}

      {/* Subtle Horizon Glow Line */}
      <div
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(148, 210, 255, 0.16) 50%, transparent 100%)',
          bottom: 94,
          height: 1.5,
          left: 140,
          position: 'absolute',
          right: 140,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Studio-grade layered frosted glass card with:
 * - Top-edge specular bevel highlight (simulating top-left key light)
 * - Subtle inner vertical glass sheen
 * - Focused accent rim glow & optional animated sheen sweep
 */
export const GlassCard: React.FC<{
  children: React.ReactNode;
  accent?: string;
  focused?: boolean;
  /** Optional 0..1 progress to trigger a subtle diagonal light sheen sweep across the card. */
  sheenProgress?: number;
  borderRadius?: number;
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({
  accent = '#38BDF8',
  borderRadius = 26,
  children,
  focused = false,
  padding = '26px 32px',
  sheenProgress,
  style,
}) => {
  const sheenX =
    sheenProgress !== undefined
      ? interpolate(sheenProgress, [0, 1], [-120, 160], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : null;

  return (
    <div
      style={{
        backdropFilter: 'blur(16px)',
        background: focused
          ? `linear-gradient(155deg, rgba(22, 52, 86, 0.92) 0%, rgba(10, 26, 46, 0.90) 60%, rgba(8, 20, 38, 0.94) 100%)`
          : `linear-gradient(155deg, rgba(16, 38, 66, 0.84) 0%, rgba(9, 23, 42, 0.84) 100%)`,
        border: `1.5px solid ${focused ? accent : `${accent}52`}`,
        borderRadius,
        boxShadow: focused
          ? `inset 0 1.5px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.35), 0 0 42px ${accent}3D, 0 24px 56px rgba(2, 8, 20, 0.56)`
          : `inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(0,0,0,0.3), 0 18px 42px rgba(2, 8, 20, 0.44)`,
        overflow: 'hidden',
        padding,
        position: 'relative',
        ...style,
      }}
    >
      {/* Top Accent Rim Strip */}
      <div
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
          height: focused ? 3 : 2,
          left: '12%',
          opacity: focused ? 0.95 : 0.45,
          pointerEvents: 'none',
          position: 'absolute',
          right: '12%',
          top: 0,
        }}
      />

      {/* Optional Animated Specular Sheen Sweep */}
      {sheenX !== null && sheenProgress !== undefined && sheenProgress > 0.02 && sheenProgress < 0.98 ? (
        <div
          style={{
            background: 'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.12) 50%, transparent 80%)',
            inset: 0,
            pointerEvents: 'none',
            position: 'absolute',
            transform: `translateX(${sheenX}%)`,
          }}
        />
      ) : null}

      {children}
    </div>
  );
};
