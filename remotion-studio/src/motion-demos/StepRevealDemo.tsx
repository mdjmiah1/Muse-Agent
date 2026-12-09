import React from 'react';
import {AbsoluteFill} from 'remotion';
import {StepRevealMotion} from '../motions/StepRevealMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const StepRevealDemo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
    <StepRevealMotion durationInFrames={100} />
    <MotionDemoTitle>Step-by-step Reveal</MotionDemoTitle>
  </AbsoluteFill>
);
