import React from 'react';
import {project, useStage, WorldPoint} from './camera';

/**
 * Screen-space label with a leader line anchored to a world point.
 * The anchor is projected through the current camera every frame, so the
 * line stays glued to the object during push-ins, pans and parallax.
 *
 * Built-in safe-margin auto-clamping keeps the label box inside the viewport
 * (48 px left/right, 36 px top, 96 px bottom above progress bars) so callouts
 * never clip off-screen even during deep dolly moves.
 */
export const Callout: React.FC<{
  anchor: WorldPoint;
  /** Desired label offset from the projected anchor, in screen pixels. */
  dx: number;
  dy: number;
  /** 0–1: line draws during 0–0.6, label fades in during 0.45–1. */
  progress: number;
  children: React.ReactNode;
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  /** Safe margin from left/right edges (default 48 px). */
  marginX?: number;
}> = ({anchor, dx, dy, progress, children, color = '#F5CB62', fontFamily, fontSize = 32, marginX = 48}) => {
  const {cam, width, height} = useStage();
  const a = project(anchor, cam, width, height);
  if (progress <= 0 || !a.visible) return null;

  // Vertical safe-zone clamping (36 px top, 96 px bottom above progress bars)
  const estHalfH = fontSize * 0.9 + 14;
  const minY = 36 + estHalfH;
  const maxY = height - 96 - estHalfH;

  const right = dx >= 0;
  const endY = Math.min(maxY, Math.max(minY, a.y + dy));

  // Keep a guaranteed visible leader line and safe viewport space for the label box.
  // Anchoring left-side callouts with CSS `right` and right-side callouts with CSS `left`
  // guarantees the leader line ALWAYS touches the exact pill edge regardless of Bangla conjunct width!
  const minLabelRoom = 220;
  const gap = 10;
  const endX = right
    ? Math.min(width - marginX - minLabelRoom, Math.max(a.x + 48, a.x + dx))
    : Math.max(marginX + minLabelRoom, Math.min(a.x - 48, a.x + dx));

  const maxBoxWidth = right
    ? Math.max(minLabelRoom, width - marginX - (endX + gap))
    : Math.max(minLabelRoom, endX - gap - marginX);

  const knee = {x: a.x + (endX - a.x) * 0.42, y: endY};
  // Line draws 100% first (0 -> 0.58), THEN label card cleanly pops in (0.58 -> 1.0)!
  const lineP = Math.min(1, progress / 0.58);
  const labelP = Math.min(1, Math.max(0, (progress - 0.58) / 0.42));
  const seg1 = Math.hypot(knee.x - a.x, knee.y - a.y);
  const seg2 = Math.hypot(endX - knee.x, endY - knee.y);
  const total = seg1 + seg2;
  const drawn = total * lineP;

  return (
    <>
      <svg height={height} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} viewBox={`0 0 ${width} ${height}`} width={width}>
        <circle cx={a.x} cy={a.y} fill={color} r={9 * Math.min(1, progress * 3)} stroke="#0B2A30" strokeWidth={3} />
        <polyline
          fill="none"
          points={`${a.x},${a.y} ${knee.x},${knee.y} ${endX},${endY}`}
          stroke={color}
          strokeDasharray={`${drawn} ${total + 10}`}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={4}
        />
      </svg>
      <div
        style={{
          backdropFilter: 'blur(10px)',
          background: 'rgba(8, 28, 38, 0.92)',
          border: `2px solid ${color}`,
          borderRadius: 16,
          boxShadow: '0 14px 36px rgba(3, 12, 22, 0.4)',
          color: '#FFFFFF',
          fontFamily,
          fontSize,
          ...(right ? {left: endX + gap} : {right: width - (endX - gap)}),
          lineHeight: 1.35,
          maxWidth: maxBoxWidth,
          opacity: labelP,
          padding: '10px 22px',
          position: 'absolute',
          top: endY,
          transform: `translateY(-50%) translateY(${(1 - labelP) * 10}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </div>
    </>
  );
};
