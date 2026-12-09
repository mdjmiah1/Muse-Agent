import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {FadeThroughTransition} from '../transitions/FadeThroughTransition';
import {BoardScene, INTRO_FRAMES, NamedDemoProps, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const FadeThroughDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const from = <BoardScene eyebrow="অধ্যায় ১" title="ভগ্নাংশ" detail="একটি সম্পূর্ণের সমান ভাগ।" />;
  const to = <BoardScene eyebrow="অধ্যায় ২" title="১/২" detail="দুটি সমান ভাগের একটি।" />;
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <FadeThroughTransition from={from} to={to} durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}>{to}</Sequence>
      <TransitionTitle>Fade Through Navy</TransitionTitle>
    </AbsoluteFill>
  );
};
