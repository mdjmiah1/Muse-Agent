import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  Callout,
  cameraAt,
  CinemaGrade,
  GlassCard,
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';

/**
 * Starter Template: 2.5D Annotated Diagram with Camera Spotlight Zoom (1920×1080, 30 fps, 12s).
 * Demonstrates smooth camera focus across labeled diagram zones with auto-clamped <Callout />
 * badges. Swap the central SVG for any Biology (cell/flower/eye), Physics, or Geography diagram.
 */
const CUES = {overview: 0.2, part1: 1.6, part2: 4.3, part3: 7.0, part4: 9.4, end: 11.8};

export const DiagramLabelCalloutTemplate: React.FC<{
  kicker?: string;
  title?: string;
}> = ({
  kicker = 'MUSE DIAGRAM CALLOUT TEMPLATE · 2.5D চিহ্নিত চিত্র',
  title = 'পৃথিবীর অভ্যন্তরীণ স্তরসমূহ',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const cam = cameraAt(frame, [
    {cam: {x: 0, y: 0, zoom: 0.96}, frame: 0},
    {cam: {x: -110, y: -90, zoom: 1.18}, frame: cue('part1')},
    {cam: {x: 115, y: -55, zoom: 1.22}, frame: cue('part2')},
    {cam: {x: -70, y: 40, zoom: 1.28}, frame: cue('part3')},
    {cam: {x: 0, y: 20, zoom: 1.32}, frame: cue('part4')},
    {cam: {x: 0, y: 0, zoom: 1.0}, frame: cue('end')},
  ]);

  const activeIdx =
    frame < cue('part2') ? 0 : frame < cue('part3') ? 1 : frame < cue('part4') ? 2 : 3;

  const summaries = [
    'ভূত্বক (Crust): সবচেয়ে বাইরের পাতলা কঠিন স্তর, যেখানে মহাদেশ ও মহাসাগর অবস্থিত।',
    'ম্যান্টল (Mantle): ভূত্বকের নিচে প্রায় ২,৯০০ কিমি পুরু উত্তপ্ত সিলিকেট শিলাস্তর।',
    'বহিঃকেন্দ্রমণ্ডল (Outer Core): তরল লোহা ও নিকেলের স্তর, যা পৃথিবীর চৌম্বকক্ষেত্র তৈরি করে।',
    'অন্তঃকেন্দ্রমণ্ডল (Inner Core): প্রচণ্ড চাপে কঠিন লোহা ও নিকেলের অতি-উত্তপ্ত কেন্দ্র।',
  ];

  const c1 = prog(frame, cue('part1'), 18);
  const c2 = prog(frame, cue('part2'), 18);
  const c3 = prog(frame, cue('part3'), 18);
  const c4 = prog(frame, cue('part4'), 18);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="none" theme="cosmos" />
      <Stage camera={cam}>
        {/* Starfield Far Backdrop (centered on Layer world origin) */}
        <Layer z={380}>
          <svg height={1080} style={{left: -960, position: 'absolute', top: -540}} width={1920}>
            {[
              [220, 180], [410, 260], [1560, 210], [1720, 360], [280, 820],
              [1620, 790], [840, 140], [1160, 170], [1400, 880], [520, 880],
            ].map(([cx, cy], i) => (
              <circle cx={cx} cy={cy} fill="#CFE6FF" key={i} opacity={0.35 + (i % 3) * 0.2} r={2.2 + (i % 2)} />
            ))}
          </svg>
        </Layer>

        {/* Central 2.5D Earth Cross-Section Diagram (centered on Layer world origin) */}
        <Layer z={0}>
          <svg height={1080} style={{left: -960, position: 'absolute', top: -540}} viewBox="0 0 1920 1080" width={1920}>
            <defs>
              <radialGradient cx="38%" cy="34%" id="earth-crust" r="68%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="68%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#0F2958" />
              </radialGradient>
              <radialGradient cx="42%" cy="38%" id="earth-mantle" r="65%">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="65%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </radialGradient>
              <radialGradient cx="44%" cy="40%" id="earth-outer" r="65%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="70%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </radialGradient>
              <radialGradient cx="42%" cy="38%" id="earth-inner" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </radialGradient>
            </defs>

            {/* Atmospheric Halo */}
            <circle cx={960} cy={520} fill="#38BDF8" opacity={0.14} r={355} />
            {/* Crust (Outer Shell) */}
            <circle cx={960} cy={520} fill="url(#earth-crust)" r={315} stroke="#93C5FD" strokeWidth={5} />
            {/* Subtle Continent Shapes on left hemisphere */}
            <path
              d="M710,410 Q760,340 830,360 Q855,420 810,480 Q750,510 700,470 Z"
              fill="#22C55E"
              opacity={0.78}
            />
            <path
              d="M740,565 Q800,545 835,610 Q815,690 755,680 Q715,630 740,565 Z"
              fill="#16A34A"
              opacity={0.74}
            />
            {/* Cutaway Wedge exposing Mantle, Outer Core, Inner Core */}
            <circle cx={960} cy={520} fill="url(#earth-mantle)" r={282} />
            <circle cx={960} cy={520} fill="url(#earth-outer)" r={175} />
            <circle cx={960} cy={520} fill="url(#earth-inner)" r={84} />
            {/* Ring Dividers */}
            <circle cx={960} cy={520} fill="none" opacity={0.5} r={282} stroke="#FED7AA" strokeDasharray="6 6" strokeWidth={2} />
            <circle cx={960} cy={520} fill="none" opacity={0.6} r={175} stroke="#FEF08A" strokeWidth={2} />
          </svg>
        </Layer>

        {/* Auto-Clamped Callout Labels */}
        <Callout
          anchor={{x: -265, y: -190, z: 0}}
          color="#60A5FA"
          dx={-240}
          dy={-90}
          fontFamily={font}
          progress={c1}
        >
          ভূত্বক (Crust) — কঠিন বাইরের স্তর
        </Callout>
        <Callout
          anchor={{x: 215, y: -115, z: 0}}
          color="#FB923C"
          dx={230}
          dy={-100}
          fontFamily={font}
          progress={c2}
        >
          ম্যান্টল (Mantle) — উত্তপ্ত শিলাস্তর
        </Callout>
        <Callout
          anchor={{x: -135, y: 75, z: 0}}
          color="#FACC15"
          dx={-260}
          dy={95}
          fontFamily={font}
          progress={c3}
        >
          বহিঃকেন্দ্রমণ্ডল — তরল লোহা ও নিকেল
        </Callout>
        <Callout
          anchor={{x: 38, y: 48, z: 0}}
          color="#FEF08A"
          dx={255}
          dy={110}
          fontFamily={font}
          progress={c4}
        >
          অন্তঃকেন্দ্রমণ্ডল — কঠিন কেন্দ্র (~৫৫০০°C)
        </Callout>

        <ScreenLayer>
          <TitleBadge fontFamily={font} frame={frame} hideAfterFrames={105} kicker={kicker} title={title} />

          {/* Bottom Explanation Pill */}
          <GlassCard
            accent="#60A5FA"
            borderRadius={20}
            padding="20px 34px"
            style={{
              bottom: 106,
              color: '#FFFFFF',
              fontSize: 28,
              left: 200,
              lineHeight: 1.38,
              position: 'absolute',
              right: 200,
              textAlign: 'center',
            }}
          >
            {summaries[activeIdx]}
          </GlassCard>

          <StepProgressBar
            activeIndex={activeIdx}
            fontFamily={font}
            frame={frame}
            steps={['ভূত্বক', 'ম্যান্টল', 'বহিঃকেন্দ্রমণ্ডল', 'অন্তঃকেন্দ্রমণ্ডল']}
          />
          <CinemaGrade vignette={0.3} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
