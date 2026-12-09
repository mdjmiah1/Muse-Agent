import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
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
  CinemaGrade,
  DocumentaryLowerThird,
  FlowCurve,
  FlowDots,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StudioBackdrop,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

/**
 * DeshExam Academy — 63s Pure Vox-Style Documentary Demo: চন্দ্রযান-৩ (Chandrayaan-3)
 * Built strictly on MUSE v2.1 Standard:
 * - 3 Google Flow 2K Photorealistic Images + Custom 2.5D Orbital Slingshot + Vox Budget Chart
 * - Camera-Glued `<Callout />` + Borderless `TextReveal` `<DocumentaryLowerThird />`
 * - Zero generic card clutter; 100% locked to exact Gemini 2.5 Pro (Orus) waveform timestamps!
 */
export const CH3_TOTAL_FRAMES = 1905; // 63.5s @ 30 fps

const T = {
  b1Hook: {dur: 192, from: 0}, // 0.00 – 6.41s
  b2Launch: {dur: 266, from: 192}, // 6.41 – 15.26s
  b3SouthPoleTarget: {dur: 90, from: 458}, // 15.26 – 18.28s
  b4BudgetVox: {dur: 338, from: 548}, // 18.28 – 29.54s
  b5Orbit25D: {dur: 267, from: 886}, // 29.54 – 38.44s
  b6LandingCallouts: {dur: 318, from: 1153}, // 38.44 – 49.02s
  b7ShivShakti: {dur: 282, from: 1471}, // 49.02 – 58.44s
  b8Outro: {dur: 152, from: 1753}, // 58.44 – 63.50s
} as const;

