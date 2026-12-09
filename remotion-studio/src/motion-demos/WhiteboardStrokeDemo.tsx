import React from 'react';
import {AbsoluteFill} from 'remotion';
import {WhiteboardStrokeMotion} from '../motions/WhiteboardStrokeMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const WhiteboardStrokeDemo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
    <WhiteboardStrokeMotion pathD="M140 210 L300 320 L650 100" durationInFrames={90} />
    <MotionDemoTitle>Whiteboard Stroke</MotionDemoTitle>
  </AbsoluteFill>
);
