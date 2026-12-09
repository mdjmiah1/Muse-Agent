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
  Layer,
  prog,
  ScreenLayer,
  Stage,
  TargetReticle,
  toBanglaNum,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export interface SatelliteRadarTargetZoomProps {
  missionKicker?: string;
  missionTitle?: string;
  /** Optional custom satellite raster map inside `remotion-studio/public/` */
  satelliteImagePath?: string;
  targetName?: string;
  targetLatDeg?: number;
  targetLonDeg?: number;
  callout1Text?: string;
  callout2Text?: string;
  takeawayText?: string;
  accentColor?: string;
  enableSfx?: boolean;
}

/**
 * RealLifeLore / Johnny Harris 3-Stage Satellite Tactical Zoom & Radar Target Lock-On Template (13s).
 * - Built-in crisp multi-scale Vector Satellite & Bathymetric Radar Map of Peninsular India & Bay of Bengal
 *   (zero pixelation even at `3.6x` lock-on zoom, plus optional `satelliteImagePath` support!)
 * - Live rolling GPS coordinates, altitude meter (`1,450 KM -> 42 KM`), rotating radar sweep, `<TargetReticle>`,
 *   camera-glued `<Callout>` badges, and dynamic scale bar!
 */
export const SatelliteRadarTargetZoomTemplate: React.FC<SatelliteRadarTargetZoomProps> = ({
  accentColor = '#22D3EE',
  callout1Text = 'শ্রীহরিকোটা (SDSC) · পুলিকট হ্রদের ব্যারিয়ার দ্বীপ',
  callout2Text = 'বঙ্গোপসাগরের পূর্বমুখী নিরাপদ রকেট গতিপথ',
  enableSfx = true,
  missionKicker = 'স্যাটেলাইট ট্যাকটিক্যাল জুম · মহাকাশ ভূগোল',
  missionTitle = 'কেন ভারতের সব রকেট শ্রীহরিকোটা থেকেই উৎক্ষেপণ হয়?',
  satelliteImagePath,
  takeawayText = 'বিষুবরেখার নৈকট্য (১৩.৭২° উ.) + পৃথিবীর ঘূর্ণন গতিবেগ + পূর্বদিকে খোলা সমুদ্র = আদর্শ রকেট বন্দর!',
  targetLatDeg = 13.72,
  targetLonDeg = 80.23,
  targetName = 'শ্রীহরিকোটা · অন্ধ্রপ্রদেশ উপকূল',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const landGradId = useSvgId('satLandGrad');
  const oceanGradId = useSvgId('satOceanGrad');
  const radarGradId = useSvgId('satRadarCone');

  const f = (sec: number) => Math.round(sec * fps);
  const tZoom1 = f(2.2);
  const tLock1 = f(3.8);
  const tZoom2 = f(6.0);
  const tLock2 = f(7.6);
  const tCallout2 = f(8.2);
  const tTakeaway = f(9.6);
  const tEnd = f(13.0);

  // Target world coordinates on our 1920x1080 peninsula map: Sriharikota sits on the east coast at (x = 92, y = 148)
  const TX = 92;
  const TY = 148;

  // 3-Stage Orbital Punch-In Camera (Macro Orbit -> Regional Coast -> Launchpad Lock-On)
  const cam = cameraAt(frame, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.02}, frame: tZoom1},
    {cam: {dolly: 35, roll: 0, x: TX * 0.72, y: TY * 0.72, zoom: 1.95}, frame: tLock1},
    {cam: {dolly: 38, roll: 0, x: TX * 0.74, y: TY * 0.74, zoom: 2.02}, frame: tZoom2},
    {cam: {dolly: 68, roll: 0, x: TX * 0.96, y: TY * 0.96, zoom: 3.15}, frame: tLock2},
    {cam: {dolly: 74, roll: 0, x: TX * 0.96, y: TY * 0.96, zoom: 3.25}, frame: tEnd},
  ]);

  // Live telemetry interpolation (Latitude, Longitude, Orbital Altitude KM)
  const lockP = interpolate(frame, [tZoom1, tLock2], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const liveLat = interpolate(lockP, [0, 1], [21.4, targetLatDeg]).toFixed(2);
  const liveLon = interpolate(lockP, [0, 1], [78.9, targetLonDeg]).toFixed(2);
  const liveAltKm = Math.round(interpolate(lockP, [0, 1], [1450, 42]));
  const scaleKm = Math.round(interpolate(lockP, [0, 1], [500, 25]));

  const currentStage = frame < tZoom1 ? 1 : frame < tZoom2 ? 2 : 3;
  const callout1P = prog(frame, tLock1 + 6, f(0.75));
  const callout2P = prog(frame, tCallout2, f(0.75));
  const trajectoryDraw = prog(frame, tLock2, f(1.2));

  const takeawaySp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tTakeaway});
  const takeawayC = interpolate(takeawaySp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const radarAngle = (frame * 2.4) % 360;

  return (
    <AbsoluteFill style={{background: '#030B16', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced Tactical SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tZoom1}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tLock1}>
            <Audio src={staticFile('sfx/console_beep.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tZoom2}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tLock2}>
            <Audio src={staticFile('sfx/console_beep.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tCallout2}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={24} from={tTakeaway}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Vector Satellite Bathymetry & Peninsula Terrain Map (Zero Pixelation at Any Zoom!) */}
        <Layer z={0}>
          {satelliteImagePath ? (
            <Img
              src={staticFile(satelliteImagePath)}
              style={{height: 1400, left: -1240, objectFit: 'cover', position: 'absolute', top: -700, width: 2480}}
            />
          ) : (
            <svg
              height={1400}
              style={{left: -1240, position: 'absolute', top: -700}}
              viewBox="-1240 -700 2480 1400"
              width={2480}
            >
              <defs>
                <radialGradient cx="50%" cy="48%" id={oceanGradId} r="65%">
                  <stop offset="0%" stopColor="#092542" />
                  <stop offset="55%" stopColor="#05172C" />
                  <stop offset="100%" stopColor="#020B17" />
                </radialGradient>
                <linearGradient id={landGradId} x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1B3B2B" />
                  <stop offset="52%" stopColor="#152E24" />
                  <stop offset="100%" stopColor="#0E221D" />
                </linearGradient>
                <linearGradient id={radarGradId} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor={accentColor} stopOpacity={0} />
                  <stop offset="100%" stopColor={accentColor} stopOpacity={0.24} />
                </linearGradient>
              </defs>

              {/* Deep Satellite Ocean Base */}
              <rect fill={`url(#${oceanGradId})`} height={1400} width={2480} x={-1240} y={-700} />

              {/* Latitude / Longitude Graticule Grid */}
              {[-800, -400, 0, 400, 800].map((gx) => (
                <line
                  key={`vx-${gx}`}
                  stroke="rgba(56, 189, 248, 0.14)"
                  strokeDasharray="6 6"
                  strokeWidth={1}
                  x1={gx}
                  x2={gx}
                  y1={-700}
                  y2={700}
                />
              ))}
              {[-450, -225, 0, 225, 450].map((gy) => (
                <line
                  key={`hy-${gy}`}
                  stroke="rgba(56, 189, 248, 0.14)"
                  strokeDasharray="6 6"
                  strokeWidth={1}
                  x1={-1240}
                  x2={1240}
                  y1={gy}
                  y2={gy}
                />
              ))}

              {/* Continental Shelf Bathymetry Contour Glow around Peninsular India */}
              <path
                d="M -530 -450 L -380 -210 L -295 45 L -185 285 L -65 445 L 45 365 L 118 195 L 162 45 L 285 -95 L 455 -235 L 540 -450 Z"
                fill="rgba(14, 116, 144, 0.18)"
                stroke="rgba(34, 211, 238, 0.25)"
                strokeWidth={2}
              />

              {/* Peninsular India Landmass Silhouette + Topographic Relief Contours */}
              <path
                d="M -485 -450 L -355 -220 L -275 35 L -175 268 L -68 418 L 28 342 L 92 182 L 104 126 L 142 32 L 264 -102 L 422 -240 L 495 -450 Z"
                fill={`url(#${landGradId})`}
                stroke="#34D399"
                strokeOpacity={0.65}
                strokeWidth={2.4}
              />
              {/* Western Ghats & Deccan Plateau Topographic Ridges */}
              <path
                d="M -310 -180 Q -210 55 -95 350"
                fill="none"
                stroke="rgba(167, 243, 208, 0.22)"
                strokeWidth={8}
              />
              <path
                d="M -180 -160 Q -40 -70 115 -10"
                fill="none"
                stroke="rgba(56, 189, 248, 0.28)"
                strokeWidth={2}
              />
              <path
                d="M -140 20 Q -15 80 96 118"
                fill="none"
                stroke="rgba(56, 189, 248, 0.28)"
                strokeWidth={2}
              />

              {/* Sri Lanka Island Silhouette for Geographic Context */}
              <path
                d="M 15 430 Q 52 442 62 495 Q 48 545 12 538 Q -14 505 15 430 Z"
                fill={`url(#${landGradId})`}
                stroke="#34D399"
                strokeOpacity={0.5}
                strokeWidth={1.8}
              />

              {/* Geographic Labels on Map (fade out macro ocean label on tight Stage 3 lock-on) */}
              <text fill="rgba(226,232,240,0.45)" fontFamily={font} fontSize={26} x={-215} y={-60}>
                দক্ষিণ ভারত
              </text>
              <text
                fill="rgba(56,189,248,0.45)"
                fontFamily={font}
                fontSize={28}
                opacity={1 - prog(frame, tZoom2, f(0.8))}
                x={275}
                y={135}
              >
                বঙ্গোপসাগর (Bay of Bengal)
              </text>
              <text fill="rgba(56,189,248,0.38)" fontFamily={font} fontSize={24} x={-595} y={165}>
                আরব সাগর
              </text>

              {/* High-Detail Sriharikota Barrier Island & Launchpad Complex at (TX=92, TY=148) */}
              <g transform={`translate(${TX} ${TY})`}>
                {/* Rotating Radar Sweep Wedge */}
                <g transform={`rotate(${radarAngle})`}>
                  <path d="M 0 0 L 130 -34 A 135 135 0 0 1 130 34 Z" fill={`url(#${radarGradId})`} />
                </g>

                {/* Concentric Tactical Range Rings */}
                <circle cx={0} cy={0} fill="none" r={42} stroke={accentColor} strokeDasharray="4 4" strokeOpacity={0.65} strokeWidth={1.4} />
                <circle cx={0} cy={0} fill="none" r={92} stroke={accentColor} strokeDasharray="6 6" strokeOpacity={0.4} strokeWidth={1.2} />
                <circle cx={0} cy={0} fill="none" r={155} stroke={accentColor} strokeOpacity={0.2} strokeWidth={1} />

                {/* Barrier Island Spit & Launch Pads SLP / FLP */}
                <ellipse cx={2} cy={0} fill="#34D399" rx={5.5} ry={16} />
                <circle cx={3} cy={-5} fill="#F6C94E" r={2.6} />
                <circle cx={3} cy={6} fill="#F6C94E" r={2.6} />

                {/* Eastward Rocket Orbital Trajectory Arc over Bay of Bengal */}
                {trajectoryDraw > 0.01 ? (
                  <path
                    d="M 4 0 Q 145 -18 295 42"
                    fill="none"
                    stroke="#F6C94E"
                    strokeDasharray={320}
                    strokeDashoffset={320 * (1 - trajectoryDraw)}
                    strokeLinecap="round"
                    strokeWidth={3.2}
                  />
                ) : null}
              </g>
            </svg>
          )}
        </Layer>

        {/* Screen-Space Tactical Radar HUD, TargetReticle & Camera-Glued Callouts */}
        <ScreenLayer>
          {/* Lock-On Target Reticle Centered on Screen Once Locked */}
          <TargetReticle
            color={currentStage === 3 ? '#F6C94E' : accentColor}
            fps={fps}
            frame={frame}
            radius={66}
            startFrame={tLock1 - 8}
            x={960}
            y={540}
          />

          {/* Camera-Glued Callouts Anchored to World Coordinates! */}
          <Callout
            anchor={{x: TX, y: TY, z: 0}}
            color="#F6C94E"
            dx={-270}
            dy={-125}
            fontFamily={font}
            fontSize={28}
            progress={callout1P}
          >
            {callout1Text}
          </Callout>

          <Callout
            anchor={{x: TX + 52, y: TY + 6, z: 0}}
            color={accentColor}
            dx={65}
            dy={138}
            fontFamily={font}
            fontSize={27}
            progress={callout2P}
          >
            {callout2Text}
          </Callout>

          {/* Top-Left Mission Title Box */}
          <div
            style={{
              backdropFilter: 'blur(12px)',
              background: 'rgba(5, 16, 30, 0.86)',
              border: `1.5px solid ${accentColor}66`,
              borderLeft: `6px solid ${accentColor}`,
              borderRadius: 14,
              left: 48,
              padding: '12px 24px',
              position: 'absolute',
              top: 32,
            }}
          >
            <div style={{color: accentColor, fontSize: 19, letterSpacing: 0.8}}>{missionKicker}</div>
            <div style={{color: '#FFFFFF', fontSize: 34, lineHeight: 1.22, marginTop: 2}}>{missionTitle}</div>
          </div>

          {/* Top-Right Live Satellite GPS & Altitude Telemetry Readout */}
          <div
            style={{
              backdropFilter: 'blur(12px)',
              background: 'rgba(5, 16, 30, 0.88)',
              border: '1.5px solid rgba(34, 211, 238, 0.45)',
              borderRadius: 14,
              color: '#E2E8F0',
              fontSize: 21,
              padding: '14px 24px',
              position: 'absolute',
              right: 48,
              top: 32,
              width: 435,
            }}
          >
            <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between', marginBottom: 6, whiteSpace: 'nowrap'}}>
              <span style={{color: '#F6C94E', fontSize: 19}}>● SAT-LOCK · ধাপ {toBanglaNum(currentStage)}/৩</span>
              <span style={{color: accentColor, fontSize: 19}}>ALT {toBanglaNum(liveAltKm)} কিমি</span>
            </div>
            <div style={{color: '#FFFFFF', fontSize: 24, letterSpacing: 0.6}}>
              {liveLat}° N · {liveLon}° E
            </div>
            <div style={{color: '#94A3B8', fontSize: 20, marginTop: 4}}>{targetName}</div>
          </div>

          {/* Bottom-Right Live Map Scale Bar */}
          <div
            style={{
              backdropFilter: 'blur(8px)',
              background: 'rgba(5, 16, 30, 0.78)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 10,
              bottom: 112,
              color: '#CBD5E1',
              fontSize: 19,
              padding: '8px 18px',
              position: 'absolute',
              right: 52,
            }}
          >
            <div style={{marginBottom: 4, textAlign: 'center'}}>স্কেল: ০ — {toBanglaNum(scaleKm)} কিমি</div>
            <div
              style={{
                borderBottom: `2.5px solid ${accentColor}`,
                borderLeft: `2.5px solid ${accentColor}`,
                borderRight: `2.5px solid ${accentColor}`,
                height: 7,
                width: 136,
              }}
            />
          </div>

          {/* Bottom Takeaway Banner */}
          {takeawayC > 0.005 ? (
            <div
              style={{
                alignItems: 'center',
                backdropFilter: 'blur(14px)',
                background: 'rgba(6, 18, 34, 0.94)',
                border: '1.5px solid rgba(246, 201, 78, 0.58)',
                borderRadius: 999,
                bottom: 30,
                boxShadow: '0 16px 42px rgba(0,0,0,0.72)',
                color: '#FFFFFF',
                display: 'flex',
                fontSize: 26,
                gap: 14,
                left: '50%',
                opacity: takeawayC,
                padding: '12px 36px',
                position: 'absolute',
                transform: `translateX(-50%) translateY(${(1 - takeawayC) * 24}px)`,
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  background: '#F6C94E',
                  borderRadius: '50%',
                  boxShadow: '0 0 12px #F6C94E',
                  display: 'inline-block',
                  height: 11,
                  width: 11,
                }}
              />
              <span>{takeawayText}</span>
            </div>
          ) : null}

          <CinemaGrade grain={0.038} vignette={0.32} warmBloom={0.08} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
