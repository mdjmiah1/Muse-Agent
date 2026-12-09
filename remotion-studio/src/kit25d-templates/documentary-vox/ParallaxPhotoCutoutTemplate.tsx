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
  ContactShadow,
  DocumentaryLowerThird,
  idle,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  SvgLit,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export interface ParallaxPhotoCutoutProps {
  /** Far background environment image (`remotion-studio/public/...`) */
  backgroundImagePath?: string;
  /** Optional transparent PNG cutout for the hero foreground (`z=0`); defaults to built-in 2.5D Vikram Lunar Lander */
  cutoutImagePath?: string;
  /** Giant display word/year sliding in mid-plane (`z=280`) BEHIND the hero cutout */
  backdropWord?: string;
  backdropSubword?: string;
  leftCalloutLabel?: string;
  rightCalloutLabel?: string;
  eyebrow?: string;
  title?: string;
  highlightText?: string;
  accentColor?: string;
  enableSfx?: boolean;
}

const SPACE_MOTES = [
  {r: 6, seed: 1.2, x: -690, y: -250},
  {r: 9, seed: 2.6, x: -310, y: -340},
  {r: 5, seed: 3.9, x: 260, y: -290},
  {r: 8, seed: 5.1, x: 680, y: -160},
  {r: 7, seed: 6.4, x: -520, y: 180},
  {r: 6, seed: 7.8, x: 560, y: 210},
];

/**
 * Built-in Key-Lit 2.5D ISRO Vikram Lunar Lander Cutout (used when no custom transparent PNG `cutoutImagePath` is passed).
 * Strictly non-human / non-avatar per CLAUDE.md Rule 1.
 */
