import React, {useMemo} from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {BANGLA_FONT} from '../font';

/**
 * Synchronous, frame-safe LaTeX formula renderer powered by KaTeX.
 * Zero async flicker in Remotion renders and zero MiKTeX dependency.
 * Example: `<MathFormula tex="\tan 60^\circ = \frac{h}{30}" fontSize={36} />`
 */
export const MathFormula: React.FC<{
  tex: string;
  displayMode?: boolean;
  fontSize?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({tex, displayMode = false, fontSize = 32, color = '#FFFFFF', style}) => {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode,
        strict: 'ignore',
        throwOnError: false,
      }),
    [displayMode, tex]
  );
  return (
    <span
      dangerouslySetInnerHTML={{__html: html}}
      style={{color, display: displayMode ? 'block' : 'inline-block', fontSize, lineHeight: 1.2, ...style}}
    />
  );
};

/** Clean mathematical stacked fraction for Digital Whiteboards. */
export const Frac: React.FC<{num: React.ReactNode; den: React.ReactNode; color?: string}> = ({num, den, color = '#FFFFFF'}) => (
  <span style={{alignItems: 'center', display: 'inline-flex', flexDirection: 'column', lineHeight: 1.08, margin: '0 8px', verticalAlign: 'middle'}}>
    <span style={{borderBottom: `2px solid ${color}`, padding: '0 8px 3px'}}>{num}</span>
    <span style={{padding: '3px 8px 0'}}>{den}</span>
  </span>
);

/** Hand-drawn animated SVG marker stroke via strokeDasharray/offset. */
export const DrawPath: React.FC<{d: string; progress: number; color?: string; width?: number; length?: number}> = ({
  d,
  progress,
  color = '#1A6AC9',
  width = 8,
  length = 420,
}) => {
  if (progress <= 0.005) return null;
  const p = Math.min(1, Math.max(0, progress));
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeDasharray={length}
      strokeDashoffset={length * (1 - p)}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={width}
    />
  );
};

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const toBanglaNum = (n: number) => String(n).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]);

/**
 * Whiteboard tally-stick counting group (`| | | ...`) with circled Bengali
 * counting badges (`১ ② ③ ...`) popping sequentially above each stick.
 */
export const TallyCountGroup: React.FC<{
  x: number;
  y: number;
  count: number;
  /** 0..count continuous progress of sticks drawn */
  sticksProgress: number;
  /** 0..count continuous progress of circled numbers revealed */
  countProgress: number;
  gap?: number;
  color?: string;
  fontFamily?: string;
}> = ({x, y, count, sticksProgress, countProgress, gap = 50, color = '#1A6AC9', fontFamily = BANGLA_FONT}) => (
  <g transform={`translate(${x}, ${y})`}>
    {Array.from({length: count}, (_, i) => {
      const sp = Math.min(1, Math.max(0, sticksProgress - i));
      const cp = Math.min(1, Math.max(0, countProgress - i));
      const sx = i * gap;
      return (
        <g key={i}>
          <DrawPath color={color} d={`M${sx} 0 L${sx} 76`} length={85} progress={sp} width={8} />
          {cp > 0.02 ? (
            <g opacity={cp} transform={`translate(${sx}, -34) scale(${0.65 + cp * 0.35})`}>
              <circle cx="0" cy="0" fill="#E6F4FF" r="22" stroke={color} strokeWidth="3.5" />
              <text fill={color} fontFamily={fontFamily} fontSize="25" textAnchor="middle" x="0" y="9">
                {toBanglaNum(i + 1)}
              </text>
            </g>
          ) : null}
        </g>
      );
    })}
  </g>
);