/** BEAT 1 (0–6.41s): Dramatic Hook over 2K Vikram Lander + ₹615 Crore Flash */
const Beat1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const scale = interpolate(frame, [0, 192], [1.06, 1.18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const titleSp = spring({config: {damping: 16, stiffness: 140}, fps, frame: frame - 10});
  const cTitle = interpolate(titleSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pillSp = spring({config: {damping: 15, stiffness: 150}, fps, frame: frame - 58});
  const cPill = interpolate(pillSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#040812', fontFamily: font, overflow: 'hidden'}}>
      <Sequence durationInFrames={16} from={6}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
      </Sequence>
      <Img
        src={staticFile('projects/chandrayaan-3/vikram_landing.jpg')}
        style={{
          filter: 'brightness(0.55) contrast(1.08)',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          width: '100%',
        }}
      />
      <AbsoluteFill
        style={{background: 'radial-gradient(circle at 50% 48%, rgba(4,10,22,0.18) 0%, rgba(4,10,22,0.85) 100%)'}}
      />
      <AbsoluteFill style={{alignItems: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 140px'}}>
        <div
          style={{
            color: '#F6C94E',
            fontSize: 30,
            letterSpacing: 1.4,
            marginBottom: 20,
            opacity: cTitle,
          }}
        >
          DESHEXAM ACADEMY · স্পেস ডকুমেন্টারি
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 76,
            lineHeight: 1.24,
            opacity: cTitle,
            textAlign: 'center',
            textShadow: '0 14px 44px rgba(0,0,0,0.9)',
            transform: `translateY(${(1 - cTitle) * 28}px)`,
          }}
        >
          হলিউড সিনেমার চেয়েও কম খরচে <span style={{color: '#38BDF8'}}>চাঁদের দক্ষিণ মেরু জয়!</span>
        </div>
        <div
          style={{
            borderBottom: '4px solid #F6C94E',
            color: '#FDE68A',
            fontSize: 44,
            marginTop: 34,
            opacity: cPill,
            paddingBottom: 8,
            transform: `scale(${0.86 + cPill * 0.14})`,
          }}
        >
          মাত্র ₹৬১৫ কোটি · চন্দ্রযান-৩
        </div>
      </AbsoluteFill>
      <CinemaGrade vignette={0.34} />
    </AbsoluteFill>
  );
};

/** BEAT 2 (6.41–15.26s): 2K Sriharikota LVM3 Rocket Launch + Rumble Shake + Callout */
const Beat2Launch: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  // Subtle rocket rumble shake during liftoff!
  const rumbleX = Math.sin(frame * 1.9) * interpolate(frame, [0, 120, 266], [3.5, 2.2, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rumbleY = Math.cos(frame * 2.4) * interpolate(frame, [0, 120, 266], [3.5, 2.0, 0.5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const cam = cameraAt(frame, [
    {cam: {dolly: 0, roll: 0, x: rumbleX, y: 40 + rumbleY, zoom: 1.08}, frame: 0},
    {cam: {dolly: 30, roll: 0, x: rumbleX, y: -35 + rumbleY, zoom: 1.22}, frame: 266},
  ]);

  const rocketCalloutP = prog(frame, 88, 26);

  return (
    <AbsoluteFill style={{background: '#050C18', fontFamily: font, overflow: 'hidden'}}>
      <Sequence durationInFrames={16} from={4}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
      </Sequence>
      <Stage camera={cam}>
        <Layer z={0}>
          <Img
            src={staticFile('projects/chandrayaan-3/chandrayaan_launch.jpg')}
            style={{height: 1080, left: -960, objectFit: 'cover', position: 'absolute', top: -540, width: 1920}}
          />
        </Layer>
        <ScreenLayer>
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, rgba(4,12,24,0.3) 0%, rgba(4,12,24,0) 45%, rgba(4,12,24,0.88) 100%)',
              pointerEvents: 'none',
            }}
          />
          <Callout
            anchor={{x: 5, y: -155, z: 0}}
            color="#F6C94E"
            dx={185}
            dy={-80}
            fontFamily={font}
            fontSize={32}
            progress={rocketCalloutP}
          >
            LVM3-M4 রকেট (ISRO)
          </Callout>

          <DocumentaryLowerThird
            accent="#F6C94E"
            bottom={78}
            eyebrow="১৪ জুলাই ২০২৩ · অন্ধ্রপ্রদেশ, ভারত"
            eyebrowColor="#FDE68A"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText="উৎক্ষেপণ"
            left={84}
            startFrame={10}
            title="শ্রীহরিকোটা থেকে"
            titleSize={58}
          />
        </ScreenLayer>
      </Stage>
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};

/** BEAT 3 (15.26–18.28s): 2K Moon South Pole Target Reticle */
const Beat3SouthPoleTarget: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const cam = cameraAt(frame, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.05}, frame: 0},
    {cam: {dolly: 45, roll: 0, x: 60, y: 40, zoom: 1.24}, frame: 90},
  ]);
  const calloutP = prog(frame, 14, 24);
  const pulse = 1 + Math.sin(frame / 5) * 0.14;

  return (
    <AbsoluteFill style={{background: '#03060C', fontFamily: font, overflow: 'hidden'}}>
      <Sequence durationInFrames={8} from={14}>
        <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.24} />
      </Sequence>
      <Stage camera={cam}>
        <Layer z={0}>
          <Img
            src={staticFile('projects/chandrayaan-3/moon_south_pole.jpg')}
            style={{height: 1080, left: -960, objectFit: 'cover', position: 'absolute', top: -540, width: 1920}}
          />
          {/* Target Reticle Ring on South Pole Crater */}
          <svg height={1080} style={{left: -960, position: 'absolute', top: -540}} viewBox="0 0 1920 1080" width={1920}>
            <g transform={`translate(1040 640) scale(${pulse})`}>
              <circle cx={0} cy={0} fill="none" opacity={0.85} r={78} stroke="#F6C94E" strokeDasharray="14 10" strokeWidth={3.5} />
              <circle cx={0} cy={0} fill="#F6C94E" opacity={0.22} r={28} />
            </g>
          </svg>
        </Layer>
        <ScreenLayer>
          <Callout
            anchor={{x: 80, y: 100, z: 0}}
            color="#F6C94E"
            dx={185}
            dy={-165}
            fontFamily={font}
            fontSize={34}
            progress={calloutP}
          >
            লক্ষ্য: চাঁদের অজানা দক্ষিণ মেরু
          </Callout>
          <DocumentaryLowerThird
            accent="#38BDF8"
            bottom={74}
            eyebrow="৬৯.৩৭° দক্ষিণ অক্ষাংশ"
            eyebrowColor="#7DD3FC"
            fontFamily={font}
            fps={fps}
            frame={frame}
            left={84}
            startFrame={4}
            title="পৃথিবী থেকে ৩,৮৪,০০০ কিমি দূরে"
            titleSize={48}
          />
        </ScreenLayer>
      </Stage>
      <CinemaGrade vignette={0.3} />
    </AbsoluteFill>
  );
};