const VikramLanderCutout25D: React.FC = () => {
  const foilTopId = useSvgId('landerFoilTop');
  const foilSideId = useSvgId('landerFoilSide');
  const solarId = useSvgId('landerSolar');
  const domeId = useSvgId('landerDome');
  const metalId = useSvgId('landerMetal');

  return (
    <svg height={600} style={{overflow: 'visible'}} viewBox="-340 -310 680 600" width={680}>
      <defs>
        <SvgLit base="#EAB308" id={foilTopId} />
        <SvgLit base="#B45309" id={foilSideId} />
        <SvgLit base="#1D4ED8" id={solarId} />
        <SvgLit base="#F59E0B" id={domeId} />
        <SvgLit base="#64748B" id={metalId} />
      </defs>

      {/* Shock-Absorbing Quad Landing Struts & Footpads */}
      <g stroke="#94A3B8" strokeLinecap="round" strokeWidth={10}>
        <line x1={-115} x2={-235} y1={85} y2={225} />
        <line x1={-60} x2={-235} y1={115} y2={225} />
        <line x1={115} x2={235} y1={85} y2={225} />
        <line x1={60} x2={235} y1={115} y2={225} />
        <line x1={-75} x2={-135} y1={115} y2={245} />
        <line x1={75} x2={135} y1={115} y2={245} />
      </g>
      {/* Dish Footpads */}
      {[-235, -135, 135, 235].map((fx, i) => (
        <g key={i} transform={`translate(${fx} ${i === 1 || i === 2 ? 248 : 228})`}>
          <ellipse cx={0} cy={4} fill="#334155" rx={32} ry={10} stroke="#CBD5E1" strokeWidth={2.5} />
          <ellipse cx={0} cy={0} fill={`url(#${domeId})`} rx={20} ry={6} />
        </g>
      ))}

      {/* Left Deploying Solar Panel Wing */}
      <g transform="translate(-165 -35) rotate(-14)">
        <polygon
          fill={`url(#${solarId})`}
          points="-135,-85 -8,-95 -8,75 -135,65"
          stroke="#60A5FA"
          strokeWidth={3.5}
        />
        <line stroke="rgba(191,219,254,0.45)" strokeWidth={1.8} x1={-92} x2={-92} y1={-88} y2={68} />
        <line stroke="rgba(191,219,254,0.45)" strokeWidth={1.8} x1={-50} x2={-50} y1={-91} y2={71} />
        <line stroke="rgba(191,219,254,0.45)" strokeWidth={1.8} x1={-135} x2={-8} y1={-32} y2={-40} />
        <line stroke="rgba(191,219,254,0.45)" strokeWidth={1.8} x1={-135} x2={-8} y1={18} y2={14} />
      </g>

      {/* Central Thruster Nozzles underneath Hull */}
      <polygon fill="#1E293B" points="-55,118 -25,118 -15,158 -65,158" stroke="#64748B" strokeWidth={2} />
      <polygon fill="#1E293B" points="25,118 55,118 65,158 15,158" stroke="#64748B" strokeWidth={2} />

      {/* Main Isometric Golden Kapton Thermal Foil Hull */}
      {/* Left Lit Facet */}
      <polygon
        fill={`url(#${foilTopId})`}
        points="-148,-95 0,-118 0,122 -136,98"
        stroke="#FEF08A"
        strokeWidth={2.5}
      />
      {/* Right Shaded Facet */}
      <polygon
        fill={`url(#${foilSideId})`}
        points="0,-118 148,-92 136,98 0,122"
        stroke="#F59E0B"
        strokeWidth={2.5}
      />
      {/* Foil Quilted Wrinkle Seam Lines */}
      <line stroke="rgba(254, 240, 138, 0.45)" strokeWidth={1.6} x1={-140} x2={0} y1={-25} y2={-42} />
      <line stroke="rgba(254, 240, 138, 0.38)" strokeWidth={1.6} x1={-138} x2={0} y1={42} y2={30} />
      <line stroke="rgba(120, 53, 15, 0.5)" strokeWidth={1.6} x1={0} x2={140} y1={-42} y2={-22} />
      <line stroke="rgba(120, 53, 15, 0.5)" strokeWidth={1.6} x1={0} x2={138} y1={30} y2={42} />

      {/* Indian Tricolor Emblem Plaque on Front Hull */}
      <g transform="translate(-86 -16)">
        <rect fill="#FFFFFF" height={34} rx={3} stroke="#E2E8F0" strokeWidth={1.5} width={52} x={0} y={0} />
        <rect fill="#FF9933" height={11} width={52} x={0} y={0} />
        <rect fill="#138808" height={11} width={52} x={0} y={23} />
        <circle cx={26} cy={17} fill="none" r={4.2} stroke="#1E3A8A" strokeWidth={1.4} />
      </g>

      {/* Deployed Rover Ramp on Right Side */}
      <polygon
        fill={`url(#${metalId})`}
        points="95,48 250,210 215,222 70,66"
        stroke="#E2E8F0"
        strokeWidth={2}
      />

      {/* Top Sensor Deck, Thermal Dome & High-Gain Dish Antenna */}
      <ellipse cx={0} cy={-118} fill="#78350F" rx={118} ry={22} stroke="#FCD34D" strokeWidth={2} />
      <path d="M -68 -122 A 68 58 0 0 1 68 -122 Z" fill={`url(#${domeId})`} stroke="#FEF08A" strokeWidth={2} />
      {/* High-Gain Dish */}
      <g transform="translate(82 -162) rotate(22)">
        <line stroke="#CBD5E1" strokeWidth={5} x1={0} x2={0} y1={12} y2={46} />
        <path d="M -38 0 A 42 24 0 0 0 38 0 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={2} />
        <line stroke="#38BDF8" strokeWidth={3} x1={0} x2={0} y1={0} y2={-22} />
        <circle cx={0} cy={-24} fill="#38BDF8" r={4.5} />
      </g>
    </svg>
  );
};

