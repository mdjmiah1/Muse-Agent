import React, {useCallback} from 'react';
import {AbsoluteFill, getHtmlInCanvasUnsupportedMessage, HtmlInCanvas, type HtmlInCanvasOnPaint, useCurrentFrame, useVideoConfig} from 'remotion';
import {MotionDemoTitle} from './MotionDemoTitle';

const HtmlScreen: React.FC = () => (
  <div style={{alignItems: 'center', background: 'radial-gradient(ellipse at center, #172B3C 0%, #080E17 78%)', color: '#E7FCFF', display: 'flex', fontFamily: 'Arial, sans-serif', height: '100%', justifyContent: 'center', width: '100%'}}>
    <div style={{background: 'linear-gradient(145deg, #111E29, #09131D)', border: '2px solid #35606B', borderRadius: 28, boxShadow: '0 0 70px #00D5FF24, inset 0 0 45px #00C8FF0D', height: 500, padding: 42, width: 980}}>
      <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between'}}>
        <div style={{color: '#61E8F5', fontSize: 22, fontWeight: 700, letterSpacing: 5}}>MUSE / LEARNING CONSOLE</div>
        <div style={{color: '#8CF7A8', fontSize: 18}}>● LIVE</div>
      </div>
      <div style={{fontSize: 68, fontWeight: 800, marginTop: 38}}>HTML <span style={{color: '#61E8F5'}}>IN CANVAS</span></div>
      <div style={{color: '#A6BECC', fontSize: 25, marginTop: 12}}>DOM content, captured and processed as video pixels</div>
      <div style={{display: 'flex', gap: 18, marginTop: 54}}>
        {[{label: 'LAYOUT', value: 'HTML'}, {label: 'MOTION', value: 'FRAME-BASED'}, {label: 'OUTPUT', value: 'CANVAS'}].map(({label, value}, index) => (
          <div key={label} style={{background: '#132632', border: `1px solid ${index === 1 ? '#55E6F3' : '#29434E'}`, borderRadius: 16, flex: 1, padding: '22px 24px'}}>
            <div style={{color: '#8CA9B5', fontSize: 17, letterSpacing: 2}}>{label}</div>
            <div style={{color: index === 1 ? '#64EDF4' : '#FFFFFF', fontSize: 26, fontWeight: 700, marginTop: 12}}>{value}</div>
          </div>
        ))}
      </div>
      <div style={{background: '#263B45', borderRadius: 5, height: 8, marginTop: 42, overflow: 'hidden'}}>
        <div style={{background: 'linear-gradient(90deg, #00B7FF, #6BF2C0)', borderRadius: 5, height: '100%', width: '72%'}} />
      </div>
    </div>
  </div>
);

export const HtmlInCanvasDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const unsupportedMessage = getHtmlInCanvasUnsupportedMessage();
  const onPaint: HtmlInCanvasOnPaint = useCallback(({canvas, elementImage}) => {
    const context = canvas.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, width, height);
    context.drawElementImage(elementImage, 0, 0, width, height);

    // Subtle CRT scanlines and a frame-driven cyan scan beam.
    context.fillStyle = 'rgba(0, 5, 12, 0.16)';
    for (let y = 0; y < height; y += 6) context.fillRect(0, y, width, 1.5);
    const beamY = (frame * 7) % (height + 120) - 60;
    const beam = context.createLinearGradient(0, beamY - 18, 0, beamY + 18);
    beam.addColorStop(0, 'rgba(34, 230, 255, 0)');
    beam.addColorStop(0.5, 'rgba(34, 230, 255, 0.13)');
    beam.addColorStop(1, 'rgba(34, 230, 255, 0)');
    context.fillStyle = beam;
    context.fillRect(0, beamY - 18, width, 36);
    const vignette = context.createRadialGradient(width / 2, height / 2, height * 0.24, width / 2, height / 2, height * 0.74);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.48)');
    context.fillStyle = vignette;
    context.fillRect(0, 0, width, height);
  }, [frame, height, width]);

  return (
    <AbsoluteFill style={{backgroundColor: '#050910'}}>
      {unsupportedMessage ? (
        <AbsoluteFill style={{alignItems: 'center', color: '#FFFFFF', display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: 48, textAlign: 'center'}}>
            <div style={{height: height - 160, maxWidth: width - 80, position: 'relative', width: width - 80}}>
              <HtmlScreen />
            </div>
            <div style={{background: '#6B3900', borderRadius: 10, fontFamily: 'Arial, sans-serif', marginTop: 24, padding: 16}}>{unsupportedMessage}</div>
          </div>
        </AbsoluteFill>
      ) : (
        <HtmlInCanvas width={width} height={height} onPaint={onPaint}>
          <HtmlScreen />
        </HtmlInCanvas>
      )}
      <MotionDemoTitle>HTML-in-canvas · CRT Scan</MotionDemoTitle>
    </AbsoluteFill>
  );
};
