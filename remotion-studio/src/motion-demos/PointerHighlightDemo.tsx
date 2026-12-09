import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PointerHighlightMotion} from '../motions/PointerHighlightMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const PointerHighlightDemo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
    <PointerHighlightMotion durationInFrames={75} />
    <MotionDemoTitle>Pointer Highlight</MotionDemoTitle>
  </AbsoluteFill>
);
