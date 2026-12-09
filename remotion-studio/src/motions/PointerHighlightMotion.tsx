import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

export type PointerHighlightItem = {label: string; x: number; width: number};
export type PointerHighlightMotionProps = {durationInFrames?: number; items?: PointerHighlightItem[]};

const defaultItems: PointerHighlightItem[] = [
  {label: '২', x: 145, width: 88},
  {label: '+', x: 350, width: 82},
  {label: '৩', x: 555, width: 88},
  {label: '= ৫', x: 755, width: 150},
];

/** Move a visible cursor between lesson items and spotlight the item it points at. */
export const PointerHighlightMotion: React.FC<PointerHighlightMotionProps> = ({durationInFrames = 120, items = defaultItems}) => {
  const frame = useCurrentFrame();
  const safeItems = items.length > 0 ? items : defaultItems;
  const end = Math.max(1, durationInFrames - 1);
  const segment = end / safeItems.length;
  const activeIndex = Math.min(safeItems.length - 1, Math.floor(frame / segment));
  const activeStart = activeIndex * segment;
  const moveProgress = interpolate(frame, [activeStart, Math.min(end, activeStart + segment * 0.42)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const previousX = activeIndex === 0 ? safeItems[0].x - 110 : safeItems[activeIndex - 1].x;
  const target = safeItems[activeIndex];
  const cursorX = interpolate(moveProgress, [0, 1], [previousX, target.x]);
  const pulse = interpolate(frame - activeStart, [0, 7, 14], [0.55, 1, 0.55], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', backgroundColor: '#F4F8FF', display: 'flex', justifyContent: 'center'}}>
      <svg width="1000" height="500" viewBox="0 0 1000 500" role="img" aria-label="Cursor moves to highlight each part of a Bengali equation">
        <rect x="30" y="45" width="940" height="410" rx="28" fill="#FFFFFF" stroke="#DCE6F5" strokeWidth="3" />
        <text x="500" y="145" textAnchor="middle" fill="#56708F" fontSize="25" fontFamily="sans-serif">সমাধানের ধাপ</text>
        {safeItems.map((item, index) => {
          const selected = activeIndex === index;
          return (
            <g key={`${item.label}-${index}`}>
              <rect
                x={item.x - item.width / 2}
                y="205"
                width={item.width}
                height="94"
                rx="18"
                fill={selected ? '#FFF2D6' : '#FFFFFF'}
                stroke={selected ? '#FD9E01' : '#E7EDF5'}
                strokeWidth={selected ? 5 : 2}
                opacity={selected ? pulse : 1}
              />
              <text x={item.x} y="270" textAnchor="middle" dominantBaseline="middle" fill="#010B63" fontSize="58" fontWeight="700" fontFamily="sans-serif">
                {item.label}
              </text>
            </g>
          );
        })}
        <g transform={`translate(${cursorX - 4} 292)`} filter="drop-shadow(0 3px 2px #010B6340)">
          <path d="M0 0 L0 43 L12 32 L22 51 L31 46 L21 27 L38 26 Z" fill="#010B63" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
