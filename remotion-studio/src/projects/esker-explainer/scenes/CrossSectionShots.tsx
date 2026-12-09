import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CameraRig, DocumentaryLabel } from "../components/CameraRig";
import { SubglacialCrossSection } from "../components/SubglacialCrossSection";

export const Scene03_CrossSectionCutaway: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <AbsoluteFill>
    <CameraRig
      durationInFrames={durationInFrames}
      startScale={1.08}
      endScale={1.12}
      startY={110}
      endY={-20}
    >
      <SubglacialCrossSection depositionProgress={0} particleDensity={26} />
    </CameraRig>
    <DocumentaryLabel text="হিমবাহের নিচে জলস্রোত" subtitle="Subglacial Meltwater Channel" align="top-left" accent="#38bdf8" delay={8} />
  </AbsoluteFill>
);

export const Scene04_SubglacialTunnel: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <CameraRig
    durationInFrames={durationInFrames}
    startScale={1.18}
    endScale={1.28}
    startX={65}
    endX={-75}
    startY={-35}
    endY={-55}
  >
    <SubglacialCrossSection depositionProgress={0.05} particleDensity={40} />
  </CameraRig>
);

export const Scene05_SedimentTransport: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <AbsoluteFill>
    <CameraRig
      durationInFrames={durationInFrames}
      startScale={1.52}
      endScale={1.62}
      startX={120}
      endX={-130}
      startY={-125}
      endY={-135}
    >
      <SubglacialCrossSection depositionProgress={0.12} particleDensity={64} />
    </CameraRig>
    <DocumentaryLabel text="বালি • নুড়ি • পলি" subtitle="জলের সঙ্গে বাহিত উপাদান" align="bottom-left" accent="#f6c94e" delay={6} />
  </AbsoluteFill>
);

export const Scene06_SedimentDeposition: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const dep = interpolate(frame, [0, durationInFrames], [0.12, 0.68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <CameraRig
        durationInFrames={durationInFrames}
        startScale={1.06}
        endScale={1.2}
        startX={-15}
        endX={15}
        startY={-15}
        endY={-45}
      >
        <SubglacialCrossSection depositionProgress={dep} particleDensity={50} showStrataDetail={true} />
      </CameraRig>
      <DocumentaryLabel text="পলি সঞ্চয়" subtitle="সুড়ঙ্গের তলদেশে স্তরবিন্যাস" align="top-left" accent="#f59e0b" delay={8} />
    </AbsoluteFill>
  );
};

export const Scene07_SedimentBuildupDetail: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const dep = interpolate(frame, [0, durationInFrames], [0.68, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <CameraRig
      durationInFrames={durationInFrames}
      startScale={1.45}
      endScale={1.5}
      startX={110}
      endX={-110}
      startY={-150}
      endY={-150}
    >
      <SubglacialCrossSection depositionProgress={dep} particleDensity={34} showStrataDetail={true} />
    </CameraRig>
  );
};
