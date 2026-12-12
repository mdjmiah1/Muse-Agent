import { z } from "zod";

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "color অবশ্যই #RRGGBB হেক্স হতে হবে");

export const REEL_BG_STYLES = [
  "noir-spotlight",
  "velvet-crimson",
  "luxury-gold",
  "aurora-silk",
  "neon-cyber",
  "emerald-atelier",
  "sunset-editorial",
  "ocean-prism",
  "charcoal-minimal",
  "custom-image",
] as const;

export type ReelBgStyleId = (typeof REEL_BG_STYLES)[number];
export const reelBgStyleSchema = z.enum(REEL_BG_STYLES);

export const featureSchema = z.object({
  title: z.string(),
  note: z.string().optional(),
});

export const productReviewSchema = z.object({
  // প্রোডাক্ট
  brand: z.string(),
  productName: z.string(),
  colorName: z.string().optional(),
  imageSrc: z.string().optional(), // staticFile("puma-bra.jpg") — না দিলে placeholder দেখাবে

  // সিন ১: হুক
  hookText: z.string(),
  hookSub: z.string().optional(),

  // সিন ৩: ফিচার (১–৪টা)
  featuresTitle: z.string().default("মূল ফিচার"),
  features: z.array(featureSchema).min(1).max(4),
  featuresFootnote: z.string().optional(), // যেমন "dryCELL: Puma-র নিজস্ব বর্ণনা অনুযায়ী"

  // সিন ৪: তোমার নিজের অভিজ্ঞতা (সত্যি অভিজ্ঞতা হলেই লিখবে)
  experienceTitle: z.string().default("আমার অভিজ্ঞতা"),
  experienceLines: z.array(z.string()).min(1).max(4),

  // সিন ৫: দাম ও CTA
  priceLabel: z.string().default("Myntra-তে দাম"),
  price: z.string(),
  priceNote: z.string().optional(),
  cta: z.string().default("লিংক কমেন্টে"),
  ctaQuestion: z.string().optional(),
  disclosure: z.string().optional(), // যেমন "অ্যাফিলিয়েট লিংক"

  // রং ও লাইটিং
  bgStyle: reelBgStyleSchema.default("noir-spotlight"), // স্টুডিও ব্যাকগ্রাউন্ড প্রিসেট (১০টি অপশন)
  bgImageSrc: z.string().optional(), // কাস্টম ব্যাকগ্রাউন্ড ইমেজ (staticFile / URL)
  bgOverlayOpacity: z.number().min(0).max(0.95).default(0.62), // custom-image-এর ওপর ডার্ক স্ক্রিম
  accent: hex.default("#E11D48"), // মূল ব্র্যান্ড রং
  accent2: hex.default("#F5C26B"), // গোল্ড হাইলাইট
  lightIntensity: z.number().min(0).max(1.5).default(1), // বিম/বোকে/গ্লো কতটা উজ্জ্বল (0 = বন্ধ)
  lightBlur: z.number().min(0.5).max(4).default(2), // আলো কতটা ঝাপসা/নরম (বেশি = ব্যাকগ্রাউন্ডে আরও মিশে যায়, লেখা পরিষ্কার)
  grain: z.boolean().default(true), // ফিল্ম গ্রেইন

  // ব্র্যান্ডিং
  eyebrow: z.string().default("PRODUCT REVIEW"),
  logoSrc: z.string().optional(), // প্রোডাক্ট ব্র্যান্ডের লোগো (staticFile) — না দিলে ওয়ার্ডমার্ক টেক্সট
  channelName: z.string().optional(), // তোমার পেজ/চ্যানেলের নাম (ওয়াটারমার্ক ও ফলো কার্ড)
  channelLogoSrc: z.string().optional(),
  followText: z.string().default("আরও রিভিউ পেতে ফলো করো"),

  // তোমার নিজের রায় (শুধু নিজে ব্যবহার করে থাকলে দাও)
  ownRating: z.number().min(0).max(5).optional(),
  verdict: z.string().optional(),

  // ক্যাপশন (ফ্রেম সংখ্যা পুরো রিলের শুরু থেকে)
  captions: z
    .array(z.object({ text: z.string(), from: z.number(), to: z.number() }))
    .default([]),

  // সাউন্ড ইফেক্ট (ঐচ্ছিক)
  whooshSrc: z.string().optional(), // প্রতি সিন শুরুতে
  popSrc: z.string().optional(), // প্রতি ফিচার কার্ডে

  // টাইমিং (ফ্রেম, 30fps)
  hookFrames: z.number().default(90),
  introFrames: z.number().default(150),
  featuresFrames: z.number().default(210),
  experienceFrames: z.number().default(150),
  ctaFrames: z.number().default(150),

  // অডিও (ঐচ্ছিক)
  voiceSrc: z.string().optional(),
  musicSrc: z.string().optional(),
  musicVolume: z.number().default(0.15),
});

