import React from "react";
import { CalculateMetadataFunction, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { NewspaperReportProps } from "./schema";

export { defaultReportProps, newspaperReportSchema } from "./schema";

export const calculateNewspaperReportMetadata: CalculateMetadataFunction<NewspaperReportProps> = ({
  props,
}) => ({
  durationInFrames: props.stepDurationFrames * 4,
});

export const NewspaperReportFormatTemplate: React.FC<NewspaperReportProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  paperName,
  headline,
  dateline,
  bodyParagraphs,
  stepDurationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  // 0 = Headline, 1 = Dateline, 2 = Body, 3 = Full Overview
  const activeStep = Math.min(3, Math.floor(frame / stepDurationFrames));
  const stepSpring = spring({
    frame: frame - activeStep * stepDurationFrames,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const zoneHighlight = (zoneIndex: number): React.CSSProperties => {
    const isFocused = activeStep === zoneIndex || activeStep === 3;
    return {
      opacity: isFocused ? 1 : 0.35,
      border: activeStep === zoneIndex ? `3.5px dashed ${t.accentPrimary}` : `2px solid transparent`,
      backgroundColor: activeStep === zoneIndex ? t.highlightBg : "transparent",
      borderRadius: 16,
      padding: "16px 22px",
      transition: "all 0.2s",
    };
  };

  const callouts = [
    { label: "জোন ১: শিরোনাম (+১ নম্বর)", tip: "আকর্ষণীয়, সংক্ষিপ্ত ও বিষয়ভিত্তিক শিরোনাম লিখতে হবে।" },
    { label: "জোন ২: স্থান ও তারিখ (+১ নম্বর)", tip: "'নিজস্ব প্রতিনিধি', জায়গার নাম ও তারিখ লেখা বাধ্যতামূলক।" },
    { label: "জোন ৩: মূল প্রতিবেদন (+৩ নম্বর)", tip: "কবে, কোথায়, কী ঘটল এবং ফলাফল ২টি অনুচ্ছেদে গুছিয়ে লেখো।" },
    { label: "সম্পূর্ণ প্রতিবেদন (৫/৫ নম্বর)", tip: "এই ৩টি অংশ ঠিকঠাক লিখলেই বোর্ড পরীক্ষায় ফুল মার্কস নিশ্চিত!" },
  ];

  const currentCallout = callouts[activeStep];

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "46px 100px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Newspaper Paper Sheet */}
      <div
        style={{
          backgroundColor: t.cardBg,
          border: `3px solid ${t.cardBorder}`,
          borderRadius: 22,
          padding: "40px 54px",
          boxShadow: t.cardShadow,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          flex: 1,
          marginBottom: 26,
        }}
      >
        {/* Masthead */}
        <div
          style={{
            borderBottom: `4px double ${t.textPrimary}`,
            paddingBottom: 14,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: t.fontHeading, fontSize: 30, fontWeight: 900, color: t.textPrimary }}>
            📰 {paperName}
          </span>
          <span style={{ fontSize: 22, fontWeight: 700, color: t.textMuted }}>
            প্রশ্ন ১০.২ • শব্দসীমা ১৫০
          </span>
        </div>

        {/* Zone 1: Headline */}
        <div style={zoneHighlight(0)}>
          <div style={{ fontFamily: t.fontHeading, fontSize: 48, fontWeight: 900, color: t.textPrimary, lineHeight: 1.3 }}>
            {headline}
          </div>
        </div>

        {/* Zone 2: Dateline */}
        <div style={zoneHighlight(1)}>
          <div style={{ fontSize: 32, fontWeight: 800, color: t.accentPrimary }}>
            {dateline}
          </div>
        </div>

        {/* Zone 3: Body */}
        <div style={{ ...zoneHighlight(2), display: "flex", flexDirection: "column", gap: 18 }}>
          {bodyParagraphs.map((p, idx) => (
            <div key={idx} style={{ fontSize: 31, fontWeight: 600, color: t.textPrimary, lineHeight: 1.6 }}>
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Examiner Callout Bar */}
      <div
        style={{
          height: 96,
          borderRadius: 20,
          backgroundColor: t.cardBg,
          border: `2.5px solid ${t.accentPrimary}`,
          borderLeft: `10px solid ${t.accentPrimary}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 34px",
          boxShadow: t.cardShadow,
          opacity: stepSpring,
          transform: `translateY(${interpolate(stepSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        <div>
          <div style={{ fontSize: 24, fontWeight: 900, color: t.accentPrimary }}>
            {currentCallout.label}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: t.textPrimary, marginTop: 2 }}>
            {currentCallout.tip}
          </div>
        </div>
        <div style={{ fontSize: 28, fontWeight: 900, color: t.success }}>
          ধাপ {activeStep + 1} / 4
        </div>
      </div>
    </ThemeCanvas>
  );
};
