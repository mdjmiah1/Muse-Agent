import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Callout,
  cameraAt,
  ChalkboardFrameMockup,
  CinemaGrade,
  DocumentaryLowerThird,
  ExamOMRSheetMockup,
  FlowCurve,
  FlowDots,
  GlassCard,
  HighlighterSweep,
  Layer,
  MathFormula,
  prog,
  ScreenLayer,
  Stage,
  StampSlam,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';

const SCENE_STARTS: number[] = [0, 398, 694, 1242, 1444, 1769];
const TOTAL_FRAMES = 1943; // 64.77s @ 30 fps — synced to Photosynthesis_Explainer_V01_VO.wav

/** Detailed 2.5D Botanical Plant SVG (styled for dark biology studio backdrop) */
const HeroPlantSvg: React.FC<{scale?: number; sunGlow?: number}> = ({scale = 1, sunGlow = 0}) => (
  <svg style={{height: 520 * scale, overflow: 'visible', width: 450 * scale}} viewBox="0 0 340 390">
    <defs>
      <radialGradient id="soilGrad" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#8B5E3C" />
        <stop offset="100%" stopColor="#3E2717" />
      </radialGradient>
      <linearGradient id="leafLight" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#6EE7B7" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
      <linearGradient id="leafDeep" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    {/* Ground Shadow & Rich Soil Mound */}
    <ellipse cx="171" cy="356" fill="#020B12" opacity={0.6} rx="145" ry="26" />
    <path d="M36 342 Q170 314 304 342 L286 372 Q170 396 54 370 Z" fill="url(#soilGrad)" stroke="#A67B5B" strokeOpacity={0.35} strokeWidth={2} />
    {/* Roots */}
    <g fill="none" opacity={0.75} stroke="#D4A373" strokeLinecap="round" strokeWidth={3}>
      <path d="M170 338 Q145 358 115 366 M170 338 Q195 358 228 364 M170 340 Q168 362 162 375" />
    </g>
    {/* Main Stem */}
    <path d="M171 340 C166 280 172 224 163 158 C159 118 166 90 171 72" fill="none" stroke="#10B981" strokeLinecap="round" strokeWidth={16} />
    {/* Left Lower Leaf */}
    <path d="M166 267 C126 220 92 208 62 220 C68 256 108 279 166 280 Z" fill="url(#leafDeep)" stroke="#A7F3D0" strokeOpacity={0.5} strokeWidth={2.5} />
    <path d="M166 266 Q116 240 74 224" fill="none" stroke="#D1FAE5" strokeWidth={2.5} />
    {/* Right Mid Leaf */}
    <path d="M169 206 C206 162 248 148 282 160 C278 198 234 222 170 224 Z" fill="url(#leafLight)" stroke="#A7F3D0" strokeOpacity={0.6} strokeWidth={2.5} />
    <path d="M174 212 Q220 183 268 165" fill="none" stroke="#ECFDF5" strokeWidth={2.5} />
    {/* Left Upper Leaf */}
    <path d="M169 140 C138 110 125 76 138 48 C168 56 185 90 179 137 Z" fill="url(#leafDeep)" stroke="#A7F3D0" strokeOpacity={0.5} strokeWidth={2.5} />
    <path d="M170 130 Q160 90 144 58" fill="none" stroke="#D1FAE5" strokeWidth={2.5} />
    {/* Top Shoot + Sun Energy Aura */}
    <circle cx="171" cy="74" fill="#F6C94E" opacity={sunGlow * 0.42} r={86} />
    <path d="M171 75 C152 54 154 34 171 26 C188 34 190 54 171 75 Z" fill="url(#leafLight)" stroke="#ECFDF5" strokeOpacity={0.65} strokeWidth={2.5} />
  </svg>
);

