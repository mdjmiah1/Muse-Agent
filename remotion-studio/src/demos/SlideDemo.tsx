import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {SlideTransition} from '../transitions/SlideTransition';
import {BoardScene, INTRO_FRAMES, NamedDemoProps, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const SlideDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const from = <BoardScene eyebrow="ধাপ ১" title="গুণের ধারণা" detail="একই সংখ্যা বারবার যোগ।" />;
  const to = <BoardScene eyebrow="ধাপ ২" title="৪ × ৩ = ১২" detail="৪-কে ৩ বার নিলে ১২।" />;
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <SlideTransition from={from} to={to} durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}>{to}</Sequence>
      <TransitionTitle>Slide / Push</TransitionTitle>
    </AbsoluteFill>
  );
};
