import React, {useCallback, useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, getHtmlInCanvasUnsupportedMessage, HtmlInCanvas, staticFile, type HtmlInCanvasOnPaint, useCurrentFrame, useVideoConfig} from 'remotion';
import {MotionDemoTitle} from './MotionDemoTitle';

const VintageWaterCycleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = Math.floor(frame / 90) % 3;
  const stages = [
    {name: 'EVAPORATION', bn: 'বাষ্পীভবন', note: 'সূর্যের তাপে জলীয় বাষ্প ওপরে ওঠে', color: '#B46A32'},
    {name: 'CONDENSATION', bn: 'ঘনীভবন', note: 'ঠান্ডা বায়ুতে বাষ্প মেঘে পরিণত হয়', color: '#657E91'},
    {name: 'PRECIPITATION', bn: 'বৃষ্টিপাত', note: 'জলবিন্দু ভারী হলে বৃষ্টি হয়ে নামে', color: '#3E7181'},
  ];
  const stage = stages[phase];
  const pulse = 0.5 + 0.5 * Math.sin((frame / 30) * Math.PI * 2);
  const cloudDrift = Math.sin(frame / 48) * 14;
  const stageOpacity = (target: number) => phase === target ? 1 : 0.58;
  return (
    <div style={{alignItems: 'center', background: 'linear-gradient(130deg, #10283A 0%, #1B5360 52%, #3D776B 100%)', boxSizing: 'border-box', color: '#183142', display: 'flex', fontFamily: '"Tiro Bangla", "Noto Sans Bengali", serif', height: '100%', justifyContent: 'center', overflow: 'hidden', position: 'relative', width: '100%'}}>
      <div style={{background: 'radial-gradient(ellipse at 22% 28%, #F5C66B 0%, transparent 28%), radial-gradient(ellipse at 70% 72%, #58B5B0 0%, transparent 34%), linear-gradient(130deg, #18334A, #377F82)', filter: 'blur(28px)', inset: -42, opacity: 0.88, position: 'absolute', transform: `scale(1.08) translateY(${Math.sin(frame / 70) * 8}px)`}} />
      <div style={{background: 'rgba(248, 247, 237, 0.96)', border: '1px solid rgba(255,255,255,0.9)', borderRadius: 24, boxShadow: '0 28px 90px rgba(4,20,34,0.45)', height: 610, overflow: 'hidden', position: 'relative', width: 1120}}>
        <div style={{background: 'linear-gradient(90deg, #0E7490, #2A9D8F)', height: 8, left: 0, position: 'absolute', right: 0, top: 0}} />
        <div style={{color: '#39717A', fontFamily: 'Arial, sans-serif', fontSize: 15, fontWeight: 700, left: 44, letterSpacing: 4, position: 'absolute', top: 26}}>EARTH SCIENCE · FIELD STUDY 01</div>
        <div style={{color: '#173449', fontFamily: '"Tiro Bangla", "Noto Sans Bengali", serif', fontSize: 46, fontWeight: 700, left: 42, position: 'absolute', top: 51}}>জলের চক্র</div>
        <div style={{color: '#57717B', fontFamily: '"Tiro Bangla", "Noto Sans Bengali", serif', fontSize: 17, left: 44, position: 'absolute', top: 112}}>সূর্যের শক্তিতে জল ঘুরে ফিরে আসে — প্রকৃতির অবিরাম চক্র</div>
        <div style={{background: '#EAF3F2', border: '1px solid #D2E5E3', borderRadius: 18, height: 355, left: 32, overflow: 'hidden', position: 'absolute', right: 32, top: 154}}>
        <svg height="355" viewBox="0 0 1050 355" width="1050">
          <defs>
            <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#C7EAF0"/><stop offset="1" stopColor="#F1F5E9"/></linearGradient>
            <linearGradient id="sea" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#45A6B0"/><stop offset="1" stopColor="#19778C"/></linearGradient>
            <linearGradient id="hill" x1="0" x2="1"><stop stopColor="#5F9B75"/><stop offset="1" stopColor="#3B786D"/></linearGradient>
            <filter id="softShadow" height="150%" width="150%" x="-25%" y="-25%"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dy="3"/><feComponentTransfer><feFuncA slope="0.18" type="linear"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <rect fill="url(#sky)" height="355" width="1050"/>
          <circle cx="155" cy="94" fill="#FFC85B" opacity={0.95} r="34" />
          <g opacity="0.42" stroke="#F3AA3D" strokeWidth="4" transform={`rotate(${frame * 1.2} 155 94)`}>{[0,1,2,3,4,5,6,7].map((i)=><line key={i} x1="155" x2="155" y1="39" y2="51" transform={`rotate(${i*45} 155 94)`}/>)}</g>
          <path d="M0 259 Q105 204 210 259 T420 254 T630 253 T840 249 T1050 246 L1050 355 L0 355Z" fill="url(#hill)" />
          <path d="M0 292 Q125 271 245 294 T480 288 T720 286 T1050 280 L1050 355 L0 355Z" fill="url(#sea)" />
          {[0,1,2,3,4,5].map((i)=><path key={i} d={`M${610+i*78} ${304+(i%2)*17} q24 -7 48 0`} fill="none" opacity="0.65" stroke="#C4F1E8" strokeLinecap="round" strokeWidth="3"/>)}
          <path d="M120 272 Q145 246 177 270 L177 300 L120 300Z" fill="#8A6747"/><path d="M108 272 L148 241 L190 272Z" fill="#B55E49"/><rect fill="#F2D8A4" height="17" width="11" x="142" y="277"/>
          <g filter="url(#softShadow)" transform={`translate(${cloudDrift}, 0)`}>
            <ellipse cx="500" cy="115" fill="#FFFFFF" rx="79" ry="27"/><ellipse cx="469" cy="106" fill="#FFFFFF" rx="39" ry="31"/><ellipse cx="516" cy="92" fill="#FFFFFF" rx="47" ry="39"/><ellipse cx="556" cy="112" fill="#FFFFFF" rx="39" ry="28"/>
            <ellipse cx="500" cy="127" fill="#A7C6CE" opacity="0.42" rx="73" ry="10"/>
          </g>
          <path d="M188 248 C231 215 238 164 276 132" fill="none" opacity={stageOpacity(0)} stroke="#E79232" strokeDasharray="7 8" strokeLinecap="round" strokeWidth="5"/>
          <path d="M264 138 L278 128 L281 145" fill="none" opacity={stageOpacity(0)} stroke="#E79232" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5"/>
          {[0,1,2,3,4].map((i)=>{const y=240-((frame*3+i*43)%108); const x=229+i*13+Math.sin((frame+i*12)/14)*5; return <g key={i} opacity={stageOpacity(0)}><circle cx={x} cy={y} fill="#40A8BD" r={4+i%2}/><circle cx={x-1} cy={y-2} fill="#C9F5F6" r="1.3"/></g>;})}
          <path d="M602 136 C665 159 705 190 735 240" fill="none" opacity={stageOpacity(1)} stroke="#507B91" strokeDasharray="7 8" strokeLinecap="round" strokeWidth="5"/>
          {[0,1,2,3,4].map(i=><circle key={i} cx={475+i*22+cloudDrift} cy={156+(i%2)*9} fill="#58A9C2" opacity={stageOpacity(1)*(0.55+pulse*0.35)} r={4+(i%3)}/>)}
          <path d="M724 229 L738 247 L744 225" fill="none" opacity={stageOpacity(2)} stroke="#237F9C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5"/>
          {[0,1,2,3,4,5,6,7].map(i=>{const x=773+i*26; const y=183+((frame*7+i*31)%91); return <g key={i} opacity={stageOpacity(2)}><path d={`M${x} ${y} l-7 17`} stroke="#2789AA" strokeLinecap="round" strokeWidth="4"/><path d={`M${x-2} ${y+2} l-3 7`} stroke="#BDEAF3" strokeLinecap="round" strokeWidth="1.5"/></g>;})}
          <path d="M746 292 C653 333 440 334 317 291" fill="none" stroke="#276E82" strokeDasharray="6 9" strokeLinecap="round" strokeWidth="4"/><path d="M328 282 L312 290 L325 303" fill="none" stroke="#276E82" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"/>
          <g fill="#173449" fontFamily="'Tiro Bangla', 'Noto Sans Bengali', serif" fontSize="15" fontWeight="700"><text x="88" y="224">সূর্যের তাপ</text><text x="476" y="169">মেঘে ঘনীভবন</text><text x="813" y="285">বৃষ্টি</text><text x="628" y="340">সমুদ্র</text></g>
        </svg>
        </div>
        <div style={{alignItems: 'center', background: '#FFFFFF', border: `1px solid ${stage.color}55`, borderRadius: 14, bottom: 21, boxShadow: '0 8px 22px rgba(18,55,68,0.08)', display: 'flex', left: 32, padding: '13px 20px', position: 'absolute', right: 32}}>
          <div style={{background: stage.color, borderRadius: 8, color: '#FFFFFF', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: 1.5, padding: '9px 12px'}}>{stage.name}</div>
          <div style={{marginLeft: 16}}><strong style={{color: '#173449', fontFamily: '"Tiro Bangla", "Noto Sans Bengali", serif', fontSize: 23}}>{stage.bn}</strong><div style={{color: '#4C6570', fontFamily: '"Tiro Bangla", "Noto Sans Bengali", serif', fontSize: 16, marginTop: 2}}>{stage.note}</div></div>
          <div style={{background: '#E7EFF0', borderRadius: 8, height: 8, marginLeft: 'auto', overflow: 'hidden', width: 118}}><div style={{background: 'linear-gradient(90deg,#0E7490,#48B6A8)', borderRadius: 8, height: '100%', transform: `scaleX(${(phase+1)/3})`, transformOrigin: 'left', transition: 'transform 300ms'}}/></div>
        </div>
      </div>
    </div>
  );
};

