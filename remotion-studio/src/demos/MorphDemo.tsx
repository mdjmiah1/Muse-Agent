import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {MorphTransition} from '../transitions/MorphTransition';
import {INTRO_FRAMES, NamedDemoProps, ShapeScene, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const MorphDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}><ShapeScene wide={false} /></Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <MorphTransition durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}><ShapeScene wide /></Sequence>
      <TransitionTitle>Shape Morph</TransitionTitle>
    </AbsoluteFill>
  );
};
