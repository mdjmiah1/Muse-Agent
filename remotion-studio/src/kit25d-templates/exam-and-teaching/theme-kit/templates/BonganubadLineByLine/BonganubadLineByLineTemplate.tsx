import React from "react";
import { CalculateMetadataFunction, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { BonganubadProps } from "./schema";

export { bonganubadSchema, defaultBonganubadProps } from "./schema";

export const calculateBonganubadMetadata: CalculateMetadataFunction<BonganubadProps> = ({
  props,
}) => ({
  durationInFrames: props.lines.length * props.framesPerLine + props.finalSummaryFrames,
});

export const BonganubadLineByLineTemplate: React.FC<BonganubadProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  title,
  subtitle,
  lines,
  framesPerLine,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const linesTotalFrames = lines.length * framesPerLine;
  const isSummaryPhase = frame >= linesTotalFrames;

  const activeIdx = Math.min(lines.length - 1, Math.floor(frame / framesPerLine));
  const localFrame = frame - activeIdx * framesPerLine;
  const line = lines[activeIdx];

  const enSpring = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 120 } });
  const vocabSpring = spring({ frame: localFrame - 24, fps, config: { damping: 15, stiffness: 130 } });
  const bnSpring = spring({ frame: localFrame - 52, fps, config: { damping: 14, stiffness: 130 } });
  const summarySpring = spring({
    frame: frame - linesTotalFrames,
    fps,
    config: { damping: 15, stiffness: 110 },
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
            borderRadius: 999,
            backgroundColor: t.cardBg,
            border: `2.5px solid ${isSummaryPhase ? t.success : t.accentPrimary}`,
            fontSize: 26,
            fontWeight: 800,
            color: isSummaryPhase ? t.success : t.accentPrimary,
          }}
        >
          {isSummaryPhase ? "✓ চূড়ান্ত বঙ্গানুবাদ (৪/৪)" : `বাক্য ${activeIdx + 1} / ${lines.length}`}
        </div>
      </div>

      {/* Stage */}
      {!isSummaryPhase ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
          }}
        >
          {/* English Sentence Card */}
          <div
            style={{
              backgroundColor: t.cardBg,
              border: `2.5px solid ${t.cardBorder}`,
              borderLeft: `10px solid ${t.accentPrimary}`,
              borderRadius: 26,
              padding: "42px 50px",
              boxShadow: t.cardShadow,
              opacity: enSpring,
              transform: `translateY(${interpolate(enSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: t.accentPrimary, marginBottom: 12 }}>
              ENGLISH SENTENCE
            </div>
            <div style={{ fontSize: 48, fontWeight: 700, color: t.textPrimary, lineHeight: 1.4 }}>
              {line.english}
            </div>
          </div>

          {/* Vocab Pills */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              justifyContent: "center",
              opacity: vocabSpring,
              transform: `translateY(${interpolate(vocabSpring, [0, 1], [16, 0])}px)`,
            }}
          >
            {line.vocab.map((v) => (
              <div
                key={v.en}
                style={{
                  padding: "12px 26px",
                  borderRadius: 16,
                  backgroundColor: t.highlightBg,
                  border: `2px solid ${t.accentPrimary}`,
                  fontSize: 28,
                  fontWeight: 700,
                  color: t.textPrimary,
                }}
              >
                <span style={{ color: t.accentPrimary }}>{v.en}</span> = {v.bn}
              </div>
            ))}
          </div>

          {/* Bangla Translation Card */}
          <div
            style={{
              backgroundColor: t.cardBg,
              border: `3.5px solid ${t.success}`,
              borderRadius: 26,
              padding: "42px 50px",
              boxShadow: t.cardShadow,
              opacity: localFrame >= 52 ? bnSpring : 0.15,
              transform: `translateY(${interpolate(bnSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: t.success, marginBottom: 12 }}>
              চলিত বাংলা অনুবাদ
            </div>
            <div style={{ fontSize: 52, fontWeight: 800, color: t.textPrimary, lineHeight: 1.45 }}>
              {localFrame >= 52 ? line.bangla : "..."}
            </div>
          </div>
        </div>
      ) : (
        /* Final Combined Paragraph View */
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: summarySpring,
            transform: `scale(${interpolate(summarySpring, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              width: "100%",
              backgroundColor: t.cardBg,
              border: `3.5px solid ${t.success}`,
              borderRadius: 30,
              padding: "60px 64px",
              boxShadow: t.cardShadow,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: t.success, marginBottom: 24 }}>
              ✓ পরীক্ষার খাতায় লেখার জন্য সম্পূর্ণ বঙ্গানুবাদ:
            </div>
            <div style={{ fontSize: 46, fontWeight: 700, color: t.textPrimary, lineHeight: 1.7 }}>
              {lines.map((l) => l.bangla).join(" ")}
            </div>
          </div>
        </div>
      )}

      {/* Progress Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
        {lines.map((_, idx) => (
          <div
            key={idx}
            style={{
              width: !isSummaryPhase && idx === activeIdx ? 42 : 14,
              height: 14,
              borderRadius: 999,
              backgroundColor:
                isSummaryPhase || idx <= activeIdx ? t.accentPrimary : t.cardBorder,
            }}
          />
        ))}
      </div>
    </ThemeCanvas>
  );
};
