import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  cameraAt,
  CinemaGrade,
  ContactShadow,
  FlowCurve,
  FlowDots,
  GlassCard,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StudioBackdrop,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export interface DominoStageItem {
  roleTag: string;
  title: string;
  detail: string;
  accent: string;
}

export interface CausalDominoChainProps {
  kicker?: string;
  title?: string;
  stages?: DominoStageItem[];
  solutionText?: string;
  enableSfx?: boolean;
}

const DEFAULT_STAGES: DominoStageItem[] = [
  {
    accent: '#F59E0B',
    detail: 'কয়লা, তেল ও গ্যাস পোড়ানোর ফলে বায়ুমণ্ডলে অতিরিক্ত CO₂ ও মিথেন নিঃসরণ।',
    roleTag: '১ · মূল কারণ (Trigger)',
    title: 'জীবাশ্ম জ্বালানি দহন',
  },
  {
    accent: '#FB7185',
    detail: 'গ্রিনহাউস গ্যাসের ঘন চাদরে সূর্যের বিকিরিত তাপ আটকে পৃথিবীর উষ্ণতা বৃদ্ধি।',
    roleTag: '২ · প্রথম প্রভাব',
    title: 'বায়ুমণ্ডলে তাপ আটকে পড়া',
  },
  {
    accent: '#38BDF8',
    detail: 'অতিরিক্ত তাপে মেরু অঞ্চল ও হিমালয়ের বিশাল হিমবাহ দ্রুত গলে যাওয়া।',
    roleTag: '৩ · তীব্র সংকট',
    title: 'মেরু ও হিমবাহের বরফ গলন',
  },
  {
    accent: '#EF4444',
    detail: 'সমুদ্রপৃষ্ঠের উচ্চতা বেড়ে সুন্দরবনসহ নিচু উপকূলীয় অঞ্চল প্লাবনের ঝুঁকি।',
    roleTag: '৪ · চূড়ান্ত ফলাফল',
    title: 'সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি',
  },
];

/**
 * Vox Explainer 2.5D Causal Domino & Chain-Reaction Pipeline Template (13s = 390f @ 30fps).
 * - 4 isometric/2.5D domino monoliths tip forward sequentially (`rotateZ`), firing shockwave rings and `<FlowCurve>` + `<FlowDots>` into the next stage
 * - Camera tracks the chain reaction left-to-right, then pulls out to reveal the full causal system + solution banner!
 */
