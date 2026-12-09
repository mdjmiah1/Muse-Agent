import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TextRevealMotion} from '../motions/TextRevealMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

export const TextRevealDemo: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(135deg, #010B63, #004CD5)'}}>
  <TextRevealMotion text="জ্ঞান ছড়িয়ে যাক" durationInFrames={48} />
  <MotionDemoTitle>Text Reveal</MotionDemoTitle>
</AbsoluteFill>;
