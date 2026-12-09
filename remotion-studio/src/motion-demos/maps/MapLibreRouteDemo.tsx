import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as turf from '@turf/turf';
import {MapLibreRouteMotion, type MapRouteStop} from '../../motions/MapLibreRouteMotion';
import {MotionDemoTitle} from '../MotionDemoTitle';

const dhaka: MapRouteStop = {coordinates: [90.4125, 23.8103], label: 'Dhaka'};
const chattogram: MapRouteStop = {coordinates: [91.7832, 22.3569], label: 'Chattogram'};
const route = turf.greatCircle(dhaka.coordinates, chattogram.coordinates, {npoints: 100});
const routeDistance = turf.length(route);

export const MapLibreRouteDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const distanceProgress = interpolate(frame, [durationInFrames * 0.2, durationInFrames * 0.82], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const displayDistance = Math.round(routeDistance * distanceProgress);
  return (
    <AbsoluteFill style={{backgroundColor: '#102B43', fontFamily: '"Tiro Bangla", "Noto Sans Bengali", sans-serif'}}>
      <MapLibreRouteMotion start={dhaka} end={chattogram} animationDurationInFrames={120} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,22,38,0.76), transparent 31%, transparent 65%, rgba(5,22,38,0.72))', pointerEvents: 'none'}} />
      <div style={{left: 48, position: 'absolute', right: 48, top: 34}}>
        <div style={{color: '#B9F5E9', fontFamily: 'Arial, sans-serif', fontSize: 15, fontWeight: 700, letterSpacing: 4}}>GEOGRAPHY · ROUTE STUDY</div>
        <div style={{color: '#FFFFFF', fontSize: 43, fontWeight: 700, marginTop: 4}}>ঢাকা থেকে চট্টগ্রাম</div>
        <div style={{color: '#DFEEF4', fontSize: 19, marginTop: 1}}>মানচিত্রে একটি great-circle পথ ও তার দূরত্ব</div>
      </div>
      <div style={{background: 'rgba(8, 31, 48, 0.91)', border: '1px solid rgba(164, 218, 225, 0.45)', borderRadius: 18, bottom: 50, color: '#FFFFFF', left: 48, padding: '17px 22px', position: 'absolute', minWidth: 300}}>
        <div style={{color: '#A9C5D1', fontFamily: 'Arial, sans-serif', fontSize: 14, letterSpacing: 2}}>সোজা পৃষ্ঠপথের দূরত্ব</div>
        <div style={{alignItems: 'baseline', display: 'flex', gap: 8, marginTop: 2}}><strong style={{color: '#FFC45B', fontFamily: 'Arial, sans-serif', fontSize: 40}}>{displayDistance}</strong><span style={{fontSize: 20}}>কিলোমিটার</span></div>
        <div style={{color: '#D9E6EA', fontSize: 17, marginTop: 3}}>দূরত্ব = পৃথিবীর পৃষ্ঠ বরাবর বাঁকা পথের দৈর্ঘ্য</div>
      </div>
      <div style={{background: 'rgba(8, 31, 48, 0.78)', borderRadius: 10, bottom: 17, color: '#F2F7F8', fontFamily: 'Arial, sans-serif', fontSize: 12, padding: '6px 10px', position: 'absolute', right: 18}}>Preview basemap: MapLibre demo tiles</div>
      <MotionDemoTitle>MapLibre · Turf route animation</MotionDemoTitle>
    </AbsoluteFill>
  );
};