/** Detailed 2.5D Translucent Chloroplast with Stacked Thylakoid Grana */
const ChloroplastSvg: React.FC<{pulse?: number}> = ({pulse = 0.5}) => (
  <svg style={{height: 360, overflow: 'visible', width: 620}} viewBox="0 0 420 250">
    <defs>
      <radialGradient id="chloroBg" cx="45%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#34D399" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#064E3B" stopOpacity="0.92" />
      </radialGradient>
    </defs>
    <ellipse cx="210" cy="125" fill="url(#chloroBg)" rx="194" ry="108" stroke="#34D399" strokeWidth={6} />
    <ellipse cx="210" cy="125" fill="none" opacity={0.55} rx="174" ry="90" stroke="#A7F3D0" strokeDasharray="8 6" strokeWidth={2.5} />
    {/* Thylakoid Grana Stacks */}
    {[0, 1, 2, 3].map((stack) => (
      <g key={stack} transform={`translate(${82 + stack * 84}, ${78 + (stack % 2) * 28})`}>
        {[0, 1, 2, 3].map((disc) => (
          <ellipse
            cx={0}
            cy={disc * 18}
            fill={disc % 2 === 0 ? '#10B981' : '#34D399'}
            key={disc}
            opacity={0.78 + pulse * 0.22}
            rx={32}
            ry={10}
            stroke="#ECFDF5"
            strokeOpacity={0.65}
            strokeWidth={1.6}
          />
        ))}
      </g>
    ))}
    {/* Photon Energy Spark */}
    <circle cx="330" cy="96" fill="#F6C94E" opacity={0.35 + pulse * 0.45} r={34} />
    <circle cx="330" cy="96" fill="#FEF08A" opacity={0.9} r={12} />
  </svg>
);

const SunOrb: React.FC<{rotation: number}> = ({rotation}) => (
  <svg height={180} style={{overflow: 'visible'}} viewBox="0 0 180 180" width={180}>
    <circle cx={90} cy={90} fill="#F6C94E" opacity={0.22} r={82} />
    <g transform={`rotate(${rotation} 90 90)`}>
      {Array.from({length: 12}, (_, i) => (
        <line
          key={i}
          stroke="#F6C94E"
          strokeLinecap="round"
          strokeWidth={5}
          transform={`rotate(${i * 30} 90 90)`}
          x1={90}
          x2={90}
          y1={14}
          y2={32}
        />
      ))}
    </g>
    <circle cx={90} cy={90} fill="#F6C94E" r={44} />
    <circle cx={76} cy={76} fill="#FEF9C3" opacity={0.75} r={14} />
  </svg>
);

/**
 * Upgraded 1080p MUSE v2.1 Complete Educational Explanation Video:
 * সালোকসংশ্লেষণ (Photosynthesis) — synced to Photosynthesis_Explainer_V01_VO.wav (1943f @ 30fps).
 * Uses: StudioBackdrop, Stage/Layer/cameraAt, FlowCurve/FlowDots, Callout, HighlighterSweep,
 * StampSlam, DocumentaryLowerThird, ChalkboardFrameMockup, MathFormula (KaTeX), ExamOMRSheetMockup,
 * GlassCard, StepProgressBar & restrained SFX.
 */
