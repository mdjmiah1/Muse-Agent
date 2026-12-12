import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const clozeQuestionSchema = z.object({
  id: z.string(),
  beforeBlank: z.string(),
  afterBlank: z.string(),
  options: z.array(z.string()).min(2).max(4),
  correctAnswer: z.string(),
  explanation: z.string().optional(),
  accentColor: z.string().optional(),
});

export const fillInTheBlanksSchema = z.object({
  theme: themeIdSchema.default("vox-paper"),
  bgStyle: bgStyleSchema.default("editorial-waves"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string(),
  subtitle: z.string(),
  questions: z.array(clozeQuestionSchema),
  framesPerQuestion: z.number().default(150),
  revealDelayFrames: z.number().default(65),
});

export type FillInTheBlanksProps = z.infer<typeof fillInTheBlanksSchema>;

export const defaultClozeProps: FillInTheBlanksProps = {
  theme: "vox-paper",
  bgStyle: "editorial-waves",
  bgOverlayOpacity: 0.55,
  title: "শূন্যস্থান পূরণ — সাধারণ বিজ্ঞান ও GK",
  subtitle: "সঠিক শব্দটি বেছে নিয়ে শূন্যস্থান পূর্ণ করো",
  questions: [
    {
      id: "q1",
      beforeBlank: "উদ্ভিদের খাদ্য তৈরির প্রক্রিয়াকে",
      afterBlank: "বলে।",
      options: ["শ্বসন", "সালোকসংশ্লেষ", "বাষ্পমোচন", "অভিস্রবণ"],
      correctAnswer: "সালোকসংশ্লেষ",
      explanation: "সূর্যালোক ও ক্লোরোফিলের উপস্থিতিতে উদ্ভিদ শর্করা জাতীয় খাদ্য তৈরি করে।",
    },
    {
      id: "q2",
      beforeBlank: "ভারতের সংবিধানের জনক বলা হয়",
      afterBlank: "-কে।",
      options: ["মহাত্মা গান্ধী", "জওহরলাল নেহরু", "ড. বি. আর. আম্বেদকর", "সর্দার প্যাটেল"],
      correctAnswer: "ড. বি. আর. আম্বেদকর",
      explanation: "তিনি ভারতীয় সংবিধানের খসড়া কমিটির (Drafting Committee) চেয়ারম্যান ছিলেন।",
    },
    {
      id: "q3",
      beforeBlank: "বায়ুমণ্ডলে সবচেয়ে বেশি পরিমাণে থাকা গ্যাস হলো",
      afterBlank: "।",
      options: ["অক্সিজেন", "কার্বন ডাই-অক্সাইড", "নাইট্রোজেন", "আর্গন"],
      correctAnswer: "নাইট্রোজেন",
      explanation: "বায়ুমণ্ডলের প্রায় ৭৮.০৮% অংশই নাইট্রোজেন গ্যাস দ্বারা গঠিত।",
    },
  ],
  framesPerQuestion: 150,
  revealDelayFrames: 65,
};
