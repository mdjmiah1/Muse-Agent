import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CutTransition} from '../transitions/CutTransition';
import {BoardScene, INTRO_FRAMES, NamedDemoProps, TransitionTitle} from './DemoParts';

export const CutDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const from = <BoardScene eyebrow="ধারণা" title="সমানুপাত" detail="দুটি অনুপাত সমান।" />;
  const to = <BoardScene eyebrow="উদাহরণ" title="২ : ৩ = ৪ : ৬" detail="দুই অনুপাতের মান সমান।" />;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={1}><CutTransition from={from} to={to} /></Sequence>
      <Sequence from={INTRO_FRAMES + 1} durationInFrames={durationInFrames - INTRO_FRAMES - 1}>{to}</Sequence>
      <TransitionTitle>Cut</TransitionTitle>
    </AbsoluteFill>
  );
};
