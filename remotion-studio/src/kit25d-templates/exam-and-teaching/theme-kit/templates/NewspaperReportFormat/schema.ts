import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const newspaperReportSchema = z.object({
  theme: themeIdSchema.default("newspaper-archive"),
  bgStyle: bgStyleSchema.default("theme-default"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  paperName: z.string(),
  headline: z.string(),
  dateline: z.string(),
  bodyParagraphs: z.array(z.string()),
  stepDurationFrames: z.number().default(95),
});

export type NewspaperReportProps = z.infer<typeof newspaperReportSchema>;

export const defaultReportProps: NewspaperReportProps = {
  theme: "newspaper-archive",
  bgStyle: "theme-default",
  bgOverlayOpacity: 0.55,
  paperName: "দৈনিক সংবাদপত্র • প্রতিবেদন ফরম্যাট (৫ নম্বর)",
  headline: "রক্তদান জীবনদান: শহরে মহতী স্বেচ্ছায় রক্তদান শিবির অনুষ্ঠিত",
  dateline: "নিজস্ব প্রতিনিধি, হাওড়া, ১৫ ফেব্রুয়ারি:",
  bodyParagraphs: [
    "গতকাল স্থানীয় তরুণ সংঘ ক্লাবের উদ্যোগে একটি মহতী স্বেচ্ছায় রক্তদান শিবিরের আয়োজন করা হয়। সকাল ৯টায় শিবিরটির আনুষ্ঠানিক উদ্বোধন করেন শহরের বিশিষ্ট চিকিৎসকবৃন্দ।",
    "এই শিবিরে প্রায় ১২০ জন যুবক-যুবতী স্বতঃস্ফূর্তভাবে রক্তদান করেন। সংগৃহীত রক্ত জেলা ব্লাড ব্যাংকে জমা দেওয়া হয়। ক্লাবের এই মানবিক উদ্যোগকে এলাকাবাসী সাধুবাদ জানিয়েছেন।",
  ],
  stepDurationFrames: 95,
};
