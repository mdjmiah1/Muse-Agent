import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StudioBackdrop } from "../kit25d";
import { ThreeCharacter } from "./ThreeCharacter";

export const ThreeCharacterDemo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <StudioBackdrop frame={frame} theme="cosmos" />
      <AbsoluteFill style={{ zIndex: 2 }}>
        <ThreeCharacter
          src="characters/new-presenter.glb"
          width={960}
          height={540}
          framing="bust"
          talking={true}
          swayAmount={0.08}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
