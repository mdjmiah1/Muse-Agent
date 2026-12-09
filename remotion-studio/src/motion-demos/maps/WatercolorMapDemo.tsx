import React from 'react';
import {AbsoluteFill} from 'remotion';
import {WatercolorMap} from '../../motions/WatercolorMap';
import {MotionDemoTitle} from '../MotionDemoTitle';

/** New watercolor-tile map preview based on the supplied Interactive component. */
export const WatercolorMapDemo: React.FC = () => (
  <AbsoluteFill>
    <WatercolorMap
      origin={[88.3639, 22.5726]}
      destination={[88.26, 27.48]}
      originLabel="কলকাতা"
      destinationLabel="দার্জিলিং"
      routeColor="#bd3f3b"
      routeWidth={12}
    />
    <MotionDemoTitle>Watercolor Map · Kolkata to Darjeeling</MotionDemoTitle>
  </AbsoluteFill>
);