export const PhotosynthesisExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const timelineScene = SCENE_STARTS.reduce((curr, start, idx) => (frame >= start ? idx : curr), 0);
  const local = frame - SCENE_STARTS[timelineScene];
  const p = (a: number, b: number) =>
    interpolate(local, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // 2.5D Camera Choreography per scene
  const s1Cam = cameraAt(local, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 0},
    {cam: {dolly: 25, roll: 0, x: 25, y: -12, zoom: 1.08}, frame: 398},
  ]);
  const s2Cam = cameraAt(local, [
    {cam: {dolly: 25, roll: 0, x: -90, y: 80, zoom: 1.12}, frame: 0},
    {cam: {dolly: 25, roll: 0, x: 30, y: 0, zoom: 1.08}, frame: 105},
    {cam: {dolly: 15, roll: 0, x: 40, y: -65, zoom: 1.05}, frame: 205},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 296},
  ]);
  const s3Cam = cameraAt(local, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 0},
    {cam: {dolly: 55, roll: 0, x: 180, y: -15, zoom: 1.24}, frame: 145},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 195},
  ]);

  const omrRevealLocal = 122; // Reveals Option গ (CO₂) right when VO says "ঠিক উত্তর: কার্বন ডাই-অক্সাইড"

  return (
    <AbsoluteFill style={{background: '#051519', fontFamily: font, overflow: 'hidden'}}>
      {/* Master Synced Bengali Voiceover */}
      <Audio src={staticFile('projects/photosynthesis/Photosynthesis_Explainer_V01_VO.wav')} volume={1} />

      {/* Restrained Scene-Transition & Impact SFX */}
      <Sequence durationInFrames={16} from={312}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={16} from={SCENE_STARTS[1] + 4}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={8} from={SCENE_STARTS[1] + 98}>
        <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={8} from={SCENE_STARTS[1] + 195}>
        <Audio playbackRate={1.1} src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={16} from={SCENE_STARTS[2] + 6}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={16} from={SCENE_STARTS[3] + 72}>
        <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.26} />
      </Sequence>
      <Sequence durationInFrames={16} from={SCENE_STARTS[4] + omrRevealLocal}>
        <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.24} />
      </Sequence>
      <Sequence durationInFrames={24} from={SCENE_STARTS[4] + omrRevealLocal + 8}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.26} />
      </Sequence>
      <Sequence durationInFrames={24} from={SCENE_STARTS[5] + 125}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.26} />
      </Sequence>

      <StudioBackdrop frame={frame} gridStyle="dots" theme="biology" />

      {/* ==================== SCENE 1 (0..398f): 2.5D HOOK & CURIOSITY ==================== */}
      {timelineScene === 0 ? (
        <Stage camera={s1Cam}>
          <Layer z={220}>
            <div style={{left: 420, opacity: 0.7, position: 'absolute', top: -430}}>
              <SunOrb rotation={frame * 0.25} />
            </div>
          </Layer>
          <Layer z={0}>
            <div style={{left: 190, position: 'absolute', top: -250}}>
              <HeroPlantSvg scale={1.12} sunGlow={p(180, 340)} />
            </div>
          </Layer>
          <ScreenLayer>
            <TitleBadge
              accent="#34D399"
              fontFamily={font}
              frame={local}
              kicker="DeshExam Academy · জীববিজ্ঞান · ২.৫ডি ব্যাখ্যা"
              title="একটি পাতার ভেতরের গল্প"
            />

            <div style={{left: 105, position: 'absolute', top: 235, width: 880}}>
              <div style={{color: '#FFFFFF', fontSize: 82, lineHeight: 1.2, opacity: p(4, 24)}}>
                গাছের খাবার
                <br />
                তৈরি হয় কীভাবে?
              </div>

              <div style={{color: '#D1FAE5', fontSize: 38, marginTop: 32, opacity: p(215, 240)}}>
                <HighlighterSweep color="rgba(52, 211, 153, 0.38)" durationInFrames={36} frame={local} startFrame={228}>
                  মাটি থেকে নয় — পাতার ভেতরেই!
                </HighlighterSweep>
              </div>

              <div style={{marginTop: 42}}>
                <StampSlam
                  color="#F6C94E"
                  fontFamily={font}
                  fontSize={36}
                  fps={fps}
                  frame={local}
                  label="✦ সালোকসংশ্লেষণ (Photosynthesis)"
                  rotateDeg={-3}
                  startFrame={310}
                />
              </div>
            </div>

            <DocumentaryLowerThird
              accent="#34D399"
              bottom={96}
              eyebrow={local < 220 ? 'প্রাথমিক ধারণা' : 'মূল প্রক্রিয়া'}
              eyebrowColor="#6EE7B7"
              fontFamily={font}
              fps={fps}
              frame={local}
              left={105}
              startFrame={local < 220 ? 55 : 225}
              title={local < 220 ? 'মাটি থেকে গাছ শুধু পানি ও খনিজ পায়' : 'নিজের খাবার গাছ নিজেই পাতায় তৈরি করে'}
              titleSize={40}
            />
          </ScreenLayer>
        </Stage>
      ) : null}

      {/* ==================== SCENE 2 (398..694f): 2.5D FLOWING INPUTS + 3 CALLOUTS ==================== */}
      {timelineScene === 1 ? (
        <Stage camera={s2Cam}>
          <Layer z={0}>
            <div style={{height: 1080, left: -960, position: 'absolute', top: -540, width: 1920}}>
              <div style={{left: 690, position: 'absolute', top: 265}}>
                <HeroPlantSvg scale={1.1} sunGlow={p(195, 255)} />
              </div>
              <div style={{opacity: p(190, 215), position: 'absolute', right: 230, top: 110}}>
                <SunOrb rotation={frame * 0.3} />
              </div>

              <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
                {/* 1. Water flowing UP from roots into leaves */}
                <FlowCurve color="#38BDF8" ctrl={{x: 840, y: 690}} from={{x: 915, y: 800}} progress={p(4, 65)} to={{x: 910, y: 520}} width={9} />
                {p(4, 65) > 0.2 ? (
                  <FlowDots active={p(4, 65)} count={4} ctrl={{x: 840, y: 690}} fps={fps} frame={local} from={{x: 915, y: 800}} render={() => <circle fill="#BAE6FD" r={6} />} to={{x: 910, y: 520}} travelSeconds={1.3} />
                ) : null}

                {/* 2. CO₂ flowing into leaf stomata */}
                <FlowCurve color="#94A3B8" ctrl={{x: 1320, y: 520}} from={{x: 1520, y: 560}} progress={p(98, 155)} to={{x: 1075, y: 495}} width={8} />
                {p(98, 155) > 0.2 ? (
                  <FlowDots active={p(98, 155)} count={4} ctrl={{x: 1320, y: 520}} fps={fps} frame={local} from={{x: 1520, y: 560}} render={() => <circle fill="#E2E8F0" r={6} />} to={{x: 1075, y: 495}} travelSeconds={1.4} />
                ) : null}

                {/* 3. Golden Sunlight Photons streaming onto leaf chlorophyll */}
                <FlowCurve color="#F6C94E" ctrl={{x: 1320, y: 260}} from={{x: 1560, y: 215}} progress={p(195, 250)} to={{x: 1045, y: 435}} width={9} />
                {p(195, 250) > 0.2 ? (
                  <FlowDots active={p(195, 250)} count={5} ctrl={{x: 1320, y: 260}} fps={fps} frame={local} from={{x: 1560, y: 215}} render={() => <circle fill="#FEF08A" r={6.5} />} to={{x: 1045, y: 435}} travelSeconds={1.2} />
                ) : null}
              </svg>
            </div>
          </Layer>
          <ScreenLayer>
            <TitleBadge
              accent="#38BDF8"
              fontFamily={font}
              frame={local}
              hideAfterFrames={95}
              kicker="DeshExam Academy · ৩টি অপরিহার্য উপাদান"
              title="সালোকসংশ্লেষণের কাঁচামাল"
            />

            {/* 3 Camera-Glued Sequential Callouts */}
            <Callout anchor={{x: -45, y: 210, z: 0}} color="#38BDF8" dx={-240} dy={-80} fontFamily={font} fontSize={32} progress={prog(local, 10, 28)}>
              শিকড় → পানি (H₂O)
            </Callout>
            <Callout anchor={{x: 115, y: -40, z: 0}} color="#CBD5E1" dx={220} dy={90} fontFamily={font} fontSize={32} progress={prog(local, 102, 28)}>
              স্টোমাটা → কার্বন ডাই-অক্সাইড (CO₂)
            </Callout>
            <Callout anchor={{x: 85, y: -115, z: 0}} color="#F6C94E" dx={-230} dy={-145} fontFamily={font} fontSize={32} progress={prog(local, 198, 28)}>
              ক্লোরোফিল → সূর্যের আলো
            </Callout>

            <DocumentaryLowerThird
              accent={local < 98 ? '#38BDF8' : local < 195 ? '#CBD5E1' : '#F6C94E'}
              bottom={96}
              eyebrow={local < 98 ? 'ধাপ ১ · শিকড়' : local < 195 ? 'ধাপ ২ · পাতার রন্ধ্র (স্টোমাটা)' : 'ধাপ ৩ · ক্লোরোফিল'}
              fontFamily={font}
              fps={fps}
              frame={local}
              left={84}
              startFrame={local < 98 ? 4 : local < 195 ? 98 : 195}
              title={
                local < 98
                  ? 'শিকড় মাটি থেকে পানি শোষণ করে পাতায় পাঠায়'
                  : local < 195
                    ? 'পাতার ক্ষুদ্র রন্ধ্র (স্টোমাটা) দিয়ে বাতাসের CO₂ ঢোকে'
                    : 'ক্লোরোফিল সূর্যের আলোর শক্তি শোষণ করে ধরে রাখে'
              }
              titleSize={40}
            />
          </ScreenLayer>
        </Stage>
      ) : null}

      {/* ==================== SCENE 3 (694..1242f): CHLOROPLAST ZOOM → SUGAR SYNTHESIS ==================== */}
      {timelineScene === 2 ? (
        <Stage camera={s3Cam}>
          <Layer z={0}>
            {local < 175 ? (
              <div style={{alignItems: 'center', display: 'flex', height: 1080, justifyContent: 'center', left: -960, opacity: 1 - p(145, 175), position: 'absolute', top: -540, width: 1920}}>
                <ChloroplastSvg pulse={0.5 + Math.sin(local / 8) * 0.5} />
              </div>
            ) : null}
          </Layer>
          <ScreenLayer>
            {local < 175 ? (
              <>
                <TitleBadge
                  accent="#34D399"
                  fontFamily={font}
                  frame={local}
                  kicker="DeshExam Academy · কোষের ভেতরে"
                  title="পাতার কোষের ক্লোরোপ্লাস্ট"
                />
                <Callout anchor={{x: 110, y: -35, z: 0}} color="#F6C94E" dx={190} dy={-145} fontFamily={font} fontSize={32} progress={prog(local, 35, 28)}>
                  থাইলাকয়েডে ক্লোরোফিল আলো ধরে
                </Callout>
                <DocumentaryLowerThird
                  accent="#34D399"
                  bottom={96}
                  eyebrow="পাতার কোষ → ক্লোরোপ্লাস্ট"
                  eyebrowColor="#6EE7B7"
                  fontFamily={font}
                  fps={fps}
                  frame={local}
                  left={84}
                  startFrame={12}
                  title="ক্লোরোপ্লাস্টের ভেতরেই সালোকসংশ্লেষণের মূল কাজ শুরু হয়"
                  titleSize={42}
                />
              </>
            ) : (
              /* Part B (145..548f): Sleek GlassCard Reaction Chamber */
              <AbsoluteFill style={{opacity: p(155, 182)}}>
                <TitleBadge
                  accent="#F6C94E"
                  fontFamily={font}
                  frame={local - 155}
                  kicker="DeshExam Academy · রাসায়নিক রূপান্তর"
                  title="পানি ও CO₂ থেকে শর্করা তৈরি"
                />
                <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', inset: 0, justifyContent: 'center', paddingTop: 24, position: 'absolute'}}>
                  <div style={{alignItems: 'center', display: 'flex', gap: 28}}>
                    {[
                      {accent: '#38BDF8', label: 'পানি (H₂O)', start: 165},
                      {accent: '#94A3B8', label: 'কার্বন ডাই-অক্সাইড (CO₂)', start: 185},
                      {accent: '#F6C94E', label: 'আলোর শক্তি', start: 325},
                    ].map((item, idx) => {
                      const sp = spring({config: {damping: 16, stiffness: 140}, fps, frame: local - item.start});
                      const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                      return (
                        <React.Fragment key={item.label}>
                          <GlassCard
                            accent={item.accent}
                            borderRadius={22}
                            focused
                            padding="22px 34px"
                            style={{border: `2px solid ${item.accent}BB`, opacity: c, transform: `translateY(${(1 - c) * 24}px)`}}
                          >
                            <div style={{color: '#FFFFFF', fontSize: 34}}>{item.label}</div>
                          </GlassCard>
                          {idx < 2 ? <span style={{color: '#F6C94E', fontSize: 44, opacity: c}}>+</span> : null}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <div style={{color: '#34D399', fontSize: 60, margin: '22px 0', opacity: p(225, 250)}}>↓</div>

                  <GlassCard
                    accent="#34D399"
                    borderRadius={28}
                    focused
                    padding="32px 68px"
                    sheenProgress={prog(local, 255, 36)}
                    style={{
                      border: '2.5px solid #34D399',
                      opacity: p(235, 265),
                      textAlign: 'center',
                      transform: `scale(${0.9 + p(235, 265) * 0.1})`,
                    }}
                  >
                    <div style={{color: '#6EE7B7', fontSize: 24}}>সঞ্চিত রাসায়নিক শক্তি</div>
                    <div style={{color: '#FFFFFF', fontSize: 54, marginTop: 6}}>শর্করা / গ্লুকোজ (C₆H₁₂O₆)</div>
                  </GlassCard>
                </div>

                <DocumentaryLowerThird
                  accent="#F6C94E"
                  bottom={96}
                  eyebrow="শক্তি রূপান্তর"
                  eyebrowColor="#FDE68A"
                  fontFamily={font}
                  fps={fps}
                  frame={local}
                  highlightText="রাসায়নিক শক্তি হয়ে জমা থাকে"
                  left={84}
                  startFrame={330}
                  title="সূর্যের আলোর শক্তি শর্করায়"
                  titleSize={44}
                />
              </AbsoluteFill>
            )}
          </ScreenLayer>
        </Stage>
      ) : null}

      {/* ==================== SCENE 4 (1242..1444f): CHALKBOARD + KATEX EQUATION ==================== */}
      {timelineScene === 3 ? (
        <AbsoluteFill>
          <TitleBadge
            accent="#F6C94E"
            fontFamily={font}
            frame={local}
            kicker="DeshExam Academy · বোর্ড পরীক্ষার মূল সমীকরণ"
            title="সালোকসংশ্লেষণের সামগ্রিক সমীকরণ"
          />
          <div style={{alignItems: 'center', display: 'flex', inset: 0, justifyContent: 'center', paddingTop: 42, position: 'absolute'}}>
            <ChalkboardFrameMockup style={{height: 540, width: 1460}}>
              <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 34, justifyContent: 'center', opacity: p(55, 88)}}>
                <div style={{color: '#FDE68A', fontSize: 28, letterSpacing: 1}}>জীববিজ্ঞান · সামগ্রিক রাসায়নিক সমীকরণ</div>
                <MathFormula
                  color="#FFFFFF"
                  displayMode
                  fontSize={46}
                  tex="6\text{CO}_2 + 6\text{H}_2\text{O} \xrightarrow{\text{আলো · ক্লোরোফিল}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2"
                />
                <div style={{display: 'flex', gap: 24, opacity: p(120, 150)}}>
                  {['কার্বন (C): ৬ = ৬', 'হাইড্রোজেন (H): ১২ = ১২', 'অক্সিজেন (O): ১৮ = ১৮'].map((b) => (
                    <span
                      key={b}
                      style={{
                        background: 'rgba(255,255,255,0.12)',
                        border: '1.5px solid rgba(246, 201, 78, 0.55)',
                        borderRadius: 99,
                        color: '#FEF08A',
                        fontSize: 25,
                        padding: '8px 24px',
                      }}
                    >
                      ✓ {b}
                    </span>
                  ))}
                </div>
              </div>
            </ChalkboardFrameMockup>
          </div>
          <DocumentaryLowerThird
            accent="#34D399"
            bottom={96}
            eyebrow="মনে রাখবে"
            eyebrowColor="#6EE7B7"
            fontFamily={font}
            fps={fps}
            frame={local}
            left={84}
            startFrame={140}
            title="এটি বহু ধাপের প্রক্রিয়ার সংক্ষিপ্ত সামগ্রিক রূপ"
            titleSize={40}
          />
        </AbsoluteFill>
      ) : null}

      {/* ==================== SCENE 5 (1444..1769f): BOARD EXAM OMR SHEET QUIZ ==================== */}
      {timelineScene === 4 ? (
        <AbsoluteFill>
          <TitleBadge
            accent="#F6C94E"
            fontFamily={font}
            frame={local}
            kicker="DeshExam Academy · বোর্ড পরীক্ষা OMR যাচাই"
            title="একটু ভেবে বলো — MCQ কুইজ"
          />
          <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', inset: 0, justifyContent: 'center', paddingTop: 42, position: 'absolute'}}>
            <div style={{opacity: p(0, 18), width: 1240}}>
              <ExamOMRSheetMockup
                examTitle="জীববিজ্ঞান · সালোকসংশ্লেষণ"
                filledIndex={local >= omrRevealLocal ? 2 : -1}
                options={['মাটি', 'পানি (H₂O)', 'বাতাসের কার্বন ডাই-অক্সাইড (CO₂)', 'অক্সিজেন (O₂)']}
                question="প্রশ্ন: শর্করার (C₆H₁₂O₆) কার্বন আসে কোন উৎস থেকে?"
                style={{minHeight: 495}}
              />
            </div>

            <div style={{height: 92, marginTop: 26, position: 'relative', width: 1240}}>
              {local >= omrRevealLocal ? (
                <DocumentaryLowerThird
                  accent="#34D399"
                  bottom={0}
                  eyebrow="✓ সঠিক উত্তর · অপশন গ"
                  eyebrowColor="#6EE7B7"
                  fontFamily={font}
                  fps={fps}
                  frame={local}
                  highlightText="মাটি শুধু পানি ও খনিজ দেয়"
                  left={0}
                  startFrame={omrRevealLocal + 2}
                  title="CO₂ থেকেই শর্করার কার্বন আসে —"
                  titleSize={38}
                />
              ) : (
                <div style={{alignItems: 'center', borderLeft: '6px solid #F6C94E', display: 'flex', gap: 24, height: 64, paddingLeft: 24}}>
                  <span style={{color: '#FDE68A', fontSize: 28, whiteSpace: 'nowrap'}}>ভেবে সঠিক অপশন বাছাই করো...</span>
                  <div style={{background: 'rgba(255,255,255,0.14)', borderRadius: 99, flex: 1, height: 10, overflow: 'hidden'}}>
                    <div
                      style={{
                        background: 'linear-gradient(90deg, #34D399, #F6C94E)',
                        borderRadius: 99,
                        height: '100%',
                        width: `${p(35, omrRevealLocal) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ==================== SCENE 6 (1769..1943f): CINEMATIC ONE-GLANCE RECAP ==================== */}
      {timelineScene === 5 ? (
        <AbsoluteFill>
          <TitleBadge
            accent="#34D399"
            fontFamily={font}
            frame={local}
            kicker="DeshExam Academy · এক নজরে সারাংশ"
            title="সালোকসংশ্লেষণ — মূল সূত্র"
          />
          <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', inset: 0, justifyContent: 'center', paddingTop: 28, position: 'absolute'}}>
            <div style={{alignItems: 'center', display: 'flex', gap: 22}}>
              {[
                {accent: '#F6C94E', sub: 'শক্তি দেয়', title: 'সূর্যের আলো', start: 4},
                {accent: '#38BDF8', sub: 'শিকড় থেকে', title: 'পানি (H₂O)', start: 26},
                {accent: '#94A3B8', sub: 'রন্ধ্র দিয়ে', title: 'CO₂', start: 44},
                {accent: '#34D399', sub: 'শক্তি সঞ্চিত', title: 'শর্করা (C₆H₁₂O₆)', start: 86},
                {accent: '#2DD4BF', sub: 'বাতাসে বের হয়', title: 'অক্সিজেন (O₂)', start: 112},
              ].map((box, i) => {
                const sp = spring({config: {damping: 16, stiffness: 145}, fps, frame: local - box.start});
                const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                return (
                  <React.Fragment key={box.title}>
                    <GlassCard
                      accent={box.accent}
                      borderRadius={24}
                      focused
                      padding="28px 26px"
                      style={{
                        border: `2px solid ${box.accent}CC`,
                        minWidth: 255,
                        opacity: c,
                        textAlign: 'center',
                        transform: `translateY(${(1 - c) * 28}px)`,
                      }}
                    >
                      <div style={{color: box.accent, fontSize: 22}}>{box.sub}</div>
                      <div style={{color: '#FFFFFF', fontSize: 34, marginTop: 8}}>{box.title}</div>
                    </GlassCard>
                    {i < 4 ? (
                      <span style={{color: i === 2 ? '#F6C94E' : '#94A3B8', fontSize: 44, opacity: c}}>
                        {i === 2 ? '→' : '+'}
                      </span>
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>

            <div style={{marginTop: 48}}>
              <StampSlam
                color="#34D399"
                fontFamily={font}
                fontSize={34}
                fps={fps}
                frame={local}
                label="✓ এটাই সালোকসংশ্লেষণের মূল কথা!"
                rotateDeg={-2}
                startFrame={126}
              />
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* Unified Bottom Stage Progress Bar + CinemaGrade */}
      <StepProgressBar
        activeIndex={timelineScene}
        fontFamily={font}
        frame={frame}
        steps={['ভূমিকা', '৩ উপাদান', 'ক্লোরোপ্লাস্ট', 'সমীকরণ', 'OMR কুইজ', 'সারাংশ']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