/**
 * Vox / Apple / Netflix 3-Plane 2.5D Depth-Separated Cutout & Giant Kinetic Backdrop Typography Template.
 * - Far Layer (`z=850`): Atmospheric background photo
 * - Mid Layer (`z=280`): Giant kinetic Bangla/Year display typography gliding BEHIND the foreground subject
 * - Hero Layer (`z=0`): Key-lit foreground subject cutout + `<ContactShadow>`
 * - Screen Layer: Camera-glued `<Callout>` badges + `<DocumentaryLowerThird>`
 */
export const ParallaxPhotoCutoutTemplate: React.FC<ParallaxPhotoCutoutProps> = ({
  accentColor = '#F6C94E',
  backdropSubword = 'LUNAR SOUTH POLE · 69.37° S',
  backdropWord = 'চন্দ্রযান-৩',
  backgroundImagePath = 'templates/documentary-vox/lunar_south_pole_horizon.jpg',
  cutoutImagePath,
  enableSfx = true,
  eyebrow = '২৩ আগস্ট ২০২৩ · চাঁদের দক্ষিণ মেরু অভিযান',
  highlightText = 'শিবশক্তি পয়েন্ট',
  leftCalloutLabel = 'সৌর প্যানেল ও নেভিগেশন সেন্সর',
  rightCalloutLabel = 'শক-অ্যাবজর্ভার ল্যান্ডিং লেগ ও র‍্যাম্প',
  title = 'বিক্রম ল্যান্ডার ·',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tTextEnter = f(0.45);
  const tCallout1 = f(2.8);
  const tCallout2 = f(4.8);
  const tLowerThird = f(6.8);
  const tEnd = f(12.0);

  // True 2.5D Dolly push-in (creates unmistakable parallax between Far photo, Mid giant text, and Foreground subject!)
  const cam = cameraAt(frame, [
    {cam: {dolly: -28, roll: -0.4, x: -24, y: 12, zoom: 0.98}, frame: 0},
    {cam: {dolly: 24, roll: 0, x: 8, y: -4, zoom: 1.06}, frame: f(5.5)},
    {cam: {dolly: 62, roll: 0.3, x: 26, y: -12, zoom: 1.13}, frame: tEnd},
  ]);

  // Mid-plane giant text horizontal glide
  const textSlideX = interpolate(frame, [0, tEnd], [-95, 85], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textEnter = prog(frame, tTextEnter, f(0.9));

  // Hero cutout entrance spring + subtle alive float
  const heroSp = spring({config: {damping: 16, stiffness: 115}, fps, frame: frame - f(0.15)});
  const heroC = interpolate(heroSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const heroBreath = idle(frame, 3.1, 0.5).y;

  const callout1P = prog(frame, tCallout1, f(0.8));
  const callout2P = prog(frame, tCallout2, f(0.8));

  return (
    <AbsoluteFill style={{background: '#030711', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={f(0.15)}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tTextEnter}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={16} from={tCallout1}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tCallout2}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={24} from={tLowerThird}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Plane 1 (Far z=850): Atmospheric Lunar / Historical Environment Backdrop */}
        <Layer z={850}>
          <div
            style={{
              height: 1800,
              left: -1600,
              overflow: 'hidden',
              position: 'absolute',
              top: -900,
              width: 3200,
            }}
          >
            <Img
              src={staticFile(backgroundImagePath)}
              style={{
                filter: 'brightness(0.46) contrast(1.12) saturate(0.9)',
                height: '100%',
                objectFit: 'cover',
                width: '100%',
              }}
            />
            <div
              style={{
                background:
                  'radial-gradient(ellipse at 50% 42%, rgba(56, 189, 248, 0.14) 0%, rgba(3, 7, 18, 0.75) 75%)',
                inset: 0,
                position: 'absolute',
              }}
            />
          </div>
        </Layer>

        {/* Plane 2 (Midground z=280): Giant Kinetic Display Typography BEHIND the Hero Subject! */}
        <Layer z={280}>
          <div
            style={{
              left: -1100,
              opacity: textEnter,
              pointerEvents: 'none',
              position: 'absolute',
              textAlign: 'center',
              top: -315,
              transform: `translateX(${textSlideX}px) translateY(${(1 - textEnter) * 32}px)`,
              width: 2200,
            }}
          >
            <div
              style={{
                color: 'rgba(56, 189, 248, 0.72)',
                fontSize: 28,
                letterSpacing: 7,
                marginBottom: 4,
              }}
            >
              {backdropSubword}
            </div>
            <div
              style={{
                WebkitTextStroke: '3px rgba(246, 201, 78, 0.62)',
                color: 'rgba(255, 255, 255, 0.14)',
                fontSize: 232,
                letterSpacing: 4,
                lineHeight: 1.05,
                textShadow: '0 0 80px rgba(246, 201, 78, 0.22)',
                whiteSpace: 'nowrap',
              }}
            >
              {backdropWord}
            </div>
          </div>
        </Layer>

        {/* Plane 3 (Hero Foreground z=0): Separated Cutout Subject + ContactShadow */}
        <Layer z={0}>
          <div
            style={{
              left: -340,
              opacity: heroC,
              position: 'absolute',
              top: -265,
              transform: `translateY(${(1 - heroC) * 48 + heroBreath}px) scale(${0.92 + heroC * 0.08})`,
              width: 680,
            }}
          >
            <ContactShadow opacity={0.72} width={560} x={340} y={535} />

            {cutoutImagePath ? (
              <Img
                src={staticFile(cutoutImagePath)}
                style={{
                  filter: 'drop-shadow(0 30px 48px rgba(0,0,0,0.78))',
                  height: 560,
                  objectFit: 'contain',
                  width: 680,
                }}
              />
            ) : (
              <div style={{filter: 'drop-shadow(0 28px 46px rgba(0,0,0,0.75))'}}>
                <VikramLanderCutout25D />
              </div>
            )}
          </div>
        </Layer>

        {/* Plane 4 (Near Foreground z=-220): Drifting Bokeh Dust Passing the Camera Lens */}
        <Layer blur fadeNear z={-220}>
          {SPACE_MOTES.map((m, idx) => {
            const dx = Math.sin(frame * 0.02 + m.seed) * 34;
            const dy = Math.cos(frame * 0.016 + m.seed) * 24;
            return (
              <div
                key={idx}
                style={{
                  background:
                    idx % 2 === 0
                      ? 'radial-gradient(circle, rgba(246, 201, 78, 0.55) 0%, transparent 72%)'
                      : 'radial-gradient(circle, rgba(56, 189, 248, 0.52) 0%, transparent 72%)',
                  borderRadius: '50%',
                  height: m.r * 3,
                  left: m.x + dx,
                  opacity: 0.5,
                  position: 'absolute',
                  top: m.y + dy,
                  width: m.r * 3,
                }}
              />
            );
          })}
        </Layer>

        {/* Screen-Space Camera-Tracked Callouts & Lower-Third */}
        <ScreenLayer>
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(3,7,18,0) 0%, rgba(3,7,18,0.88) 100%)',
              bottom: 0,
              height: 250,
              left: 0,
              pointerEvents: 'none',
              position: 'absolute',
              right: 0,
            }}
          />

          <Callout
            anchor={{x: -185, y: -45, z: 0}}
            color="#38BDF8"
            dx={-230}
            dy={-110}
            fontFamily={font}
            fontSize={30}
            progress={callout1P}
          >
            {leftCalloutLabel}
          </Callout>

          <Callout
            anchor={{x: 185, y: 150, z: 0}}
            color={accentColor}
            dx={220}
            dy={-55}
            fontFamily={font}
            fontSize={30}
            progress={callout2P}
          >
            {rightCalloutLabel}
          </Callout>

          <DocumentaryLowerThird
            accent={accentColor}
            bottom={62}
            eyebrow={eyebrow}
            eyebrowColor="#BAE6FD"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText={highlightText}
            left={84}
            startFrame={tLowerThird}
            title={title}
            titleSize={56}
          />

          <CinemaGrade grain={0.045} vignette={0.34} warmBloom={0.14} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
