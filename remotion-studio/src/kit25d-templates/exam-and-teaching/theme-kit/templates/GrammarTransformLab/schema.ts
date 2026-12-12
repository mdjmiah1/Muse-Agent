import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const grammarItemSchema = z.object({
  id: z.string(),
  topicTag: z.string(),
  inputText: z.string(),
  focusSegment: z.string().optional(),
  transformLabel: z.string(),
  outputText: z.string(),
  ruleBadge: z.string(),
  explanation: z.string(),
});

export const grammarTransformLabSchema = z.object({
  theme: themeIdSchema.default("chalkboard"),
  bgStyle: bgStyleSchema.default("floating-bokeh"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string(),
  subtitle: z.string(),
  items: z.array(grammarItemSchema),
  framesPerItem: z.number().default(180),
});

export type GrammarTransformLabProps = z.infer<typeof grammarTransformLabSchema>;

export const defaultGrammarProps: GrammarTransformLabProps = {
  theme: "chalkboard",
  bgStyle: "floating-bokeh",
  bgOverlayOpacity: 0.55,
  title: "ব্যাকরণ রূপান্তর ল্যাব",
  subtitle: "সমাস, বাচ্য ও বাক্য পরিবর্তন — মাধ্যমিক ২০২৬",
  items: [
    {
      id: "g1",
      topicTag: "সমাস নির্ণয়",
      inputText: "আকাশবাণী",
      focusSegment: "আকাশবাণী",
      transformLabel: "ব্যাসবাক্য বিশ্লেষণ",
      outputText: "আকাশ থেকে আগত বাণী",
      ruleBadge: "মধ্যপদলোপী কর্মধারয় সমাস",
      explanation: "ব্যাসবাক্যের মধ্যবর্তী 'থেকে আগত' পদটি সমাসবদ্ধ পদে লোপ পেয়েছে।",
    },
    {
      id: "g2",
      topicTag: "বাচ্য পরিবর্তন",
      inputText: "বাড়িতে খবর দিয়েছেন।",
      focusSegment: "দিয়েছেন",
      transformLabel: "কর্মবাচ্যে রূপান্তর",
      outputText: "তাঁর দ্বারা বাড়িতে খবর দেওয়া হয়েছে।",
      ruleBadge: "কর্তৃবাচ্য → কর্মবাচ্য",
      explanation: "কর্তার সাথে 'দ্বারা' অনুসর্গ যুক্ত হয়ে ক্রিয়াটি কর্মের অনুগামী হয়েছে।",
    },
    {
      id: "g3",
      topicTag: "বাক্য পরিবর্তন",
      inputText: "হয় বাংলা পড়ো, নয় ইংরেজি পড়ো।",
      focusSegment: "হয় ... নয়",
      transformLabel: "যৌগিক বাক্যে পরিবর্তন",
      outputText: "বাংলা পড়ো অথবা ইংরেজি পড়ো।",
      ruleBadge: "যৌগিক বাক্য (সংযোজক অব্যয়)",
      explanation: "দুটি স্বাধীন বাক্যকে 'অথবা' সংযোজক অব্যয় দ্বারা যুক্ত করা হয়েছে।",
    },
  ],
  framesPerItem: 180,
};
