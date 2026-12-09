import React, {type ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

export type CutTransitionProps = {from: ReactNode; to: ReactNode};

/** Hard cut: switch to the incoming scene on the next frame. */
export const CutTransition: React.FC<CutTransitionProps> = ({from, to}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>{frame === 0 ? from : to}</AbsoluteFill>;
};
