import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../../../kit25d";
import { CameraRig, DocumentaryLabel } from "../components/CameraRig";
import { EskerLandscape } from "../components/EskerLandscape";

export const Scene10_EskerReveal: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <CameraRig
    durationInFrames={durationInFrames}
    startScale={1.26}
    endScale={1.04}
    startX={-45}
    endX={15}
    startY={-25}
    endY={10}
  >
    <EskerLandscape morphProgress={0.55} view="aerial" highlightRidge={true} />
  </CameraRig>
);

export const Scene11_RidgeMorph: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const morph = interpolate(frame, [0, durationInFrames], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <CameraRig
        durationInFrames={durationInFrames}
        startScale={1.06}
        endScale={1.15}
        startRotate={-1.5}
        endRotate={1.2}
      >
        <EskerLandscape morphProgress={morph} view="topdown" highlightRidge={true} />
      </CameraRig>
      <DocumentaryLabel text="আঁকাবাঁকা শৈলশিরা" subtitle="দীর্ঘ ও সংকীর্ণ সঞ্চয়জাত ভূমিরূপ" align="bottom-left" accent="#fef08a" delay={6} />
    </AbsoluteFill>
  );
};

export const Scene12_AerialTracking: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <CameraRig
    durationInFrames={durationInFrames}
    startScale={1.22}
    endScale={1.34}
    startX={90}
    endX={-120}
    startY={-95}
    endY={85}
  >
    <EskerLandscape morphProgress={1} view="tracking" />
  </CameraRig>
);

export const Scene13_WideEskerLandscape: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => (
  <CameraRig
    durationInFrames={durationInFrames}
    startScale={1.03}
    endScale={1.12}
    startX={-35}
    endX={35}
    startRotate={0.8}
    endRotate={-0.8}
  >
    <EskerLandscape morphProgress={1} view="aerial" />
  </CameraRig>
);

export const Scene14_FinalEducationalReveal: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fontFamily = useBanglaFont();

  const titlePop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 150 } });
  const defPop = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 18, stiffness: 130 } });
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <CameraRig durationInFrames={durationInFrames} startScale={1.06} endScale={1.15} startX={-15} endX={15}>
        <EskerLandscape morphProgress={1} view="aerial" />
      </CameraRig>

      {/* Dark Atmospheric Scrim so White Bengali Title & Definition are 100% Crisp */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(8,18,32,0.52) 0%, rgba(8,18,32,0.72) 55%, rgba(6,14,26,0.86) 100%)",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 150px",
          textAlign: "center",
          fontFamily,
        }}
      >
        <div
          style={{
            opacity: titlePop,
            transform: `translateY(${interpolate(titlePop, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              color: "#7dd3fc",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 3,
              marginBottom: 14,
              textTransform: "uppercase",
            }}
          >
            GEOGRAPHY DOCUMENTARY · হিমবাহজাত ভূমিরূপ
          </div>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.25,
              textShadow: "0 8px 32px rgba(0,0,0,0.65)",
            }}
          >
            এসকার (ESKER)
          </div>
          <div
            style={{
              width: 160,
              height: 5,
              background: "linear-gradient(90deg, #38bdf8, #f6c94e)",
              borderRadius: 4,
              margin: "24px auto 34px",
            }}
          />
        </div>

        <div
          style={{
            opacity: defPop,
            transform: `translateY(${interpolate(defPop, [0, 1], [22, 0])}px)`,
            maxWidth: 1380,
            color: "#F1F5F9",
            fontSize: 42,
            fontWeight: 600,
            lineHeight: 1.56,
            textShadow: "0 4px 20px rgba(0,0,0,0.75)",
          }}
        >
          হিমবাহের গলিত জলস্রোতের দ্বারা বাহিত নুড়ি, বালি ও পলি সঞ্চিত হয়ে গঠিত দীর্ঘ, সংকীর্ণ ও আঁকাবাঁকা শৈলশিরাকে{" "}
          <span style={{ color: "#F6C94E", fontWeight: 800 }}>এসকার</span> বলে।
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
