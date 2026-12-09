import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { TornPaperCaption } from "./components/TornPaperCaption";
import { SceneDonkeyCloseUp } from "./scenes/SceneDonkeyCloseUp";
import { SceneModernMoral } from "./scenes/SceneModernMoral";
import { SceneMoralEnding } from "./scenes/SceneMoralEnding";
import { SceneNightBarn } from "./scenes/SceneNightBarn";
import { SceneRiver } from "./scenes/SceneRiver";
import { SceneRoadWeather } from "./scenes/SceneRoadWeather";
import { SceneShop } from "./scenes/SceneShop";
import { SceneUnderwaterSack } from "./scenes/SceneUnderwaterSack";
import { SceneVillageCrowd } from "./scenes/SceneVillageCrowd";

// 👉 Voiceover add korar por eta `true` kore din (public/projects/gadha-story-25d/voiceover.mp3 rekhe)
const ENABLE_VOICEOVER = false;

const FADE_FRAMES = 8;

const FadeShot: React.FC<{
  from: number;
  durationInFrames: number;
  isFirst?: boolean;
  children: React.ReactNode;
}> = ({ from, durationInFrames, isFirst = false, children }) => {
  const start = isFirst ? from : Math.max(0, from - FADE_FRAMES);
  const totalDur = isFirst ? durationInFrames : durationInFrames + FADE_FRAMES;

  return (
    <Sequence from={start} durationInFrames={totalDur}>
      <FadeInner fadeIn={!isFirst}>{children}</FadeInner>
    </Sequence>
  );
};

