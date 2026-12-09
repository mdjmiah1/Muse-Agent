import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StudioBackdrop } from "../kit25d";
import { ArmanCharacter } from "./ArmanCharacter";
import { PostmanCharacter } from "./PostmanCharacter";
import { PriyaCharacter } from "./PriyaCharacter";

const SoloStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <StudioBackdrop frame={frame} theme="cosmos" />
      <AbsoluteFill
        style={{
          zIndex: 2,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 680, height: 980 }}>{children}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ArmanCharacterDemo: React.FC = () => (
  <SoloStage>
    <ArmanCharacter width={680} height={980} scale={1.1} expression="speaking" pose="wave" talking={true} />
  </SoloStage>
);

export const PriyaCharacterDemo: React.FC = () => (
  <SoloStage>
    <PriyaCharacter width={680} height={980} scale={1.1} expression="speaking" pose="confident" talking={true} />
  </SoloStage>
);

export const PostmanCharacterDemo: React.FC = () => (
  <SoloStage>
    <PostmanCharacter talking={true} />
  </SoloStage>
);
