import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {
  Apple,
  At,
  cameraAt,
  CinemaGrade,
  ContactShadow,
  Layer,
  makeCues,
  prog,
  RealisticTree,
  RiggedBunny,
  ScreenLayer,
  Stage,
  StepProgressBar,
  TallyCountGroup,
  TitleBadge,
  useBanglaFont,
  VolumetricCloud,
} from '../../kit25d';

/**
 * Starter Template: Kids Rigged-Character Story Math (1920×1080, 30 fps, 10s).
 * Pre-wired with RiggedBunny + TallyCountGroup + Apples + 2.5D Orchard.
 * Copy into `src/projects/<slug>/` and change `a`, `b`, and story props!
 */
const CUES = {show: 0.8, tally: 3.0, count: 5.0, answer: 7.6, end: 9.8};

export const KidsStoryMathTemplate: React.FC<{a?: number; b?: number}> = ({a = 3, b = 2}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);
  const total = a + b;

  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: -40, y: 15, zoom: 0.98, dolly: 0, roll: -0.5, focusZ: 0}},
    {frame: cue('tally'), cam: {x: 70, y: -10, dolly: 180, roll: 0.4}},
    {frame: cue('end'), cam: {x: 0, y: 10, dolly: 20, roll: 0}},
  ]);

  const sticksP = prog(frame, cue('tally'), 50) * total;
  const countP = prog(frame, cue('count'), 64) * total;
  const ansP = prog(frame, cue('answer'), 20);
  const activeStage = frame < cue('tally') ? 0 : frame < cue('count') ? 1 : frame < cue('answer') ? 2 : 3;

  return (
    <Stage background="linear-gradient(180deg, #1A73B8 0%, #52AEE0 52%, #C8ECFA 100%)" camera={camera}>
      <Layer z={1600}>
        <At x={-1100 + frame * 1.4} y={-780}>
          <VolumetricCloud opacity={0.86} scale={0.95} />
        </At>
      </Layer>

      <Layer z={260}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <RealisticTree scale={0.95} x={-720} y={270} />
          <RealisticTree flip scale={0.9} x={740} y={272} />
        </svg>
      </Layer>

      <Layer blur z={0}>
        <ContactShadow opacity={0.34} width={180} x={-350} y={272} />
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <path d="M-1900 264 Q0 248 1900 264 L1900 1000 L-1900 1000 Z" fill="#5BB358" />

          {/* Reusable Orchard Whiteboard with TallyCountGroup */}
          <g transform="translate(185, -15)">
            <rect fill="#8C5B36" height="390" rx="26" stroke="#54341C" strokeWidth="5" width="650" x="-325" y="-195" />
            <rect fill="#FDFCF7" height="358" rx="18" width="618" x="-309" y="-179" />
            <text fill="#1A6AC9" fontFamily="Arial, sans-serif" fontSize="82" fontWeight="700" textAnchor="middle" x="-185" y="-58">{a}</text>
            <text fill="#1A6AC9" fontFamily="Arial, sans-serif" fontSize="82" fontWeight="700" textAnchor="middle" x="-185" y="42">+ {b}</text>
            <line stroke="#1A6AC9" strokeLinecap="round" strokeWidth="9" x1="-260" x2="-105" y1="68" y2="68" />
            <text fill="#28A866" fontFamily="Arial, sans-serif" fontSize="92" fontWeight="700" opacity={ansP} textAnchor="middle" x="-185" y="154">{total}</text>

            <TallyCountGroup count={total} countProgress={countP} fontFamily={font} sticksProgress={sticksP} x={-20} y={-88} />

            {Array.from({length: total}, (_, i) => (
              <Apple key={i} opacity={prog(frame, cue('show') + i * 5, 14)} scale={0.82} x={-12 + i * 54} y={88} />
            ))}
          </g>

          <RiggedBunny frame={frame} pose={ansP > 0.2 ? 'celebrate' : frame > cue('tally') ? 'point' : 'wave'} x={-350} y={268} />
        </svg>
      </Layer>

      <ScreenLayer>
        <CinemaGrade grain={0.03} vignette={0.24} warmBloom={0.12} />
        <TitleBadge fontFamily={font} frame={frame} kicker="MUSE KIDS STORY TEMPLATE · ছোটদের গণিত" title={`টুকটুকের গল্পে যোগ (${a} + ${b} = ${total})`} />
        <StepProgressBar activeIndex={activeStage} fontFamily={font} frame={frame} highlightAll={ansP > 0.5} steps={['১. গল্পের আপেল', '২. দাগ টানি', '৩. গোল করে গুনি', '৪. সঠিক উত্তর']} />
      </ScreenLayer>
    </Stage>
  );
};
