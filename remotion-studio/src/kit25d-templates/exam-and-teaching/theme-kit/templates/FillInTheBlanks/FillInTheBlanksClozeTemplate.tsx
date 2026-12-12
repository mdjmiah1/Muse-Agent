import React from "react";
import {
  CalculateMetadataFunction,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { FillInTheBlanksProps } from "./schema";

export { defaultClozeProps, fillInTheBlanksSchema } from "./schema";

export const calculateClozeMetadata: CalculateMetadataFunction<FillInTheBlanksProps> = ({
  props,
}) => ({
  durationInFrames: props.questions.length * props.framesPerQuestion,
});

export const FillInTheBlanksClozeTemplate: React.FC<FillInTheBlanksProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  title,
  subtitle,
  questions,
  framesPerQuestion,
  revealDelayFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const activeIndex = Math.min(
    questions.length - 1,
    Math.floor(frame / framesPerQuestion)
  );
  const localFrame = frame - activeIndex * framesPerQuestion;
  const currentQ = questions[activeIndex];
  const accent = currentQ.accentColor ?? t.accentPrimary;

  const enterProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const exitProgress = interpolate(
    localFrame,
    [framesPerQuestion - 15, framesPerQuestion],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const isRevealed = localFrame >= revealDelayFrames;
  const snapProgress = spring({
    frame: localFrame - revealDelayFrames,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.8 },
  });

  const timerProgress = interpolate(
    localFrame,
    [10, revealDelayFrames],
    [100, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const explanationProgress = spring({
    frame: localFrame - (revealDelayFrames + 12),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "52px 100px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: t.fontHeading,
              fontSize: 48,
              fontWeight: 800,
              color: t.textPrimary,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 26, color: t.textSecondary, marginTop: 6 }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            padding: "14px 30px",
            borderRadius: 999,
            backgroundColor: t.cardBg,
            border: `2.5px solid ${accent}`,
            fontSize: 28,
            fontWeight: 800,
            color: accent,
            boxShadow: t.cardShadow,
          }}
        >
          প্রশ্ন {activeIndex + 1} / {questions.length}
        </div>
      </div>

      {/* Main Sentence Card + 2x2 Word Bank */}
      <div
        style={{
          opacity: enterProgress * exitProgress,
          transform: `translateY(${interpolate(enterProgress, [0, 1], [35, 0])}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 36,
        }}
      >
        {/* Main Sentence Card */}
        <div
          style={{
            backgroundColor: t.cardBg,
            border: `2.5px solid ${t.cardBorder}`,
            borderRadius: 30,
            padding: "58px 54px",
            boxShadow: t.cardShadow,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Countdown Progress Bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: 8,
              width: `${timerProgress}%`,
              backgroundColor: accent,
            }}
          />

          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.55,
              textAlign: "center",
              color: t.textPrimary,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "16px 20px",
            }}
          >
            <span>{currentQ.beforeBlank}</span>

            {/* Blank Slot */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 320,
                height: 102,
                padding: "0 36px",
                borderRadius: 22,
                backgroundColor: isRevealed ? t.highlightBg : "transparent",
                border: isRevealed
                  ? `4px solid ${accent}`
                  : `4px dashed ${t.textMuted}`,
                transform: isRevealed
                  ? `scale(${interpolate(snapProgress, [0, 0.6, 1], [0.85, 1.08, 1])})`
                  : "scale(1)",
              }}
            >
              {isRevealed ? (
                <span
                  style={{
                    color: accent,
                    fontWeight: 900,
                    opacity: snapProgress,
                    transform: `translateY(${interpolate(snapProgress, [0, 1], [36, 0])}px)`,
                  }}
                >
                  {currentQ.correctAnswer}
                </span>
              ) : (
                <span style={{ color: t.textMuted, fontSize: 48 }}>?</span>
              )}
            </span>

            <span>{currentQ.afterBlank}</span>
          </div>
        </div>

        {/* 2x2 Large Word Bank Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 24,
          }}
        >
          {currentQ.options.map((opt, idx) => {
            const isCorrect = opt === currentQ.correctAnswer;
            const optEntry = spring({
              frame: localFrame - (8 + idx * 4),
              fps,
              config: { damping: 14, stiffness: 140 },
            });

            const opacity = isRevealed
              ? isCorrect
                ? 1
                : interpolate(snapProgress, [0, 1], [1, 0.32])
              : optEntry;

            return (
              <div
                key={opt}
                style={{
                  padding: "26px 28px",
                  borderRadius: 22,
                  textAlign: "center",
                  fontSize: 42,
                  fontWeight: 800,
                  backgroundColor:
                    isRevealed && isCorrect ? accent : t.cardBg,
                  color:
                    isRevealed && isCorrect
                      ? "#FFFFFF"
                      : t.textPrimary,
                  border: `3px solid ${
                    isRevealed && isCorrect ? accent : t.cardBorder
                  }`,
                  boxShadow: t.cardShadow,
                  opacity,
                  transform: `translateY(${interpolate(optEntry, [0, 1], [28, 0])}px) scale(${
                    isRevealed && isCorrect
                      ? interpolate(snapProgress, [0, 0.5, 1], [1, 1.04, 1])
                      : 1
                  })`,
                }}
              >
                {isRevealed && isCorrect ? `✓ ${opt}` : opt}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Explanation Banner */}
      <div style={{ height: 92 }}>
        {isRevealed && currentQ.explanation && (
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              backgroundColor: t.cardBg,
              border: `2px solid ${t.cardBorder}`,
              borderLeft: `8px solid ${accent}`,
              display: "flex",
              alignItems: "center",
              padding: "0 32px",
              fontSize: 32,
              fontWeight: 700,
              color: t.textPrimary,
              boxShadow: t.cardShadow,
              opacity: explanationProgress * exitProgress,
              transform: `translateY(${interpolate(explanationProgress, [0, 1], [24, 0])}px)`,
            }}
          >
            💡 {currentQ.explanation}
          </div>
        )}
      </div>
    </ThemeCanvas>
  );
};
