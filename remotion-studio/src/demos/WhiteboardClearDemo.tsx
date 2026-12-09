import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {WhiteboardClearTransition} from '../transitions/WhiteboardClearTransition';
import {BoardScene, INTRO_FRAMES, NamedDemoProps, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const WhiteboardClearDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const from = <BoardScene eyebrow="উদাহরণ ১" title="৩ + ৪ = ৭" detail="আগের হিসাব শেষ।" whiteboard />;
  const to = <BoardScene eyebrow="উদাহরণ ২" title="৮ + ৫ = ১৩" detail="নতুন হিসাব শুরু।" whiteboard />;
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <WhiteboardClearTransition from={from} to={to} durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}>{to}</Sequence>
      <TransitionTitle>Whiteboard Clear</TransitionTitle>
    </AbsoluteFill>
  );
};
