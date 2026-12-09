import React from "react";
import { Composition } from "remotion";
import { FullStory25D } from "./FullStory25D";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FullStory25D"
      component={FullStory25D}
      durationInFrames={4050} // 2 min 15 sec @ 30fps
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
