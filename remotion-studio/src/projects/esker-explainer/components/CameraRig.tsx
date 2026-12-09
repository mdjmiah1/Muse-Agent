import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBanglaFont } from "../../../kit25d";

export type CameraRigProps = {
  durationInFrames: number;
  startScale?: number;
  endScale?: number;
  startX?: number;
  endX?: number;
  startY?: number;
  endY?: number;
  startRotate?: number;
  endRotate?: number;
  bgColor?: string;
  children: React.ReactNode;
};

export const CameraRig: React.FC<CameraRigProps> = ({
  durationInFrames,
  startScale = 1,
  endScale = 1.07,
  startX = 0,
  endX = 0,
  startY = 0,
  endY = 0,
  startRotate = 0,
  endRotate = 0,
  bgColor = "#0b1a29",
  children,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = startScale + (endScale - startScale) * t;
  const x = startX + (endX - startX) * t;
  const y = startY + (endY - startY) * t;
  const rot = startRotate + (endRotate - startRotate) * t;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rot}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CinematicShot: React.FC<{
  from: number;
  durationInFrames: number;
  fadeFrames?: number;
  isFirst?: boolean;
  children: React.ReactNode;
}> = ({ from, durationInFrames, fadeFrames = 10, isFirst = false, children }) => {
  const start = isFirst ? from : Math.max(0, from - fadeFrames);
  const total = isFirst ? durationInFrames : durationInFrames + fadeFrames;
  return (
    <Sequence from={start} durationInFrames={total}>
      <ShotFade fadeIn={!isFirst} fadeFrames={fadeFrames}>
        {children}
      </ShotFade>
    </Sequence>
  );
};

const ShotFade: React.FC<{ fadeIn: boolean; fadeFrames: number; children: React.ReactNode }> = ({
  fadeIn,
  fadeFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn
    ? interpolate(frame, [0, fadeFrames], [0, 1], { extrapolateRight: "clamp" })
    : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const DocumentaryLabel: React.FC<{
  text: string;
  subtitle?: string;
  align?: "bottom-left" | "top-left" | "center";
  accent?: string;
  delay?: number;
}> = ({ text, subtitle, align = "bottom-left", accent = "#7dd3fc", delay = 8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fontFamily = useBanglaFont();

  const localF = Math.max(0, frame - delay);
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const wipe = interpolate(localF, [0, 16], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const posStyle: React.CSSProperties =
    align === "top-left"
      ? { top: 68, left: 82 }
      : align === "center"
      ? { bottom: 120, left: "50%", transform: "translateX(-50%)" }
      : { bottom: 88, left: 82 };

  return (
    <div
      style={{
        position: "absolute",
        ...posStyle,
        display: "inline-flex",
        alignItems: "stretch",
        fontFamily,
        pointerEvents: "none",
        zIndex: 30,
        opacity: pop,
      }}
    >
      <div
        style={{
          width: 7,
          backgroundColor: accent,
          borderRadius: 4,
          boxShadow: `0 0 18px ${accent}99`,
          transform: `scaleY(${pop})`,
          transformOrigin: "bottom",
          marginRight: 22,
        }}
      />
      <div
        style={{
          clipPath: `inset(-12px ${wipe}% -16px 0)`,
          paddingBottom: 6,
        }}
      >
        <div
          style={{
            color: "#F8FAFC",
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.36,
            textShadow: "0 6px 22px rgba(4, 12, 24, 0.85)",
          }}
        >
          {text}
        </div>
        {subtitle && (
          <div
            style={{
              color: "#CBD5E1",
              fontSize: 28,
              fontWeight: 600,
              lineHeight: 1.35,
              marginTop: 4,
              textShadow: "0 4px 16px rgba(4, 12, 24, 0.85)",
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
