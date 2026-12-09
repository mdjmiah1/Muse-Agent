import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {BANGLA_FONT} from '../font';
import {toBanglaNum} from './math';

/**
 * Vox / National Geographic animated Target Lock-On Reticle.
 * Renders a rotating dashed radar ring, crosshair ticks, and pulsing center beacon
 * anchored at `(x, y)` inside an SVG or standalone 1920x1080 overlay.
 */
export const TargetReticle: React.FC<{
  x: number;
  y: number;
  frame: number;
  startFrame?: number;
  fps?: number;
  radius?: number;
  color?: string;
}> = ({color = '#F6C94E', fps = 30, frame, radius = 72, startFrame = 0, x, y}) => {
  const local = frame - startFrame;
  if (local < 0) return null;

  const sp = spring({config: {damping: 14, stiffness: 150}, fps, frame: local});
  const enterScale = interpolate(sp, [0, 1], [1.65, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const op = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pulse = 1 + Math.sin(local / 6) * 0.1;
  const rot = local * 1.4;

  return (
    <svg
      height={1080}
      style={{inset: 0, overflow: 'visible', pointerEvents: 'none', position: 'absolute'}}
      viewBox="0 0 1920 1080"
      width={1920}
    >
      <g opacity={op} transform={`translate(${x} ${y}) scale(${enterScale * pulse})`}>
        {/* Outer Rotating Dashed Radar Ring */}
        <circle
          cx={0}
          cy={0}
          fill="none"
          r={radius}
          stroke={color}
          strokeDasharray="14 10"
          strokeWidth={3.2}
          transform={`rotate(${rot})`}
        />
        {/* Inner Counter-Rotating Ring */}
        <circle
          cx={0}
          cy={0}
          fill={color}
          fillOpacity={0.14}
          r={radius * 0.56}
          stroke={color}
          strokeDasharray="6 8"
          strokeOpacity={0.8}
          strokeWidth={2}
          transform={`rotate(${-rot * 1.3})`}
        />
        {/* 4 Precision Crosshair Ticks */}
        <line stroke={color} strokeLinecap="round" strokeWidth={3} x1={-radius - 14} x2={-radius + 10} y1={0} y2={0} />
        <line stroke={color} strokeLinecap="round" strokeWidth={3} x1={radius - 10} x2={radius + 14} y1={0} y2={0} />
        <line stroke={color} strokeLinecap="round" strokeWidth={3} x1={0} x2={0} y1={-radius - 14} y2={-radius + 10} />
        <line stroke={color} strokeLinecap="round" strokeWidth={3} x1={0} x2={0} y1={radius - 10} y2={radius + 14} />
        {/* Center Lock Beacon */}
        <circle cx={0} cy={0} fill={color} r={7} stroke="#FFFFFF" strokeWidth={2.5} />
      </g>
    </svg>
  );
};

/**
 * Vox / Investigative Documentary Rubber-Stamp Slam ("★ WBCS · SSC", "✕ ভুল", "✓ বিশ্ব রেকর্ড").
 * Slams down from 1.75x -> 1.0x with authentic tilted ink-stamp double border.
 */
export const StampSlam: React.FC<{
  label: string;
  frame: number;
  startFrame: number;
  fps?: number;
  color?: string;
  rotateDeg?: number;
  fontSize?: number;
  fontFamily?: string;
  style?: React.CSSProperties;
}> = ({
  color = '#EF4444',
  fontFamily = BANGLA_FONT,
  fontSize = 30,
  fps = 30,
  frame,
  label,
  rotateDeg = -6,
  startFrame,
  style,
}) => {
  const local = frame - startFrame;
  if (local < 0) return null;

  const sp = spring({config: {damping: 13, stiffness: 195}, fps, frame: local});
  const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const slamScale = interpolate(c, [0, 1], [1.75, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <div
      style={{
        background: `${color}1C`,
        border: `3.5px solid ${color}`,
        borderRadius: 12,
        boxShadow: `0 0 26px ${color}44, inset 0 0 0 3px ${color}44`,
        color,
        display: 'inline-block',
        fontFamily,
        fontSize,
        letterSpacing: 1,
        opacity: c,
        padding: '10px 28px',
        transform: `rotate(${rotateDeg}deg) scale(${slamScale})`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {label}
    </div>
  );
};

/**
 * Sleek Vox-Style Horizontal Data Comparison Bar with live Bengali counter (`toBanglaNum`).
 * Zero heavy card boxes — ideal for budget, population, distance, or speed comparisons.
 */
export const AnimatedStatBar: React.FC<{
  label: string;
  value: number;
  maxValue: number;
  frame: number;
  startFrame: number;
  durationInFrames?: number;
  prefix?: string;
  suffix?: string;
  color?: string;
  gradientTo?: string;
  barHeight?: number;
  fontFamily?: string;
}> = ({
  barHeight = 62,
  color = '#059669',
  durationInFrames = 65,
  fontFamily = BANGLA_FONT,
  frame,
  gradientTo = '#34D399',
  label,
  maxValue,
  prefix = '',
  startFrame,
  suffix = '',
  value,
}) => {
  const p = interpolate(frame, [startFrame, startFrame + Math.max(1, durationInFrames)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const currentVal = Math.round(p * value);
  const widthPct = Math.min(100, Math.max(0, (value / Math.max(1, maxValue)) * 100 * p));

  return (
    <div style={{fontFamily, width: '100%'}}>
      <div style={{alignItems: 'baseline', display: 'flex', justifyContent: 'space-between', marginBottom: 14}}>
        <span style={{color: gradientTo, fontSize: 36}}>{label}</span>
        <span style={{color: '#FFFFFF', fontSize: 50}}>
          {prefix}
          {toBanglaNum(currentVal)}
          {suffix ? ` ${suffix}` : ''}
        </span>
      </div>
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: 14,
          height: barHeight,
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <div
          style={{
            background: `linear-gradient(90deg, ${color} 0%, ${gradientTo} 100%)`,
            borderRadius: 14,
            boxShadow: `0 0 28px ${gradientTo}66`,
            height: '100%',
            width: `${widthPct}%`,
          }}
        />
      </div>
    </div>
  );
};
