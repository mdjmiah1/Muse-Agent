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
import { MatchTheFollowingProps } from "./schema";

export { defaultMatchProps, matchTheFollowingSchema } from "./schema";

export const calculateMatchMetadata: CalculateMetadataFunction<MatchTheFollowingProps> = ({
  props,
}) => ({
  durationInFrames: props.introFrames + props.matches.length * props.framesPerMatch + 60,
});

const LEFT_X = 110;
const RIGHT_X = 1210;
const CARD_WIDTH = 600;
const LIST_TOP = 240;
const LIST_HEIGHT = 650;
const CARD_GAP = 26;

export const MatchTheFollowingTemplate: React.FC<MatchTheFollowingProps> = ({
  theme: themeId,
  bgStyle,
  bgImageSrc,
  bgOverlayOpacity,
  title,
  subtitle,
  leftColumnTitle,
  rightColumnTitle,
  leftItems,
  rightItems,
  matches,
  introFrames,
  framesPerMatch,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = getTheme(themeId);

  const itemCount = Math.max(leftItems.length, rightItems.length);
  const cardHeight = (LIST_HEIGHT - CARD_GAP * (itemCount - 1)) / itemCount;

  const getCardCenterY = (index: number) =>
    LIST_TOP + index * (cardHeight + CARD_GAP) + cardHeight / 2;

  const activeMatchIndex =
    frame < introFrames
      ? -1
      : Math.min(
          matches.length - 1,
          Math.floor((frame - introFrames) / framesPerMatch)
        );

  const activeNote =
    activeMatchIndex >= 0 ? matches[activeMatchIndex]?.note : undefined;

  const headerProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const matchedCount = Math.max(
    0,
    Math.min(
      matches.length,
      Math.floor((frame - introFrames + framesPerMatch * 0.4) / framesPerMatch)
    )
  );

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
    >
      {/* Top Header */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: LEFT_X,
          right: LEFT_X,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          opacity: headerProgress,
          transform: `translateY(${interpolate(headerProgress, [0, 1], [-24, 0])}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: t.fontHeading,
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: t.textPrimary,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 24, color: t.textSecondary, marginTop: 6 }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            padding: "12px 26px",
            borderRadius: 999,
            backgroundColor: t.cardBg,
            border: `2px solid ${t.accentPrimary}`,
            fontSize: 24,
            fontWeight: 800,
            color: t.accentPrimary,
            boxShadow: t.cardShadow,
          }}
        >
          মিলকরণ: {matchedCount} / {matches.length}
        </div>
      </div>

      {/* Column Titles */}
      <div
        style={{
          position: "absolute",
          top: 184,
          left: LEFT_X,
          width: CARD_WIDTH,
          fontSize: 26,
          fontWeight: 700,
          color: t.textSecondary,
          textAlign: "center",
          opacity: headerProgress,
        }}
      >
        {leftColumnTitle}
      </div>
      <div
        style={{
          position: "absolute",
          top: 184,
          left: RIGHT_X,
          width: CARD_WIDTH,
          fontSize: 26,
          fontWeight: 700,
          color: t.textSecondary,
          textAlign: "center",
          opacity: headerProgress,
        }}
      >
        {rightColumnTitle}
      </div>

      {/* SVG Animated Connector Lines */}
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {matches.map((match, idx) => {
          const leftIdx = leftItems.findIndex((item) => item.id === match.leftId);
          const rightIdx = rightItems.findIndex((item) => item.id === match.rightId);
          if (leftIdx === -1 || rightIdx === -1) return null;

          const startFrame = introFrames + idx * framesPerMatch + 12;
          const lineProgress = spring({
            frame: frame - startFrame,
            fps,
            config: { damping: 18, stiffness: 85, mass: 0.9 },
          });

          if (frame < startFrame) return null;

          const x1 = LEFT_X + CARD_WIDTH + 10;
          const y1 = getCardCenterY(leftIdx);
          const x2 = RIGHT_X - 10;
          const y2 = getCardCenterY(rightIdx);

          const cp1x = x1 + 210;
          const cp2x = x2 - 210;
          const pathData = `M ${x1} ${y1} C ${cp1x} ${y1}, ${cp2x} ${y2}, ${x2} ${y2}`;
          const isCurrentlyActive = idx === activeMatchIndex;

          return (
            <g key={`${match.leftId}-${match.rightId}`}>
              <path
                d={pathData}
                fill="none"
                stroke={match.color}
                strokeWidth={isCurrentlyActive ? 10 : 6}
                strokeOpacity={isCurrentlyActive ? 0.35 : 0.18}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - lineProgress}
                filter="url(#glow)"
              />
              <path
                d={pathData}
                fill="none"
                stroke={match.color}
                strokeWidth={isCurrentlyActive ? 5.5 : 4}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - lineProgress}
              />
              <circle cx={x1} cy={y1} r={9} fill={match.color} />
              {lineProgress > 0.85 && (
                <circle
                  cx={x2}
                  cy={y2}
                  r={interpolate(lineProgress, [0.85, 1], [0, 9])}
                  fill={match.color}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Left Column Cards */}
      {leftItems.map((item, idx) => {
        const matchIdx = matches.findIndex((m) => m.leftId === item.id);
        const match = matchIdx >= 0 ? matches[matchIdx] : null;
        const matchStartFrame = introFrames + matchIdx * framesPerMatch;

        const isMatched = match && frame >= matchStartFrame;
        const isActive = matchIdx === activeMatchIndex;

        const entry = spring({
          frame: frame - idx * 5,
          fps,
          config: { damping: 15, stiffness: 120 },
        });

        const popScale = isActive
          ? 1 +
            0.03 *
              spring({
                frame: frame - matchStartFrame,
                fps,
                config: { damping: 10, stiffness: 180 },
              })
          : 1;

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: LEFT_X,
              top: LIST_TOP + idx * (cardHeight + CARD_GAP),
              width: CARD_WIDTH,
              height: cardHeight,
              borderRadius: 22,
              backgroundColor: t.cardBg,
              border: `3px solid ${isMatched ? match.color : t.cardBorder}`,
              boxShadow: isActive ? `0 0 28px ${match?.color}44` : t.cardShadow,
              display: "flex",
              alignItems: "center",
              padding: "0 34px",
              boxSizing: "border-box",
              opacity: entry,
              transform: `translateX(${interpolate(entry, [0, 1], [-60, 0])}px) scale(${popScale})`,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, color: t.textPrimary }}>
              {item.label}
            </div>
          </div>
        );
      })}

      {/* Right Column Cards */}
      {rightItems.map((item, idx) => {
        const matchIdx = matches.findIndex((m) => m.rightId === item.id);
        const match = matchIdx >= 0 ? matches[matchIdx] : null;
        const hitFrame = introFrames + matchIdx * framesPerMatch + 32;

        const isMatched = match && frame >= hitFrame;
        const isActive = matchIdx === activeMatchIndex && frame >= hitFrame;

        const entry = spring({
          frame: frame - idx * 5,
          fps,
          config: { damping: 15, stiffness: 120 },
        });

        const popScale = isActive
          ? 1 +
            0.03 *
              spring({
                frame: frame - hitFrame,
                fps,
                config: { damping: 10, stiffness: 180 },
              })
          : 1;

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: RIGHT_X,
              top: LIST_TOP + idx * (cardHeight + CARD_GAP),
              width: CARD_WIDTH,
              height: cardHeight,
              borderRadius: 22,
              backgroundColor: t.cardBg,
              border: `3px solid ${isMatched ? match.color : t.cardBorder}`,
              boxShadow: isActive ? `0 0 28px ${match?.color}44` : t.cardShadow,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 34px",
              boxSizing: "border-box",
              opacity: entry,
              transform: `translateX(${interpolate(entry, [0, 1], [60, 0])}px) scale(${popScale})`,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, color: t.textPrimary }}>
              {item.label}
            </div>

            {isMatched && (
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  backgroundColor: match.color,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
            )}
          </div>
        );
      })}

      {/* Bottom Explanation Banner */}
      {activeNote && (
        <div
          style={{
            position: "absolute",
            bottom: 42,
            left: LEFT_X,
            right: LEFT_X,
            height: 82,
            borderRadius: 18,
            backgroundColor: t.cardBg,
            border: `2px solid ${t.cardBorder}`,
            borderLeft: `8px solid ${matches[activeMatchIndex].color}`,
            display: "flex",
            alignItems: "center",
            padding: "0 32px",
            fontSize: 28,
            fontWeight: 700,
            color: t.textPrimary,
            boxShadow: t.cardShadow,
          }}
        >
          💡 {activeNote}
        </div>
      )}
    </ThemeCanvas>
  );
};
