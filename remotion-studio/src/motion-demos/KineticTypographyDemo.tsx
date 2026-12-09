import React from 'react';
import {AbsoluteFill} from 'remotion';
import {KineticTypographyMotion} from '../motions/KineticTypographyMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const KineticTypographyDemo: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(135deg, #010B63, #004CD5)'}}>
    <KineticTypographyMotion text="চলো ধাপে ধাপে শিখি" durationInFrames={100} />
    <MotionDemoTitle>Kinetic Typography</MotionDemoTitle>
  </AbsoluteFill>
);
