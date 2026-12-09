import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LogoRevealMotion} from '../motions/LogoRevealMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const LogoRevealDemo: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle, #1746B5, #010B63)'}}>
  <LogoRevealMotion label="MUSE" />
  <MotionDemoTitle>Logo Reveal</MotionDemoTitle>
</AbsoluteFill>;
