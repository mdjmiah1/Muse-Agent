import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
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

type TributaryDef = {
  name: string;
  sub: string;
  startX: number;
  joinX: number;
  revealFrame: number;
  accent: string;
  highlight?: boolean;
};

// Exact VO sync inside Scene 4 (93.78s – 123.28s = 885 frames @ 30fps):
// - 0..186f (0–6.2s): Intro + main Ganga river draws West → East
// - 186..376f (6.2–12.5s): 6 Left-Bank tributaries flow in one by one as named!
// - 376..533f (12.5–17.8s): Zoom-IN on Koshi ("বিহারের দুঃখ")!
// - 533..780f (17.8–26.0s): Right-Bank Yamuna (longest!) & Son flow in!
// - 780..885f (26.0–29.5s): Damodar joins Hooghly + wide full river overview!
const LEFT_BANK: TributaryDef[] = [
  {accent: '#38BDF8', joinX: 430, name: 'রামগঙ্গা', revealFrame: 204, startX: 350, sub: 'উত্তরাখণ্ড'},
  {accent: '#38BDF8', joinX: 640, name: 'গোমতী', revealFrame: 232, startX: 575, sub: 'লখনউ'},
  {accent: '#38BDF8', joinX: 860, name: 'ঘর্ঘরা', revealFrame: 260, startX: 805, sub: 'নেপাল–ইউপি'},
  {accent: '#38BDF8', joinX: 1090, name: 'গণ্ডক', revealFrame: 288, startX: 1045, sub: 'বিহার'},
  {accent: '#FB7185', highlight: true, joinX: 1320, name: 'কোশী নদী', revealFrame: 316, startX: 1295, sub: 'বিহারের দুঃখ!'},
  {accent: '#38BDF8', joinX: 1550, name: 'মহানন্দা', revealFrame: 346, startX: 1540, sub: 'দার্জিলিং–পশ্চিমবঙ্গ'},
];

const RIGHT_BANK: TributaryDef[] = [
  {accent: '#F6C94E', highlight: true, joinX: 730, name: 'যমুনা নদী', revealFrame: 565, startX: 250, sub: 'দীর্ঘতম উপনদী (প্রয়াগরাজ)'},
  {accent: '#F59E0B', joinX: 1120, name: 'শোন নদী', revealFrame: 695, startX: 980, sub: 'দক্ষিণ তীর (পাটনা)'},
  {accent: '#34D399', joinX: 1620, name: 'দামোদর নদী', revealFrame: 785, startX: 1475, sub: 'হুগলির ডান তীরে'},
];

/**
 * Custom 2.5D Illustrated Geography Scene 4:
 * প্রবাহমান গঙ্গা নদীর ডায়াগ্রামে বাম তীর ও ডান তীরের সব উপনদী — প্রতিটি নদীর নামে লাইভ হাইলাইট!
 */
