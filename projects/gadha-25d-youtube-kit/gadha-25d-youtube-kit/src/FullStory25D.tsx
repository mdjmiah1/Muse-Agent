import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SceneRiver } from "./scenes/SceneRiver";
import { SceneRoadWeather } from "./scenes/SceneRoadWeather";
import { SceneMoralEnding } from "./scenes/SceneMoralEnding";
import { TornPaperCaption } from "./components/TornPaperCaption";

// 👉 Voiceover add korar por eta `true` kore din (public/voiceover.mp3 rekhe)
const ENABLE_VOICEOVER = false;

export const FullStory25D: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      {ENABLE_VOICEOVER && <Audio src={staticFile("voiceover.mp3")} />}

      {/* 0:00 - 0:16 (0 - 480f): Intro — Donkey relaxing in river */}
      <Sequence from={0} durationInFrames={480}>
        <SceneRiver durationInFrames={480} mood="relaxed" sack="salt" showBubbles={true} />
      </Sequence>

      {/* 0:16 - 0:25 (480 - 750f): Years of carrying heavy loads under hot sun */}
      <Sequence from={480} durationInFrames={270}>
        <SceneRoadWeather durationInFrames={270} weather="hot" mood="tired" sack="heavy_salt" />
      </Sequence>

      {/* 0:25 - 0:33 (750 - 990f): Heavy rain, no rest */}
      <Sequence from={750} durationInFrames={240}>
        <SceneRoadWeather durationInFrames={240} weather="rain" mood="sad" sack="heavy_salt" />
      </Sequence>

      {/* 0:33 - 0:55 (990 - 1650f): Salt dissolves in river, feels light */}
      <Sequence from={990} durationInFrames={660}>
        <SceneRiver durationInFrames={660} mood="happy" sack="salt" showBubbles={true} />
      </Sequence>

      {/* 0:55 - 1:21 (1650 - 2430f): Merchant loads light cotton, donkey feels hopeful */}
      <Sequence from={1650} durationInFrames={780}>
        <SceneRoadWeather durationInFrames={780} weather="normal" mood="happy" sack="cotton_dry" />
      </Sequence>

      {/* 1:21 - 1:45 (2430 - 3150f): Cotton absorbs water, becomes unbearable */}
      <Sequence from={2430} durationInFrames={720}>
        <SceneRiver
          durationInFrames={720}
          mood="struggling"
          sack="cotton_wet"
          showBubbles={false}
          darkAtmosphere={true}
        />
      </Sequence>

      {/* 1:45 - 2:15 (3150 - 4050f): Emotional sunset moral & Subscribe CTA */}
      <Sequence from={3150} durationInFrames={900}>
        <SceneMoralEnding durationInFrames={900} />
      </Sequence>

      {/* Global Torn-Paper Synced Bangla Subtitles */}
      <TornPaperCaption />
    </AbsoluteFill>
  );
};