export const CausalDominoChainTemplate: React.FC<CausalDominoChainProps> = ({
  enableSfx = true,
  kicker = 'কারণ ও ফলাফলের শৃঙ্খল · পরিবেশ বিজ্ঞান ও ভূগোল',
  solutionText = 'শৃঙ্খল ভাঙার উপায়: নবায়নযোগ্য সৌর/বায়ু শক্তি ব্যবহার ও ব্যাপক বনায়নের মাধ্যমে CO₂ হ্রাস।',
  stages = DEFAULT_STAGES,
  title = 'গ্রিনহাউস ইফেক্ট থেকে সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি: ৪-ধাপের চেইন রিঅ্যাকশন',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const items = stages.slice(0, 4);
  const xs = [-615, -205, 205, 615];

  const f = (sec: number) => Math.round(sec * fps);
  const t0 = f(0.5);
  const t1 = f(2.8);
  const t2 = f(5.1);
  const t3 = f(7.4);
  const tPullback = f(9.1);
  const tSolution = f(10.0);
  const tEnd = f(13.0);

  const hitTimes = [t0, t1, t2, t3];

  // Camera tracks domino cascade left -> right, then pulls out to wide master view
  const cam = cameraAt(frame, [
    {cam: {dolly: 28, roll: 0, x: -340, y: 10, zoom: 1.13}, frame: 0},
    {cam: {dolly: 28, roll: 0, x: -340, y: 10, zoom: 1.13}, frame: t1 - f(0.4)},
    {cam: {dolly: 30, roll: 0, x: -115, y: 10, zoom: 1.14}, frame: t1 + f(0.5)},
    {cam: {dolly: 30, roll: 0, x: 115, y: 10, zoom: 1.14}, frame: t2 + f(0.5)},
    {cam: {dolly: 32, roll: 0, x: 340, y: 10, zoom: 1.14}, frame: t3 + f(0.5)},
    {cam: {dolly: 32, roll: 0, x: 340, y: 10, zoom: 1.14}, frame: tPullback},
    {cam: {dolly: 0, roll: 0, x: 0, y: 8, zoom: 0.96}, frame: tPullback + f(1.0)},
    {cam: {dolly: 6, roll: 0, x: 0, y: 8, zoom: 0.98}, frame: tEnd},
  ]);

  const solutionSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tSolution});
  const solutionC = interpolate(solutionSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="cosmos" />

      {/* Impact-Synced Domino Cascade SFX */}
      {enableSfx ? (
        <>
          {hitTimes.map((ht, idx) => (
            <React.Fragment key={idx}>
              <Sequence durationInFrames={16} from={ht}>
                <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.24} />
              </Sequence>
              {idx > 0 ? (
                <Sequence durationInFrames={18} from={ht - f(0.45)}>
                  <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.18} />
                </Sequence>
              ) : null}
            </React.Fragment>
          ))}
          <Sequence durationInFrames={24} from={tSolution}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        <Layer z={0}>
          {/* Connecting Energy Conduits (`FlowCurve` + `FlowDots`) Between Domino Monoliths */}
          {[0, 1, 2].map((idx) => {
            const xA = xs[idx] + 54;
            const xB = xs[idx + 1] - 48;
            const fromPt = {x: xA, y: -145};
            const toPt = {x: xB, y: -145};
            const ctrlPt = {x: (xA + xB) / 2, y: -235};
            const st = hitTimes[idx] + f(0.35);
            const curveP = prog(frame, st, f(0.75));
            const col = items[idx]?.accent ?? '#F6C94E';

            return (
              <React.Fragment key={idx}>
                <FlowCurve arrow color={col} ctrl={ctrlPt} from={fromPt} progress={curveP} to={toPt} width={5} />
                <FlowDots
                  active={curveP}
                  count={4}
                  ctrl={ctrlPt}
                  fps={fps}
                  frame={frame}
                  from={fromPt}
                  render={() => (
                    <div
                      style={{
                        background: '#FFFFFF',
                        border: `2px solid ${col}`,
                        borderRadius: '50%',
                        boxShadow: `0 0 14px ${col}`,
                        height: 12,
                        width: 12,
                      }}
                    />
                  )}
                  to={toPt}
                  travelSeconds={1.3}
                />
              </React.Fragment>
            );
          })}

          {/* 4 Physical 2.5D Domino Monoliths + Connected Explanation Cards */}
          {items.map((item, idx) => {
            const cx = xs[idx] ?? 0;
            const ht = hitTimes[idx] ?? 0;

            const tipSp = spring({config: {damping: 12, stiffness: 155}, fps, frame: frame - ht});
            const tipC = interpolate(tipSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const tiltDeg = idx < 3 ? tipC * 22 : tipC * 12;

            // Shockwave ripple ring on impact
            const ringP = interpolate(frame, [ht, ht + f(0.9)], [0, 1], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            const cardEnter = prog(frame, Math.max(2, ht - f(0.25)), f(0.55));
            const CARD_W = 366;

            return (
              <React.Fragment key={idx}>
                {/* Contact Shadow beneath Domino Base */}
                <ContactShadow opacity={0.55} width={150} x={cx + 12} y={-48} />

                {/* Impact Shockwave Ring */}
                {ringP > 0.01 && ringP < 0.99 ? (
                  <div
                    style={{
                      border: `3px solid ${item.accent}`,
                      borderRadius: '50%',
                      height: 60 + ringP * 160,
                      left: cx - (60 + ringP * 160) / 2,
                      opacity: (1 - ringP) * 0.85,
                      pointerEvents: 'none',
                      position: 'absolute',
                      top: -145 - (60 + ringP * 160) / 2,
                      width: 60 + ringP * 160,
                    }}
                  />
                ) : null}

                {/* 2.5D Standing -> Tipping Domino Tile */}
                <div
                  style={{
                    background:
                      tipC > 0.05
                        ? `linear-gradient(155deg, ${item.accent} 0%, #0F172A 92%)`
                        : 'linear-gradient(155deg, #334155 0%, #0F172A 100%)',
                    border: `2.5px solid ${tipC > 0.05 ? '#FFFFFF' : 'rgba(255,255,255,0.28)'}`,
                    borderRadius: 16,
                    boxShadow:
                      tipC > 0.05
                        ? `12px 14px 0 rgba(8,15,28,0.92), 0 0 34px ${item.accent}88`
                        : '10px 12px 0 rgba(8,15,28,0.9)',
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    height: 176,
                    justifyContent: 'space-between',
                    left: cx - 50,
                    padding: '16px 14px',
                    position: 'absolute',
                    textAlign: 'center',
                    top: -228,
                    transform: `rotate(${tiltDeg}deg)`,
                    transformOrigin: '80% 100%',
                    width: 100,
                    zIndex: 10 + idx,
                  }}
                >
                  <div style={{fontSize: 34}}>০{toBanglaNum(idx + 1)}</div>
                  <div style={{background: 'rgba(255,255,255,0.35)', height: 2, width: '100%'}} />
                  <div style={{fontSize: 24}}>{tipC > 0.2 ? '⚡' : '•'}</div>
                </div>

                {/* Explanation Card Anchored Below Each Domino */}
                <div
                  style={{
                    left: cx - CARD_W / 2,
                    opacity: Math.max(0.28, cardEnter),
                    position: 'absolute',
                    top: -12,
                    transform: `translateY(${(1 - cardEnter) * 22}px)`,
                    width: CARD_W,
                  }}
                >
                  <GlassCard
                    accent={item.accent}
                    focused={tipC > 0.2}
                    sheenProgress={tipC}
                    style={{minHeight: 285, padding: '22px 24px'}}
                  >
                    <div
                      style={{
                        background: `${item.accent}24`,
                        border: `1px solid ${item.accent}88`,
                        borderRadius: 999,
                        color: '#FFFFFF',
                        display: 'inline-block',
                        fontSize: 19,
                        marginBottom: 12,
                        padding: '3px 14px',
                      }}
                    >
                      {item.roleTag}
                    </div>
                    <div style={{color: '#FFFFFF', fontSize: 31, lineHeight: 1.25, marginBottom: 10}}>
                      {item.title}
                    </div>
                    <div style={{color: '#CBD5E1', fontSize: 23, lineHeight: 1.44}}>{item.detail}</div>
                  </GlassCard>
                </div>
              </React.Fragment>
            );
          })}
        </Layer>

        {/* Screen-Space Header & Solution Banner */}
        <ScreenLayer>
          <div
            style={{
              backdropFilter: 'blur(12px)',
              background: 'rgba(6, 16, 32, 0.86)',
              border: '1.5px solid rgba(255,255,255,0.18)',
              borderRadius: 16,
              left: 52,
              padding: '12px 26px',
              position: 'absolute',
              top: 28,
            }}
          >
            <div style={{color: '#F6C94E', fontSize: 19, letterSpacing: 0.7}}>{kicker}</div>
            <div style={{color: '#FFFFFF', fontSize: 34, lineHeight: 1.22, marginTop: 2}}>{title}</div>
          </div>

          {solutionC > 0.005 ? (
            <div
              style={{
                alignItems: 'center',
                backdropFilter: 'blur(14px)',
                background: 'rgba(6, 20, 34, 0.94)',
                border: '1.5px solid rgba(52, 211, 153, 0.62)',
                borderRadius: 999,
                bottom: 30,
                boxShadow: '0 18px 44px rgba(0,0,0,0.72)',
                color: '#FFFFFF',
                display: 'flex',
                fontSize: 26,
                gap: 14,
                left: '50%',
                opacity: solutionC,
                padding: '13px 36px',
                position: 'absolute',
                transform: `translateX(-50%) translateY(${(1 - solutionC) * 24}px)`,
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  background: '#34D399',
                  borderRadius: '50%',
                  boxShadow: '0 0 12px #34D399',
                  display: 'inline-block',
                  height: 11,
                  width: 11,
                }}
              />
              <span>{solutionText}</span>
            </div>
          ) : null}

          <CinemaGrade grain={0.04} vignette={0.3} warmBloom={0.1} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
