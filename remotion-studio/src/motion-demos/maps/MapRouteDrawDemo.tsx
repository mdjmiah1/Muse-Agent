import React from 'react';
import {AbsoluteFill} from 'remotion';
import {MapRouteDrawMotion} from '../../motions/MapRouteDrawMotion';
import {MotionDemoTitle} from '../MotionDemoTitle';

export const MapRouteDrawDemo: React.FC = () => <AbsoluteFill>
  <MapRouteDrawMotion durationInFrames={68} />
  <MotionDemoTitle>Map Route Draw</MotionDemoTitle>
</AbsoluteFill>;
