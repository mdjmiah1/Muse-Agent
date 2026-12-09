import React from 'react';
import {AnimatedEmoji, type EmojiName} from '@remotion/animated-emoji';
import {AbsoluteFill} from 'remotion';
import {LightBulbSvgMotion} from '../../motions/LightBulbSvgMotion';
import {MotionDemoTitle} from '../MotionDemoTitle';

export const EmojiDemoFrame: React.FC<{emoji: EmojiName; label: string}> = ({emoji, label}) => (
  <AbsoluteFill style={{alignItems: 'center', background: 'radial-gradient(circle at 50% 42%, #2355C4, #010B63 72%)', display: 'flex', justifyContent: 'center'}}>
    <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 20}}>
      {emoji === 'light-bulb' ? <LightBulbSvgMotion size={260} /> : <AnimatedEmoji emoji={emoji} scale="0.5" style={{height: 260, width: 260}} />}
      <div style={{color: '#FFFFFF', fontFamily: 'sans-serif', fontSize: 48, fontWeight: 700}}>{label}</div>
      <div style={{color: '#C9D8FF', fontFamily: 'Arial, sans-serif', fontSize: 20}}>{emoji === 'light-bulb' ? 'Custom animated SVG' : `Google Fonts Animated Emoji · ${emoji}`}</div>
    </div>
    <MotionDemoTitle>{label} Emoji</MotionDemoTitle>
  </AbsoluteFill>
);