export const GangaTributariesRiver25D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const cam = cameraAt(frame, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 0},
    {cam: {dolly: 15, roll: 0, x: 0, y: -55, zoom: 1.04}, frame: 205},
    {cam: {dolly: 15, roll: 0, x: 40, y: -55, zoom: 1.04}, frame: 365},
    // Dramatic Zoom-IN onto Koshi River ("বিহারের দুঃখ")!
    {cam: {dolly: 60, roll: 0, x: 265, y: -95, zoom: 1.32}, frame: 405},
    {cam: {dolly: 60, roll: 0, x: 265, y: -95, zoom: 1.32}, frame: 515},
    // Shift down to Right Bank (Yamuna & Son)
    {cam: {dolly: 25, roll: 0, x: -75, y: 75, zoom: 1.08}, frame: 560},
    {cam: {dolly: 25, roll: 0, x: 85, y: 75, zoom: 1.08}, frame: 755},
    // Pull out for full Ganga River System Overview
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 0.98}, frame: 825},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 0.98}, frame: 885},
  ]);

  const spineP = prog(frame, 18, 120);
  const isKoshiFocus = frame >= 380 && frame <= 530;
  const activeStage = frame < 195 ? 0 : frame < 380 ? 1 : frame < 535 ? 2 : 3;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {/* Synced SFX for every tributary name */}
      {LEFT_BANK.map((t, i) => (
        <Sequence durationInFrames={8} from={t.revealFrame} key={`l-sfx-${t.name}`}>
          <Audio playbackRate={0.95 + i * 0.05} src={staticFile('sfx/pop_soft.wav')} volume={0.34} />
        </Sequence>
      ))}
      <Sequence durationInFrames={16} from={382}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.3} />
      </Sequence>
      {RIGHT_BANK.map((t) => (
        <Sequence durationInFrames={14} from={t.revealFrame} key={`r-sfx-${t.name}`}>
          <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.3} />
        </Sequence>
      ))}

      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="cosmos" />

      <Stage camera={cam}>
        <Layer z={0}>
          <div style={{height: 1080, left: -960, position: 'absolute', top: -540, width: 1920}}>
            {/* Bank Direction Badges */}
            <div
              style={{
                background: 'rgba(56, 189, 248, 0.16)',
                border: '1.5px solid rgba(56, 189, 248, 0.55)',
                borderRadius: 99,
                color: '#7DD3FC',
                fontSize: 22,
                left: 88,
                padding: '6px 22px',
                position: 'absolute',
                top: 124,
              }}
            >
              ↑ বাম তীরের উপনদী (হিমালয় দিক)
            </div>
            <div
              style={{
                background: 'rgba(246, 201, 78, 0.16)',
                border: '1.5px solid rgba(246, 201, 78, 0.55)',
                borderRadius: 99,
                color: '#FDE68A',
                fontSize: 22,
                left: 88,
                padding: '6px 22px',
                position: 'absolute',
                top: 842,
              }}
            >
              ↓ ডান তীরের উপনদী (দক্ষিণ দিক)
            </div>

            <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
              {/* Main Ganga River Spine (West → East) */}
              <FlowCurve
                color="#0EA5E9"
                ctrl={{x: 960, y: 505}}
                from={{x: 130, y: 530}}
                progress={spineP}
                to={{x: 1790, y: 550}}
                width={26}
              />
              <FlowCurve
                color="#E0F2FE"
                ctrl={{x: 960, y: 505}}
                from={{x: 130, y: 530}}
                progress={spineP}
                to={{x: 1790, y: 550}}
                width={6}
              />
              {spineP > 0.2 ? (
                <FlowDots
                  active={spineP}
                  count={9}
                  ctrl={{x: 960, y: 505}}
                  fps={fps}
                  frame={frame}
                  from={{x: 130, y: 530}}
                  render={() => <circle fill="#FFFFFF" r={5.5} />}
                  to={{x: 1790, y: 550}}
                  travelSeconds={2.4}
                />
              ) : null}

              {/* 6 Left-Bank Tributaries Flowing Down into Ganga */}
              {LEFT_BANK.map((t) => {
                const p = prog(frame, t.revealFrame, 24);
                const isKoshiAlert = t.highlight && isKoshiFocus;
                return (
                  <g key={t.name} opacity={isKoshiFocus && !t.highlight ? 0.35 : 1}>
                    <FlowCurve
                      color={isKoshiAlert ? '#F43F5E' : t.accent}
                      ctrl={{x: (t.startX + t.joinX) / 2 + 24, y: 405}}
                      from={{x: t.startX, y: 295}}
                      progress={p}
                      to={{x: t.joinX, y: 525}}
                      width={isKoshiAlert ? 13 : 8}
                    />
                    {p > 0.85 ? (
                      <circle cx={t.joinX} cy={525} fill={t.accent} r={isKoshiAlert ? 11 : 7} stroke="#FFFFFF" strokeWidth={2.5} />
                    ) : null}
                  </g>
                );
              })}

              {/* 3 Right-Bank Tributaries Flowing Up into Ganga */}
              {RIGHT_BANK.map((t) => {
                const p = prog(frame, t.revealFrame, 32);
                return (
                  <g key={t.name}>
                    <FlowCurve
                      color={t.accent}
                      ctrl={{x: (t.startX + t.joinX) / 2 - 20, y: 705}}
                      from={{x: t.startX, y: 785}}
                      progress={p}
                      to={{x: t.joinX, y: 545}}
                      width={t.highlight ? 14 : 9}
                    />
                    {p > 0.3 ? (
                      <FlowDots
                        active={p}
                        count={3}
                        ctrl={{x: (t.startX + t.joinX) / 2 - 20, y: 705}}
                        fps={fps}
                        frame={frame}
                        from={{x: t.startX, y: 785}}
                        render={() => <circle fill="#FEF08A" r={4.5} />}
                        to={{x: t.joinX, y: 545}}
                        travelSeconds={1.6}
                      />
                    ) : null}
                    {p > 0.85 ? (
                      <circle cx={t.joinX} cy={545} fill={t.accent} r={9} stroke="#FFFFFF" strokeWidth={2.5} />
                    ) : null}
                  </g>
                );
              })}
            </svg>

            {/* Left-Bank Tributary Pills */}
            {LEFT_BANK.map((t, i) => {
              const sp = spring({config: {damping: 16, stiffness: 140}, fps, frame: frame - (t.revealFrame + 8)});
              const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              const isKoshiAlert = t.highlight && isKoshiFocus;
              const yPos = i % 2 === 0 ? 225 : 292;
              return (
                <div
                  key={t.name}
                  style={{
                    left: t.startX,
                    opacity: c * (isKoshiFocus && !t.highlight ? 0.35 : 1),
                    position: 'absolute',
                    top: yPos,
                    transform: `translate(-50%, -50%) scale(${isKoshiAlert ? 1.15 : 0.88 + c * 0.12})`,
                    zIndex: isKoshiAlert ? 8 : 2,
                  }}
                >
                  <GlassCard
                    accent={isKoshiAlert ? '#F43F5E' : t.accent}
                    borderRadius={16}
                    focused={isKoshiAlert}
                    padding="10px 18px"
                    style={{
                      border: `2px solid ${isKoshiAlert ? '#F43F5E' : t.accent}`,
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <div style={{color: '#FFFFFF', fontSize: 25}}>{t.name}</div>
                    <div style={{color: isKoshiAlert ? '#FDA4AF' : '#A7CBEB', fontSize: 17}}>{t.sub}</div>
                  </GlassCard>
                </div>
              );
            })}

            {/* Right-Bank Tributary Pills */}
            {RIGHT_BANK.map((t) => {
              const sp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - (t.revealFrame + 12)});
              const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              return (
                <div
                  key={t.name}
                  style={{
                    left: t.startX + 45,
                    opacity: c,
                    position: 'absolute',
                    top: 785,
                    transform: `translate(-50%, -50%) scale(${0.88 + c * 0.12})`,
                  }}
                >
                  <GlassCard
                    accent={t.accent}
                    borderRadius={18}
                    focused
                    padding="12px 24px"
                    style={{border: `2px solid ${t.accent}`, textAlign: 'center', whiteSpace: 'nowrap'}}
                  >
                    <div style={{color: '#FFFFFF', fontSize: 28}}>{t.name}</div>
                    <div style={{color: '#FDE68A', fontSize: 19}}>{t.sub}</div>
                  </GlassCard>
                </div>
              );
            })}

            {/* Main River Origin & Mouth Markers */}
            <div style={{color: '#7DD3FC', fontSize: 22, left: 78, position: 'absolute', top: 486}}>গঙ্গোত্রী</div>
            <div style={{color: '#34D399', fontSize: 22, position: 'absolute', right: 74, top: 506}}>বঙ্গোপসাগর</div>
          </div>
        </Layer>

        <ScreenLayer>
          <TitleBadge
            fontFamily={font}
            frame={frame}
            hideAfterFrames={95}
            kicker="DeshExam Academy · ২.৫ডি উপনদী ডায়াগ্রাম"
            title="গঙ্গার বাম তীর ও ডান তীরের প্রধান উপনদী"
          />

          {/* Sleek Animated Broadcast Lower-Third during Koshi Zoom-IN (12.5s – 17.8s) */}
          {isKoshiFocus ? (
            <DocumentaryLowerThird
              accent="#F43F5E"
              bottom={98}
              eyebrow="⚠ পরীক্ষার হিট প্রশ্ন · বাম তীরের উপনদী"
              eyebrowColor="#FDA4AF"
              fontFamily={font}
              fps={fps}
              frame={frame}
              highlightText="‘বিহারের দুঃখ’!"
              left={88}
              startFrame={388}
              title="কোশী নদী-কে বলা হয়"
              titleSize={50}
            />
          ) : null}

          <StepProgressBar
            activeIndex={activeStage}
            fontFamily={font}
            frame={frame}
            steps={['মূল গঙ্গা প্রবাহ', 'বাম তীরের ৬ উপনদী', 'কোশী (বিহারের দুঃখ)', 'ডান তীর (যমুনা–শোন–দামোদর)']}
          />
          <CinemaGrade vignette={0.28} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
