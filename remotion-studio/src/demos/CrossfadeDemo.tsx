import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CrossfadeTransition} from '../transitions/CrossfadeTransition';
import {BoardScene, INTRO_FRAMES, NamedDemoProps, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const CrossfadeDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const from = <BoardScene eyebrow="ধারণা" title="সমানুপাত" detail="দুটি অনুপাত সমান।" />;
  const to = <BoardScene eyebrow="উদাহরণ" title="২ : ৩ = ৪ : ৬" detail="দুই অনুপাতের মান সমান।" />;
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <CrossfadeTransition from={from} to={to} durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}>{to}</Sequence>
      <TransitionTitle>Crossfade</TransitionTitle>
    </AbsoluteFill>
  );
};
