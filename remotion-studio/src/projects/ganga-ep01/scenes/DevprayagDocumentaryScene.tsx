import React from 'react';
import {
  AbsoluteFill,
  Audio,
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
  Layer,
  prog,
  ScreenLayer,
  Stage,
  useBanglaFont,
} from '../../../kit25d';

/**
 * Photorealistic Beat-by-Beat Documentary Scene 2 (0:23.30 – 0:48.50 = 756 frames @ 30fps)
 * Upgraded with camera-tracked `<Callout />` leader lines glued directly to the Gomukh ice cave
 * and the exact Bhagirathi + Alaknanda + Devprayag whitewater confluence!
 */
export const DevprayagDocumentaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  // Beat 1: Exam Trap Slam (0..92f)
  const b1Op = interpolate(frame, [0, 6, 84, 94], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const trapSp = spring({config: {damping: 14, stiffness: 170}, fps, frame: frame - 6});
  const cTrap = interpolate(trapSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Beat 2: 8K Gangotri Glacier → Gomukh Cave Camera Push-In (92..262f)
  const b2Op = interpolate(frame, [88, 98, 254, 266], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const b2Cam = cameraAt(frame - 92, [
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.04}, frame: 0},
    {cam: {dolly: 35, roll: 0, x: -130, y: 20, zoom: 1.22}, frame: 170},
  ]);
  const gomukhCalloutP = prog(frame, 132, 26);

  // Beat 3–5: 8K Devprayag Aerial Confluence Camera Choreography (262..756f)
  const b345Op = interpolate(frame, [258, 270, 744, 756], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const devCam = cameraAt(frame - 262, [
    {cam: {dolly: 45, roll: 0, x: 240, y: -35, zoom: 1.3}, frame: 0},
    {cam: {dolly: 45, roll: 0, x: 220, y: -30, zoom: 1.28}, frame: 105},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.02}, frame: 168},
    {cam: {dolly: 12, roll: 0, x: 0, y: 12, zoom: 1.07}, frame: 494},
  ]);

  const alakCalloutP = prog(frame, 278, 24);
  const bhagCalloutP = prog(frame, 412, 24);
  const devCalloutP = prog(frame, 434, 28);

  return (
    <AbsoluteFill style={{background: '#050E1C', fontFamily: font, overflow: 'hidden'}}>
      {/* Exact Impact-Synced SFX */}
      <Sequence durationInFrames={16} from={10}>
        <Audio src={staticFile('sfx/wrong_buzz.wav')} volume={0.24} />
      </Sequence>
      <Sequence durationInFrames={16} from={92}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={16} from={262}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={16} from={430}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.24} />
      </Sequence>
      <Sequence durationInFrames={24} from={562}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.26} />
      </Sequence>

      {/* BEAT 1: Dramatic Exam Trap Opener (0..92f) */}
      {b1Op > 0.01 ? (
        <AbsoluteFill style={{opacity: b1Op}}>
          <Img
            src={staticFile('projects/ganga-ep01/gangotri_glacier.jpg')}
            style={{filter: 'blur(8px) brightness(0.32) saturate(0.4)', height: '100%', objectFit: 'cover', width: '100%'}}
          />
          <AbsoluteFill style={{alignItems: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            <div
              style={{
                background: 'rgba(220, 38, 38, 0.22)',
                border: '2.5px solid #F87171',
                borderRadius: 99,
                color: '#FCA5A5',
                fontSize: 30,
                marginBottom: 26,
                opacity: cTrap,
                padding: '10px 36px',
                transform: `scale(${0.85 + cTrap * 0.15})`,
              }}
            >
              ⚠ EXAM TRAP · সতর্কতা
            </div>
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 76,
                lineHeight: 1.25,
                opacity: cTrap,
                textAlign: 'center',
                textShadow: '0 12px 42px rgba(0,0,0,0.85)',
                transform: `translateY(${(1 - cTrap) * 28}px)`,
              }}
            >
              পরীক্ষার সবচেয়ে বড় ফাঁদ!
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}

      {/* BEAT 2: 8K Gangotri Glacier & Camera-Tracked Gomukh Cave Callout (92..262f) */}
      {b2Op > 0.01 ? (
        <AbsoluteFill style={{opacity: b2Op}}>
          <Stage camera={b2Cam}>
            <Layer z={0}>
              <Img
                src={staticFile('projects/ganga-ep01/gangotri_glacier.jpg')}
                style={{height: 1080, left: -960, objectFit: 'cover', position: 'absolute', top: -540, width: 1920}}
              />
            </Layer>
            <ScreenLayer>
              <AbsoluteFill
                style={{
                  background: 'linear-gradient(180deg, rgba(4,12,24,0.28) 0%, rgba(4,12,24,0.08) 48%, rgba(4,12,24,0.82) 100%)',
                  pointerEvents: 'none',
                }}
              />
              {/* Glued Callout pointing directly into Gomukh Glacier Cave Mouth! */}
              <Callout
                anchor={{x: -410, y: 75, z: 0}}
                color="#38BDF8"
                dx={220}
                dy={-210}
                fontFamily={font}
                fontSize={34}
                progress={gomukhCalloutP}
              >
                গোমুখ গুহা → ভাগীরথী নদী
              </Callout>

              <DocumentaryLowerThird
                accent="#38BDF8"
                eyebrow="উত্তরাখণ্ড · গঙ্গোত্রী হিমবাহ"
                eyebrowColor="#BAE6FD"
                fontFamily={font}
                fps={fps}
                frame={frame}
                startFrame={104}
                title="ভাগীরথী নদী"
                titleSize={64}
              />
            </ScreenLayer>
          </Stage>
        </AbsoluteFill>
      ) : null}

      {/* BEAT 3, 4 & 5: 8K Devprayag Aerial Drone Confluence + 3 Camera-Glued Callouts (262..756f) */}
      {b345Op > 0.01 ? (
        <AbsoluteFill style={{opacity: b345Op}}>
          <Stage camera={devCam}>
            <Layer z={0}>
              <Img
                src={staticFile('projects/ganga-ep01/devprayag_aerial.jpg')}
                style={{height: 1080, left: -960, objectFit: 'cover', position: 'absolute', top: -540, width: 1920}}
              />
            </Layer>
            <ScreenLayer>
              <AbsoluteFill
                style={{
                  background:
                    'linear-gradient(180deg, rgba(4,12,24,0.34) 0%, rgba(4,12,24,0.06) 48%, rgba(4,12,24,0.84) 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* 1. Right River Callout: Alaknanda (glued to emerald river arm) */}
              <Callout
                anchor={{x: 440, y: -40, z: 0}}
                color="#2DD4BF"
                dx={135}
                dy={-185}
                fontFamily={font}
                fontSize={32}
                progress={alakCalloutP}
              >
                অলকনন্দা (সতোপন্থ)
              </Callout>

              {/* 2. Left River Callout: Bhagirathi (glued to turquoise river arm) */}
              <Callout
                anchor={{x: -440, y: -25, z: 0}}
                color="#38BDF8"
                dx={-135}
                dy={-185}
                fontFamily={font}
                fontSize={32}
                progress={bhagCalloutP}
              >
                ভাগীরথী (গোমুখ)
              </Callout>

              {/* 3. Center Whitewater Confluence Callout: Devprayag = Ganga (keeps whitewater 100% uncovered!) */}
              <Callout
                anchor={{x: -10, y: 125, z: 0}}
                color="#F6C94E"
                dx={165}
                dy={-245}
                fontFamily={font}
                fontSize={36}
                progress={devCalloutP}
              >
                দেবপ্রয়াগ = গঙ্গা
              </Callout>

              {/* Beat 5 Animated Broadcast Documentary Lower-Third (word-by-word spring-up + golden highlight!) */}
              <DocumentaryLowerThird
                accent="#F6C94E"
                eyebrow="✦ পরীক্ষার চূড়ান্ত উত্তর"
                eyebrowColor="#FDE68A"
                fontFamily={font}
                fps={fps}
                frame={frame}
                highlightText="দেবপ্রয়াগ → গঙ্গা"
                startFrame={558}
                title="ভাগীরথী + অলকনন্দা ="
                titleSize={54}
              />
            </ScreenLayer>
          </Stage>
        </AbsoluteFill>
      ) : null}

      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
