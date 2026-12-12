import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const matchItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  sublabel: z.string().optional(),
});

export const matchPairSchema = z.object({
  leftId: z.string(),
  rightId: z.string(),
  color: z.string().default("#38BDF8"),
  note: z.string().optional(),
});

export const matchTheFollowingSchema = z.object({
  theme: themeIdSchema.default("midnight-studio"),
  bgStyle: bgStyleSchema.default("aurora-glow"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string(),
  subtitle: z.string(),
  leftColumnTitle: z.string().default("বাম স্তম্ভ (ক)"),
  rightColumnTitle: z.string().default("ডান স্তম্ভ (খ)"),
  leftItems: z.array(matchItemSchema),
  rightItems: z.array(matchItemSchema),
  matches: z.array(matchPairSchema),
  introFrames: z.number().default(45),
  framesPerMatch: z.number().default(75),
});

export type MatchTheFollowingProps = z.infer<typeof matchTheFollowingSchema>;

export const defaultMatchProps: MatchTheFollowingProps = {
  theme: "midnight-studio",
  bgStyle: "aurora-glow",
  bgOverlayOpacity: 0.55,
  title: "স্তম্ভ মেলাও — বিজ্ঞানী ও আবিষ্কার",
  subtitle: "মাধ্যমিক ভৌতবিজ্ঞান ও সাধারণ জ্ঞান",
  leftColumnTitle: "বাম স্তম্ভ (বিজ্ঞানী)",
  rightColumnTitle: "ডান স্তম্ভ (আবিষ্কার)",
  leftItems: [
    { id: "l1", label: "১. আলেকজান্ডার ফ্লেমিং" },
    { id: "l2", label: "২. জগদীশচন্দ্র বসু" },
    { id: "l3", label: "৩. আইজ্যাক নিউটন" },
    { id: "l4", label: "৪. মারি ক্যুরি" },
  ],
  rightItems: [
    { id: "r1", label: "ক্রেস্কোগ্রাফ যন্ত্র" },
    { id: "r2", label: "রেডিয়াম ও পোলোনিয়াম" },
    { id: "r3", label: "পেনিসিলিন" },
    { id: "r4", label: "মহাকর্ষ সূত্র" },
  ],
  matches: [
    {
      leftId: "l1",
      rightId: "r3",
      color: "#38BDF8",
      note: "১৯২৮ সালে ফ্লেমিং প্রথম অ্যান্টিবায়োটিক পেনিসিলিন আবিষ্কার করেন।",
    },
    {
      leftId: "l2",
      rightId: "r1",
      color: "#10B981",
      note: "উদ্ভিদের প্রাণ ও বৃদ্ধি মাপার জন্য ক্রেস্কোগ্রাফ যন্ত্র তৈরি করেন।",
    },
    {
      leftId: "l3",
      rightId: "r4",
      color: "#F59E0B",
      note: "১৬৮৭ সালে প্রিন্সিপিয়া ম্যাথমেটিকা গ্রন্থে মহাকর্ষ সূত্র প্রকাশ করেন।",
    },
    {
      leftId: "l4",
      rightId: "r2",
      color: "#F43F5E",
      note: "তেজস্ক্রিয়তা গবেষণায় দুটি নোবেল পুরস্কার অর্জন করেন।",
    },
  ],
  introFrames: 45,
  framesPerMatch: 75,
};
