import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CameraMoveTransition} from '../transitions/CameraMoveTransition';
import {BoardScene, INTRO_FRAMES, NamedDemoProps, TRANSITION_FRAMES, TransitionTitle} from './DemoParts';

export const CameraMoveDemo: React.FC<NamedDemoProps> = ({durationInFrames = 112}) => {
  const from = <BoardScene eyebrow="বড় চিত্র" title="জ্যামিতি" detail="চিত্রের নির্দিষ্ট অংশে ফোকাস নাও।" />;
  const to = <BoardScene eyebrow="ফোকাস" title="কোণ = ৯০°" detail="সমকোণটি লক্ষ্য করো।" />;
  const finalStart = INTRO_FRAMES + TRANSITION_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>{from}</Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={TRANSITION_FRAMES}>
        <CameraMoveTransition from={from} to={to} durationInFrames={TRANSITION_FRAMES} />
      </Sequence>
      <Sequence from={finalStart} durationInFrames={durationInFrames - finalStart}>{to}</Sequence>
      <TransitionTitle>Camera Pan / Slow Zoom</TransitionTitle>
    </AbsoluteFill>
  );
};
