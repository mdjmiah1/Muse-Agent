import React from "react";
import {
  CalculateMetadataFunction,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { ThemeCanvas } from "./theme-kit/core/ThemeCanvas";
import { bgStyleSchema, getTheme, themeIdSchema } from "./theme-kit/core/themes";

export const mcqQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()).min(2).max(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().optional(),
  accentColor: z.string().optional(),
});

export type McqQuestion = z.infer<typeof mcqQuestionSchema>;

export const DEFAULT_MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: "q1",
    question: "সালোকসংশ্লেষণে শর্করা তৈরির কার্বন মূলত কোন উৎস থেকে আসে?",
    options: [
      "মাটি থেকে",
      "পানি থেকে",
      "বাতাসের কার্বন ডাই-অক্সাইড (CO₂)",
      "সূর্যের আলো থেকে",
    ],
    correctIndex: 2,
    explanation:
      "CO₂-এর কার্বন দিয়ে শর্করার কাঠামো তৈরি হয়; মাটি কেবল পানি ও খনিজ লবণ জোগায়।",
  },
  {
    id: "q2",
    question: "মানবদেহের সবচেয়ে বড় গ্রন্থি কোনটি?",
    options: ["অগ্ন্যাশয়", "যকৃত (লিভার)", "থাইরয়েড", "পিটুইটারি"],
    correctIndex: 1,
    explanation:
      "যকৃত (Liver) মানবদেহের সবচেয়ে বড় গ্রন্থি, যা পিত্তরস নিঃসরণ ও বিপাকে মুখ্য ভূমিকা রাখে।",
  },
  {
    id: "q3",
    question: "শব্দের বেগ নিচের কোন মাধ্যমে সবচেয়ে বেশি হয়?",
    options: ["শূন্যস্থান", "বাতাস", "পানি", "কঠিন ইস্পাত"],
    correctIndex: 3,
    explanation:
      "মাধ্যমের ঘনত্ব ও স্থিতিস্থাপকতা বেশি হওয়ায় কঠিন পদার্থে (যেমন ইস্পাতে) শব্দের বেগ সর্বাধিক।",
  },
];

export const quizMcqSchema = z.object({
  theme: themeIdSchema.default("midnight-studio"),
  bgStyle: bgStyleSchema.default("spotlight-stage"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string().default("জ্ঞান যাচাই — MCQ কুইজ"),
  subtitle: z.string().default("সঠিক উত্তরটি ভেবে বেছে নাও"),
  questions: z.array(mcqQuestionSchema).min(1).default(DEFAULT_MCQ_QUESTIONS),
  framesPerQuestion: z.number().min(60).default(280),
  revealDelayFrames: z.number().min(20).default(180),
  showOptionLabels: z.boolean().default(true),
  // Backwards-compatible single-question overrides:
  kicker: z.string().optional(),
  question: z.string().optional(),
  options: z.array(z.string()).optional(),
  correctIndex: z.number().int().min(0).max(3).optional(),
  explanation: z.string().optional(),
});

export type QuizMcqProps = z.infer<typeof quizMcqSchema>;

export const defaultQuizMcqProps: QuizMcqProps = {
  theme: "midnight-studio",
  bgStyle: "spotlight-stage",
  bgOverlayOpacity: 0.55,
  title: "জ্ঞান যাচাই — MCQ কুইজ",
  subtitle: "সঠিক উত্তরটি ভেবে বেছে নাও",
  questions: DEFAULT_MCQ_QUESTIONS,
  framesPerQuestion: 280,
  revealDelayFrames: 180,
  showOptionLabels: true,
};

const resolveQuestions = (props: Partial<QuizMcqProps>): McqQuestion[] => {
  if (props.question && props.options && props.options.length >= 2) {
    return [
      {
        id: "single-q",
        question: props.question,
        options: props.options,
        correctIndex: props.correctIndex ?? 0,
        explanation: props.explanation,
      },
    ];
  }
  if (props.questions && props.questions.length > 0) {
    return props.questions;
  }
  return DEFAULT_MCQ_QUESTIONS;
};

export const calculateQuizMetadata: CalculateMetadataFunction<QuizMcqProps> = ({
  props,
}) => {
  const list = resolveQuestions(props);
  const perQ = props.framesPerQuestion ?? 280;
  return {
    durationInFrames: list.length * perQ,
  };
};

const OPTION_LABELS = ["ক", "খ", "গ", "ঘ"];
const TO_BN = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);

type SegmenterCtor = new (
  locale: string,
  opts: { granularity: "grapheme" }
) => { segment: (input: string) => Iterable<{ segment: string }> };

const splitGraphemes = (text: string): string[] => {
  const Seg = (Intl as unknown as { Segmenter?: SegmenterCtor }).Segmenter;
  if (typeof Seg === "function") {
    return Array.from(
      new Seg("bn", { granularity: "grapheme" }).segment(text),
      (s) => s.segment
    );
  }
  return Array.from(text);
};

