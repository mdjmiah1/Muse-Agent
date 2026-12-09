import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  cameraAt,
  CinemaGrade,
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
 * Custom 2.5D Illustrated Geography Scene 1:
 * গোমুখ হিমবাহ (ভাগীরথী) + সতোপন্থ হিমবাহ (অলকনন্দা) → দেবপ্রয়াগ সঙ্গম = গঙ্গা!
 * Duration: 664 frames (22.14s @ 30fps), synced to VO 26.36s – 48.50s:
 * - 0.0s – 5.7s (0..171f): Zoom left onto Gomukh glacier cave -> Bhagirathi flows out
 * - 5.7s – 9.4s (171..282f): Pan right onto Satopanth glacier -> Alaknanda flows out
 * - 9.4s – 15.5s (282..465f): Center Devprayag confluence -> golden ripple burst -> Ganga flows down
 * - 15.5s – 22.1s (465..664f): Golden Exam Formula Bar highlight ("ভাগীরথী + অলকনন্দা = দেবপ্রয়াগ → গঙ্গা")
 */
export const DevprayagConfluence25D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const cam = cameraAt(frame, [
    {cam: {dolly: 55, roll: 0, x: -240, y: -90, zoom: 1.24}, frame: 0},
    {cam: {dolly: 55, roll: 0, x: -220, y: -70, zoom: 1.22}, frame: 150},
    {cam: {dolly: 55, roll: 0, x: 240, y: -85, zoom: 1.24}, frame: 192},
    {cam: {dolly: 55, roll: 0, x: 220, y: -65, zoom: 1.22}, frame: 272},
    {cam: {dolly: 25, roll: 0, x: 0, y: 15, zoom: 1.08}, frame: 315},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 475},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 664},
  ]);

  const bhagirathiP = prog(frame, 12, 115);
  const alaknandaP = prog(frame, 175, 95);
  const mergeP = prog(frame, 290, 32);
  const gangaP = prog(frame, 308, 105);
  const formulaP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - 465});
  const cFormula = interpolate(formulaP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const activeStage = frame < 171 ? 0 : frame < 285 ? 1 : frame < 465 ? 2 : 3;
  const rippleR = 24 + ((frame * 1.4) % 52);
  const rippleOp = mergeP * (1 - ((frame * 1.4) % 52) / 52) * 0.7;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <Sequence durationInFrames={16} from={18}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.26} />
      </Sequence>
      <Sequence durationInFrames={16} from={176}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.24} />
      </Sequence>
      <Sequence durationInFrames={16} from={294}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.34} />
      </Sequence>
      <Sequence durationInFrames={24} from={468}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.36} />
      </Sequence>

      <StudioBackdrop frame={frame} gridStyle="dots" theme="physics" />

      <Stage camera={cam}>
        {/* Far Himalayan Snow Peaks (Parallax Depth Layer z=320) */}
        <Layer z={320}>
          <svg
            height={1080}
            style={{left: -960, overflow: 'visible', position: 'absolute', top: -540}}
            viewBox="0 0 1920 1080"
            width={1920}
          >
            <defs>
              <linearGradient id="himPeak" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
                <stop offset="42%" stopColor="#38BDF8" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0C2444" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="midRidge" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#1E3A5F" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#08172B" stopOpacity="0.98" />
              </linearGradient>
            </defs>
            {/* Left Gangotri Massif */}
            <polygon fill="url(#himPeak)" points="60,520 340,145 640,520" />
            <polygon fill="#FFFFFF" opacity={0.82} points="340,145 270,240 335,222 390,255 412,235" />
            {/* Center High Peak */}
            <polygon fill="url(#himPeak)" opacity={0.65} points="620,520 960,120 1300,520" />
            <polygon fill="#FFFFFF" opacity={0.68} points="960,120 895,212 952,196 1015,222" />
            {/* Right Satopanth Massif */}
            <polygon fill="url(#himPeak)" points="1260,520 1570,150 1870,520" />
            <polygon fill="#FFFFFF" opacity={0.82} points="1570,150 1505,244 1568,225 1632,254" />
            {/* Mid Valley Ridges (extended horizontally for full edge-to-edge parallax coverage) */}
            <path d="M -450 560 Q 480 410 960 545 T 2370 550 L 2370 1350 L -450 1350 Z" fill="url(#midRidge)" />
          </svg>
        </Layer>

        {/* Main 2.5D River Confluence Layer (z=0) */}
        <Layer z={0}>
          <div style={{height: 1080, left: -960, position: 'absolute', top: -540, width: 1920}}>
            <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
              <defs>
                <filter id="riverGlow" height="140%" width="140%" x="-20%" y="-20%">
                  <feGaussianBlur result="b" stdDeviation="8" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Gomukh Ice Cave (Left Glacier Mouth) */}
              <g transform="translate(360 325)">
                <ellipse cx={0} cy={18} fill="#0EA5E9" opacity={0.28} rx={95} ry={46} />
                <path d="M -72 28 Q -62 -36 0 -42 Q 62 -36 72 28 Z" fill="#BAE6FD" stroke="#E0F2FE" strokeWidth={3} />
                <path d="M -38 28 Q -30 -16 0 -18 Q 30 -16 38 28 Z" fill="#082F49" />
              </g>

              {/* Satopanth Glacier Arch (Right Glacier Mouth) */}
              <g transform="translate(1560 325)">
                <ellipse cx={0} cy={18} fill="#2DD4BF" opacity={0.28} rx={95} ry={46} />
                <path d="M -72 28 Q -62 -36 0 -42 Q 62 -36 72 28 Z" fill="#CCFBF1" stroke="#F0FDFA" strokeWidth={3} />
                <path d="M -38 28 Q -30 -16 0 -18 Q 30 -16 38 28 Z" fill="#042F2E" />
              </g>

              {/* Bhagirathi River (Left → Center Devprayag) */}
              <g filter="url(#riverGlow)">
                <FlowCurve
                  color="#38BDF8"
                  ctrl={{x: 560, y: 545}}
                  from={{x: 360, y: 350}}
                  progress={bhagirathiP}
                  to={{x: 960, y: 565}}
                  width={18}
                />
                <FlowCurve
                  color="#E0F2FE"
                  ctrl={{x: 560, y: 545}}
                  from={{x: 360, y: 350}}
                  progress={bhagirathiP}
                  to={{x: 960, y: 565}}
                  width={5}
                />
              </g>
              {bhagirathiP > 0.2 ? (
                <FlowDots
                  active={bhagirathiP}
                  count={6}
                  ctrl={{x: 560, y: 545}}
                  fps={fps}
                  frame={frame}
                  from={{x: 360, y: 350}}
                  render={() => <circle fill="#FFFFFF" r={5.5} />}
                  to={{x: 960, y: 565}}
                  travelSeconds={1.7}
                />
              ) : null}

              {/* Alaknanda River (Right → Center Devprayag) */}
              <g filter="url(#riverGlow)">
                <FlowCurve
                  color="#2DD4BF"
                  ctrl={{x: 1360, y: 545}}
                  from={{x: 1560, y: 350}}
                  progress={alaknandaP}
                  to={{x: 960, y: 565}}
                  width={18}
                />
                <FlowCurve
                  color="#CCFBF1"
                  ctrl={{x: 1360, y: 545}}
                  from={{x: 1560, y: 350}}
                  progress={alaknandaP}
                  to={{x: 960, y: 565}}
                  width={5}
                />
              </g>
              {alaknandaP > 0.2 ? (
                <FlowDots
                  active={alaknandaP}
                  count={6}
                  ctrl={{x: 1360, y: 545}}
                  fps={fps}
                  frame={frame}
                  from={{x: 1560, y: 350}}
                  render={() => <circle fill="#FFFFFF" r={5.5} />}
                  to={{x: 960, y: 565}}
                  travelSeconds={1.7}
                />
              ) : null}

              {/* Combined Majestic Ganga River (Devprayag → South) */}
              {gangaP > 0.01 ? (
                <g filter="url(#riverGlow)">
                  <FlowCurve
                    color="#F6C94E"
                    ctrl={{x: 970, y: 740}}
                    from={{x: 960, y: 565}}
                    progress={gangaP}
                    to={{x: 960, y: 920}}
                    width={30}
                  />
                  <FlowCurve
                    color="#38BDF8"
                    ctrl={{x: 970, y: 740}}
                    from={{x: 960, y: 565}}
                    progress={gangaP}
                    to={{x: 960, y: 920}}
                    width={16}
                  />
                </g>
              ) : null}
              {gangaP > 0.2 ? (
                <FlowDots
                  active={gangaP}
                  count={5}
                  ctrl={{x: 970, y: 740}}
                  fps={fps}
                  frame={frame}
                  from={{x: 960, y: 565}}
                  render={() => <circle fill="#FEF08A" r={6.5} />}
                  to={{x: 960, y: 920}}
                  travelSeconds={1.4}
                />
              ) : null}

              {/* Devprayag Confluence Golden Burst Node */}
              {mergeP > 0.02 ? (
                <g transform="translate(960 565)">
                  <circle cx={0} cy={0} fill="none" opacity={rippleOp} r={rippleR} stroke="#F6C94E" strokeWidth={3.5} />
                  <circle cx={0} cy={0} fill="#F6C94E" opacity={0.28 * mergeP} r={34} />
                  <circle cx={0} cy={0} fill="#F6C94E" r={16 * mergeP} stroke="#FFFFFF" strokeWidth={4} />
                </g>
              ) : null}
            </svg>

            {/* Left Glacier & River Label: গোমুখ → ভাগীরথী */}
            <div
              style={{
                left: 170,
                opacity: prog(frame, 18, 18),
                position: 'absolute',
                top: 200,
              }}
            >
              <GlassCard accent="#38BDF8" borderRadius={20} focused padding="14px 26px">
                <div style={{color: '#7DD3FC', fontSize: 21}}>গঙ্গোত্রী হিমবাহ · গোমুখ গুহা</div>
                <div style={{color: '#FFFFFF', fontSize: 34, marginTop: 2}}>ভাগীরথী নদী</div>
              </GlassCard>
            </div>

            {/* Right Glacier & River Label: সতোপন্থ → অলকনন্দা */}
            <div
              style={{
                opacity: prog(frame, 178, 18),
                position: 'absolute',
                right: 170,
                top: 200,
              }}
            >
              <GlassCard accent="#2DD4BF" borderRadius={20} focused padding="14px 26px">
                <div style={{color: '#5EEAD4', fontSize: 21}}>সতোপন্থ হিমবাহ · উত্তরাখণ্ড</div>
                <div style={{color: '#FFFFFF', fontSize: 34, marginTop: 2}}>অলকনন্দা নদী</div>
              </GlassCard>
            </div>

            {/* Center Confluence Badge: দেবপ্রয়াগ → গঙ্গা */}
            {mergeP > 0.05 ? (
              <div
                style={{
                  left: '50%',
                  opacity: mergeP,
                  position: 'absolute',
                  top: 432,
                  transform: `translateX(-50%) scale(${0.86 + mergeP * 0.14})`,
                }}
              >
                <GlassCard
                  accent="#F6C94E"
                  borderRadius={24}
                  focused
                  padding="14px 36px"
                  style={{border: '2px solid #F6C94E', textAlign: 'center'}}
                >
                  <div style={{color: '#F6C94E', fontSize: 22}}>উত্তরাখণ্ডের পবিত্র সঙ্গমস্থল</div>
                  <div style={{color: '#FFFFFF', fontSize: 40, lineHeight: 1.2}}>দেবপ্রয়াগ → গঙ্গা</div>
                </GlassCard>
              </div>
            ) : null}
          </div>
        </Layer>

        {/* Fixed HUD */}
        <ScreenLayer>
          <TitleBadge
            fontFamily={font}
            frame={frame}
            hideAfterFrames={105}
            kicker="DeshExam Academy · ২.৫ডি হিমবাহ ও সঙ্গম"
            title="গোমুখ থেকে দেবপ্রয়াগ — গঙ্গার আসল জন্মকথা"
          />

          {/* Bottom Exam Golden Formula Card (rises at 15.5s when VO says "চোখ বন্ধ করে উত্তর দেবে — দেবপ্রয়াগ!") */}
          <div
            style={{
              bottom: 108,
              left: 200,
              opacity: cFormula,
              position: 'absolute',
              right: 200,
              transform: `translateY(${(1 - cFormula) * 28}px)`,
            }}
          >
            <GlassCard
              accent="#F6C94E"
              borderRadius={24}
              focused
              padding="22px 42px"
              sheenProgress={prog(frame, 475, 34)}
              style={{
                alignItems: 'center',
                border: '2px solid rgba(246, 201, 78, 0.72)',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  background: '#F6C94E',
                  borderRadius: 99,
                  color: '#071424',
                  fontSize: 22,
                  padding: '6px 22px',
                  whiteSpace: 'nowrap',
                }}
              >
                ✦ পরীক্ষার সোনালি সূত্র
              </span>
              <span style={{color: '#FFFFFF', fontSize: 34}}>
                ভাগীরথী (গোমুখ) + অলকনন্দা (সতোপন্থ) = <strong style={{color: '#F6C94E'}}>দেবপ্রয়াগ → গঙ্গা</strong>
              </span>
            </GlassCard>
          </div>

          <StepProgressBar
            activeIndex={activeStage}
            fontFamily={font}
            frame={frame}
            steps={['গোমুখ (ভাগীরথী)', 'সতোপন্থ (অলকনন্দা)', 'দেবপ্রয়াগ সঙ্গম', 'পরীক্ষার সূত্র']}
          />
          <CinemaGrade vignette={0.28} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
