import React from 'react';
import {project, useStage, WorldPoint} from './camera';

/**
 * Screen-space label with a leader line anchored to a world point.
 * The anchor is projected through the current camera every frame, so the
 * line stays glued to the object during push-ins, pans and parallax.
 *
 * Card sizing rule (standing, 2026-12-13): the card is sized to the
 * MEASURED text length (canvas measureText with the loaded Bengali face,
 * balanced padding, wrap to 2+ lines only if the text cannot fit the safe
 * width) and clamped fully inside the safe zone — landscape sides 5% /
 * top 10% / bottom 12%; portrait left 5% / right rail 16% / top 13% /
 * bottom 28%. If the preferred side has no room, the card flips side.
 * A callout must never overflow the frame or sit oversized around text.
 */
const measureCache = new Map<string, number>();
export const measureLabelText = (text: string, fontSize: number, fontFamily?: string): number => {
  const key = `${fontSize}|${fontFamily ?? ''}|${text}`;
  const hit = measureCache.get(key);
  if (hit !== undefined) return hit;
  let w: number;
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no 2d context');
    ctx.font = `${fontSize}px ${fontFamily ?? '"Tiro Bangla", "Noto Sans Bengali", serif'}`;
    w = ctx.measureText(text).width;
  } catch {
    // Fallback estimate: Bengali clusters average ~0.42em per code point.
    w = text.length * fontSize * 0.42;
  }
  w = w * 1.04 + 6; // safety factor so text never touches the padding
  measureCache.set(key, w);
  return w;
};

const textOf = (node: React.ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return '';
};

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
  /** Extra safe margin from left/right edges (default 48 px floor). */
  marginX?: number;
}> = ({anchor, dx, dy, progress, children, color = '#F5CB62', fontFamily, fontSize = 32, marginX = 48}) => {
  const {cam, width, height} = useStage();
  const a = project(anchor, cam, width, height);
  if (progress <= 0 || !a.visible) return null;

  const portrait = height > width;
  const marginL = Math.max(marginX, width * 0.05);
  const marginR = Math.max(marginX, width * (portrait ? 0.16 : 0.05));
  const marginT = height * (portrait ? 0.13 : 0.1);
  const marginB = height * (portrait ? 0.28 : 0.12);

  // Size the card to the measured text: balanced padding, no empty oversize.
  const padX = 22;
  const padY = 10;
  const textW = measureLabelText(textOf(children), fontSize, fontFamily);
  const safeW = width - marginL - marginR;
  const boxW = Math.min(safeW, Math.ceil(textW + padX * 2 + 4));
  const lines = Math.max(1, Math.ceil(textW / Math.max(40, boxW - padX * 2 - 4)));
  const boxH = Math.ceil(lines * fontSize * 1.35 + padY * 2 + 4);

  // Pick a side with room for the whole card; flip if the preferred side
  // would push the card into the margin / right rail.
  const gap = 10;
  const lead = 48;
  const fitsRight = a.x + lead + gap + boxW <= width - marginR;
  const fitsLeft = a.x - lead - gap - boxW >= marginL;
  const right = dx >= 0 ? fitsRight || !fitsLeft : !fitsLeft && fitsRight;

  const desiredLeft = right ? a.x + Math.max(lead, dx) + gap : a.x + Math.min(-lead, dx) - gap - boxW;
  const boxLeft = Math.min(width - marginR - boxW, Math.max(marginL, desiredLeft));
  const endX = right ? boxLeft - gap : boxLeft + boxW + gap;
  const endY = Math.min(height - marginB - boxH / 2, Math.max(marginT + boxH / 2, a.y + dy));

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
          boxSizing: 'border-box',
          color: '#FFFFFF',
          fontFamily,
          fontSize,
          height: boxH,
          left: boxLeft,
          lineHeight: 1.35,
          opacity: labelP,
          padding: `${padY}px ${padX}px`,
          position: 'absolute',
          textAlign: 'center',
          top: endY,
          transform: `translateY(-50%) translateY(${(1 - labelP) * 10}px)`,
          whiteSpace: lines > 1 ? 'normal' : 'nowrap',
          width: boxW,
        }}
      >
        {children}
      </div>
    </>
  );
};
