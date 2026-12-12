import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const translationLineSchema = z.object({
  english: z.string(),
  bangla: z.string(),
  vocab: z.array(z.object({ en: z.string(), bn: z.string() })),
});

export const bonganubadSchema = z.object({
  theme: themeIdSchema.default("midnight-studio"),
  bgStyle: bgStyleSchema.default("aurora-glow"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string(),
  subtitle: z.string(),
  lines: z.array(translationLineSchema),
  framesPerLine: z.number().default(135),
  finalSummaryFrames: z.number().default(150),
});

export type BonganubadProps = z.infer<typeof bonganubadSchema>;

export const defaultBonganubadProps: BonganubadProps = {
  theme: "midnight-studio",
  bgStyle: "aurora-glow",
  bgOverlayOpacity: 0.55,
  title: "চলিত বাংলায় বঙ্গানুবাদ (৪ নম্বর)",
  subtitle: "মাধ্যমিক ২০২৬ বাংলা — লাইন-বাই-লাইন অনুবাদ",
  lines: [
    {
      english: "We are living in an age of Science.",
      bangla: "আমরা বিজ্ঞানের যুগে বাস করছি।",
      vocab: [
        { en: "living", bn: "বাস করছি" },
        { en: "age of Science", bn: "বিজ্ঞানের যুগ" },
      ],
    },
    {
      english: "Science has discovered and invented many things.",
      bangla: "বিজ্ঞান অনেক কিছু আবিষ্কার ও উদ্ভাবন করেছে।",
      vocab: [
        { en: "discovered", bn: "আবিষ্কার করেছে" },
        { en: "invented", bn: "উদ্ভাবন করেছে" },
      ],
    },
    {
      english: "Electricity is one of the greatest gifts of Science to man.",
      bangla: "বিদ্যুৎ মানুষের প্রতি বিজ্ঞানের অন্যতম শ্রেষ্ঠ উপহার।",
      vocab: [
        { en: "Electricity", bn: "বিদ্যুৎ" },
        { en: "greatest gifts", bn: "শ্রেষ্ঠ উপহার" },
      ],
    },
    {
      english: "Electricity has almost changed the mode of our life.",
      bangla: "বিদ্যুৎ আমাদের জীবনযাত্রার ধরন প্রায় পাল্টে দিয়েছে।",
      vocab: [
        { en: "almost changed", bn: "প্রায় পাল্টে দিয়েছে" },
        { en: "mode of our life", bn: "জীবনযাত্রার ধরন" },
      ],
    },
  ],
  framesPerLine: 135,
  finalSummaryFrames: 150,
};
