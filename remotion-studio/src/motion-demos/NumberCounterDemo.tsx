import React from 'react';
import {AbsoluteFill} from 'remotion';
import {NumberCounterMotion} from '../motions/NumberCounterMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const NumberCounterDemo: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(135deg, #004CD5, #010B63)'}}>
  <NumberCounterMotion from={0} to={98} suffix="%" durationInFrames={60} />
  <MotionDemoTitle>Number Counter</MotionDemoTitle>
</AbsoluteFill>;
