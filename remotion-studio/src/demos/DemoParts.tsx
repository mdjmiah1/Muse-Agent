import React from 'react';
import {AbsoluteFill} from 'remotion';

export const INTRO_FRAMES = 36;
export const TRANSITION_FRAMES = 20;

export type NamedDemoProps = {durationInFrames?: number};

export const BoardScene: React.FC<{
  eyebrow: string;
  title: string;
  detail: string;
  whiteboard?: boolean;
}> = ({eyebrow, title, detail, whiteboard = false}) => (
  <AbsoluteFill
    style={{
      alignItems: whiteboard ? 'flex-start' : 'center',
      background: whiteboard ? '#FFFFFF' : 'linear-gradient(135deg, #010B63, #004CD5)',
      color: whiteboard ? '#10223E' : '#FFFFFF',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Noto Sans Bengali, Hind Siliguri, sans-serif',
      justifyContent: 'center',
      padding: whiteboard ? 96 : 48,
      textAlign: whiteboard ? 'left' : 'center',
    }}
  >
    <div style={{color: '#8BD7FF', fontSize: 30, marginBottom: 18}}>{eyebrow}</div>
    <div style={{fontSize: 72, fontWeight: 700, marginBottom: 16}}>{title}</div>
    <div style={{fontSize: 34}}>{detail}</div>
  </AbsoluteFill>
);

export const ShapeScene: React.FC<{wide: boolean}> = ({wide}) => (
  <AbsoluteFill
    style={{
      alignItems: 'center',
      background: 'linear-gradient(135deg, #010B63, #004CD5)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <div style={{color: '#8BD7FF', fontSize: 32, marginBottom: 32}}>একই আকৃতির রূপান্তর</div>
    <div
      style={{
        backgroundColor: '#FD9E01',
        borderRadius: wide ? 16 : 75,
        boxShadow: '0 0 36px #FD9E0155',
        height: 150,
        width: wide ? 230 : 150,
      }}
    />
  </AbsoluteFill>
);

export const DiagramScene: React.FC<{second: boolean}> = ({second}) => (
  <AbsoluteFill
    style={{
      alignItems: 'center',
      background: 'linear-gradient(135deg, #010B63, #004CD5)',
      color: '#FFFFFF',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Noto Sans Bengali, Hind Siliguri, sans-serif',
      justifyContent: 'center',
    }}
  >
    <div style={{color: '#8BD7FF', fontSize: 30, marginBottom: 12}}>
      {second ? 'Diagram ২' : 'Diagram ১'}
    </div>
    <div style={{fontSize: 54, fontWeight: 700, marginBottom: 8}}>
      {second ? 'ত্রিভুজের কোণ' : 'সমকোণ'}
    </div>
    <svg width="420" height="260" viewBox="0 0 420 260" aria-label={second ? 'ত্রিভুজের চিত্র' : 'সমকোণের চিত্র'}>
      {second ? (
        <>
          <path d="M60 205 L200 35 L360 205 Z" fill="none" stroke="#FD9E01" strokeWidth="8" strokeLinejoin="round" />
          <text x="170" y="242" fill="white" fontSize="30">১৮০°</text>
        </>
      ) : (
        <>
          <path d="M85 205 L85 55 L335 205 Z" fill="none" stroke="#FD9E01" strokeWidth="8" strokeLinejoin="round" />
          <path d="M85 170 L120 170 L120 205" fill="none" stroke="#FD9E01" strokeWidth="7" />
          <text x="145" y="242" fill="white" fontSize="30">৯০°</text>
        </>
      )}
    </svg>
  </AbsoluteFill>
);

export const TransitionTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill
    style={{
      alignItems: 'flex-start',
      display: 'flex',
      height: 64,
      justifyContent: 'center',
      paddingLeft: 28,
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        backgroundColor: '#010B63CC',
        borderRadius: 10,
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        fontSize: 24,
        padding: '10px 18px',
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);
