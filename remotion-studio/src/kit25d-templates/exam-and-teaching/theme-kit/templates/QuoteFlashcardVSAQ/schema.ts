import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const vsaqCardSchema = z.object({
  id: z.string(),
  quote: z.string(),
  sourceText: z.string(),
  question: z.string(),
  answer: z.string(),
  highlightWord: z.string(),
});

export const quoteFlashcardVSAQSchema = z.object({
  theme: themeIdSchema.default("vox-paper"),
  bgStyle: bgStyleSchema.default("editorial-waves"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string(),
  subtitle: z.string(),
  cards: z.array(vsaqCardSchema),
  framesPerCard: z.number().default(165),
  answerRevealFrame: z.number().default(65),
});

export type QuoteFlashcardVSAQProps = z.infer<typeof quoteFlashcardVSAQSchema>;

export const defaultVsaqProps: QuoteFlashcardVSAQProps = {
  theme: "vox-paper",
  bgStyle: "editorial-waves",
  bgOverlayOpacity: 0.55,
  title: "অতি-সংক্ষিপ্ত প্রশ্নোত্তর (২০ শব্দ)",
  subtitle: "মাধ্যমিক বাংলা — গদ্য, পদ্য ও প্রবন্ধ (১ নম্বর)",
  cards: [
    {
      id: "v1",
      quote: "“দণ্ডচারি এই মতে”",
      sourceText: "সিন্ধুতীরে — সৈয়দ আলাওল",
      question: "এক দণ্ড মানে কত সময়?",
      answer: "এক দণ্ড মানে ২৪ মিনিট সময়।",
      highlightWord: "২৪ মিনিট",
    },
    {
      id: "v2",
      quote: "“যিনি কানে কলম গুঁজে দুনিয়া খোঁজেন”",
      sourceText: "হারিয়ে যাওয়া কালি কলম — শ্রীপান্থ",
      question: "তাঁকে কী বলা হয়?",
      answer: "যিনি কানে কলম গুঁজে দুনিয়া খোঁজেন, তাঁকে দার্শনিক বলে।",
      highlightWord: "দার্শনিক",
    },
    {
      id: "v3",
      quote: "“সমস্ত সমতলে ধরে গেল আগুন”",
      sourceText: "অসুখী একজন — পাবলো নেরুদা",
      question: "সমতলে আগুন ধরার কারণ কী?",
      answer: "ভয়াবহ যুদ্ধ শুরু হওয়ার কারণে সমস্ত সমতলে আগুন ধরে গিয়েছিল।",
      highlightWord: "ভয়াবহ যুদ্ধ",
    },
  ],
  framesPerCard: 165,
  answerRevealFrame: 65,
};
