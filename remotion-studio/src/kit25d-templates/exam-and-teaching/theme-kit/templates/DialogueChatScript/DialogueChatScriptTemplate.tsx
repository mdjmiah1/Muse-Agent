import React from "react";
import { CalculateMetadataFunction, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemeCanvas } from "../../core/ThemeCanvas";
import { getTheme } from "../../core/themes";
import { DialogueChatScriptProps } from "./schema";

export { defaultDialogueProps, dialogueChatScriptSchema } from "./schema";

export const calculateDialogueMetadata: CalculateMetadataFunction<DialogueChatScriptProps> = ({
  props,
}) => ({
  durationInFrames: props.messages.length * props.framesPerMessage + 60,
});

export const DialogueChatScriptTemplate: React.FC<DialogueChatScriptProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  title,
  subtitle,
  leftSpeakerName,
  rightSpeakerName,
  messages,
  framesPerMessage,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const visibleCount = Math.min(messages.length, Math.floor(frame / framesPerMessage) + 1);
  // Keep latest 3 messages nicely framed so text stays big & readable
  const startIdx = Math.max(0, visibleCount - 3);
  const visibleMessages = messages.slice(startIdx, visibleCount);

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "48px 100px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: t.fontHeading, fontSize: 44, fontWeight: 800, color: t.textPrimary }}>
            {title}
          </div>
          <div style={{ fontSize: 24, color: t.textSecondary, marginTop: 4 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: t.accentPrimary,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            👤 {leftSpeakerName}
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: t.accentSecondary,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            👤 {rightSpeakerName}
          </div>
        </div>
      </div>

      {/* Chat Stage */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 26,
          padding: "20px 0",
        }}
      >
        {visibleMessages.map((msg, i) => {
          const globalIdx = startIdx + i;
          const msgStart = globalIdx * framesPerMessage;
          const pop = spring({
            frame: frame - msgStart,
            fps,
            config: { damping: 14, stiffness: 140 },
          });

          const isLeft = msg.speaker === "left";
          const speakerColor = isLeft ? t.accentPrimary : t.accentSecondary;

          return (
            <div
              key={globalIdx}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: isLeft ? "flex-start" : "flex-end",
                opacity: pop,
                transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px) scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
              }}
            >
              {msg.sectionTag && (
                <div
                  style={{
                    marginBottom: 8,
                    padding: "4px 16px",
                    borderRadius: 999,
                    backgroundColor: t.highlightBg,
                    color: t.textPrimary,
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  📌 ধাপ: {msg.sectionTag}
                </div>
              )}

              <div
                style={{
                  maxWidth: "78%",
                  backgroundColor: t.cardBg,
                  border: `3px solid ${speakerColor}`,
                  borderRadius: isLeft ? "26px 26px 26px 6px" : "26px 26px 6px 26px",
                  padding: "26px 36px",
                  boxShadow: t.cardShadow,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800, color: speakerColor, marginBottom: 8 }}>
                  {isLeft ? leftSpeakerName : rightSpeakerName}
                </div>
                <div style={{ fontSize: 36, fontWeight: 700, color: t.textPrimary, lineHeight: 1.45 }}>
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Progress */}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: t.textMuted, fontWeight: 700 }}>
        <span>শব্দসীমা: কম-বেশি ১৫০ শব্দ</span>
        <span>সংলাপ {visibleCount} / {messages.length}</span>
      </div>
    </ThemeCanvas>
  );
};
