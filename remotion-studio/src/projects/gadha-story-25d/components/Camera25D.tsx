import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type Camera25DProps = {
  durationInFrames: number;
  startZ?: number;
  endZ?: number;
  startX?: number;
  endX?: number;
  startRotateY?: number;
  endRotateY?: number;
  bgColor?: string;
  children: React.ReactNode;
};

export const Camera25D: React.FC<Camera25DProps> = ({
  durationInFrames,
  startZ = 0,
  endZ = 95,
  startX = 24,
  endX = -24,
  startRotateY = -2,
  endRotateY = 2,
  bgColor = "#b8d4d8",
  children,
}) => {
  const frame = useCurrentFrame();

  const camZ = interpolate(frame, [0, durationInFrames], [startZ, endZ], {
    extrapolateRight: "clamp",
  });
  const camX = interpolate(frame, [0, durationInFrames], [startX, endX], {
    extrapolateRight: "clamp",
  });
  const camRotateY = interpolate(
    frame,
    [0, durationInFrames],
    [startRotateY, endRotateY],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        overflow: "hidden",
        perspective: 1100,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX}px, 0px, ${camZ}px) rotateY(${camRotateY}deg)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
