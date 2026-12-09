import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ParticleBurstMotion} from '../motions/ParticleBurstMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const ParticleBurstDemo: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle, #1746B5, #010B63)'}}>
  <ParticleBurstMotion count={36} durationInFrames={60} />
  <MotionDemoTitle>Particle Burst</MotionDemoTitle>
</AbsoluteFill>;
