import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { CinematicShot } from "./components/CameraRig";
import {
  Scene03_CrossSectionCutaway,
  Scene04_SubglacialTunnel,
  Scene05_SedimentTransport,
  Scene06_SedimentDeposition,
  Scene07_SedimentBuildupDetail,
} from "./scenes/CrossSectionShots";
import {
  Scene10_EskerReveal,
  Scene11_RidgeMorph,
  Scene12_AerialTracking,
  Scene13_WideEskerLandscape,
  Scene14_FinalEducationalReveal,
} from "./scenes/EskerRevealShots";
import {
  Scene01_GlacierEstablishing,
  Scene02_GlacierTerrain,
  Scene08_GlacierMelting,
  Scene09_IceRetreat,
} from "./scenes/GlacierShots";

export const ESKER_TOTAL_FRAMES = 1050; // 35.0s @ 30fps (synced to 34.85s Bengali VO)

const ENABLE_NARRATION = true;
const ENABLE_AMBIENT_BGM = false;

export const EskerVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#06111c" }}>
      {ENABLE_NARRATION && (
        <Audio src={staticFile("projects/esker-explainer/vo_master.mp3")} />
      )}
      {ENABLE_AMBIENT_BGM && (
        <Audio src={staticFile("projects/esker-explainer/ambient_bgm.mp3")} volume={0.2} />
      )}

      {/* Subtle Verified Transition SFX at Key Geological Cutaways */}
      <Sequence from={164} durationInFrames={40}>
        <Audio src={staticFile("sfx/whoosh_cam.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={596} durationInFrames={40}>
        <Audio src={staticFile("sfx/whoosh_cam.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={677} durationInFrames={40}>
        <Audio src={staticFile("sfx/whoosh_cam.wav")} volume={0.16} />
      </Sequence>

      {/* SHOT 01 (0–114f / 0.0–3.8s): "হিমবাহের বয়ে আনা পলি থেকেই তৈরি হয় এক বিশেষ ভূমিরূপ..." */}
      <CinematicShot from={0} durationInFrames={114} isFirst={true}>
        <Scene01_GlacierEstablishing durationInFrames={114} />
      </CinematicShot>

      {/* SHOT 02 (114–168f / 3.8–5.6s): "...যার নাম এসকার।" */}
      <CinematicShot from={114} durationInFrames={54}>
        <Scene02_GlacierTerrain durationInFrames={64} />
      </CinematicShot>

      {/* SHOT 03 (168–263f / 5.6–8.75s): "হিমবাহের নিচে প্রবাহিত গলিত জল বয়ে নিয়ে যায়..." */}
      <CinematicShot from={168} durationInFrames={95}>
        <Scene03_CrossSectionCutaway durationInFrames={105} />
      </CinematicShot>

      {/* SHOT 05 (263–330f / 8.75–11.0s): "...বালি, নুড়ি ও পলি।" */}
      <CinematicShot from={263} durationInFrames={67}>
        <Scene05_SedimentTransport durationInFrames={77} />
      </CinematicShot>

      {/* SHOT 04 (330–444f / 11.0–14.8s): "এই জলস্রোত বরফের নিচের সুড়ঙ্গ দিয়ে প্রবাহিত হওয়ার সময়..." */}
      <CinematicShot from={330} durationInFrames={114}>
        <Scene04_SubglacialTunnel durationInFrames={124} />
      </CinematicShot>

      {/* SHOT 06 (444–513f / 14.8–17.1s): "...এসব উপাদান সেখানে জমা হতে থাকে।" */}
      <CinematicShot from={444} durationInFrames={69}>
        <Scene06_SedimentDeposition durationInFrames={79} />
      </CinematicShot>

      {/* SHOT 07 (513–600f / 17.1–20.0s): "ধীরে ধীরে তৈরি হয় দীর্ঘ পলির স্তূপ।" */}
      <CinematicShot from={513} durationInFrames={87}>
        <Scene07_SedimentBuildupDetail durationInFrames={97} />
      </CinematicShot>

      {/* SHOT 08 (600–642f / 20.0–21.4s): "একসময় হিমবাহ গলে..." */}
      <CinematicShot from={600} durationInFrames={42}>
        <Scene08_GlacierMelting durationInFrames={52} />
      </CinematicShot>

      {/* SHOT 09 (642–681f / 21.4–22.7s): "...সরে গেলে..." */}
      <CinematicShot from={642} durationInFrames={39}>
        <Scene09_IceRetreat durationInFrames={49} />
      </CinematicShot>

      {/* SHOT 10 (681–759f / 22.7–25.3s): "...এই পলির স্তূপ ভূমির ওপর দৃশ্যমান হয়।" */}
      <CinematicShot from={681} durationInFrames={78}>
        <Scene10_EskerReveal durationInFrames={88} />
      </CinematicShot>

      {/* SHOT 11 (759–834f / 25.3–27.8s): "তখন এটি দীর্ঘ, সংকীর্ণ ও আঁকাবাঁকা শৈলশিরার..." */}
      <CinematicShot from={759} durationInFrames={75}>
        <Scene11_RidgeMorph durationInFrames={85} />
      </CinematicShot>

      {/* SHOT 12 (834–900f / 27.8–30.0s): "...আকার ধারণ করে।" */}
      <CinematicShot from={834} durationInFrames={66}>
        <Scene12_AerialTracking durationInFrames={76} />
      </CinematicShot>

      {/* SHOT 13 (900–945f / 30.0–31.5s): "হিমবাহের গলিত জলস্রোতের দ্বারা সৃষ্ট..." */}
      <CinematicShot from={900} durationInFrames={45}>
        <Scene13_WideEskerLandscape durationInFrames={55} />
      </CinematicShot>

      {/* SHOT 14 (945–1050f / 31.5–35.0s): "...এই ভূমিরূপকেই বলা হয় এসকার।" + Final Definition */}
      <CinematicShot from={945} durationInFrames={105}>
        <Scene14_FinalEducationalReveal durationInFrames={115} />
      </CinematicShot>

      {/* Documentary Cinematic Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(4,12,24,0.44) 100%)",
          pointerEvents: "none",
          zIndex: 50,
        }}
      />
    </AbsoluteFill>
  );
};
