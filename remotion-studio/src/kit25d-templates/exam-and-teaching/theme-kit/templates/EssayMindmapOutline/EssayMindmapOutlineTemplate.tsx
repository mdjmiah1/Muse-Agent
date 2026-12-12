import React from "react";
import { CalculateMetadataFunction, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { EssayMindmapProps } from "./schema";

export { defaultEssayProps, essayMindmapSchema } from "./schema";

export const calculateEssayMetadata: CalculateMetadataFunction<EssayMindmapProps> = ({
  props,
}) => ({
  durationInFrames: props.nodes.length * props.framesPerNode,
});

export const EssayMindmapOutlineTemplate: React.FC<EssayMindmapProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  essayTitle,
  subtitle,
  nodes,
  framesPerNode,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const activeIdx = Math.min(nodes.length - 1, Math.floor(frame / framesPerNode));
  const localFrame = frame - activeIdx * framesPerNode;
  const currentNode = nodes[activeIdx];

  const cardSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "48px 90px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: t.fontHeading, fontSize: 48, fontWeight: 900, color: t.textPrimary }}>
            {essayTitle}
          </div>
          <div style={{ fontSize: 24, color: t.textSecondary, marginTop: 4 }}>{subtitle}</div>
        </div>
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 999,
            backgroundColor: t.accentPrimary,
            color: "#FFFFFF",
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          পয়েন্ট {activeIdx + 1} / {nodes.length}
        </div>
      </div>

      {/* Main Split: Left Mindmap Tree + Right Active Detail Card */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "0.95fr 1.35fr",
          gap: 44,
          alignItems: "center",
          margin: "24px 0",
        }}
      >
        {/* Left: Vertical Connected Mindmap Nodes */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {nodes.map((node, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <div
                key={node.id}
                style={{
                  padding: "22px 28px",
                  borderRadius: 20,
                  backgroundColor: isActive ? t.accentPrimary : t.cardBg,
                  color: isActive ? "#FFFFFF" : t.textPrimary,
                  border: `3px solid ${isActive || isDone ? t.accentPrimary : t.cardBorder}`,
                  boxShadow: t.cardShadow,
                  fontSize: 30,
                  fontWeight: 800,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: isActive ? 1 : isDone ? 0.85 : 0.45,
                  transform: `scale(${isActive ? 1.04 : 1})`,
                }}
              >
                <span>{node.heading}</span>
                {isDone && <span style={{ color: t.success }}>✓</span>}
              </div>
            );
          })}
        </div>

        {/* Right: Active Node Key Points & Quotation Spotlight */}
        <div
          style={{
            backgroundColor: t.cardBg,
            border: `3px solid ${t.accentPrimary}`,
            borderRadius: 28,
            padding: "46px 48px",
            boxShadow: t.cardShadow,
            display: "flex",
            flexDirection: "column",
            gap: 28,
            opacity: cardSpring,
            transform: `translateX(${interpolate(cardSpring, [0, 1], [36, 0])}px)`,
          }}
        >
          <div style={{ fontFamily: t.fontHeading, fontSize: 44, fontWeight: 900, color: t.accentPrimary }}>
            {currentNode.heading}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {currentNode.keyPoints.map((pt, i) => {
              const ptSpring = spring({
                frame: localFrame - (12 + i * 10),
                fps,
                config: { damping: 15, stiffness: 130 },
              });
              return (
                <div
                  key={i}
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: t.textPrimary,
                    lineHeight: 1.5,
                    display: "flex",
                    gap: 16,
                    opacity: ptSpring,
                    transform: `translateY(${interpolate(ptSpring, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <span style={{ color: t.accentPrimary }}>●</span>
                  <span>{pt}</span>
                </div>
              );
            })}
          </div>

          {currentNode.quote && (
            <div
              style={{
                marginTop: 8,
                padding: "24px 30px",
                borderRadius: 18,
                backgroundColor: t.highlightBg,
                borderLeft: `8px solid ${t.accentSecondary}`,
                fontSize: 30,
                fontWeight: 800,
                color: t.textPrimary,
                lineHeight: 1.5,
              }}
            >
              ✨ উদ্ধৃতি: {currentNode.quote}
            </div>
          )}
        </div>
      </div>

      {/* Footer Tip */}
      <div style={{ textAlign: "right", fontSize: 22, fontWeight: 700, color: t.textMuted }}>
        টিপস: প্রতিটি পয়েন্টের নিচে উদ্ধৃতি দিলে ১০-এ ৯+ নম্বর পাওয়া সহজ হয়
      </div>
    </ThemeCanvas>
  );
};
