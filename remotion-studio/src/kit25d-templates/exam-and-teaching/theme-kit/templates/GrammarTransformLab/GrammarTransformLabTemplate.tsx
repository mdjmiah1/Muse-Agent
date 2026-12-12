import React from "react";
import { CalculateMetadataFunction, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { GrammarTransformLabProps } from "./schema";

export { defaultGrammarProps, grammarTransformLabSchema } from "./schema";

export const calculateGrammarMetadata: CalculateMetadataFunction<GrammarTransformLabProps> = ({
  props,
}) => ({
  durationInFrames: props.items.length * props.framesPerItem,
});

export const GrammarTransformLabTemplate: React.FC<GrammarTransformLabProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  title,
  subtitle,
  items,
  framesPerItem,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const activeIdx = Math.min(items.length - 1, Math.floor(frame / framesPerItem));
  const localFrame = frame - activeIdx * framesPerItem;
  const item = items[activeIdx];

  const inputSpring = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 120 } });
  const arrowProgress = interpolate(localFrame, [35, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outputSpring = spring({
    frame: localFrame - 68,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const noteSpring = spring({
    frame: localFrame - 95,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const exitOpacity = interpolate(localFrame, [framesPerItem - 14, framesPerItem], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "50px 110px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: t.fontHeading, fontSize: 48, fontWeight: 800, color: t.textPrimary }}>
            {title}
          </div>
          <div style={{ fontSize: 24, color: t.textSecondary, marginTop: 4 }}>{subtitle}</div>
        </div>
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 16,
            backgroundColor: t.highlightBg,
            border: `2.5px solid ${t.accentPrimary}`,
            fontSize: 28,
            fontWeight: 800,
            color: t.accentPrimary,
          }}
        >
          {item.topicTag} • {activeIdx + 1}/{items.length}
        </div>
      </div>

      {/* Transform Stage */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          opacity: exitOpacity,
        }}
      >
        {/* Input Box */}
        <div
          style={{
            width: "100%",
            backgroundColor: t.cardBg,
            border: `2.5px solid ${t.cardBorder}`,
            borderRadius: 26,
            padding: "40px 50px",
            textAlign: "center",
            boxShadow: t.cardShadow,
            opacity: inputSpring,
            transform: `translateY(${interpolate(inputSpring, [0, 1], [-24, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 700, color: t.textMuted, marginBottom: 12 }}>
            মূল পদ / বাক্য
          </div>
          <div style={{ fontSize: 56, fontWeight: 800, color: t.textPrimary }}>
            {item.inputText}
          </div>
        </div>

        {/* Animated Arrow + Transform Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: arrowProgress,
            transform: `scale(${interpolate(arrowProgress, [0, 1], [0.7, 1])})`,
          }}
        >
          <svg width="56" height="68" viewBox="0 0 56 68">
            <line
              x1="28"
              y1="4"
              x2="28"
              y2={4 + 50 * arrowProgress}
              stroke={t.accentPrimary}
              strokeWidth="6"
              strokeLinecap="round"
            />
            {arrowProgress > 0.7 && (
              <polyline
                points="14,42 28,58 42,42"
                fill="none"
                stroke={t.accentPrimary}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
          <div
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: t.accentPrimary,
              color: t.mode === "dark" ? "#0B1120" : "#FFFFFF",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            {item.transformLabel}
          </div>
        </div>

        {/* Output Box */}
        <div
          style={{
            width: "100%",
            backgroundColor: t.cardBg,
            border: `3.5px solid ${t.success}`,
            borderRadius: 26,
            padding: "40px 50px",
            textAlign: "center",
            boxShadow: t.cardShadow,
            opacity: localFrame >= 68 ? outputSpring : 0,
            transform: `scale(${interpolate(outputSpring, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "6px 20px",
              borderRadius: 999,
              backgroundColor: `${t.success}22`,
              color: t.success,
              fontSize: 24,
              fontWeight: 800,
              marginBottom: 14,
            }}
          >
            ✓ {item.ruleBadge}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: t.textPrimary }}>
            {item.outputText}
          </div>
        </div>
      </div>

      {/* Bottom Rule Explanation */}
      <div style={{ height: 86 }}>
        {localFrame >= 95 && (
          <div
            style={{
              height: "100%",
              borderRadius: 18,
              backgroundColor: t.cardBg,
              border: `2px solid ${t.cardBorder}`,
              borderLeft: `8px solid ${t.accentPrimary}`,
              display: "flex",
              alignItems: "center",
              padding: "0 30px",
              fontSize: 28,
              fontWeight: 700,
              color: t.textPrimary,
              opacity: noteSpring * exitOpacity,
              transform: `translateY(${interpolate(noteSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            💡 {item.explanation}
          </div>
        )}
      </div>
    </ThemeCanvas>
  );
};
