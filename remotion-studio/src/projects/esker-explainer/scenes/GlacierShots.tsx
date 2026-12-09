import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CameraRig, DocumentaryLabel } from "../components/CameraRig";
import { GlacierWorld } from "../components/GlacierWorld";

export const Scene01_GlacierEstablishing: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <CameraRig
    durationInFrames={durationInFrames}
    startScale={1.0}
    endScale={1.1}
    startX={-18}
    endX={18}
    startY={8}
    endY={-10}
  >
    <GlacierWorld meltProgress={0} />
  </CameraRig>
);

export const Scene02_GlacierTerrain: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <AbsoluteFill>
    <CameraRig
      durationInFrames={durationInFrames}
      startScale={1.24}
      endScale={1.34}
      startX={-90}
      endX={-160}
      startY={-60}
      endY={-95}
      startRotate={-0.8}
      endRotate={0.4}
    >
      <GlacierWorld meltProgress={0.04} lowAngle={true} />
    </CameraRig>
    <DocumentaryLabel text="এসকার (ESKER)" subtitle="হিমবাহজাত ভূমিরূপ" align="bottom-left" accent="#7dd3fc" delay={8} />
  </AbsoluteFill>
);

export const Scene08_GlacierMelting: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const melt = interpolate(frame, [0, durationInFrames], [0.06, 0.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <CameraRig
      durationInFrames={durationInFrames}
      startScale={1.18}
      endScale={1.06}
      startX={-60}
      endX={10}
      startY={-35}
      endY={0}
    >
      <GlacierWorld meltProgress={melt} revealEsker={true} />
    </CameraRig>
  );
};

export const Scene09_IceRetreat: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const melt = interpolate(frame, [0, durationInFrames], [0.48, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <CameraRig
      durationInFrames={durationInFrames}
      startScale={1.08}
      endScale={1.16}
      startX={0}
      endX={-55}
      startY={0}
      endY={-40}
      startRotate={0}
      endRotate={-1.2}
    >
      <GlacierWorld meltProgress={melt} revealEsker={true} />
    </CameraRig>
  );
};
