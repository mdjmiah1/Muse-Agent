import React from 'react';

export type Pt = {x: number; y: number};

export const quadPoint = (a: Pt, c: Pt, b: Pt, t: number): Pt => ({
  x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x,
  y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y,
});

export const quadTangent = (a: Pt, c: Pt, b: Pt, t: number): Pt => ({
  x: 2 * (1 - t) * (c.x - a.x) + 2 * t * (b.x - c.x),
  y: 2 * (1 - t) * (c.y - a.y) + 2 * t * (b.y - c.y),
});

/**
 * A curved arrow drawn on in world space (inside a <Layer>). Because it lives
 * in the same layer as the objects it connects, it always lands on them.
 */
export const FlowCurve: React.FC<{
  from: Pt;
  ctrl: Pt;
  to: Pt;
  progress: number;
  color: string;
  width?: number;
  dashed?: boolean;
  arrow?: boolean;
}> = ({from, ctrl, to, progress, color, width = 6, dashed = false, arrow = true}) => {
  if (progress <= 0) return null;
  const steps = 48;
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) pts.push(quadPoint(from, ctrl, to, (i / steps) * progress));
  const tip = pts[pts.length - 1];
  const tan = quadTangent(from, ctrl, to, Math.max(0.001, progress));
  const angle = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
  const head = width * 3.2;
  return (
    <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
      <polyline
        fill="none"
        points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
        stroke={color}
        strokeDasharray={dashed ? `${width * 2.2} ${width * 1.8}` : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={width}
      />
      {arrow && progress > 0.04 ? (
        <path d={`M ${-head} ${-head * 0.6} L 0 0 L ${-head} ${head * 0.6} Z`} fill={color} transform={`translate(${tip.x} ${tip.y}) rotate(${angle})`} />
      ) : null}
    </svg>
  );
};

/**
 * Particles travelling along a curve (molecules, light packets, current).
 * Deterministic: depends only on frame.
 */
export const FlowDots: React.FC<{
  from: Pt;
  ctrl: Pt;
  to: Pt;
  frame: number;
  fps: number;
  count?: number;
  /** Seconds for one particle to travel the whole curve. */
  travelSeconds?: number;
  /** 0–1 master opacity (use a window01 envelope). */
  active: number;
  render: (index: number) => React.ReactNode;
}> = ({from, ctrl, to, frame, fps, count = 5, travelSeconds = 2.4, active, render}) => {
  if (active <= 0) return null;
  return (
    <>
      {Array.from({length: count}, (_, i) => {
        const t = ((frame / fps / travelSeconds) + i / count) % 1;
        const p = quadPoint(from, ctrl, to, t);
        const edgeFade = Math.min(1, t / 0.12, (1 - t) / 0.12);
        return (
          <div key={i} style={{left: p.x, opacity: active * edgeFade, position: 'absolute', top: p.y, transform: 'translate(-50%, -50%)'}}>
            {render(i)}
          </div>
        );
      })}
    </>
  );
};
