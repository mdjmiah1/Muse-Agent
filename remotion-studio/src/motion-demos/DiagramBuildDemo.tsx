import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DiagramBuildMotion} from '../motions/DiagramBuildMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const DiagramBuildDemo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#010B63'}}>
    <DiagramBuildMotion durationInFrames={100} />
    <MotionDemoTitle>Diagram Build</MotionDemoTitle>
  </AbsoluteFill>
);