export const VintageWaterCycleDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const [fontHandle] = useState(() => delayRender('Loading Tiro Bangla font'));
  useEffect(() => {
    document.fonts.load('400 24px "Tiro Bangla"').then(() => continueRender(fontHandle)).catch(() => continueRender(fontHandle));
  }, [fontHandle]);
  const unsupportedMessage = getHtmlInCanvasUnsupportedMessage();
  const onPaint: HtmlInCanvasOnPaint = useCallback(({canvas, elementImage}) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const time = frame / 30;
    const weaveX = Math.sin(time * 11) * 1.8 + Math.sin(time * 3.7) * 1.1;
    const weaveY = Math.cos(time * 8.3) * 1.3 + Math.cos(time * 2.4) * 0.8;
    const flicker = 0.995 + 0.006 * Math.sin(time * 7) + 0.003 * Math.sin(time * 19 + 1.3);
    ctx.save();
    ctx.globalAlpha = flicker;
    ctx.filter = 'saturate(1.08) contrast(1.04) sepia(0.025)';
    ctx.drawElementImage(elementImage, weaveX, weaveY, width, height);
    ctx.restore();

    // Faded print: gently lift blacks and soften the contrast toward old paper.
    ctx.fillStyle = 'rgba(222, 211, 185, 0.018)';
    ctx.fillRect(0, 0, width, height);
    // Muted split tone and edge chromatic fringing, without obscuring lesson text.
    const leftFringe = ctx.createLinearGradient(0, 0, width * 0.17, 0);
    leftFringe.addColorStop(0, 'rgba(40, 115, 130, 0.035)'); leftFringe.addColorStop(1, 'rgba(40, 115, 130, 0)');
    ctx.fillStyle = leftFringe; ctx.fillRect(0, 0, width * 0.17, height);
    const rightFringe = ctx.createLinearGradient(width * 0.83, 0, width, 0);
    rightFringe.addColorStop(0, 'rgba(158, 68, 39, 0)'); rightFringe.addColorStop(1, 'rgba(158, 68, 39, 0.04)');
    ctx.fillStyle = rightFringe; ctx.fillRect(width * 0.83, 0, width * 0.17, height);

    const leakBreath = 0.75 + 0.25 * Math.sin(time * 0.7);
    const leakX = width * (0.84 + Math.sin(time * 0.22) * 0.035);
    const leak = ctx.createRadialGradient(leakX, height * 0.18, 0, leakX, height * 0.18, width * 0.5);
    leak.addColorStop(0, `rgba(218, 143, 73, ${0.065 * leakBreath})`); leak.addColorStop(1, 'rgba(190, 100, 38, 0)');
    ctx.fillStyle = leak; ctx.fillRect(0, 0, width, height);
    const leak2 = ctx.createRadialGradient(width * 0.12, height * 0.84, 0, width * 0.12, height * 0.84, width * 0.36);
    leak2.addColorStop(0, `rgba(122, 147, 150, ${0.03 * (0.5 + 0.5 * Math.sin(time * 0.4 + 1.7))})`); leak2.addColorStop(1, 'rgba(122, 147, 150, 0)');
    ctx.fillStyle = leak2; ctx.fillRect(0, 0, width, height);

    // Reproducible film grain, dust and occasional scratches for each frame.
    const randomAt = (n: number) => { const x = Math.sin((frame + 1) * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0; i < 220; i++) {
      const x = randomAt(i) * width;
      const y = randomAt(i + 900) * height;
      ctx.fillStyle = `rgba(38, 28, 18, ${0.012 + (i % 5) * 0.004})`;
      ctx.fillRect(x, y, i % 19 === 0 ? 2 : 1, 1);
    }
    for (let i = 0; i < 5; i++) {
      if (randomAt(i + 1800) > 0.76) {
        ctx.fillStyle = `rgba(247, 239, 218, ${0.12 + randomAt(i + 1900) * 0.12})`;
        ctx.beginPath(); ctx.arc(randomAt(i + 2000) * width, randomAt(i + 2100) * height, 1 + randomAt(i + 2200) * 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    for (let i = 0; i < 3; i++) {
      if (randomAt(i + 2500) > 0.95) {
        const sx = randomAt(i + 2600) * width;
        ctx.strokeStyle = `rgba(245, 237, 216, ${0.08 + randomAt(i + 2700) * 0.08})`;
        ctx.lineWidth = 1 + randomAt(i + 2800);
        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + Math.sin(time * 4 + i) * 3, height); ctx.stroke();
      }
    }

    const vignette = ctx.createRadialGradient(width / 2, height / 2, height * 0.28, width / 2, height / 2, height * 0.78);
    vignette.addColorStop(0, 'rgba(35, 23, 11, 0)'); vignette.addColorStop(1, 'rgba(35, 23, 11, 0.22)');
    ctx.fillStyle = vignette; ctx.fillRect(0, 0, width, height);
  }, [frame, height, width]);
  return (
    <AbsoluteFill style={{backgroundColor: '#D5C19A'}}>
      <style>{`@font-face { font-family: "Tiro Bangla"; src: url("${staticFile('fonts/TiroBangla-Regular.ttf')}") format("truetype"); font-style: normal; font-weight: 400; font-display: swap; }`}</style>
      {unsupportedMessage ? <VintageWaterCycleCard /> : <HtmlInCanvas height={height} onPaint={onPaint} width={width}><VintageWaterCycleCard /></HtmlInCanvas>}
      <MotionDemoTitle>Vintage field notes · জলচক্র</MotionDemoTitle>
    </AbsoluteFill>
  );
};
