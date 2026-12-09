import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  ContactShadow,
  GlidingBirds,
  Layer,
  makeCues,
  PineTree,
  prog,
  ScreenLayer,
  SmallHouse,
  Stage,
  StepProgressBar,
  SvgLit,
  TitleBadge,
  useBanglaFont,
  VolumetricCloud,
  window01,
} from '../../kit25d';

/**
 * Starter Template: 16:9 Outdoor 2.5D Science Explainer (1920×1080, 30 fps).
 * Copy this file into `src/projects/<slug>/` and replace the Hero diagram + CUES.
 */
const CUES = {intro: 0.3, focus: 3.2, reveal: 4.5, end: 9.8};

export const Science25D16x9Template: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: -40, y: 15, zoom: 1, dolly: 0, roll: -0.7, focusZ: 0}},
    {frame: cue('focus'), cam: {x: 0, y: 15, dolly: 80, roll: 0.3}},
    {frame: cue('focus') + 48, cam: {x: 40, y: -35, dolly: 320, roll: -0.5}},
    {frame: cue('end'), cam: {x: 0, y: 10, dolly: 40, roll: 0}},
  ]);

  const activeStage = frame < cue('focus') ? 0 : frame < cue('reveal') ? 1 : 2;

  return (
    <Stage background="linear-gradient(180deg, #16619C 0%, #3E96CC 48%, #B8E3F4 80%, #E7F5F7 100%)" camera={camera}>
      <Layer z={1600}>
        <At x={-1100 + frame * 1.4} y={-780}>
          <VolumetricCloud opacity={0.82} scale={0.95} />
        </At>
        <At x={-960} y={-840}>
          <div style={{background: 'radial-gradient(circle at 36% 34%, #FFFDF0, #FFE07A 60%, #F0B232)', borderRadius: '50%', height: 200, width: 200}} />
        </At>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base="#6C98B8" id="sc169-far" strength={0.6} />
          </defs>
          <path d="M-3000 300 L-1900 -180 L-800 120 L400 -220 L1600 90 L3000 -120 L3000 1600 L-3000 1600 Z" fill="url(#sc169-far)" />
        </svg>
      </Layer>

      <Layer z={260}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <GlidingBirds frame={frame} startX={-920} y={-340} />
          <PineTree scale={1.1} x={-640} y={265} />
          <SmallHouse scale={0.95} x={-520} y={268} />
          <PineTree scale={1.0} x={560} y={265} />
        </svg>
      </Layer>

      <Layer blur z={0}>
        <ContactShadow opacity={0.35} width={420} x={0} y={272} />
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <path d="M-1900 264 Q0 248 1900 264 L1900 1000 L-1900 1000 Z" fill="#4E9C56" />
          {/* Replace this placeholder hero card with your topic's 2.5D vector diagram */}
          <rect fill="#0F2D42" height="260" opacity={prog(frame, 6, 20)} rx="28" stroke="#5CE1FF" strokeWidth="4" width="440" x="-220" y="-40" />
          <text fill="#FFFFFF" fontFamily={font} fontSize="34" textAnchor="middle" x="0" y="96">Hero 2.5D ডায়াগ্রাম এলাকা</text>
        </svg>
      </Layer>

      <Callout anchor={{x: 0, y: -40, z: 0}} color="#F6C94E" dx={180} dy={-110} fontFamily={font} progress={window01(frame, cue('reveal'), cue('end') - 12, 18, 14)}>
        ক্যামেরা-অ্যাঙ্করড কলআউট (অটো-ক্ল্যাম্পড)
      </Callout>

      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.28} warmBloom={0.12} />
        <TitleBadge fontFamily={font} frame={frame} kicker="MUSE 2.5D TEMPLATE · বিজ্ঞান" title="১৬:৯ বিজ্ঞান ব্যাখ্যা টেমপ্লেট" />
        <StepProgressBar activeIndex={activeStage} fontFamily={font} frame={frame} steps={['১. ভূমিকা', '২. মূল প্রক্রিয়া', '৩. সারাংশ']} />
      </ScreenLayer>
    </Stage>
  );
};
