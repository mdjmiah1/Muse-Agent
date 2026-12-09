import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {DiagramToDiagramTransition} from '../transitions/DiagramToDiagramTransition';
import {DiagramScene, INTRO_FRAMES, NamedDemoProps, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const DiagramToDiagramDemo: React.FC<NamedDemoProps> = ({durationInFrames = 113}) => {
  const from = <DiagramScene second={false} />;
  const to = <DiagramScene second />;
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <DiagramToDiagramTransition from={from} to={to} durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}>{to}</Sequence>
      <TransitionTitle>Diagram to Diagram</TransitionTitle>
    </AbsoluteFill>
  );
};
