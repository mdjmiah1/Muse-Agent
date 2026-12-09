import React from 'react';
import {AbsoluteFill} from 'remotion';
import {GraphDrawMotion} from '../motions/GraphDrawMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const GraphDrawDemo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
    <GraphDrawMotion durationInFrames={100} />
    <MotionDemoTitle>Graph Draw</MotionDemoTitle>
  </AbsoluteFill>
);
