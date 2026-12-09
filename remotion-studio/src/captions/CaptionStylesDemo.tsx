import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StudioBackdrop, useBanglaFont } from "../kit25d";
import { KaraokePopCaption } from "./KaraokePopCaption";
import { TornPaperCaption } from "./TornPaperCaption";
import type { CaptionChunk } from "./types";
import { VoxYellowBarCaption } from "./VoxYellowBarCaption";

const SAMPLE_CAPTIONS: CaptionChunk[] = [
  {
    startSec: 0,
    endSec: 3.0,
    parts: [
      { text: "সবাই বলে গাধাটা " },
      { text: "চালাক ছিল", highlight: true },
    ],
  },
  {
    startSec: 3.0,
    endSec: 6.0,
    parts: [
      { text: "নদীতে বসে নিজের বোঝা " },
      { text: "হালকা করতে", highlight: true },
      { text: " শিখে গিয়েছিল" },
    ],
  },
  {
    startSec: 6.0,
    endSec: 9.0,
    parts: [
      { text: "কিন্তু কেউ তার " },
      { text: "ক্লান্তিটা", highlight: true },
      { text: " দেখল না" },
    ],
  },
];

export const CaptionStylesDemo: React.FC = () => {
  const fontFamily = useBanglaFont();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ fontFamily }}>
      <StudioBackdrop frame={frame} theme="cosmos" />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#F8FAFC",
          fontSize: 42,
          fontWeight: 800,
          letterSpacing: "0.4px",
        }}
      >
        MUSE Reusable Caption Styles · Live Comparison
      </div>

      {/* Style Labels */}
      {[
        { label: "1. TornPaperCaption (Story & Emotional Shorts)", top: 155 },
        { label: "2. KaraokePopCaption (Viral Word-by-Word Shorts)", top: 470 },
        { label: "3. VoxYellowBarCaption (Documentary & Explainer)", top: 775 },
      ].map((item) => (
        <div
          key={item.label}
          style={{
            position: "absolute",
            top: item.top,
            left: 0,
            right: 0,
            textAlign: "center",
            color: "#94A3B8",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          {item.label}
        </div>
      ))}

      {/* 1. Torn Paper */}
      <TornPaperCaption captions={SAMPLE_CAPTIONS} bottom={750} fontSize={48} maxWidth={1100} />

      {/* 2. Karaoke Pop */}
      <KaraokePopCaption captions={SAMPLE_CAPTIONS} bottom={445} fontSize={50} maxWidth={1200} />

      {/* 3. Vox Yellow Bar */}
      <VoxYellowBarCaption captions={SAMPLE_CAPTIONS} bottom={120} fontSize={44} maxWidth={1240} />
    </AbsoluteFill>
  );
};
