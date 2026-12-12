import { z } from "zod";
import { bgStyleSchema, themeIdSchema } from "../../core/themes";

export const chatMessageSchema = z.object({
  speaker: z.enum(["left", "right"]),
  text: z.string(),
  sectionTag: z.string().optional(),
});

export const dialogueChatScriptSchema = z.object({
  theme: themeIdSchema.default("whiteboard-clean"),
  bgStyle: bgStyleSchema.default("editorial-waves"),
  bgImageSrc: z.string().optional(),
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.55),
  title: z.string(),
  subtitle: z.string(),
  leftSpeakerName: z.string(),
  rightSpeakerName: z.string(),
  messages: z.array(chatMessageSchema),
  framesPerMessage: z.number().default(70),
});

export type DialogueChatScriptProps = z.infer<typeof dialogueChatScriptSchema>;

export const defaultDialogueProps: DialogueChatScriptProps = {
  theme: "whiteboard-clean",
  bgStyle: "editorial-waves",
  bgOverlayOpacity: 0.55,
  title: "কাল্পনিক সংলাপ — সাবধানে চালাও, জীবন বাঁচাও",
  subtitle: "মাধ্যমিক ২০২৬ বাংলা • প্রশ্ন ১০.১ (৫ নম্বর)",
  leftSpeakerName: "অর্ক",
  rightSpeakerName: "রিয়া",
  messages: [
    {
      speaker: "left",
      sectionTag: "কুশল বিনিময় ও সূচনা",
      text: "কী রে রিয়া, কাল রাস্তার মোড়ে বাইক দুর্ঘটনাটা দেখলি?",
    },
    {
      speaker: "right",
      text: "হ্যাঁ রে অর্ক, দেখে খুব খারাপ লাগল। হেলমেট না পরার জন্যই ছেলেটার মাথায় গুরুতর চোট লেগেছে।",
    },
    {
      speaker: "left",
      sectionTag: "মূল বিষয় ও কারণ",
      text: "একদম ঠিক! আজকাল অনেকেই দ্রুতগতিতে গাড়ি চালায় আর ট্রাফিক সিগন্যাল মানে না।",
    },
    {
      speaker: "right",
      text: "তাছাড়া গাড়ি চালানোর সময় মোবাইল ফোন ব্যবহার করাটাও বড় দুর্ঘটনার কারণ হয়ে দাঁড়িয়েছে।",
    },
    {
      speaker: "left",
      sectionTag: "সচেতনতা ও উপসংহার",
      text: "সত্যিই, সরকারের 'সেফ ড্রাইভ সেভ লাইফ' বার্তা সবার মেনে চলা উচিত।",
    },
    {
      speaker: "right",
      text: "ঠিক বলেছিস। মনে রাখতে হবে—সময়ের চেয়ে জীবনের মূল্য অনেক বেশি।",
    },
  ],
  framesPerMessage: 70,
};