export type ProductReviewProps = z.infer<typeof productReviewSchema>;

export const getReelTimeline = (
  p: Pick<
    ProductReviewProps,
    "hookFrames" | "introFrames" | "featuresFrames" | "experienceFrames" | "ctaFrames"
  >
) => {
  const d = [p.hookFrames, p.introFrames, p.featuresFrames, p.experienceFrames, p.ctaFrames];
  const starts: number[] = [];
  let c = 0;
  d.forEach((x) => {
    starts.push(c);
    c += x;
  });
  return { starts, durations: d, total: c };
};

export const defaultReviewProps: ProductReviewProps = {
  brand: "PUMA",
  productName: "Mid Impact Full Coverage Dry Cell Training Sports Bra",
  colorName: "Puma Black",
  imageSrc: undefined,

  hookText: "জিমে ঘামে অস্বস্তি?",
  hookSub: "এটা দেখো",

  featuresTitle: "মূল ফিচার",
  features: [
    { title: "মিড-ইম্প্যাক্ট সাপোর্ট", note: "জিম, যোগা, হালকা রানিংয়ের জন্য" },
    { title: "ফুল কভারেজ", note: "ট্রেনিংয়ের সময় আরামদায়ক কভারেজ" },
    { title: "dryCELL প্রযুক্তি", note: "ঘাম শুষে নেওয়ার প্রযুক্তি (Puma-র দাবি)" },
  ],
  featuresFootnote: "dryCELL: Puma-র নিজস্ব বর্ণনা অনুযায়ী",

  experienceTitle: "আমার অভিজ্ঞতা",
  experienceLines: [
    "[এখানে তোমার নিজের কথা লেখো]",
    "[সাইজ ও ফিটিং কেমন]",
    "[কত দিন পরেছ, ধোয়ার পর কেমন]",
  ],

  priceLabel: "Myntra-তে দাম",
  price: "₹১,০২৫",
  priceNote: "দাম বদলাতে পারে",
  cta: "লিংক কমেন্টে",
  ctaQuestion: "তুমি কোন ব্র্যান্ডের স্পোর্টস ব্রা পরো?",
  disclosure: "অ্যাফিলিয়েট লিংক",

  bgStyle: "noir-spotlight",
  bgOverlayOpacity: 0.62,
  accent: "#E11D48",
  accent2: "#F5C26B",
  lightIntensity: 1,
  lightBlur: 2,
  grain: true,

  eyebrow: "PRODUCT REVIEW",
  channelName: "[তোমার পেজের নাম]",
  followText: "আরও রিভিউ পেতে ফলো করো",
  // ownRating: 4.5,           // নিজে ব্যবহার করে থাকলে আনকমেন্ট করো
  // verdict: "দামের তুলনায় ভালো", // নিজের রায়

  captions: [
    { text: "জিম বা ওয়ার্কআউটে ঘাম আর সাপোর্ট নিয়ে ঝামেলা? এটা দেখো।", from: 8, to: 86 },
    { text: "এটা Puma-র মিড-ইম্প্যাক্ট ট্রেনিং স্পোর্টস ব্রা, কালো রঙে।", from: 100, to: 232 },
    { text: "মাঝারি সাপোর্ট, পুরো কভারেজ, আর ঘাম শুষে নেওয়ার প্রযুক্তি (Puma-র দাবি)।", from: 252, to: 440 },
    { text: "Myntra-য় দাম এখন ₹১,০২৫। লিংক কমেন্টে।", from: 612, to: 742 },
  ],

  hookFrames: 90,
  introFrames: 150,
  featuresFrames: 210,
  experienceFrames: 150,
  ctaFrames: 150,

  musicVolume: 0.15,
};
