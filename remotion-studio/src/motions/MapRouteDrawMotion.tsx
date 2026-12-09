import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type MapRouteDrawMotionProps = {durationInFrames?: number};

/** Draw a clean schematic route between two map points. */
export const MapRouteDrawMotion: React.FC<MapRouteDrawMotionProps> = ({durationInFrames = 72}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{alignItems: 'center', background: '#F4F8FF', display: 'flex', justifyContent: 'center'}}>
    <svg width="900" height="540" viewBox="0 0 900 540" role="img" aria-label="Animated route on a schematic map">
      <path d="M70 110H830M70 220H830M70 330H830M70 440H830M170 40V500M350 40V500M550 40V500M740 40V500" stroke="#D5E1F2" strokeWidth="18" strokeLinecap="round" />
      <path d="M170 440 C250 440 250 330 350 330 S450 220 550 220 S650 110 740 110" pathLength={1} stroke="#FD9E01" strokeWidth="13" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - progress} fill="none" />
      <circle cx="170" cy="440" r="18" fill="#004CD5" /><circle cx="740" cy="110" r="18" fill="#FD9E01" />
    </svg>
  </AbsoluteFill>;
};
