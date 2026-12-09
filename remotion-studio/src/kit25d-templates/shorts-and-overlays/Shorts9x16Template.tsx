import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  Callout,
  cameraAt,
  CinemaGrade,
  ContactShadow,
  enterStyle,
  GlidingBirds,
  Layer,
  makeCues,
  prog,
  RealisticTree,
  RiggedBunny,
  ScreenLayer,
  Stage,
  SvgLit,
  useBanglaFont,
  VolumetricCloud,
  window01,
} from '../../kit25d';

/**
 * Starter Template: 9:16 Vertical Shorts / Reels (1080×1920, 30 fps).
 * Respects YouTube Shorts & Instagram Reels UI safe zones:
 * - Top 150 px clear (status bar)
 * - Bottom 360 px clear (channel handle, caption, audio pill)
 * - Right 120 px clear (like / comment / share rail)
 */
const CUES = {hook: 0.3, push: 2.8, point: 3.6, end: 9.8};

export const Shorts9x16Template: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: 0, y: -40, zoom: 1.0, dolly: 0, roll: -0.6, focusZ: 0}},
    {frame: cue('push'), cam: {x: 0, y: -20, dolly: 70, roll: 0.3}},
    {frame: cue('push') + 48, cam: {x: 20, y: 120, dolly: 260, roll: -0.5}},
    {frame: cue('end'), cam: {x: 0, y: 40, dolly: 90, roll: 0}},
  ]);

  const wind = frame * 1.3;

  return (
    <Stage background="linear-gradient(180deg, #155E99 0%, #3E98CF 46%, #BEE5F5 78%, #EBF6F8 100%)" camera={camera}>
      {/* Far plane (z = 1600): Sun, drifting clouds & hills */}
      <Layer z={1600}>
        <At x={-620 + wind} y={-1150}>
          <VolumetricCloud opacity={0.85} scale={0.95} />
        </At>
        <At x={-520} y={-1320}>
          <div style={{background: 'radial-gradient(circle, rgba(255,250,214,.92) 0%, rgba(255,224,122,.36) 36%, transparent 72%)', borderRadius: '50%', height: 680, width: 680}} />
        </At>
        <At x={-520} y={-1320}>
          <div style={{background: 'radial-gradient(circle at 36% 34%, #FFFDF0, #FFE07A 60%, #F0B232)', borderRadius: '50%', height: 185, width: 185}} />
        </At>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <defs>
            <SvgLit base="#6C98B8" id="sh916-far" strength={0.55} />
          </defs>
          <path d="M-1800 320 L-900 -140 L-120 180 L760 -190 L1800 220 L1800 1800 L-1800 1800 Z" fill="url(#sh916-far)" />
        </svg>
      </Layer>

      {/* Support plane (z = 260): Trees & birds */}
      <Layer z={260}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <GlidingBirds count={3} frame={frame} startX={-580} y={-460} />
          <RealisticTree scale={0.95} x={-380} y={295} />
          <RealisticTree flip scale={0.9} x={390} y={300} />
        </svg>
      </Layer>

      {/* Hero Subject plane (z = 0): Full-width ground & hero character/diagram */}
      <Layer blur z={0}>
        <ContactShadow opacity={0.34} width={220} x={0} y={308} />
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <path d="M-1200 296 Q0 278 1200 296 L1200 1400 L-1200 1400 Z" fill="#4E9E56" />
          <path d="M-1200 296 Q0 278 1200 296" fill="none" opacity="0.65" stroke="#A6EA96" strokeWidth="4" />
          <RiggedBunny frame={frame} pose={frame < cue('push') ? 'wave' : 'celebrate'} scale={1.15} x={0} y={304} />
        </svg>
      </Layer>

      {/* Auto-clamped Callout (stays safely inside 9:16 margins) */}
      <Callout anchor={{x: 0, y: 120, z: 0}} color="#F6C94E" dx={-140} dy={-220} fontFamily={font} fontSize={30} progress={window01(frame, cue('point'), cue('end') - 10, 18, 14)}>
        ৯:১৬ শর্টস — মূল শিক্ষণ পয়েন্ট এখানে
      </Callout>

      {/* Screen-space Vertical Safe-Zone HUD */}
      <ScreenLayer>
        <CinemaGrade grain={0.035} vignette={0.28} warmBloom={0.12} />

        {/* Top Header placed safely below 150 px */}
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'rgba(10, 30, 52, 0.78)',
            border: '1.5px solid rgba(255,255,255,0.22)',
            borderRadius: 22,
            left: 54,
            padding: '18px 28px',
            position: 'absolute',
            right: 128,
            top: 165,
            ...enterStyle(frame, 4),
          }}
        >
          <div style={{color: '#F6C94E', fontFamily: font, fontSize: 24}}>MUSE 9:16 SHORTS TEMPLATE</div>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 44, lineHeight: 1.25, marginTop: 4}}>
            ৬০ সেকেন্ডে দারুণ বিজ্ঞান / গণিত
          </div>
        </div>

        {/* Bottom Caption Pill placed safely above 360 px Shorts UI zone */}
        <div
          style={{
            backdropFilter: 'blur(12px)',
            background: 'rgba(10, 30, 52, 0.86)',
            border: '1.5px solid #5CE1FF',
            borderRadius: 20,
            bottom: 375,
            color: '#FFFFFF',
            fontFamily: font,
            fontSize: 30,
            left: 54,
            opacity: prog(frame, 12, 18),
            padding: '16px 26px',
            position: 'absolute',
            right: 128,
            textAlign: 'center',
          }}
        >
          সাবটাইটেল ও মূল সারাংশ এখানে (Shorts UI থেকে নিরাপদ)
        </div>
      </ScreenLayer>
    </Stage>
  );
};
