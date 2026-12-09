import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {MapLibreRouteMotion, type MapCoordinate, type MapRouteStop} from '../../motions/MapLibreRouteMotion';
import {MotionDemoTitle} from '../MotionDemoTitle';

// Illustrative corridor points only; this is not a verified road or rail track.
const coordinates: MapCoordinate[] = [
  [88.3639, 22.5726], [88.25, 23.05], [88.14, 23.55], [88.05, 24.05],
  [88.12, 24.58], [88.25, 25.0], [88.13, 25.35], [88.43, 25.62],
  [88.7, 25.9], [88.43, 26.1], [88.25, 26.35], [88.42, 26.72],
  [88.43, 26.9], [88.3, 27.02], [88.25, 27.1], [88.25, 27.17],
  [88.27, 27.2], [88.26, 27.28], [88.25, 27.38], [88.26, 27.48],
];

const stops: MapRouteStop[] = [
  {coordinates: coordinates[0], label: 'Kolkata'},
  {coordinates: coordinates[12], label: 'Siliguri'},
  {coordinates: coordinates[16], label: 'Kurseong'},
  {coordinates: coordinates[19], label: 'Darjeeling'},
];

export const KolkataDarjeelingMapDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 30, 90, 150], [0, 0.45, 0.8, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#d7c8a6', color: '#182c35', fontFamily: '"Tiro Bangla", Georgia, serif'}}>
      <MapLibreRouteMotion
        start={stops[0]}
        end={stops[stops.length - 1]}
        routeCoordinates={coordinates}
        routeStops={stops}
        animationDurationInFrames={270}
      />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,35,40,.72), transparent 27%, transparent 69%, rgba(20,35,40,.76))', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', inset: 20, border: '1px solid rgba(255,239,202,.75)', borderRadius: 20, boxShadow: 'inset 0 0 45px rgba(29,34,30,.22)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 58, top: 44, opacity: reveal, textShadow: '0 2px 12px #152a31'}}>
        <div style={{color: '#f2d49a', fontFamily: 'Arial, sans-serif', fontSize: 14, fontWeight: 700, letterSpacing: 4}}>A HIMALAYAN JOURNEY</div>
        <div style={{color: '#fff8e8', fontSize: 46, fontWeight: 700, marginTop: 5}}>কলকাতা থেকে দার্জিলিং</div>
        <div style={{color: '#f0e5ce', fontSize: 20, marginTop: 2}}>সমতল পেরিয়ে পাহাড়ের পথে</div>
      </div>
      <div style={{position: 'absolute', bottom: 48, left: 58, right: 58, display: 'flex', justifyContent: 'space-between', alignItems: 'end', color: '#fff8e8', textShadow: '0 2px 10px #152a31'}}>
        <div><div style={{fontFamily: 'Arial, sans-serif', fontSize: 13, letterSpacing: 2, color: '#f2d49a'}}>JOURNEY NOTES</div><div style={{fontSize: 19, marginTop: 5}}>কলকাতা · শিলিগুড়ি · কার্শিয়াং · দার্জিলিং</div></div>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 12, textAlign: 'right'}}>Illustrative route corridor · not a verified road/rail route<br />Preview basemap: MapLibre demo tiles</div>
      </div>
      <MotionDemoTitle>MapLibre · Watercolor travel map</MotionDemoTitle>
    </AbsoluteFill>
  );
};
