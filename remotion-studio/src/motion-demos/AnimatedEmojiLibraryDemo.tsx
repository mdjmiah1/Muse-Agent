import React from 'react';
import {AnimatedEmoji} from '@remotion/animated-emoji';
import {AbsoluteFill} from 'remotion';
import {LightBulbSvgMotion} from '../motions/LightBulbSvgMotion';
import {MotionDemoTitle} from './MotionDemoTitle';

const emojis = [
  {name: 'smile', label: 'Happy'},
  {name: 'thinking-face', label: 'Thinking'},
  {name: 'star-struck', label: 'Wow'},
  {name: 'partying-face', label: 'Party'},
  {name: 'fire', label: 'Fire'},
  {name: 'sparkles', label: 'Sparkles'},
  {name: 'red-heart', label: 'Love'},
  {name: 'thumbs-up', label: 'Like'},
  {name: 'thumbs-down', label: 'Dislike'},
  {name: 'raising-hands', label: 'Celebrate'},
  {name: 'index-finger', label: 'Point'},
  {name: 'light-bulb', label: 'Idea'},
  {name: 'rocket', label: 'Launch'},
  {name: 'check-mark', label: 'Correct'},
  {name: 'clap', label: 'Clap'},
  {name: 'folded-hands', label: 'Thanks'},
] as const;

export const AnimatedEmojiLibraryDemo: React.FC = () => (
  <AbsoluteFill style={{alignItems: 'center', background: 'linear-gradient(135deg, #010B63, #1746B5)', display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px 24px', marginTop: 52}}>
      {emojis.map(({name, label}) => (
        <div key={name} style={{alignItems: 'center', background: '#FFFFFF18', border: '1px solid #FFFFFF30', borderRadius: 18, display: 'flex', flexDirection: 'column', height: 138, justifyContent: 'center', width: 210}}>
          {name === 'light-bulb' ? <LightBulbSvgMotion size={88} /> : <AnimatedEmoji emoji={name} scale="0.5" style={{height: 88, width: 88}} />}
          <div style={{color: '#FFFFFF', fontFamily: 'Arial, sans-serif', fontSize: 17, fontWeight: 600}}>{label}</div>
        </div>
      ))}
    </div>
    <MotionDemoTitle>Animated Emoji + SVG · 16</MotionDemoTitle>
  </AbsoluteFill>
);