const FadeInner: React.FC<{ fadeIn: boolean; children: React.ReactNode }> = ({
  fadeIn,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn
    ? interpolate(frame, [0, FADE_FRAMES], [0, 1], { extrapolateRight: "clamp" })
    : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const FullStory25D: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141414" }}>
      {ENABLE_VOICEOVER && (
        <Audio src={staticFile("projects/gadha-story-25d/voiceover.mp3")} />
      )}

      {/* Restrained Story Beat SFX */}
      <Sequence from={1155} durationInFrames={45}>
        <Audio src={staticFile("sfx/whoosh_cam.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={2445} durationInFrames={45}>
        <Audio src={staticFile("sfx/whoosh_cam.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={4012} durationInFrames={45}>
        <Audio src={staticFile("sfx/success_chime.wav")} volume={0.32} />
      </Sequence>

      {/* 1. 0:00–0:07.5 (0..225f): Donkey sitting in river */}
      <FadeShot from={0} durationInFrames={225} isFirst={true}>
        <SceneRiver durationInFrames={225} mood="relaxed" sack="salt" sackCount={2} sitting={true} showBubbles={true} />
      </FadeShot>

      {/* 2. 0:07.5–0:16.5 (225..495f): Iconic Front Close-Up */}
      <FadeShot from={225} durationInFrames={270}>
        <SceneDonkeyCloseUp durationInFrames={278} mood="sad" />
      </FadeShot>

      {/* 3. 0:16.5–0:20.5 (495..615f): Village Road with Merchant */}
      <FadeShot from={495} durationInFrames={120}>
        <SceneRoadWeather durationInFrames={128} weather="normal" mood="tired" sack="salt" sackCount={2} showMerchant={true} />
      </FadeShot>

      {/* 4. 0:20.5–0:22.5 (615..675f): Merchant's Shop — Business Growing */}
      <FadeShot from={615} durationInFrames={60}>
        <SceneShop durationInFrames={68} mode="grow_business" />
      </FadeShot>

      {/* 5. 0:22.5–0:24.5 (675..735f): Sacks Stacking Higher (2 -> 5) */}
      <FadeShot from={675} durationInFrames={60}>
        <SceneRoadWeather durationInFrames={68} weather="normal" mood="tired" sack="heavy_salt" stackUp={true} />
      </FadeShot>

      {/* 6. 0:24.5–0:26.2 (735..785f): Scorching Hot Sun */}
      <FadeShot from={735} durationInFrames={50}>
        <SceneRoadWeather durationInFrames={58} weather="hot" mood="tired" sack="heavy_salt" sackCount={3} />
      </FadeShot>

      {/* 7. 0:26.2–0:27.7 (785..830f): Heavy Rain */}
      <FadeShot from={785} durationInFrames={45}>
        <SceneRoadWeather durationInFrames={53} weather="rain" mood="sad" sack="heavy_salt" sackCount={3} />
      </FadeShot>

      {/* 8. 0:27.7–0:29.0 (830..870f): Night Barn — No Rest */}
      <FadeShot from={830} durationInFrames={40}>
        <SceneNightBarn durationInFrames={48} />
      </FadeShot>

      {/* 9. 0:29.0–0:33.5 (870..1005f): Merchant Loading Heavy Salt Sacks */}
      <FadeShot from={870} durationInFrames={135}>
        <SceneShop durationInFrames={143} mode="load_salt" />
      </FadeShot>

      {/* 10. 0:33.5–0:38.5 (1005..1155f): Legs Buckle into River + Splash */}
      <FadeShot from={1005} durationInFrames={150}>
        <SceneRiver durationInFrames={158} mood="tired" sack="heavy_salt" sackCount={2} sitting={true} showSplash={true} showBubbles={true} />
      </FadeShot>

      {/* 11. 0:38.5–0:42.5 (1155..1275f): Underwater Salt Dissolving */}
      <FadeShot from={1155} durationInFrames={120}>
        <SceneUnderwaterSack durationInFrames={128} mode="salt_dissolve" />
      </FadeShot>

      {/* 12. 0:42.5–0:47.0 (1275..1410f): Happy Walk with Blooming Flowers */}
      <FadeShot from={1275} durationInFrames={135}>
        <SceneRoadWeather durationInFrames={143} weather="flowers" mood="happy" sack="salt" sackCount={1} showMerchant={true} />
      </FadeShot>

      {/* 13. 0:47.0–0:51.5 (1410..1545f): Next Day Intentional River Sit */}
      <FadeShot from={1410} durationInFrames={135}>
        <SceneRiver durationInFrames={143} mood="relaxed" sack="salt" sackCount={2} sitting={true} showBubbles={true} />
      </FadeShot>

      {/* 14. 0:51.5–0:55.5 (1545..1665f): Merchant Watching Suspiciously */}
      <FadeShot from={1545} durationInFrames={120}>
        <SceneRiver durationInFrames={128} mood="relaxed" sack="salt" sackCount={2} sitting={true} merchantPose="suspicious" />
      </FadeShot>

      {/* 15. 0:55.5–1:01.0 (1665..1830f): Close-Up Emotional Reflection */}
      <FadeShot from={1665} durationInFrames={165}>
        <SceneDonkeyCloseUp durationInFrames={173} mood="sad" />
      </FadeShot>

      {/* 16. 1:01.0–1:06.5 (1830..1995f): Thought Bubble — Wishing Merchant Understood */}
      <FadeShot from={1830} durationInFrames={165}>
        <SceneRoadWeather durationInFrames={173} weather="normal" mood="hopeful" sack="heavy_salt" sackCount={2} showMerchant={true} showThoughtBubble={true} />
      </FadeShot>

      {/* 17. 1:06.5–1:21.5 (1995..2445f): Merchant Loads Cotton -> Donkey Feels Loved */}
      <FadeShot from={1995} durationInFrames={450}>
        <SceneShop durationInFrames={458} mode="load_cotton" />
      </FadeShot>

      {/* 18. 1:21.5–1:26.0 (2445..2580f): Underwater Cotton Absorbing Water */}
      <FadeShot from={2445} durationInFrames={135}>
        <SceneUnderwaterSack durationInFrames={143} mode="cotton_absorb" />
      </FadeShot>

      {/* 19. 1:26.0–1:40.5 (2580..3015f): Struggling Under Wet Heavy Cotton */}
      <FadeShot from={2580} durationInFrames={435}>
        <SceneRiver durationInFrames={443} mood="struggling" sack="cotton_wet" sackCount={3} sitting={true} showBubbles={false} showSplash={true} darkAtmosphere={true} />
      </FadeShot>

      {/* 20. 1:40.5–1:45.0 (3015..3150f): Reaching Shore — Merchant Laughing */}
      <FadeShot from={3015} durationInFrames={135}>
        <SceneRiver durationInFrames={143} mood="sad" sack="cotton_wet" sackCount={3} sitting={false} showBubbles={false} merchantPose="laugh" />
      </FadeShot>

      {/* 21. 1:45.0–1:50.0 (3150..3300f): Close-Up Rolling Tear */}
      <FadeShot from={3150} durationInFrames={150}>
        <SceneDonkeyCloseUp durationInFrames={158} mood="sad" showTear={true} />
      </FadeShot>

      {/* 22. 1:50.0–1:59.5 (3300..3585f): Walking Steadily Through River */}
      <FadeShot from={3300} durationInFrames={285}>
        <SceneRiver durationInFrames={293} mood="sad" sack="heavy_salt" sackCount={3} sitting={false} walkingAcross={true} showBubbles={false} />
      </FadeShot>

      {/* 23. 1:59.5–2:04.0 (3585..3720f): Village Crowd Applauding Merchant */}
      <FadeShot from={3585} durationInFrames={135}>
        <SceneVillageCrowd durationInFrames={143} />
      </FadeShot>

      {/* 24. 2:04.0–2:06.3 (3720..3788f): Modern Moral — Mother in Kitchen */}
      <FadeShot from={3720} durationInFrames={68}>
        <SceneModernMoral durationInFrames={76} vignette="kitchen" />
      </FadeShot>

      {/* 25. 2:06.3–2:08.5 (3788..3855f): Modern Moral — Tired Commuter */}
      <FadeShot from={3788} durationInFrames={67}>
        <SceneModernMoral durationInFrames={75} vignette="commute" />
      </FadeShot>

      {/* 26. 2:08.5–2:10.5 (3855..3915f): Modern Moral — Family Dining */}
      <FadeShot from={3855} durationInFrames={60}>
        <SceneModernMoral durationInFrames={68} vignette="dining" />
      </FadeShot>

      {/* 27. 2:10.5–2:12.5 (3915..3975f): Modern Moral — Son Giving Water to Mother */}
      <FadeShot from={3915} durationInFrames={60}>
        <SceneModernMoral durationInFrames={68} vignette="sofa" />
      </FadeShot>

      {/* 28. 2:12.5–2:15.0 (3975..4050f): Sunset Follow / Subscribe Outro */}
      <FadeShot from={3975} durationInFrames={75}>
        <SceneMoralEnding durationInFrames={83} />
      </FadeShot>

      {/* Subtle Tactile Watercolor Paper-Grain Texture */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.11,
          mixBlendMode: "overlay",
          pointerEvents: "none",
          zIndex: 45,
        }}
      >
        <filter id="storyPaperGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#storyPaperGrain)" />
      </svg>

      {/* Warm Storybook Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 56%, rgba(28,20,12,0.36) 100%)",
          pointerEvents: "none",
          zIndex: 48,
        }}
      />

      {/* Global True Jagged Torn-Paper Synced Bangla Subtitles */}
      <TornPaperCaption />
    </AbsoluteFill>
  );
};