/** BEAT 4 (18.28–29.54s): Pure Vox Data Comparison — Interstellar (₹1,350 Cr) vs Chandrayaan-3 (₹615 Cr) */
const Beat4BudgetVox: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const ch3P = interpolate(frame, [45, 118], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const movieP = interpolate(frame, [155, 228], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const badgeSp = spring({config: {damping: 14, stiffness: 165}, fps, frame: frame - 245});
  const cBadge = interpolate(badgeSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const ch3Val = Math.round(ch3P * 615);
  const movieVal = Math.round(movieP * 1350);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <Sequence durationInFrames={20} from={46}>
        <Audio src={staticFile('sfx/bar_rise.wav')} volume={0.26} />
      </Sequence>
      <Sequence durationInFrames={20} from={156}>
        <Audio playbackRate={0.88} src={staticFile('sfx/bar_rise.wav')} volume={0.26} />
      </Sequence>
      <Sequence durationInFrames={24} from={246}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.26} />
      </Sequence>

      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="cosmos" />

      {/* Top Editorial Vox Headline */}
      <div style={{left: 110, position: 'absolute', top: 82}}>
        <div style={{color: '#F6C94E', fontSize: 26, letterSpacing: 1}}>VOX ডেটা বিশ্লেষণ · মহাকাশ বাজেট তুলনা</div>
        <div style={{color: '#FFFFFF', fontSize: 60, lineHeight: 1.2, marginTop: 6}}>
          সিনেমা বনাম আসল চন্দ্র অভিযান
        </div>
      </div>

      {/* Horizontal Editorial Bar Chart (Zero heavy boxes — sleek Vox data graphics!) */}
      <div style={{left: 110, position: 'absolute', right: 110, top: 320}}>
        {/* Row 1: Chandrayaan-3 */}
        <div style={{marginBottom: 68}}>
          <div style={{alignItems: 'baseline', display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
            <span style={{color: '#34D399', fontSize: 40}}>চন্দ্রযান-৩ (ISRO · বাস্তব মহাকাশ অভিযান)</span>
            <span style={{color: '#FFFFFF', fontSize: 54}}>₹{toBanglaNum(ch3Val)} কোটি</span>
          </div>
          <div style={{background: 'rgba(255,255,255,0.08)', borderRadius: 16, height: 68, overflow: 'hidden', width: '100%'}}>
            <div
              style={{
                background: 'linear-gradient(90deg, #059669 0%, #34D399 100%)',
                borderRadius: 16,
                boxShadow: '0 0 32px rgba(52, 211, 153, 0.5)',
                height: '100%',
                width: `${ch3P * 45.5}%`,
              }}
            />
          </div>
        </div>

        {/* Row 2: Hollywood Interstellar */}
        <div>
          <div style={{alignItems: 'baseline', display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
            <span style={{color: '#FDA4AF', fontSize: 40}}>ইন্টারস্টেলার (হলিউড সিনেমা · কল্পবিজ্ঞান)</span>
            <span style={{color: '#FFFFFF', fontSize: 54}}>₹{toBanglaNum(movieVal)} কোটি</span>
          </div>
          <div style={{background: 'rgba(255,255,255,0.08)', borderRadius: 16, height: 68, overflow: 'hidden', width: '100%'}}>
            <div
              style={{
                background: 'linear-gradient(90deg, #BE123C 0%, #FB7185 100%)',
                borderRadius: 16,
                boxShadow: '0 0 32px rgba(251, 113, 133, 0.45)',
                height: '100%',
                width: `${movieP * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Vox Punchline Stamp */}
      <DocumentaryLowerThird
        accent="#34D399"
        bottom={88}
        eyebrow="অবিশ্বাস্য সাশ্রয়ী প্রযুক্তি · ISRO"
        eyebrowColor="#6EE7B7"
        fontFamily={font}
        fps={fps}
        frame={frame}
        highlightText="৫৪% কম খরচ!"
        left={110}
        opacity={cBadge}
        startFrame={244}
        title="হলিউড সিনেমার বাজেটের চেয়েও"
        titleSize={54}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};

/** BEAT 5 (29.54–38.44s): Custom 2.5D Earth-to-Moon Orbital Slingshot (40 Days!) */
const Beat5Orbit25D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const earthOrbitP = prog(frame, 10, 95);
  const transferP = prog(frame, 95, 115);
  const moonOrbitP = prog(frame, 195, 60);
  const dayCount = Math.min(40, Math.max(1, Math.round(interpolate(frame, [10, 245], [1, 40], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));

  const cam = cameraAt(frame, [
    {cam: {dolly: 35, roll: 0, x: -240, y: 0, zoom: 1.2}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 135},
    {cam: {dolly: 35, roll: 0, x: 250, y: -20, zoom: 1.22}, frame: 245},
  ]);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <Sequence durationInFrames={16} from={94}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.24} />
      </Sequence>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="cosmos" />
      <Stage camera={cam}>
        <Layer z={0}>
          <svg height={1080} style={{left: -960, position: 'absolute', top: -540}} viewBox="0 0 1920 1080" width={1920}>
            {/* Earth Concentric Elliptical Slingshot Orbits */}
            {[115, 165, 220].map((rx, i) => {
              const op = interpolate(earthOrbitP, [i * 0.25, i * 0.25 + 0.4], [0, 0.72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              return (
                <ellipse
                  cx={460 + i * 32}
                  cy={520}
                  fill="none"
                  key={rx}
                  opacity={op}
                  rx={rx}
                  ry={rx * 0.68}
                  stroke="#38BDF8"
                  strokeDasharray="10 8"
                  strokeWidth={2.5}
                />
              );
            })}

            {/* Trans-Lunar Injection Slingshot Curve (Earth → Moon) */}
            <FlowCurve
              color="#F6C94E"
              ctrl={{x: 980, y: 245}}
              from={{x: 680, y: 520}}
              progress={transferP}
              to={{x: 1460, y: 470}}
              width={7}
            />
            {transferP > 0.1 ? (
              <FlowDots
                active={transferP}
                count={5}
                ctrl={{x: 980, y: 245}}
                fps={fps}
                frame={frame}
                from={{x: 680, y: 520}}
                render={() => <circle fill="#FEF08A" r={7} />}
                to={{x: 1460, y: 470}}
                travelSeconds={1.6}
              />
            ) : null}

            {/* Moon Capture Orbits */}
            {[85, 130].map((r, i) => (
              <circle
                cx={1460}
                cy={470}
                fill="none"
                key={r}
                opacity={moonOrbitP * 0.8}
                r={r}
                stroke="#34D399"
                strokeDasharray="8 6"
                strokeWidth={2.5}
              />
            ))}

            {/* Glowing Blue Earth */}
            <g transform="translate(430 520)">
              <circle cx={0} cy={0} fill="#0284C7" opacity={0.28} r={92} />
              <circle cx={0} cy={0} fill="#0EA5E9" r={66} stroke="#BAE6FD" strokeWidth={3} />
              <path d="M -30 -20 Q 0 -35 28 -10 Q 15 22 -18 18 Z" fill="#10B981" opacity={0.78} />
            </g>

            {/* Glowing Golden-Grey Moon */}
            <g transform="translate(1460 470)">
              <circle cx={0} cy={0} fill="#F6C94E" opacity={0.2} r={62} />
              <circle cx={0} cy={0} fill="#CBD5E1" r={42} stroke="#F8FAFC" strokeWidth={2.5} />
              <circle cx={-12} cy={-8} fill="#94A3B8" r={9} />
              <circle cx={14} cy={12} fill="#94A3B8" r={7} />
            </g>
          </svg>
        </Layer>
        <ScreenLayer>
          <Callout anchor={{x: -530, y: -20, z: 0}} color="#38BDF8" dx={120} dy={-175} fontFamily={font} fontSize={30} progress={prog(frame, 18, 22)}>
            পৃথিবীর মহাকর্ষীয় স্লিংশট
          </Callout>
          <Callout anchor={{x: 500, y: -70, z: 0}} color="#34D399" dx={-110} dy={-165} fontFamily={font} fontSize={30} progress={prog(frame, 175, 22)}>
            চাঁদের কক্ষপথে প্রবেশ
          </Callout>

          {/* Top-Right Live 40-Day Mission Counter */}
          <div style={{borderRight: '6px solid #F6C94E', paddingRight: 22, position: 'absolute', right: 80, textAlign: 'right', top: 68}}>
            <div style={{color: '#FDE68A', fontSize: 24}}>মোট যাত্রাকাল</div>
            <div style={{color: '#FFFFFF', fontSize: 64, lineHeight: 1.1}}>{toBanglaNum(dayCount)} দিন</div>
          </div>

          <DocumentaryLowerThird
            accent="#F6C94E"
            bottom={78}
            eyebrow="কম জ্বালানিতে নিখুঁত কক্ষপথ কৌশল"
            eyebrowColor="#FDE68A"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText="৪০ দিনের মহাকর্ষীয় যাত্রা"
            left={84}
            startFrame={14}
            title="পৃথিবী → চাঁদ:"
            titleSize={50}
          />
        </ScreenLayer>
      </Stage>
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};

/** BEAT 6 (38.44–49.02s): 2K Historic Touchdown + 3 Camera-Glued Callouts! */
const Beat6LandingCallouts: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const cam = cameraAt(frame, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.03}, frame: 0},
    {cam: {dolly: 32, roll: 0, x: 25, y: 12, zoom: 1.12}, frame: 318},
  ]);

  return (
    <AbsoluteFill style={{background: '#040812', fontFamily: font, overflow: 'hidden'}}>
      <Sequence durationInFrames={24} from={18}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.28} />
      </Sequence>
      <Stage camera={cam}>
        <Layer z={0}>
          <Img
            src={staticFile('projects/chandrayaan-3/vikram_landing.jpg')}
            style={{height: 1080, left: -960, objectFit: 'cover', position: 'absolute', top: -540, width: 1920}}
          />
        </Layer>
        <ScreenLayer>
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, rgba(4,12,24,0.28) 0%, rgba(4,12,24,0) 45%, rgba(4,12,24,0.86) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* 3 Pinpoint Camera-Glued Callouts matching exact 2K Vikram photo pixels! */}
          <Callout anchor={{x: -145, y: -155, z: 0}} color="#F6C94E" dx={-210} dy={-140} fontFamily={font} fontSize={32} progress={prog(frame, 45, 26)}>
            বিক্রম ল্যান্ডার
          </Callout>
          <Callout anchor={{x: 475, y: 205, z: 0}} color="#34D399" dx={115} dy={-135} fontFamily={font} fontSize={32} progress={prog(frame, 108, 26)}>
            প্রজ্ঞান রোভার
          </Callout>
          <Callout anchor={{x: 495, y: -350, z: 0}} color="#38BDF8" dx={125} dy={70} fontFamily={font} fontSize={28} progress={prog(frame, 162, 26)}>
            দূরের পৃথিবী
          </Callout>

          <DocumentaryLowerThird
            accent="#34D399"
            bottom={74}
            eyebrow="২৩ আগস্ট ২০২৩ · সন্ধ্যা ৬:০৪ (IST)"
            eyebrowColor="#6EE7B7"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText="সফল সফট ল্যান্ডিং!"
            left={84}
            startFrame={16}
            title="চাঁদের দক্ষিণ মেরুতে"
            titleSize={56}
          />
        </ScreenLayer>
      </Stage>
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};

/** BEAT 7 (49.02–58.44s): World #1 South Pole Record → Shiv Shakti Point (54.82s = local 174f!) */
const Beat7ShivShakti: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const scale = interpolate(frame, [0, 282], [1.04, 1.16], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const crestSp = spring({config: {damping: 15, stiffness: 150}, fps, frame: frame - 12});
  const cCrest = interpolate(crestSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#040812', fontFamily: font, overflow: 'hidden'}}>
      <Sequence durationInFrames={16} from={16}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.24} />
      </Sequence>
      <Sequence durationInFrames={24} from={172}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.26} />
      </Sequence>
      <Img
        src={staticFile('projects/chandrayaan-3/moon_south_pole.jpg')}
        style={{
          filter: 'brightness(0.62) contrast(1.08)',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          width: '100%',
        }}
      />
      <AbsoluteFill
        style={{background: 'linear-gradient(180deg, rgba(4,10,22,0.5) 0%, rgba(4,10,22,0.18) 45%, rgba(4,10,22,0.9) 100%)'}}
      />

      {/* World #1 Historic Record Headline */}
      <div
        style={{
          left: 0,
          opacity: cCrest,
          position: 'absolute',
          right: 0,
          textAlign: 'center',
          top: 190,
          transform: `translateY(${(1 - cCrest) * 26}px)`,
        }}
      >
        <div style={{color: '#F6C94E', fontSize: 34, letterSpacing: 1.5, marginBottom: 14}}>
          ★ ঐতিহাসিক বিশ্ব রেকর্ড · ISRO ★
        </div>
        <div style={{color: '#FFFFFF', fontSize: 78, lineHeight: 1.2, textShadow: '0 14px 44px rgba(0,0,0,0.9)'}}>
          চাঁদের দক্ষিণ মেরুতে <span style={{color: '#34D399'}}>বিশ্বের ১ম দেশ ভারত</span>
        </div>
      </div>

      {/* Exact VO hit at 54.82s (local frame 174): "আর এই স্থানের নাম দেওয়া হয় শিব শক্তি পয়েন্ট!" */}
      <DocumentaryLowerThird
        accent="#F6C94E"
        bottom={92}
        eyebrow="অবতরণস্থলের আনুষ্ঠানিক নামকরণ"
        eyebrowColor="#FDE68A"
        fontFamily={font}
        fps={fps}
        frame={frame}
        highlightText="শিব শক্তি পয়েন্ট"
        left={88}
        startFrame={170}
        title="ঐতিহাসিক স্থান:"
        titleSize={60}
      />
      <CinemaGrade vignette={0.3} />
    </AbsoluteFill>
  );
};

/** BEAT 8 (58.44–63.50s): Jai Hind Comment CTA Outro */
const Beat8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const ctaSp = spring({config: {damping: 15, stiffness: 155}, fps, frame: frame - 8});
  const cCta = interpolate(ctaSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [136, 152], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#040812', fontFamily: font, opacity: fadeOut, overflow: 'hidden'}}>
      <Img
        src={staticFile('projects/chandrayaan-3/vikram_landing.jpg')}
        style={{filter: 'blur(4px) brightness(0.35)', height: '100%', objectFit: 'cover', width: '100%'}}
      />
      <AbsoluteFill style={{alignItems: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{color: '#7DD3FC', fontSize: 32, marginBottom: 18, opacity: cCta}}>
          তুমিও কি ইসরোর জন্য গর্বিত?
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 82,
            lineHeight: 1.2,
            opacity: cCta,
            textShadow: '0 14px 44px rgba(0,0,0,0.9)',
            transform: `scale(${0.88 + cCta * 0.12})`,
          }}
        >
          কমেন্টে লেখো — <span style={{color: '#F6C94E'}}>জয় হিন্দ!</span>
        </div>
        <div style={{color: '#A7CBEB', fontSize: 28, marginTop: 34, opacity: cCta}}>
          DeshExam Academy · @DeshExamAcademy
        </div>
      </AbsoluteFill>
      <CinemaGrade vignette={0.35} />
    </AbsoluteFill>
  );
};

export const Chandrayaan3VoxDemo: React.FC = () => (
  <AbsoluteFill style={{background: '#040812'}}>
    {/* Master Gemini 2.5 Pro Bengali Voiceover (-15.5 LUFS) */}
    <Audio src={staticFile('projects/chandrayaan-3/vo_master.mp3')} volume={1} />

    <Sequence durationInFrames={T.b1Hook.dur} from={T.b1Hook.from} name="B1-Hook">
      <Beat1Hook />
    </Sequence>
    <Sequence durationInFrames={T.b2Launch.dur} from={T.b2Launch.from} name="B2-Launch">
      <Beat2Launch />
    </Sequence>
    <Sequence durationInFrames={T.b3SouthPoleTarget.dur} from={T.b3SouthPoleTarget.from} name="B3-SouthPoleTarget">
      <Beat3SouthPoleTarget />
    </Sequence>
    <Sequence durationInFrames={T.b4BudgetVox.dur} from={T.b4BudgetVox.from} name="B4-BudgetVoxChart">
      <Beat4BudgetVox />
    </Sequence>
    <Sequence durationInFrames={T.b5Orbit25D.dur} from={T.b5Orbit25D.from} name="B5-Orbit25D">
      <Beat5Orbit25D />
    </Sequence>
    <Sequence durationInFrames={T.b6LandingCallouts.dur} from={T.b6LandingCallouts.from} name="B6-LandingCallouts">
      <Beat6LandingCallouts />
    </Sequence>
    <Sequence durationInFrames={T.b7ShivShakti.dur} from={T.b7ShivShakti.from} name="B7-ShivShakti">
      <Beat7ShivShakti />
    </Sequence>
    <Sequence durationInFrames={T.b8Outro.dur} from={T.b8Outro.from} name="B8-Outro">
      <Beat8Outro />
    </Sequence>
  </AbsoluteFill>
);
