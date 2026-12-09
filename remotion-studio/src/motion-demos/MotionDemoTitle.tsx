import React from 'react';
import {AbsoluteFill} from 'remotion';

export const MotionDemoTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{alignItems: 'flex-start', display: 'flex', height: 70, justifyContent: 'center', paddingLeft: 28, pointerEvents: 'none'}}>
    <div style={{backgroundColor: '#010B63CC', borderRadius: 10, color: '#FFFFFF', fontFamily: 'Arial, sans-serif', fontSize: 24, padding: '10px 18px'}}>
      {children}
    </div>
  </AbsoluteFill>
);
