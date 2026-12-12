import React from "react";
import { CalculateMetadataFunction, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { QuoteFlashcardVSAQProps } from "./schema";

export { defaultVsaqProps, quoteFlashcardVSAQSchema } from "./schema";

export const calculateVsaqMetadata: CalculateMetadataFunction<QuoteFlashcardVSAQProps> = ({
  props,
}) => ({
  durationInFrames: props.cards.length * props.framesPerCard,
});

export const QuoteFlashcardVSAQTemplate: React.FC<QuoteFlashcardVSAQProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  title,
  subtitle,
  cards,
  framesPerCard,
  answerRevealFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const activeIdx = Math.min(cards.length - 1, Math.floor(frame / framesPerCard));
  const localFrame = frame - activeIdx * framesPerCard;
  const card = cards[activeIdx];

  const quoteSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const qSpring = spring({
    frame: localFrame - 20,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const ansSpring = spring({
    frame: localFrame - answerRevealFrame,
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  const highlightProgress = interpolate(
    localFrame,
    [answerRevealFrame + 16, answerRevealFrame + 36],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const exitOpacity = interpolate(
    localFrame,
    [framesPerCard - 14, framesPerCard],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const renderHighlightedAnswer = (text: string, keyword: string) => {
    if (!keyword || !text.includes(keyword)) return text;
    const parts = text.split(keyword);
    return (
      <>
        {parts[0]}
        <span
          style={{
            position: "relative",
            display: "inline-block",
            padding: "0 10px",
            zIndex: 1,
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 0,
              bottom: 4,
              height: "84%",
              width: `${highlightProgress}%`,
              backgroundColor: t.highlightBg,
              borderRadius: 8,
              zIndex: -1,
            }}
          />
          <span style={{ color: t.textPrimary, fontWeight: 900 }}>{keyword}</span>
        </span>
        {parts.slice(1).join(keyword)}
      </>
    );
  };

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "52px 110px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: t.fontHeading, fontSize: 46, fontWeight: 800, color: t.textPrimary }}>
            {title}
          </div>
          <div style={{ fontSize: 24, color: t.textSecondary, marginTop: 4 }}>{subtitle}</div>
        </div>
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: t.cardBg,
            border: `2.5px solid ${t.accentPrimary}`,
            fontSize: 26,
            fontWeight: 800,
            color: t.accentPrimary,
            boxShadow: t.cardShadow,
          }}
        >
          প্রশ্ন {activeIdx + 1} / {cards.length}
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 34,
          opacity: exitOpacity,
        }}
      >
        {/* Quote Box (Torn-Paper / Editorial Feel) */}
        <div
          style={{
            backgroundColor: t.cardBg,
            border: `2.5px solid ${t.cardBorder}`,
            borderLeft: `10px solid ${t.accentPrimary}`,
            borderRadius: 24,
            padding: "44px 50px",
            boxShadow: t.cardShadow,
            opacity: quoteSpring,
            transform: `scale(${interpolate(quoteSpring, [0, 1], [0.92, 1])}) translateY(${interpolate(quoteSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "6px 18px",
              borderRadius: 999,
              backgroundColor: t.highlightBg,
              color: t.textPrimary,
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 18,
            }}
          >
            📖 {card.sourceText}
          </div>
          <div
            style={{
              fontFamily: t.fontHeading,
              fontSize: 54,
              fontWeight: 800,
              color: t.textPrimary,
              lineHeight: 1.4,
            }}
          >
            {card.quote}
          </div>
        </div>

        {/* Specific Question */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: t.accentPrimary,
            paddingLeft: 14,
            opacity: qSpring,
            transform: `translateY(${interpolate(qSpring, [0, 1], [20, 0])}px)`,
          }}
        >
          প্রশ্ন: {card.question}
        </div>

        {/* Answer Reveal Card */}
        <div
          style={{
            minHeight: 150,
            backgroundColor: t.cardBg,
            border: `3px solid ${localFrame >= answerRevealFrame ? t.success : t.cardBorder}`,
            borderRadius: 24,
            padding: "36px 46px",
            boxShadow: t.cardShadow,
            display: "flex",
            alignItems: "center",
            opacity: localFrame >= answerRevealFrame ? ansSpring : 0.25,
            transform: `translateY(${interpolate(ansSpring, [0, 1], [32, 0])}px)`,
          }}
        >
          {localFrame >= answerRevealFrame ? (
            <div style={{ fontSize: 44, fontWeight: 700, color: t.textPrimary, lineHeight: 1.5 }}>
              <span style={{ color: t.success, fontWeight: 900, marginRight: 14 }}>উত্তর:</span>
              {renderHighlightedAnswer(card.answer, card.highlightWord)}
            </div>
          ) : (
            <div style={{ fontSize: 34, fontWeight: 600, color: t.textMuted }}>
              উত্তর ভাবো... (২০ শব্দের মধ্যে)
            </div>
          )}
        </div>
      </div>

      {/* Footer Mark Pill */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: t.textMuted }}>
          পূর্ণমান: ১ নম্বর • সংক্ষিপ্ত ও সুনির্দিষ্ট উত্তর
        </div>
      </div>
    </ThemeCanvas>
  );
};