/**
 * Interactive Multi-Question MCQ / Knowledge Check (1920×1080, 30 fps).
 * Styled after FillInTheBlanksClozeTemplate with 18 themes, 9 BG presets,
 * Zod schema support, countdown progress bar, 2×2 option cards, and explanation banner.
 */
export const QuizMcqTemplate: React.FC<QuizMcqProps> = (rawProps) => {
  const {
    theme: themeId = "midnight-studio",
    bgStyle = "spotlight-stage",
    bgImageSrc,
    bgOverlayOpacity = 0.55,
    title = defaultQuizMcqProps.title,
    subtitle: rawSubtitle,
    kicker,
    framesPerQuestion = 280,
    revealDelayFrames = 180,
    showOptionLabels = true,
  } = rawProps;

  const subtitle = rawSubtitle ?? kicker ?? defaultQuizMcqProps.subtitle;
  const questions = resolveQuestions(rawProps);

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

  const typeStart = 4;
  const typeEnd = 34;
  const graphemes = React.useMemo(
    () => splitGraphemes(currentQ.question),
    [currentQ.question]
  );
  const typedCount = Math.floor(
    interpolate(localFrame, [typeStart, typeEnd], [0, graphemes.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedQuestion = graphemes.slice(0, typedCount).join("");
  const isTyping = localFrame >= typeStart && typedCount < graphemes.length;
  const cursorVisible = isTyping && Math.floor(localFrame / 5) % 2 === 0;

  const optBase = 30;
  const optStep = Math.max(
    6,
    Math.min(12, Math.floor((revealDelayFrames - optBase - 14) / 4))
  );

  const timerProgress = interpolate(
    localFrame,
    [optBase, revealDelayFrames],
    [100, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const remainingSeconds = Math.max(
    0,
    Math.ceil((revealDelayFrames - Math.max(localFrame, optBase)) / fps)
  );
  const ringCircumference = 2 * Math.PI * 14;
  const ringOffset = ringCircumference * (1 - timerProgress / 100);

  const explanationProgress = spring({
    frame: localFrame - (revealDelayFrames + 12),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const qLen = currentQ.question.length;
  const questionFontSize = qLen > 140 ? 44 : qLen > 110 ? 48 : 54;

  return (
    <ThemeCanvas
      themeId={themeId}
      bgStyle={bgStyle}
      bgImageSrc={bgImageSrc}
      bgOverlayOpacity={bgOverlayOpacity}
      style={{
        padding: "40px 96px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 20,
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

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Safe-zone Thinking Countdown Timer Pill */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              padding: "10px 26px 12px 18px",
              borderRadius: 999,
              backgroundColor: t.cardBg,
              border: `2px solid ${isRevealed ? t.success : t.cardBorder}`,
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 24,
              fontWeight: 700,
              color: isRevealed ? t.success : t.textPrimary,
              boxShadow: t.cardShadow,
            }}
          >
            <div
              style={{
                position: "relative",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                width={36}
                height={36}
                viewBox="0 0 36 36"
                style={{ transform: "rotate(-90deg)" }}
              >
                <circle
                  cx={18}
                  cy={18}
                  r={14}
                  fill="none"
                  stroke={isRevealed ? t.success : t.cardBorder}
                  strokeWidth={3.5}
                  opacity={isRevealed ? 0.35 : 0.6}
                />
                {!isRevealed && (
                  <circle
                    cx={18}
                    cy={18}
                    r={14}
                    fill="none"
                    stroke={accent}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                )}
              </svg>
              <span
                style={{
                  position: "absolute",
                  fontSize: isRevealed ? 19 : 17,
                  fontWeight: 800,
                  color: isRevealed ? t.success : accent,
                  lineHeight: 1,
                }}
              >
                {isRevealed ? "✓" : TO_BN(remainingSeconds)}
              </span>
            </div>
            <span>{isRevealed ? "উত্তর প্রকাশ" : "একটু ভাবো..."}</span>
            {!isRevealed && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  height: 4,
                  width: `${timerProgress}%`,
                  background: `linear-gradient(90deg, ${accent}, ${t.accentSecondary})`,
                }}
              />
            )}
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
            প্রশ্ন {TO_BN(activeIndex + 1)} / {TO_BN(questions.length)}
          </div>
        </div>
      </div>

      {/* Main Question Card + 2x2 Option Grid */}
      <div
        style={{
          flex: 1,
          opacity: enterProgress * exitProgress,
          transform: `translateY(${interpolate(enterProgress, [0, 1], [35, 0])}px)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* Question Card with concentric rounded top gradient border & auto-expanding height */}
        <div
          style={{
            borderRadius: 32,
            background: `linear-gradient(90deg, ${accent} 0%, ${t.accentSecondary} 100%)`,
            padding: "8px 2.5px 2.5px 2.5px",
            boxShadow: t.cardShadow,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              backgroundColor: t.cardBg,
              borderRadius: "24px 24px 29px 29px",
              padding: "36px 56px",
              minHeight: 232,
              display: "flex",
              alignItems: "flex-start",
            }}
          >
            {/* Subtle top inner glow under curved border */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 28,
                background: `linear-gradient(180deg, ${accent}12, transparent)`,
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                width: "100%",
                display: "grid",
                fontFamily: t.fontHeading,
                fontSize: questionFontSize,
                fontWeight: 800,
                lineHeight: 1.48,
                textAlign: "left",
                color: t.textPrimary,
              }}
            >
              {/* Ghost keeps card height stable while typing & expands naturally with extra lines */}
              <span style={{ gridArea: "1 / 1", visibility: "hidden" }}>
                {currentQ.question}
              </span>
              <span style={{ gridArea: "1 / 1" }}>
                {typedQuestion}
                {isTyping && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 4,
                      height: "0.9em",
                      marginLeft: 4,
                      verticalAlign: "text-bottom",
                      backgroundColor: accent,
                      opacity: cursorVisible ? 1 : 0,
                      borderRadius: 2,
                    }}
                  />
                )}
              </span>
            </div>
          </div>
        </div>

        {/* 2x2 Option Grid (appear one by one) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 22,
          }}
        >
          {currentQ.options.map((opt, idx) => {
            const isCorrect = idx === currentQ.correctIndex;
            const optDelay = optBase + idx * optStep;
            const optEntry = spring({
              frame: localFrame - optDelay,
              fps,
              config: { damping: 14, stiffness: 135 },
            });

            const opacity = isRevealed
              ? isCorrect
                ? 1
                : interpolate(snapProgress, [0, 1], [1, 0.44])
              : optEntry;

            const wrongBlur =
              isRevealed && !isCorrect
                ? interpolate(snapProgress, [0, 1], [0, 2.6])
                : 0;

            const entryScale = interpolate(optEntry, [0, 1], [0.92, 1]);
            const revealScale =
              isRevealed && isCorrect
                ? interpolate(snapProgress, [0, 0.5, 1], [1, 1.04, 1])
                : 1;

            const cardBg = isRevealed && isCorrect ? accent : t.cardBg;
            const cardBorder = isRevealed && isCorrect ? accent : t.cardBorder;
            const textColor = isRevealed && isCorrect ? "#FFFFFF" : t.textPrimary;

            return (
              <div
                key={`${currentQ.id}-${idx}`}
                style={{
                  minHeight: 106,
                  padding: "24px 32px",
                  borderRadius: 22,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  fontSize: 34,
                  fontWeight: 800,
                  backgroundColor: cardBg,
                  color: textColor,
                  border: `3px solid ${cardBorder}`,
                  boxShadow: t.cardShadow,
                  opacity,
                  filter: wrongBlur > 0.05 ? `blur(${wrongBlur.toFixed(2)}px)` : undefined,
                  transform: `translateY(${interpolate(optEntry, [0, 1], [36, 0])}px) scale(${
                    entryScale * revealScale
                  })`,
                }}
              >
                {showOptionLabels && (
                  <span
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      fontWeight: 800,
                      backgroundColor:
                        isRevealed && isCorrect
                          ? "rgba(255,255,255,0.22)"
                          : t.highlightBg,
                      color: isRevealed && isCorrect ? "#FFFFFF" : accent,
                    }}
                  >
                    {OPTION_LABELS[idx] ?? idx + 1}
                  </span>
                )}
                <span style={{ flex: 1, lineHeight: 1.35 }}>{opt}</span>
                {isRevealed && isCorrect && (
                  <span style={{ fontSize: 34, fontWeight: 900 }}>✓</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Explanation Banner (Enlarged) */}
      <div style={{ minHeight: 152, display: "flex", alignItems: "stretch", flexShrink: 0 }}>
        {isRevealed && currentQ.explanation && (
          <div
            style={{
              width: "100%",
              minHeight: 152,
              borderRadius: 24,
              backgroundColor: t.cardBg,
              border: `2.5px solid ${t.cardBorder}`,
              borderLeft: `10px solid ${accent}`,
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "22px 36px",
              fontSize: 33,
              fontWeight: 700,
              lineHeight: 1.45,
              color: t.textPrimary,
              boxShadow: t.cardShadow,
              opacity: explanationProgress * exitProgress,
              transform: `translateY(${interpolate(explanationProgress, [0, 1], [28, 0])}px)`,
            }}
          >
            <span
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: t.highlightBg,
                fontSize: 32,
              }}
            >
              💡
            </span>
            <span style={{ flex: 1 }}>{currentQ.explanation}</span>
          </div>
        )}
      </div>
    </ThemeCanvas>
  );
};
