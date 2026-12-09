import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  cameraAt,
  CinemaGrade,
  DocumentaryLowerThird,
  FlowCurve,
  FlowDots,
  GlassCard,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../../kit25d';

/**
 * Custom 2.5D Illustrated Geography Scene 3:
 * ফরাক্কা ব্যারেজে গঙ্গার বিভাজন → ভাগীরথী-হুগলি (কলকাতা) বনাম পদ্মা (বাংলাদেশ) → সুন্দরবন বদ্বীপ!
 * Duration: 398 frames (13.28s @ 30fps), synced to VO 80.50s – 93.78s:
 * - 0.0s – 2.5s (0..75f): Main Ganga arrives at Farakka Barrage (Murshidabad) & splits
 * - 2.5s – 8.0s (75..240f): Left fork glows -> Bhagirathi-Hooghly -> Kolkata -> Bay of Bengal
 * - 8.0s – 13.3s (240..398f): Right fork glows -> Padma (Bangladesh) -> Sundarbans World's Largest Delta
 */
export const FarakkaDelta25D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const cam = cameraAt(frame, [
    {cam: {dolly: 45, roll: 0, x: 0, y: -115, zoom: 1.18}, frame: 0},
    {cam: {dolly: 45, roll: 0, x: 0, y: -95, zoom: 1.16}, frame: 65},
    {cam: {dolly: 35, roll: 0, x: -165, y: 45, zoom: 1.12}, frame: 105},
    {cam: {dolly: 35, roll: 0, x: -155, y: 55, zoom: 1.12}, frame: 220},
    {cam: {dolly: 35, roll: 0, x: 165, y: 55, zoom: 1.12}, frame: 260},
    {cam: {dolly: 0, roll: 0, x: 0, y: 20, zoom: 0.98}, frame: 355},
    {cam: {dolly: 0, roll: 0, x: 0, y: 20, zoom: 0.98}, frame: 398},
  ]);

  const topRiverP = prog(frame, 4, 48);
  const hooghlyP = prog(frame, 74, 115);
  const padmaP = prog(frame, 232, 100);
  const deltaP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - 305});
  const cDelta = interpolate(deltaP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const activeStage = frame < 75 ? 0 : frame < 235 ? 1 : 2;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <Sequence durationInFrames={16} from={68}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.28} />
      </Sequence>
      <Sequence durationInFrames={16} from={230}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.28} />
      </Sequence>
      <Sequence durationInFrames={24} from={310}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.34} />
      </Sequence>

      <StudioBackdrop frame={frame} gridStyle="dots" theme="biology" />

      <Stage camera={cam}>
        <Layer z={0}>
          <div style={{height: 1080, left: -960, position: 'absolute', top: -540, width: 1920}}>
            <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
              <defs>
                <linearGradient id="baySea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#082F49" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              {/* Bay of Bengal Horizon at Bottom */}
              <path d="M 0 790 Q 480 740 960 775 T 1920 780 L 1920 1080 L 0 1080 Z" fill="url(#baySea)" />

              {/* Incoming Main Ganga → Farakka Barrage */}
              <FlowCurve
                color="#38BDF8"
                ctrl={{x: 940, y: 215}}
                from={{x: 960, y: 110}}
                progress={topRiverP}
                to={{x: 960, y: 345}}
                width={26}
              />
              {topRiverP > 0.2 ? (
                <FlowDots
                  active={topRiverP}
                  count={4}
                  ctrl={{x: 940, y: 215}}
                  fps={fps}
                  frame={frame}
                  from={{x: 960, y: 110}}
                  render={() => <circle fill="#E0F2FE" r={5.5} />}
                  to={{x: 960, y: 345}}
                  travelSeconds={1.2}
                />
              ) : null}

              {/* Left Branch: Bhagirathi–Hooghly → Kolkata → Bay of Bengal */}
              <FlowCurve
                color="#38BDF8"
                ctrl={{x: 620, y: 520}}
                from={{x: 945, y: 355}}
                progress={hooghlyP}
                to={{x: 560, y: 830}}
                width={18}
              />
              {hooghlyP > 0.2 ? (
                <FlowDots
                  active={hooghlyP}
                  count={6}
                  ctrl={{x: 620, y: 520}}
                  fps={fps}
                  frame={frame}
                  from={{x: 945, y: 355}}
                  render={() => <circle fill="#FFFFFF" r={5} />}
                  to={{x: 560, y: 830}}
                  travelSeconds={1.7}
                />
              ) : null}

              {/* Right Main Branch: Padma (Bangladesh) → Sundarbans Delta */}
              <FlowCurve
                color="#34D399"
                ctrl={{x: 1320, y: 500}}
                from={{x: 975, y: 355}}
                progress={padmaP}
                to={{x: 1350, y: 790}}
                width={24}
              />
              {padmaP > 0.2 ? (
                <FlowDots
                  active={padmaP}
                  count={6}
                  ctrl={{x: 1320, y: 500}}
                  fps={fps}
                  frame={frame}
                  from={{x: 975, y: 355}}
                  render={() => <circle fill="#FEF08A" r={5.5} />}
                  to={{x: 1350, y: 790}}
                  travelSeconds={1.6}
                />
              ) : null}

              {/* Sundarbans Lush Green Delta Channels & Islands */}
              {cDelta > 0.05 ? (
                <g opacity={cDelta}>
                  <ellipse cx={960} cy={795} fill="#065F46" opacity={0.78} rx={470} ry={78} stroke="#34D399" strokeWidth={2.5} />
                  <path d="M 1350 760 Q 1180 795 1040 845" fill="none" stroke="#34D399" strokeWidth={6} />
                  <path d="M 1350 760 Q 1290 810 1230 855" fill="none" stroke="#34D399" strokeWidth={6} />
                  <path d="M 560 770 Q 700 810 790 855" fill="none" stroke="#38BDF8" strokeWidth={6} />
                </g>
              ) : null}

              {/* Illustrated 2.5D Farakka Barrage Structure */}
              <g transform="translate(960 350)">
                <rect fill="#1E293B" height={34} rx={8} stroke="#F6C94E" strokeWidth={2.5} width={164} x={-82} y={-17} />
                {[-56, -28, 0, 28, 56].map((gx) => (
                  <rect fill="#38BDF8" height={20} key={gx} rx={3} width={14} x={gx - 7} y={-10} />
                ))}
              </g>
            </svg>

            {/* Farakka Label */}
            <div style={{left: 1068, opacity: prog(frame, 18, 16), position: 'absolute', top: 300}}>
              <GlassCard accent="#F6C94E" borderRadius={18} focused padding="12px 24px">
                <div style={{color: '#F6C94E', fontSize: 19}}>মুর্শিদাবাদ, পশ্চিমবঙ্গ</div>
                <div style={{color: '#FFFFFF', fontSize: 30}}>ফরাক্কা ব্যারেজ (বিভাজন)</div>
              </GlassCard>
            </div>

            {/* Left Branch Label: Bhagirathi-Hooghly & Kolkata */}
            <div style={{left: 165, opacity: prog(frame, 88, 18), position: 'absolute', top: 515}}>
              <GlassCard accent="#38BDF8" borderRadius={20} focused padding="16px 26px">
                <div style={{color: '#7DD3FC', fontSize: 20}}>পশ্চিমবঙ্গ শাখা</div>
                <div style={{color: '#FFFFFF', fontSize: 32}}>ভাগীরথী–হুগলি নদী</div>
                <div style={{color: '#CFE5FA', fontSize: 21, marginTop: 4}}>কলকাতা হয়ে বঙ্গোপসাগরে</div>
              </GlassCard>
            </div>

            {/* Right Branch Label: Padma (Bangladesh) */}
            <div style={{opacity: prog(frame, 240, 18), position: 'absolute', right: 155, top: 495}}>
              <GlassCard accent="#34D399" borderRadius={20} focused padding="16px 26px">
                <div style={{color: '#6EE7B7', fontSize: 20}}>মূল ধারা · বাংলাদেশ</div>
                <div style={{color: '#FFFFFF', fontSize: 32}}>পদ্মা নদী</div>
                <div style={{color: '#D1FAE5', fontSize: 21, marginTop: 4}}>বিশ্বের বৃহত্তম বদ্বীপ গঠন</div>
              </GlassCard>
            </div>

            {/* Sundarbans Delta Hero Badge */}
            {cDelta > 0.05 ? (
              <div
                style={{
                  left: '50%',
                  opacity: cDelta,
                  position: 'absolute',
                  top: 745,
                  transform: `translateX(-50%) scale(${0.88 + cDelta * 0.12})`,
                }}
              >
                <GlassCard
                  accent="#34D399"
                  borderRadius={22}
                  focused
                  padding="14px 38px"
                  style={{border: '2px solid #34D399', textAlign: 'center'}}
                >
                  <div style={{color: '#FFFFFF', fontSize: 34}}>সুন্দরবন বদ্বীপ (বিশ্বের বৃহত্তম বদ্বীপ)</div>
                  <div style={{color: '#A7F3D0', fontSize: 21, marginTop: 2}}>বঙ্গোপসাগর · মোহনা</div>
                </GlassCard>
              </div>
            ) : null}
          </div>
        </Layer>

        <ScreenLayer>
          <TitleBadge
            fontFamily={font}
            frame={frame}
            hideAfterFrames={90}
            kicker="DeshExam Academy · ২.৫ডি বদ্বীপ ও বিভাজন"
            title="ফরাক্কা থেকে সুন্দরবন — গঙ্গার দুটি ধারা"
          />
          <StepProgressBar
            activeIndex={activeStage}
            fontFamily={font}
            frame={frame}
            steps={['ফরাক্কা বিভাজন', 'ভাগীরথী-হুগলি (কলকাতা)', 'পদ্মা ও সুন্দরবন বদ্বীপ']}
          />

          {/* Photorealistic 8K Sundarbans Cut-In for Finale Beat (240..398f | 88.5s–93.8s) */}
          {frame >= 242 ? (
            <AbsoluteFill
              style={{
                opacity: interpolate(frame, [242, 256, 386, 398], [0, 1, 1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <Img
                src={staticFile('projects/ganga-ep01/sundarbans_bay.jpg')}
                style={{
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(frame, [242, 398], [1.02, 1.14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
                  width: '100%',
                }}
              />
              <AbsoluteFill
                style={{
                  background:
                    'linear-gradient(180deg, rgba(4,12,24,0.3) 0%, rgba(4,12,24,0.12) 45%, rgba(4,12,24,0.88) 100%)',
                }}
              />
              <DocumentaryLowerThird
                accent="#34D399"
                bottom={92}
                eyebrow="মূল ধারা ‘পদ্মা’ (বাংলাদেশ) · বঙ্গোপসাগর মোহনা"
                eyebrowColor="#6EE7B7"
                fontFamily={font}
                fps={fps}
                frame={frame}
                highlightText="বিশ্বের বৃহত্তম বদ্বীপ"
                left={88}
                startFrame={254}
                title="সুন্দরবন —"
                titleSize={64}
              />
            </AbsoluteFill>
          ) : null}

          <CinemaGrade vignette={0.26} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
