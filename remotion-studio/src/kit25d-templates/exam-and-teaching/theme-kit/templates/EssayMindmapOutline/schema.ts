import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const essayNodeSchema = z.object({
  id: z.string(),
  heading: z.string(),
  keyPoints: z.array(z.string()),
  quote: z.string().optional(),
});

export const essayMindmapSchema = z.object({
  theme: themeIdSchema.default("bengal-heritage"),
  bgStyle: bgStyleSchema.default("gradient-mesh"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  essayTitle: z.string(),
  subtitle: z.string(),
  nodes: z.array(essayNodeSchema).min(3).max(6),
  framesPerNode: z.number().default(110),
});

export type EssayMindmapProps = z.infer<typeof essayMindmapSchema>;

export const defaultEssayProps: EssayMindmapProps = {
  theme: "bengal-heritage",
  bgStyle: "gradient-mesh",
  bgOverlayOpacity: 0.55,
  essayTitle: "বিজ্ঞানমনস্কতা ও কুসংস্কার",
  subtitle: "প্রবন্ধ রচনা ব্লুপ্রিন্ট • ৪০০ শব্দ (১০ নম্বর)",
  nodes: [
    {
      id: "n1",
      heading: "১. ভূমিকা",
      keyPoints: ["বিজ্ঞানের জয়যাত্রা ও আধুনিক যুগ", "বৈজ্ঞানিক যন্ত্র ব্যবহার করলেই বিজ্ঞানমনস্ক হওয়া যায় না"],
      quote: "“বিজ্ঞান দিয়েছে বেগ, কিন্তু কেড়ে নিয়েছে আবেগ নয়—বরং দিয়েছে যুক্তির আলো।”",
    },
    {
      id: "n2",
      heading: "২. বিজ্ঞানমনস্কতা কী?",
      keyPoints: ["প্রতিটি ঘটনার পেছনে কার্যকারণ খোঁজা", "অন্ধবিশ্বাস ত্যাগ করে যুক্তি ও প্রমাণের ওপর নির্ভর করা"],
    },
    {
      id: "n3",
      heading: "৩. সমাজে কুসংস্কারের প্রভাব",
      keyPoints: ["ডাইনি প্রথা, ওঝা-গুনিনের ওপর নির্ভরতা ও প্রাণহানি", "জাতপাত ও সামাজিক অগ্রগতিতে বাধা"],
    },
    {
      id: "n4",
      heading: "৪. দূর করার উপায়",
      keyPoints: ["বিজ্ঞানভিত্তিক শিক্ষার প্রসার ও ছাত্রসমাজের ভূমিকা", "গণমাধ্যম ও বিজ্ঞান মঞ্চের সচেতনতা প্রচার"],
      quote: "“যুক্তি দিয়ে বিচার করো, অন্ধবিশ্বাস ত্যাগ করো।”",
    },
    {
      id: "n5",
      heading: "৫. উপসংহার",
      keyPoints: ["সুস্থ ও প্রগতিশীল সমাজ গড়তে বিজ্ঞানমনস্কতা অপরিহার্য", "নতুন প্রজন্মের হাত ধরেই কুসংস্কারমুক্ত ভারত গড়ে উঠবে"],
    },
  ],
  framesPerNode: 110,
};
