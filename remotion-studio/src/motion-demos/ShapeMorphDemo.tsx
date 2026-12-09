import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ShapeMorphMotion} from '../motions/ShapeMorphMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const ShapeMorphDemo: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(135deg, #010B63, #004CD5)'}}>
  <ShapeMorphMotion durationInFrames={70} />
  <MotionDemoTitle>Shape Morph</MotionDemoTitle>
</AbsoluteFill>;
