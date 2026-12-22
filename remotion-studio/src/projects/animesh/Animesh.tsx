import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Callout, Layer, measureLabelText, prog, ScreenLayer, Stage, useBanglaFont, window01} from '../../kit25d';

/**
 * অনিমেষ বাবুর দুই কাপ চা — Bengali emotional story (1920x1080 + 1080x1920, 30fps).
 * Warm nostalgic grade, fully original scene art. Elderly অনিমেষ বাবু (grey hair,
 * glasses, cream kurta, white pajama, slight stoop) makes two cups of tea every
 * day at 4:30pm; the opposite chair stays empty since his wife অপর্ণা died.
 *
 * PARENT / TIMING INTERFACE --------------------------------------------------
 * Edit ONLY the SENTENCES array below (and AN_TOTAL_FRAMES if you want a fixed
 * total instead of the auto-derived one). One entry per spoken sentence:
 *   start : seconds where the sentence starts in the VO track
 *   dur   : sentence duration in seconds (scene length follows it; keep 3–5s)
 *   text  : full sentence text (reference only, not rendered)
 *   cards : caption phrase cards shown across the sentence, time-split by
 *           text length; `kw` (optional) is the gold #d4af37 keyword inside
 *           the card text — it must appear verbatim inside `text` of the card.
 *   scene : one of the scene-type keys in SCENES (bottom of file):
 *           clock430 | kitchenTea | sugarCups | habit40 | verandaTwoCups |
 *           emptyChair | cloudyRain | memoryKitchen | khichuri | hospital |
 *           houseCrowd | crying | quietHouse | coldTea | wetEyes |
 *           tomorrow | cta
 * Reuse scene types freely (~30 sentences over 17 types). Consecutive entries
 * crossfade (0.34s); every scene split-shots halfway (camera push / reframe).
 * Unknown scene keys fall back to verandaTwoCups. AN_TOTAL_FRAMES auto-derives
 * from the last sentence (+0.8s tail) — register Animesh / AnimeshShorts with it.
 * ---------------------------------------------------------------------------
 */
export type AnCard = {text: string; kw?: string};
export type AnSentence = {start: number; dur: number; text: string; cards: AnCard[]; scene: string};

/** PLACEHOLDER timings/text — parent replaces with the real VO sentence spans. */
export const SENTENCES: AnSentence[] = [
  {start: 0.18, dur: 5.33, scene: 'clock430', text: "প্রতিদিন বিকেল সাড়ে চারটে বাজলেই অনিমেষ বাবুর হাত দুটো নিজে থেকেই রান্নাঘরের দিকে যায়।",
    cards: [{text: "প্রতিদিন বিকেল সাড়ে চারটে", kw: "প্রতিদিন"}, {text: "বাজলেই অনিমেষ বাবুর হাত", kw: "বাজলেই"}, {text: "দুটো নিজে থেকেই রান্নাঘরের", kw: "রান্নাঘরের"}, {text: "দিকে যায়।", kw: "দিকে"}]},
  {start: 5.93, dur: 3.72, scene: 'kitchenTea', text: "চায়ের পাত্রে জল ঢালার সময় আজও তিনি দু'কাপের মাপে জল দেন।",
    cards: [{text: "চায়ের পাত্রে জল ঢালার", kw: "চায়ের"}, {text: "সময় আজও তিনি দু'কাপের"}, {text: "মাপে জল দেন।", kw: "মাপে"}]},
  {start: 10.1, dur: 5.17, scene: 'kitchenTea', text: "এক চামচ চা-পাতা, একটু বেশি করে থেঁতো করা আদা, আর চিনির কৌটোটা খুলে টুং করে ঢাকনা।",
    cards: [{text: "এক চামচ চা-পাতা, একটু বেশি", kw: "চা-পাতা"}, {text: "করে থেঁতো করা আদা, আর", kw: "থেঁতো"}, {text: "চিনির কৌটোটা খুলে টুং করে", kw: "কৌটোটা"}, {text: "ঢাকনা।", kw: "ঢাকনা"}]},
  {start: 15.72, dur: 2.76, scene: 'sugarCups', text: "নিজের কাপে চিনি কম, অন্য কাপে একটু বেশি।",
    cards: [{text: "নিজের কাপে চিনি কম, অন্য", kw: "নিজের"}, {text: "কাপে একটু বেশি।", kw: "কাপে"}]},
  {start: 18.76, dur: 3.34, scene: 'habit40', text: "এই অভ্যাসটা চল্লিশ বছরের। মানুষ চলে যায়,",
    cards: [{text: "এই অভ্যাসটা চল্লিশ বছরের।", kw: "অভ্যাসটা"}, {text: "মানুষ চলে যায়,", kw: "মানুষ"}]},
  {start: 22.38, dur: 3.14, scene: 'habit40', text: "কিন্তু অভ্যাসগুলো বাড়ির দেওয়ালে শ্যাওলার মতো জমে থাকে।",
    cards: [{text: "কিন্তু অভ্যাসগুলো বাড়ির", kw: "অভ্যাসগুলো"}, {text: "দেওয়ালে শ্যাওলার মতো জমে", kw: "দেওয়ালে"}, {text: "থাকে।", kw: "থাকে"}]},
  {start: 25.8, dur: 3.4, scene: 'verandaTwoCups', text: "বারান্দায় গিয়ে টেবিলে দুটো কাপ নামিয়ে রেখে অনিমেষ বাবু বসলেন।",
    cards: [{text: "বারান্দায় গিয়ে টেবিলে", kw: "বারান্দায়"}, {text: "দুটো কাপ নামিয়ে রেখে", kw: "নামিয়ে"}, {text: "অনিমেষ বাবু বসলেন।", kw: "অনিমেষ"}]},
  {start: 29.58, dur: 1.34, scene: 'emptyChair', text: "উল্টো দিকের চেয়ারটা ফাঁকা।",
    cards: [{text: "উল্টো দিকের চেয়ারটা", kw: "চেয়ারটা"}, {text: "ফাঁকা।", kw: "ফাঁকা"}]},
  {start: 31.2, dur: 4.3, scene: 'cloudyRain', text: "আজ সকাল থেকে আকাশটা মেঘলা, মাঝে মাঝে গুঁড়ি গুঁড়ি বৃষ্টি পড়ছে।",
    cards: [{text: "আজ সকাল থেকে আকাশটা মেঘলা,", kw: "আকাশটা"}, {text: "মাঝে মাঝে গুঁড়ি গুঁড়ি", kw: "গুঁড়ি"}, {text: "বৃষ্টি পড়ছে।", kw: "বৃষ্টি"}]},
  {start: 35.95, dur: 3.4, scene: 'memoryKitchen', text: "এরকম দিনে অপর্ণা খুশি হয়ে বলত, দেখো,",
    cards: [{text: "এরকম দিনে অপর্ণা খুশি হয়ে", kw: "অপর্ণা"}, {text: "বলত, দেখো,", kw: "দেখো"}]},
  {start: 39.77, dur: 3.34, scene: 'khichuri', text: "আজ আর বাজারে যেতে হবে না, ঘরে যা আছে তাই দিয়ে খিচুড়ি বানাবো।",
    cards: [{text: "আজ আর বাজারে যেতে হবে না,", kw: "বাজারে"}, {text: "ঘরে যা আছে তাই দিয়ে", kw: "দিয়ে"}, {text: "খিচুড়ি বানাবো।", kw: "খিচুড়ি"}]},
  {start: 43.39, dur: 4.06, scene: 'emptyChair', text: "অনিমেষ বাবু চায়ের কাপে চুমুক দিয়ে ফাঁকা চেয়ারটার দিকে তাকালেন।",
    cards: [{text: "অনিমেষ বাবু চায়ের কাপে", kw: "অনিমেষ"}, {text: "চুমুক দিয়ে ফাঁকা", kw: "চুমুক"}, {text: "চেয়ারটার দিকে তাকালেন।", kw: "চেয়ারটার"}]},
  {start: 47.9, dur: 3.56, scene: 'verandaTwoCups', text: "মৃদু হেসে বললেন, আজ কিন্তু আদাটা একটু বেশি পড়ে গেছে,",
    cards: [{text: "মৃদু হেসে বললেন, আজ কিন্তু", kw: "কিন্তু"}, {text: "আদাটা একটু বেশি পড়ে গেছে,", kw: "আদাটা"}]},
  {start: 51.86, dur: 2.74, scene: 'emptyChair', text: "তুমি আবার রাগ করো না যেন। কোনো উত্তর এল না।",
    cards: [{text: "তুমি আবার রাগ করো না যেন।", kw: "তুমি"}, {text: "কোনো উত্তর এল না।", kw: "উত্তর"}]},
  {start: 54.88, dur: 3.36, scene: 'cloudyRain', text: "শুধু বারান্দার গ্রিলে বৃষ্টি পড়ার টুপটাপ শব্দ।",
    cards: [{text: "শুধু বারান্দার গ্রিলে", kw: "বারান্দার"}, {text: "বৃষ্টি পড়ার টুপটাপ শব্দ।", kw: "বৃষ্টি"}]},
  {start: 58.6, dur: 1.48, scene: 'emptyChair', text: "দু'বছর হয়ে গেল অপর্ণা নেই।",
    cards: [{text: "দু'বছর হয়ে গেল অপর্ণা", kw: "অপর্ণা"}, {text: "নেই।"}]},
  {start: 60.53, dur: 4.18, scene: 'hospital', text: "যেদিন হাসপাতাল থেকে ওকে নিয়ে আসা হলো, সেদিন বাড়িটা লোকজনে ভরে গিয়েছিল।",
    cards: [{text: "যেদিন হাসপাতাল থেকে ওকে", kw: "হাসপাতাল"}, {text: "নিয়ে আসা হলো, সেদিন", kw: "নিয়ে"}, {text: "বাড়িটা লোকজনে ভরে", kw: "বাড়িটা"}, {text: "গিয়েছিল।", kw: "গিয়েছিল"}]},
  {start: 65.16, dur: 1.94, scene: 'houseCrowd', text: "কত কান্না, কত সান্ত্বনা।",
    cards: [{text: "কত কান্না, কত সান্ত্বনা।", kw: "সান্ত্বনা"}]},
  {start: 67.38, dur: 2.2, scene: 'houseCrowd', text: "ছেলে-বউমা বিদেশ থেকে এসেছিল।",
    cards: [{text: "ছেলে-বউমা বিদেশ থেকে", kw: "ছেলে-বউমা"}, {text: "এসেছিল।", kw: "এসেছিল"}]},
  {start: 69.98, dur: 1.64, scene: 'quietHouse', text: "দিন দশেক থেকে আবার ফিরে গেল।",
    cards: [{text: "দিন দশেক থেকে আবার ফিরে", kw: "দশেক"}, {text: "গেল।"}]},
  {start: 71.98, dur: 3.66, scene: 'quietHouse', text: "যাওয়ার সময় ছেলে বলেছিল, বাবা, তুমি আমাদের কাছে চলো।",
    cards: [{text: "যাওয়ার সময় ছেলে বলেছিল,", kw: "যাওয়ার"}, {text: "বাবা, তুমি আমাদের কাছে", kw: "আমাদের"}, {text: "চলো।"}]},
  {start: 76.06, dur: 1.3, scene: 'quietHouse', text: "এখানে একা থাকবে কী করে?",
    cards: [{text: "এখানে একা থাকবে কী করে?", kw: "এখানে"}]},
  {start: 77.78, dur: 2.86, scene: 'verandaTwoCups', text: "অনিমেষ বাবু জানেন, এই বাড়ির প্রতিটা কোণে,",
    cards: [{text: "অনিমেষ বাবু জানেন, এই", kw: "অনিমেষ"}, {text: "বাড়ির প্রতিটা কোণে,", kw: "প্রতিটা"}]},
  {start: 80.92, dur: 4.3, scene: 'emptyChair', text: "জানালার পর্দায়, এমনকি চেয়ারটার গায়েও অপর্ণা মিশে আছে।",
    cards: [{text: "জানালার পর্দায়, এমনকি", kw: "জানালার"}, {text: "চেয়ারটার গায়েও অপর্ণা", kw: "চেয়ারটার"}, {text: "মিশে আছে।", kw: "মিশে"}]},
  {start: 85.5, dur: 1.74, scene: 'emptyChair', text: "ওকে ছেড়ে তিনি যাবেন কোথায়?",
    cards: [{text: "ওকে ছেড়ে তিনি যাবেন", kw: "ছেড়ে"}, {text: "কোথায়?", kw: "কোথায়"}]},
  {start: 87.54, dur: 3.82, scene: 'crying', text: "আসলে প্রিয়জন হারানোর আসল কষ্টটা প্রথম কয়েকদিনে বোঝা যায় না।",
    cards: [{text: "আসলে প্রিয়জন হারানোর আসল", kw: "প্রিয়জন"}, {text: "কষ্টটা প্রথম কয়েকদিনে", kw: "কয়েকদিনে"}, {text: "বোঝা যায় না।", kw: "বোঝা"}]},
  {start: 91.81, dur: 2.98, scene: 'houseCrowd', text: "তখন চারপাশে ভিড় থাকে, কাজে ব্যস্ততা থাকে।",
    cards: [{text: "তখন চারপাশে ভিড় থাকে,", kw: "চারপাশে"}, {text: "কাজে ব্যস্ততা থাকে।", kw: "ব্যস্ততা"}]},
  {start: 95.24, dur: 2.42, scene: 'quietHouse', text: "আসল শূন্যতাটা টের পাওয়া যায় অনেক পরে,",
    cards: [{text: "আসল শূন্যতাটা টের পাওয়া", kw: "শূন্যতাটা"}, {text: "যায় অনেক পরে,", kw: "যায়"}]},
  {start: 98.03, dur: 5.55, scene: 'quietHouse', text: "যখন সবাই চলে যায়, বাড়িটা একদম ফাঁকা হয়ে যায়,",
    cards: [{text: "যখন সবাই চলে যায়, বাড়িটা", kw: "বাড়িটা"}, {text: "একদম ফাঁকা হয়ে যায়,", kw: "ফাঁকা"}]},
  {start: 104.03, dur: 7.85, scene: 'verandaTwoCups', text: "তখন প্রতিদিনের ছোট ছোট অভ্যাসগুলোই সবচেয়ে বেশি মনে পড়ে।",
    cards: [{text: "তখন প্রতিদিনের ছোট ছোট", kw: "প্রতিদিনের"}, {text: "অভ্যাসগুলোই সবচেয়ে বেশি", kw: "অভ্যাসগুলোই"}, {text: "মনে পড়ে।", kw: "পড়ে"}]},
  {start: 112.16, dur: 1.92, scene: 'coldTea', text: "অনিমেষ বাবুর কাপে চা শেষ,",
    cards: [{text: "অনিমেষ বাবুর কাপে চা শেষ,", kw: "অনিমেষ"}]},
  {start: 114.5, dur: 3.74, scene: 'coldTea', text: "কিন্তু উল্টো দিকের কাপটা এখনো ভর্তি, ধোঁয়া ওঠা বন্ধ হয়ে গেছে।",
    cards: [{text: "কিন্তু উল্টো দিকের কাপটা", kw: "কিন্তু"}, {text: "এখনো ভর্তি, ধোঁয়া ওঠা", kw: "ধোঁয়া"}, {text: "বন্ধ হয়ে গেছে।", kw: "বন্ধ"}]},
  {start: 118.69, dur: 2.4, scene: 'coldTea', text: "অনেকক্ষণ আগে চা-টা এখন বরফের মতো ঠান্ডা।",
    cards: [{text: "অনেকক্ষণ আগে চা-টা এখন", kw: "অনেকক্ষণ"}, {text: "বরফের মতো ঠান্ডা।", kw: "ঠান্ডা"}]},
  {start: 121.47, dur: 4.99, scene: 'coldTea', text: "অনিমেষ বাবু উঠে দাঁড়ালেন, ঠান্ডা হয়ে যাওয়া চায়ের কাপটা হাতে তুলে নিলেন।",
    cards: [{text: "অনিমেষ বাবু উঠে দাঁড়ালেন,", kw: "দাঁড়ালেন"}, {text: "ঠান্ডা হয়ে যাওয়া চায়ের", kw: "ঠান্ডা"}, {text: "কাপটা হাতে তুলে নিলেন।", kw: "কাপটা"}]},
  {start: 126.91, dur: 4.45, scene: 'wetEyes', text: "চোখের কোণটা ভিজে উঠেছে, পাঞ্জাবির কোণা দিয়ে চোখ মুছলেন।",
    cards: [{text: "চোখের কোণটা ভিজে উঠেছে,", kw: "চোখের"}, {text: "পাঞ্জাবির কোণা দিয়ে চোখ", kw: "পাঞ্জাবির"}, {text: "মুছলেন।", kw: "মুছলেন"}]},
  {start: 131.81, dur: 4.85, scene: 'wetEyes', text: "কাউকে হারিয়ে ফেলার সবচেয়ে বড় দুঃখটা হয়তো এটাই, তাকে ছেড়ে বেঁচে থাকতে শেখা যায়,",
    cards: [{text: "কাউকে হারিয়ে ফেলার", kw: "হারিয়ে"}, {text: "সবচেয়ে বড় দুঃখটা হয়তো", kw: "সবচেয়ে"}, {text: "এটাই, তাকে ছেড়ে বেঁচে", kw: "ছেড়ে"}, {text: "থাকতে শেখা যায়,", kw: "থাকতে"}]},
  {start: 137.11, dur: 4.75, scene: 'verandaTwoCups', text: "কিন্তু প্রতিটা ছোট্ট মুহূর্তে তাকে বলার মতো জমে থাকা কথাগুলো",
    cards: [{text: "কিন্তু প্রতিটা ছোট্ট", kw: "প্রতিটা"}, {text: "মুহূর্তে তাকে বলার মতো জমে", kw: "মুহূর্তে"}, {text: "থাকা কথাগুলো", kw: "কথাগুলো"}]},
  {start: 142.14, dur: 4.38, scene: 'emptyChair', text: "আর কাউকে বলা যায় না। অনিমেষ বাবু ফিসফিস করে বললেন,",
    cards: [{text: "আর কাউকে বলা যায় না।", kw: "কাউকে"}, {text: "অনিমেষ বাবু ফিসফিস করে", kw: "অনিমেষ"}, {text: "বললেন,", kw: "বললেন"}]},
  {start: 146.97, dur: 2.36, scene: 'emptyChair', text: "কাল থেকে আর দু'কাপ বানাবো না, অপর্ণা।",
    cards: [{text: "কাল থেকে আর দু'কাপ বানাবো", kw: "বানাবো"}, {text: "না, অপর্ণা।", kw: "অপর্ণা"}]},
  {start: 149.71, dur: 2.58, scene: 'wetEyes', text: "সত্যি আর বানাবো না। কিন্তু তিনি জানেন,",
    cards: [{text: "সত্যি আর বানাবো না। কিন্তু", kw: "বানাবো"}, {text: "তিনি জানেন,", kw: "জানেন"}]},
  {start: 152.61, dur: 4.16, scene: 'tomorrow', text: "কাল বিকেল সাড়ে চারটে বাজলেই তাঁর হাত দুটো আবার ভুল করে দু'কাপের মাপে জল ঢালবে।",
    cards: [{text: "কাল বিকেল সাড়ে চারটে", kw: "বিকেল"}, {text: "বাজলেই তাঁর হাত দুটো আবার", kw: "বাজলেই"}, {text: "ভুল করে দু'কাপের মাপে জল"}, {text: "ঢালবে।", kw: "ঢালবে"}]},
  {start: 157.17, dur: 3.2, scene: 'cta', text: "এমন গল্প আরও শুনতে ফলো করে রাখুন।",
    cards: [{text: "এমন গল্প আরও", kw: "গল্প"}, {text: "শুনতে ফলো করে রাখুন।", kw: "ফলো"}]},
];
const FPS = 30;
const LAST = SENTENCES[SENTENCES.length - 1];
const TOTAL = LAST.start + LAST.dur + 0.8;
/** PLACEHOLDER total — auto-derived from SENTENCES; parent may pin a constant. */
export const AN_TOTAL_FRAMES = Math.round(TOTAL * FPS);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeIO = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mixHex = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp01(t)));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>{children}</svg>
);
const Bg: React.FC<{background: string; opacity: number}> = ({background, opacity}) => (
  <div style={{background, inset: 0, opacity, position: 'absolute'}} />
);

/** Split-shot camera: gentle drift in shot 1, push-in + reframe toward
 *  (fx,fy) in shot 2 (second half). Wrap a scene's main group with this. */
const shotT = (p: number, fx = 0, fy = 0, push = 0.17) => {
  const drift = easeIO(Math.min(1, p * 2)) * 26;
  const k = easeIO((p - 0.5) * 2);
  const s = 1 + k * push;
  return `translate(${-drift + fx * (1 - s)} ${fy * (1 - s) - k * 14}) scale(${s})`;
};

const Pill: React.FC<{x: number; y: number; text: string; color: string; font: string; fontSize?: number; opacity?: number}> =
  ({x, y, text, color, font, fontSize = 42, opacity = 1}) => {
    const w = Math.ceil(measureLabelText(text, fontSize, font) + 58);
    const h = Math.round(fontSize * 1.66);
    return (
      <g opacity={opacity}>
        <rect fill="rgba(38,22,12,0.9)" height={h} rx={h / 2} stroke={color} strokeWidth="3" width={w} x={x - w / 2} y={y - h / 2} />
        <text fill="#FFF6E8" fontFamily={font} fontSize={fontSize} textAnchor="middle" x={x} y={y + fontSize * 0.36}>{text}</text>
      </g>
    );
  };

/** Phrase-card captions from SENTENCES (weighted split, gold keyword, pop). */
const Caption: React.FC<{frame: number; fps: number; font: string; portrait?: boolean}> = ({frame, fps, font, portrait}) => {
  const t = frame / fps;
  let active: (AnCard & {local: number}) | null = null;
  for (const s of SENTENCES) {
    if (t < s.start || t > s.start + s.dur + 0.25) continue;
    const weights = s.cards.map((c) => Math.max(4, c.text.length));
    const totalW = weights.reduce((a, b) => a + b, 0);
    let acc = s.start;
    for (let i = 0; i < s.cards.length; i++) {
      const span = (s.dur * weights[i]) / totalW;
      if (t >= acc && t < acc + span + (i === s.cards.length - 1 ? 0.25 : 0)) { active = {...s.cards[i], local: t - acc}; break; }
      acc += span;
    }
    if (active) break;
  }
  if (!active) return null;
  const popScale = 0.92 + 0.08 * Math.min(1, active.local / 0.14);
  const parts = active.kw ? active.text.split(active.kw) : [active.text];
  return (
    <div style={{bottom: portrait ? 400 : 64, display: 'flex', justifyContent: 'center', left: 0, position: 'absolute', width: '100%'}}>
      <div style={{background: 'linear-gradient(180deg, rgba(44,26,14,0.92), rgba(28,16,8,0.94))', border: '1px solid rgba(212,175,55,0.55)',
        borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', color: '#FFF6E8', fontFamily: font,
        fontSize: portrait ? 44 : 46, lineHeight: 1.3, maxWidth: portrait ? 900 : 1500, padding: '10px 34px 14px',
        textAlign: 'center', textShadow: '0 2px 6px rgba(0,0,0,0.6)', transform: `scale(${popScale})`}}>
        {parts[0]}{active.kw ? <span style={{color: '#d4af37'}}>{active.kw}</span> : null}{parts[1] ?? ''}
      </div>
    </div>
  );
};

const Grain: React.FC<{opacity?: number}> = ({opacity = 0.05}) => (
  <div style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.62' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E")`,
    inset: 0, mixBlendMode: 'overlay', opacity, pointerEvents: 'none', position: 'absolute',
  }} />
);

type SceneProps = {frame: number; fps: number; font: string; portrait?: boolean; local: number; p: number; opacity: number};
/** Ground line (feet y) in stage coords. */
const GY = (portrait?: boolean) => (portrait ? 700 : 430);
const HW = (portrait?: boolean) => (portrait ? 620 : 1080); // half width
const TOP = (portrait?: boolean) => (portrait ? -1150 : -640);
const BOT = (portrait?: boolean) => (portrait ? 1150 : 640);

/* ============================ CHARACTERS ============================ */
type ElderPose = 'stand' | 'pour' | 'spoon' | 'sit' | 'sitCup' | 'bow' | 'look' | 'carry';
/**
 * অনিমেষ বাবু — consistent elderly character, origin at feet centre, ~500 tall.
 * Grey side hair + bald crown, round glasses, grey moustache, cream kurta,
 * white pajama, sandals, slight stoop. young=true → memory version (dark hair,
 * upright, no glasses glare). seated poses bend legs over a chair (draw chair
 * separately behind, seat top ≈ y=-205). tear 0..1 wet eyes / falling tear.
 */
const Elder: React.FC<{frame: number; pose?: ElderPose; young?: boolean; tear?: number; smile?: number; flip?: boolean}> =
  ({frame, pose = 'stand', young, tear = 0, smile = 0.25, flip}) => {
    const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const seated = pose === 'sit' || pose === 'sitCup' || pose === 'bow' || pose === 'look';
    const blink = frame % 132 < 4 ? 0.12 : 1;
    const breathe = Math.sin(frame / 19) * 2.6;
    const shake = pose === 'bow' ? Math.sin(frame / 3.4) * 2.2 : 0; // crying shoulders
    const stoop = young ? 2 : pose === 'bow' ? 17 : 9;
    const skin = '#B97F52'; const skinHi = '#D69E6C'; const skinLo = '#96633C';
    const kurta = young ? '#7E9E8A' : '#EFE3C8'; const kurtaHi = young ? '#9AB8A4' : '#FBF3DE'; const kurtaLo = young ? '#5E7E6A' : '#D8C49C';
    const hair = young ? '#241A12' : '#C9C9C4'; const hairLo = young ? '#140C06' : '#9A9A94';
    const hipY = seated ? -218 : -196;
    const shY = hipY - 148 + breathe + shake; // shoulder line
    const headY = shY - 78;
    const headTilt = pose === 'bow' ? 16 : pose === 'look' ? -4 : pose === 'pour' || pose === 'spoon' ? 8 : 2;
    const gazeX = pose === 'look' ? 5 : pose === 'pour' || pose === 'spoon' ? 3 : 0;
    const gazeY = pose === 'bow' ? 5 : pose === 'pour' || pose === 'spoon' ? 4 : 0;
    // arm paths [upper, fore, handX, handY] per side, from shoulders (±52, shY+6)
    const arms: Record<ElderPose, {l: [string, string, number, number]; r: [string, string, number, number]}> = {
      stand: {l: [`M-52 ${shY + 6} Q-86 ${shY + 66} -88 ${shY + 118}`, `M-88 ${shY + 112} Q-90 ${shY + 158} -80 ${shY + 196}`, -78, shY + 204],
              r: [`M52 ${shY + 6} Q86 ${shY + 66} 88 ${shY + 118}`, `M88 ${shY + 112} Q92 ${shY + 156} 84 ${shY + 192}`, 86, shY + 200]},
      pour: {l: [`M-52 ${shY + 6} Q-84 ${shY + 60} -80 ${shY + 116}`, `M-80 ${shY + 110} Q-70 ${shY + 152} -44 ${shY + 172}`, -38, shY + 176],
             r: [`M52 ${shY + 6} Q112 ${shY + 30} 138 ${shY + 76}`, `M134 ${shY + 70} Q158 ${shY + 104} 186 ${shY + 112}`, 194, shY + 114]},
      spoon: {l: [`M-52 ${shY + 6} Q-88 ${shY + 62} -84 ${shY + 118}`, `M-84 ${shY + 112} Q-76 ${shY + 154} -48 ${shY + 170}`, -42, shY + 174],
              r: [`M52 ${shY + 6} Q104 ${shY + 44} 118 ${shY + 96}`, `M116 ${shY + 90} Q132 ${shY + 128} 164 ${shY + 140}`, 172, shY + 142]},
      carry: {l: [`M-52 ${shY + 6} Q-96 ${shY + 58} -102 ${shY + 112}`, `M-102 ${shY + 106} Q-98 ${shY + 148} -72 ${shY + 164}`, -66, shY + 168],
              r: [`M52 ${shY + 6} Q96 ${shY + 58} 102 ${shY + 112}`, `M102 ${shY + 106} Q98 ${shY + 148} 72 ${shY + 164}`, 66, shY + 168]},
      sit: {l: [`M-52 ${shY + 6} Q-88 ${shY + 64} -90 ${shY + 120}`, `M-90 ${shY + 114} Q-88 ${shY + 156} -64 ${shY + 182}`, -58, shY + 186],
            r: [`M52 ${shY + 6} Q88 ${shY + 64} 90 ${shY + 120}`, `M90 ${shY + 114} Q88 ${shY + 156} 64 ${shY + 182}`, 58, shY + 186]},
      sitCup: {l: [`M-52 ${shY + 6} Q-88 ${shY + 64} -90 ${shY + 120}`, `M-90 ${shY + 114} Q-88 ${shY + 156} -64 ${shY + 182}`, -58, shY + 186],
               r: [`M52 ${shY + 6} Q98 ${shY + 52} 104 ${shY + 104}`, `M102 ${shY + 98} Q96 ${shY + 140} 66 ${shY + 158}`, 58, shY + 160]},
      bow: {l: [`M-52 ${shY + 6} Q-84 ${shY + 70} -78 ${shY + 128}`, `M-78 ${shY + 122} Q-64 ${shY + 164} -34 ${shY + 182}`, -28, shY + 186],
            r: [`M52 ${shY + 6} Q84 ${shY + 70} 78 ${shY + 128}`, `M78 ${shY + 122} Q64 ${shY + 164} 34 ${shY + 182}`, 28, shY + 186]},
      look: {l: [`M-52 ${shY + 6} Q-88 ${shY + 64} -90 ${shY + 120}`, `M-90 ${shY + 114} Q-88 ${shY + 156} -64 ${shY + 182}`, -58, shY + 186],
             r: [`M52 ${shY + 6} Q88 ${shY + 64} 90 ${shY + 120}`, `M90 ${shY + 114} Q88 ${shY + 156} 64 ${shY + 182}`, 58, shY + 186]},
    };
    const A = arms[pose];
    const hand = (hx: number, hy: number, side: number) => (
      <g transform={`translate(${hx} ${hy}) scale(${side} 1)`}>
        <ellipse cx="0" cy="0" fill={skin} rx="15" ry="18" />
        {[-10, -3.5, 3.5, 10].map((fx, i) => (
          <path d={`M${fx} 10 Q${fx} 24 ${fx - 2} 30`} fill="none" key={i} stroke={skin} strokeLinecap="round" strokeWidth="7" />
        ))}
        <path d="M13 -2 Q23 3 21 13" fill="none" stroke={skin} strokeLinecap="round" strokeWidth="7" />
        <ellipse cx="-4" cy="-4" fill={skinHi} opacity="0.7" rx="7.5" ry="10" />
        {!young ? <path d="M-9 2 Q0 6 9 1 M-8 9 Q0 12 8 8" fill="none" opacity="0.45" stroke={skinLo} strokeWidth="2.6" /> : null}
      </g>
    );
    const tearDrop = tear > 0.4 ? ((frame * 1.7) % 90) / 90 : 0;
    return (
      <g transform={`scale(${flip ? -1 : 1} 1)`}>
        <defs>
          <linearGradient id={`el${raw}k`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor={kurtaHi} /><stop offset="0.55" stopColor={kurta} /><stop offset="1" stopColor={kurtaLo} />
          </linearGradient>
          <radialGradient cx="0.4" cy="0.34" id={`el${raw}f`} r="0.92">
            <stop offset="0" stopColor={skinHi} /><stop offset="0.65" stopColor={skin} /><stop offset="1" stopColor={skinLo} />
          </radialGradient>
        </defs>
        <ellipse cx="10" cy="9" fill="#2A1608" opacity="0.34" rx="118" ry="17" />
        <ellipse cx="6" cy="7" fill="#2A1608" opacity="0.24" rx="74" ry="11" />
        {/* legs: pajama — standing straight, seated thighs forward + shins down */}
        {seated ? (
          <g>
            <path d={`M-46 ${hipY} L-96 ${hipY + 58} L-88 ${hipY + 92} L-18 ${hipY + 34} L-8 ${hipY} Z`} fill="#E8E2D2" />
            <path d={`M46 ${hipY} L96 ${hipY + 58} L88 ${hipY + 92} L18 ${hipY + 34} L8 ${hipY} Z`} fill="#DED4BE" />
            <path d={`M-96 ${hipY + 58} L-92 -26 L-56 -26 L-62 ${hipY + 84} Z`} fill="#EFE9DA" />
            <path d={`M96 ${hipY + 58} L92 -26 L56 -26 L62 ${hipY + 84} Z`} fill="#E3DAC4" />
            <path d="M-96 -26 L-52 -26 L-46 -7 Q-72 1 -98 -5 Z" fill="#6E4A2E" />
            <path d="M52 -26 L96 -26 L102 -7 Q76 1 50 -5 Z" fill="#7A5232" />
            <path d="M-92 -18 Q-72 -30 -54 -18 M54 -18 Q74 -30 92 -18" fill="none" stroke="#4A2E18" strokeWidth="6" />
          </g>
        ) : (
          <g>
            <path d={`M-42 ${hipY} L-48 -28 L-12 -28 L-2 ${hipY - 40} L10 -28 L46 -28 L40 ${hipY} Z`} fill="#E8E2D2" />
            <path d={`M-42 ${hipY} L-48 -28 L-34 -28 L-28 ${hipY} Z`} fill="#FFFFFF" opacity="0.35" />
            <path d="M0 -120 L2 -186" stroke="#B8AC92" strokeWidth="5" />
            <rect fill="#D8CDB2" height="14" width="38" x="-49" y="-42" /><rect fill="#D8CDB2" height="14" width="38" x="9" y="-42" />
            <path d="M-52 -28 L-8 -28 L-4 -8 Q-28 1 -54 -6 Z" fill="#6E4A2E" />
            <path d="M8 -28 L52 -28 L58 -8 Q32 2 10 -6 Z" fill="#7A5232" />
            <path d="M-48 -20 Q-28 -32 -10 -20 M12 -20 Q32 -32 50 -20" fill="none" stroke="#4A2E18" strokeWidth="6" />
          </g>
        )}
        <g transform={`rotate(${stoop * 0.55} 0 ${hipY})`}>
          {/* arms (kurta sleeves + forearms) */}
          <path d={A.l[0]} fill="none" stroke={`url(#el${raw}k)`} strokeLinecap="round" strokeWidth="38" />
          <path d={A.l[1]} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="25" />
          <path d={A.r[0]} fill="none" stroke={`url(#el${raw}k)`} strokeLinecap="round" strokeWidth="38" />
          <path d={A.r[1]} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="25" />
          {/* kurta torso, long hem */}
          <path d={`M-56 ${shY - 8} Q0 ${shY - 34} 56 ${shY - 8} L66 ${hipY + 42} Q0 ${hipY + 60} -66 ${hipY + 42} Z`} fill={`url(#el${raw}k)`} />
          <path d={`M32 ${shY - 22} Q56 ${shY - 14} 58 ${shY - 4} L66 ${hipY + 42} Q48 ${hipY + 50} 36 ${hipY + 48} Z`} fill={kurtaLo} opacity="0.4" />
          <path d={`M-56 ${shY - 8} Q-30 ${shY - 26} 0 ${shY - 28} L0 ${hipY + 54} Q-36 ${hipY + 52} -66 ${hipY + 42} Z`} fill="#FFFFFF" opacity="0.16" />
          <path d={`M-24 ${shY - 26} L0 ${shY + 2} L24 ${shY - 26} L32 ${shY - 14} L0 ${shY + 22} L-32 ${shY - 14} Z`} fill={kurtaLo} />
          <path d={`M-18 ${shY - 24} L0 ${shY - 2} L18 ${shY - 24} L0 ${shY - 12} Z`} fill={skinLo} />
          <line stroke={kurtaLo} strokeWidth="4" x1="0" x2="0" y1={shY + 16} y2={hipY + 44} />
          {[0, 1, 2, 3].map((i) => <circle cx="0" cy={shY + 44 + i * 34} fill="#8A6E42" key={i} r="4.6" />)}
          <rect fill={kurta} height="44" rx="6" stroke={kurtaLo} strokeWidth="3.2" width="42" x="-54" y={shY + 52} />
          <path d={`M-54 ${shY + 66} L-12 ${shY + 66}`} stroke={kurtaLo} strokeWidth="3.2" />
          {[-42, -18, 20, 44].map((fx, i) => (
            <path d={`M${fx} ${shY + 30} Q${fx + (i % 2 ? 7 : -7)} ${shY + 96} ${fx} ${hipY + 36}`} fill="none" key={i}
              opacity="0.38" stroke={kurtaLo} strokeLinecap="round" strokeWidth="4" />
          ))}
          <rect fill={kurtaLo} height="12" width="132" x="-66" y={hipY + 38} />
          {hand(A.l[2], A.l[3], -1)}{hand(A.r[2], A.r[3], 1)}
          {/* head */}
          <g transform={`translate(${stoop * 0.9} 0) rotate(${headTilt} 0 ${headY + 30})`}>
            <rect fill={skinLo} height="36" rx="10" width="34" x="-17" y={headY + 34} />
            <ellipse cx="-54" cy={headY + 4} fill={skin} rx="12" ry="18" />
            <ellipse cx="54" cy={headY + 4} fill={skinLo} rx="12" ry="18" />
            <ellipse cx="-54" cy={headY + 4} fill={skinLo} rx="6" ry="10" />
            <ellipse cx="0" cy={headY} fill={`url(#el${raw}f)`} rx="56" ry="62" />
            <ellipse cx="-31" cy={headY + 30} fill="#C46A4A" opacity="0.32" rx="14" ry="9" />
            <ellipse cx="37" cy={headY + 30} fill="#C46A4A" opacity="0.28" rx="13" ry="9" />
            {!young ? (
              <g opacity="0.5" stroke={skinLo} strokeLinecap="round" strokeWidth="3">
                <path d={`M-30 ${headY - 34} Q0 ${headY - 42} 30 ${headY - 34}`} fill="none" />
                <path d={`M-34 ${headY + 16} Q-26 ${headY + 34} -14 ${headY + 40}`} fill="none" />
                <path d={`M38 ${headY + 16} Q30 ${headY + 34} 18 ${headY + 40}`} fill="none" />
              </g>
            ) : null}
            {[-24, 26].map((ex, i) => (
              <g key={i} transform={`translate(${ex} ${headY - 2}) scale(1 ${pose === 'bow' ? 0.25 : blink})`}>
                <ellipse cx="0" cy="0" fill="#FFFFFF" rx="11" ry="12" />
                <circle cx={gazeX} cy={gazeY} fill="#3A2412" r="6" />
                <circle cx={gazeX} cy={gazeY} fill="#120A04" r="3" />
                <circle cx={gazeX + 2.4} cy={gazeY - 2.6} fill="#FFFFFF" r="2.1" />
                {tear > 0 ? <ellipse cx="0" cy="8" fill="#BFE0F2" opacity={tear * 0.75} rx="10" ry="4.6" /> : null}
              </g>
            ))}
            <path d={pose === 'bow'
              ? `M-38 ${headY - 22} Q-24 ${headY - 16} -10 ${headY - 24} M12 ${headY - 24} Q27 ${headY - 16} 40 ${headY - 22}`
              : `M-38 ${headY - 26} Q-24 ${headY - 33} -10 ${headY - 27} M12 ${headY - 27} Q27 ${headY - 34} 40 ${headY - 26}`}
              fill="none" stroke={hairLo} strokeLinecap="round" strokeWidth="6.5" />
            <path d={`M4 ${headY + 4} Q11 ${headY + 18} 3 ${headY + 24} Q-3 ${headY + 27} -9 ${headY + 24}`}
              fill="none" stroke="#8A5A34" strokeLinecap="round" strokeWidth="4.6" />
            {/* moustache + mouth */}
            <path d={`M-22 ${headY + 38} Q0 ${headY + 30} 24 ${headY + 38} Q14 ${headY + 47} 0 ${headY + 45} Q-14 ${headY + 47} -22 ${headY + 38} Z`}
              fill={young ? '#2A1E14' : '#B9B9B2'} />
            {smile > 0.45 ? (
              <path d={`M-15 ${headY + 50} Q2 ${headY + 62} 20 ${headY + 49}`} fill="none" stroke="#7A3E22" strokeLinecap="round" strokeWidth="5.6" />
            ) : pose === 'bow' ? (
              <path d={`M-12 ${headY + 56} Q2 ${headY + 48} 16 ${headY + 56}`} fill="none" stroke="#7A3E22" strokeLinecap="round" strokeWidth="5.6" />
            ) : (
              <path d={`M-13 ${headY + 52} Q2 ${headY + 52 + smile * 9} 18 ${headY + 51}`} fill="none" stroke="#7A3E22" strokeLinecap="round" strokeWidth="5.4" />
            )}
            {/* hair: grey sides + bald crown (young: full dark) */}
            {young ? (
              <path d={`M-57 ${headY - 6} Q-62 ${headY - 70} -6 ${headY - 76} Q56 ${headY - 74} 57 ${headY - 8} Q50 ${headY - 42} 28 ${headY - 36} Q42 ${headY - 56} 16 ${headY - 50} Q-4 ${headY - 64} -24 ${headY - 48} Q-50 ${headY - 50} -51 ${headY - 26} Q-56 ${headY - 18} -57 ${headY - 6} Z`} fill={hair} />
            ) : (
              <g>
                <path d={`M-57 ${headY + 2} Q-60 ${headY - 44} -34 ${headY - 62} Q-44 ${headY - 34} -42 ${headY - 8} Q-48 ${headY + 16} -54 ${headY + 22} Z`} fill={hair} />
                <path d={`M57 ${headY + 2} Q60 ${headY - 44} 34 ${headY - 62} Q44 ${headY - 34} 42 ${headY - 8} Q48 ${headY + 16} 54 ${headY + 22} Z`} fill={hairLo} />
                <path d={`M-36 ${headY - 58} Q0 ${headY - 74} 36 ${headY - 58} Q0 ${headY - 66} -36 ${headY - 58} Z`} fill={hair} opacity="0.55" />
                {[-50, -44, 44, 50].map((hx, i) => (
                  <path d={`M${hx} ${headY - 40} Q${hx + (hx < 0 ? -4 : 4)} ${headY - 8} ${hx} ${headY + 14}`} fill="none" key={i}
                    opacity="0.6" stroke={i % 2 ? hairLo : '#E4E4DE'} strokeLinecap="round" strokeWidth="4" />
                ))}
                <ellipse cx="-16" cy={headY - 50} fill="#FFFFFF" opacity="0.28" rx="20" ry="10" transform={`rotate(-14 -16 ${headY - 50})`} />
              </g>
            )}
            {/* round glasses */}
            <g fill="rgba(220,238,248,0.14)" stroke="#3A2E22" strokeWidth="4.4">
              <circle cx="-24" cy={headY - 2} r="21" /><circle cx="26" cy={headY - 2} r="21" />
            </g>
            <path d={`M-3 ${headY - 6} Q1 ${headY - 11} 5 ${headY - 6} M-45 ${headY - 6} L-55 ${headY - 10} M47 ${headY - 6} L56 ${headY - 10}`}
              fill="none" stroke="#3A2E22" strokeWidth="4.2" />
            <path d={`M-36 ${headY - 14} L-24 ${headY + 8}`} opacity="0.35" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="5" />
            {/* falling tear */}
            {tear > 0.4 ? (
              <path d={`M${tear > 0.8 ? -26 : 28} ${headY + 14 + tearDrop * 52} q7 11 0 17 q-7 -6 0 -17`}
                fill="#A8D4EE" opacity={tear * (1 - tearDrop * 0.55)} />
            ) : null}
          </g>
        </g>
      </g>
    );
  };

type WifePose = 'stir' | 'serve' | 'stand' | 'sit' | 'wave';
/** অপর্ণা (memory) — maroon saree, teal border, bun, bindi, bangles. Origin feet, ~478. */
const Wife: React.FC<{frame: number; pose?: WifePose; ghost?: number; flip?: boolean}> =
  ({frame, pose = 'stand', ghost = 0, flip}) => {
    const raw = React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const blink = frame % 124 < 4 ? 0.12 : 1;
    const bob = Math.sin(frame / 17) * 2.8;
    const stirA = pose === 'stir' ? Math.sin(frame / 6.5) * 14 : 0;
    const skin = '#C98A5A'; const skinHi = '#E2AC7C'; const skinLo = '#A96F42';
    const saree = '#8E2E3E'; const sareeHi = '#B04A5A'; const sareeLo = '#641E2C'; const border = '#1E6E6A';
    const seated = pose === 'sit';
    const hipY = seated ? -212 : -198;
    const shY = hipY - 142 + bob;
    const headY = shY - 74;
    const arms: Record<WifePose, {l: [string, string, number, number]; r: [string, string, number, number]}> = {
      stand: {l: [`M-48 ${shY + 6} Q-82 ${shY + 62} -84 ${shY + 114}`, `M-84 ${shY + 108} Q-86 ${shY + 150} -74 ${shY + 186}`, -72, shY + 194],
              r: [`M48 ${shY + 6} Q82 ${shY + 62} 84 ${shY + 114}`, `M84 ${shY + 108} Q88 ${shY + 148} 78 ${shY + 182}`, 80, shY + 190]},
      stir: {l: [`M-48 ${shY + 6} Q-80 ${shY + 58} -74 ${shY + 110}`, `M-74 ${shY + 104} Q-62 ${shY + 144} -34 ${shY + 160}`, -28, shY + 164],
             r: [`M48 ${shY + 6} Q104 ${shY + 34} 128 ${shY + 80}`, `M124 ${shY + 74} Q${146 + stirA} ${shY + 108} ${172 + stirA} ${shY + 116}`, 180 + stirA, shY + 118]},
      serve: {l: [`M-48 ${shY + 6} Q-88 ${shY + 52} -94 ${shY + 104}`, `M-94 ${shY + 98} Q-90 ${shY + 140} -62 ${shY + 156}`, -56, shY + 160],
              r: [`M48 ${shY + 6} Q96 ${shY + 52} 102 ${shY + 104}`, `M102 ${shY + 98} Q98 ${shY + 140} 70 ${shY + 156}`, 64, shY + 160]},
      sit: {l: [`M-48 ${shY + 6} Q-84 ${shY + 62} -86 ${shY + 116}`, `M-86 ${shY + 110} Q-84 ${shY + 150} -60 ${shY + 176}`, -54, shY + 180],
            r: [`M48 ${shY + 6} Q84 ${shY + 62} 86 ${shY + 116}`, `M86 ${shY + 110} Q84 ${shY + 150} 60 ${shY + 176}`, 54, shY + 180]},
      wave: {l: [`M-48 ${shY + 6} Q-82 ${shY + 62} -84 ${shY + 114}`, `M-84 ${shY + 108} Q-86 ${shY + 150} -74 ${shY + 186}`, -72, shY + 194],
             r: [`M48 ${shY + 6} Q102 ${shY - 26} 122 ${shY - 80}`, `M120 ${shY - 74} Q${132 + Math.sin(frame / 5) * 12} ${shY - 118} ${118 + Math.sin(frame / 5) * 16} ${shY - 150}`, 116 + Math.sin(frame / 5) * 16, shY - 158]},
    };
    const A = arms[pose];
    const hand = (hx: number, hy: number, side: number) => (
      <g transform={`translate(${hx} ${hy}) scale(${side} 1)`}>
        <ellipse cx="0" cy="0" fill={skin} rx="14" ry="17" />
        {[-9, -3, 3, 9].map((fx, i) => (
          <path d={`M${fx} 9 Q${fx} 22 ${fx - 2} 28`} fill="none" key={i} stroke={skin} strokeLinecap="round" strokeWidth="6.6" />
        ))}
        <ellipse cx="-4" cy="-4" fill={skinHi} opacity="0.7" rx="7" ry="9.5" />
      </g>
    );
    const bangles = (hx: number, hy: number) => (
      <g fill="none" strokeWidth="5">
        <circle cx={hx} cy={hy - 20} r="14" stroke="#D8B25C" /><circle cx={hx} cy={hy - 12} r="14" stroke="#F2E4C4" />
      </g>
    );
    return (
      <g opacity={1 - ghost * 0.45} transform={`scale(${flip ? -1 : 1} 1)`}>
        <defs>
          <linearGradient id={`wf${raw}s`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor={sareeHi} /><stop offset="0.55" stopColor={saree} /><stop offset="1" stopColor={sareeLo} />
          </linearGradient>
          <radialGradient cx="0.4" cy="0.34" id={`wf${raw}f`} r="0.92">
            <stop offset="0" stopColor={skinHi} /><stop offset="0.65" stopColor={skin} /><stop offset="1" stopColor={skinLo} />
          </radialGradient>
        </defs>
        {ghost > 0 ? <ellipse cx="0" cy={-240} fill="#FFE9C8" opacity={ghost * 0.22} rx="170" ry="270" /> : null}
        <ellipse cx="8" cy="9" fill="#2A1608" opacity={0.32 - ghost * 0.18} rx="108" ry="16" />
        {/* saree skirt with pleats + teal border hem */}
        <path d={seated
          ? `M-52 ${hipY} L-104 ${hipY + 66} L-96 -14 L96 -14 L104 ${hipY + 66} L52 ${hipY} Z`
          : `M-50 ${hipY} L-78 -16 L78 -16 L50 ${hipY} Z`} fill={`url(#wf${raw}s)`} />
        {[-46, -24, 0, 24, 46].map((fx, i) => (
          <path d={`M${fx * 0.8} ${hipY + 8} Q${fx} -110 ${fx * 1.25} -24`} fill="none" key={i} opacity="0.42" stroke={sareeLo} strokeWidth="5" />
        ))}
        <path d={seated ? 'M-98 -40 L98 -40 L96 -14 L-96 -14 Z' : 'M-74 -42 L74 -42 L78 -16 L-78 -16 Z'} fill={border} />
        <path d={seated ? 'M-98 -40 L98 -40' : 'M-74 -42 L74 -42'} stroke="#D8B25C" strokeWidth="5" />
        {[-58, -30, 0, 30, 58].map((fx, i) => <circle cx={fx} cy={-88 - (i % 2) * 44} fill="#E8C86E" key={i} opacity="0.65" r="6" />)}
        <path d="M-64 -16 L-20 -16 L-16 -4 Q-40 3 -66 -3 Z" fill="#7A3E2E" />
        <path d="M20 -16 L64 -16 L68 -3 Q42 4 22 -4 Z" fill="#8A4634" />
        {/* arms + blouse */}
        <path d={A.l[0]} fill="none" stroke={border} strokeLinecap="round" strokeWidth="36" />
        <path d={A.l[1]} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="24" />
        <path d={A.r[0]} fill="none" stroke={border} strokeLinecap="round" strokeWidth="36" />
        <path d={A.r[1]} fill="none" stroke={skin} strokeLinecap="round" strokeWidth="24" />
        {/* torso: blouse + saree drape diagonal with border */}
        <path d={`M-52 ${shY - 6} Q0 ${shY - 30} 52 ${shY - 6} L58 ${hipY + 26} Q0 ${hipY + 42} -58 ${hipY + 26} Z`} fill={border} />
        <path d={`M-52 ${shY - 2} L44 ${shY - 24} L58 ${hipY + 26} Q0 ${hipY + 42} -58 ${hipY + 26} Z`} fill={`url(#wf${raw}s)`} />
        <path d={`M-52 ${shY - 2} L44 ${shY - 24} L48 ${shY + 6} L-48 ${shY + 30} Z`} fill={border} opacity="0.92" />
        <path d={`M-50 ${shY + 12} L46 ${shY - 10}`} stroke="#D8B25C" strokeWidth="5" />
        <path d={`M44 ${shY - 24} Q72 ${shY + 60} 62 ${hipY + 30} L40 ${hipY + 36} Q48 ${shY + 60} 30 ${shY - 6} Z`} fill={sareeHi} opacity="0.85" />
        {bangles(A.l[2], A.l[3])}{bangles(A.r[2], A.r[3])}
        {hand(A.l[2], A.l[3], -1)}{hand(A.r[2], A.r[3], 1)}
        {/* head */}
        <g transform={`rotate(${pose === 'stir' ? 7 : -2} 0 ${headY + 28})`}>
          <rect fill={skinLo} height="34" rx="10" width="32" x="-16" y={headY + 32} />
          <path d={`M-20 ${headY + 40} Q0 ${headY + 56} 20 ${headY + 40}`} fill="none" stroke="#D8B25C" strokeWidth="5" />
          <circle cx="0" cy={headY + 54} fill="#D8B25C" r="6" />
          <ellipse cx="-51" cy={headY + 3} fill={skin} rx="11" ry="16" />
          <ellipse cx="51" cy={headY + 3} fill={skinLo} rx="11" ry="16" />
          <circle cx="-52" cy={headY + 22} fill="#D8B25C" r="5.4" /><circle cx="52" cy={headY + 22} fill="#D8B25C" r="5.4" />
          <ellipse cx="0" cy={headY} fill={`url(#wf${raw}f)`} rx="53" ry="59" />
          <ellipse cx="-29" cy={headY + 27} fill="#E88A6A" opacity="0.5" rx="14" ry="9" />
          <ellipse cx="34" cy={headY + 27} fill="#E88A6A" opacity="0.45" rx="13" ry="9" />
          {[-22, 24].map((ex, i) => (
            <g key={i} transform={`translate(${ex} ${headY - 3}) scale(1 ${blink})`}>
              <ellipse cx="0" cy="0" fill="#FFFFFF" rx="11" ry="12.4" />
              <circle cx={pose === 'stir' ? 3 : 0} cy={pose === 'stir' ? 3.4 : 0} fill="#3A2412" r="6.2" />
              <circle cx={pose === 'stir' ? 3 : 0} cy={pose === 'stir' ? 3.4 : 0} fill="#120A04" r="3.1" />
              <circle cx={(pose === 'stir' ? 3 : 0) + 2.4} cy={(pose === 'stir' ? 3.4 : 0) - 2.6} fill="#FFFFFF" r="2.1" />
              <path d="M-11 -8 Q0 -15 11 -8" fill="none" stroke="#241A12" strokeWidth="4" />
            </g>
          ))}
          <path d={`M-36 ${headY - 26} Q-22 ${headY - 33} -9 ${headY - 27} M11 ${headY - 27} Q25 ${headY - 34} 38 ${headY - 26}`}
            fill="none" stroke="#241A12" strokeLinecap="round" strokeWidth="6" />
          <circle cx="1" cy={headY - 24} fill="#B81E2E" r="6.4" />
          <path d={`M3 ${headY + 3} Q9 ${headY + 16} 2 ${headY + 21} Q-3 ${headY + 24} -8 ${headY + 21}`}
            fill="none" stroke="#9A6238" strokeLinecap="round" strokeWidth="4.4" />
          <circle cx="-11" cy={headY + 20} fill="none" r="5" stroke="#D8B25C" strokeWidth="3" />
          <path d={`M-15 ${headY + 36} Q2 ${headY + 49} 20 ${headY + 35}`} fill="none" stroke="#8E2E2E" strokeLinecap="round" strokeWidth="6" />
          <path d={`M-7 ${headY + 41} Q3 ${headY + 47} 13 ${headY + 40} Q3 ${headY + 44} -7 ${headY + 41} Z`} fill="#FFFFFF" opacity="0.9" />
          {/* hair + bun + sindoor */}
          <path d={`M-54 ${headY - 4} Q-58 ${headY - 66} -4 ${headY - 72} Q54 ${headY - 70} 54 ${headY - 6} Q47 ${headY - 40} 26 ${headY - 34} Q38 ${headY - 54} 14 ${headY - 48} Q-4 ${headY - 60} -23 ${headY - 45} Q-47 ${headY - 47} -48 ${headY - 24} Q-53 ${headY - 16} -54 ${headY - 4} Z`} fill="#1E140E" />
          <circle cx="46" cy={headY - 52} fill="#241A12" r="24" />
          <circle cx="46" cy={headY - 52} fill="none" opacity="0.5" r="24" stroke="#4A3424" strokeWidth="4" />
          {[-30, -8, 16, 36].map((hx, i) => (
            <path d={`M${hx} ${headY - 60} Q${hx + 10} ${headY - 48} ${hx + 4} ${headY - 40}`} fill="none" key={i}
              opacity="0.45" stroke="#5E4632" strokeLinecap="round" strokeWidth="4" />
          ))}
          <path d={`M1 ${headY - 68} L1 ${headY - 42}`} stroke="#B81E2E" strokeLinecap="round" strokeWidth="5" />
          <circle cx="34" cy={headY - 34} fill="#F2E8F2" r="6" /><circle cx="44" cy={headY - 26} fill="#E8B8D8" r="5.4" />
        </g>
      </g>
    );
  };

/* ============================ PROPS ============================ */
/** Steam wisps rising from origin; strength 0..1 (0 = cold tea). */
const Steam: React.FC<{frame: number; strength?: number; s?: number}> = ({frame, strength = 1, s = 1}) => {
  if (strength <= 0.02) return null;
  return (
    <g opacity={strength} transform={`scale(${s})`}>
      {[0, 1, 2].map((i) => {
        const ph = ((frame * 0.011 + i * 0.34) % 1);
        const x = -26 + i * 26 + Math.sin(frame / 13 + i * 2.2) * 9;
        return (
          <path d={`M${x} ${-6 - ph * 96} q16 -24 2 -46 q-14 -22 0 -42`} fill="none" key={i}
            opacity={Math.sin(ph * Math.PI) * 0.62} stroke="#FFF6E8" strokeLinecap="round" strokeWidth="9" />
        );
      })}
    </g>
  );
};

/** Tea cup + saucer, origin at saucer centre. steam 0..1, cold adds tea skin. */
const TeaCup: React.FC<{frame: number; s?: number; steam?: number; color?: string; cold?: boolean}> =
  ({frame, s = 1, steam = 1, color = '#F6EFE0', cold}) => (
    <g transform={`scale(${s})`}>
      <ellipse cx="4" cy="16" fill="#2A1608" opacity="0.3" rx="86" ry="15" />
      <ellipse cx="0" cy="8" fill="#E4D8BE" rx="88" ry="19" />
      <ellipse cx="0" cy="5" fill="#FBF4E2" rx="78" ry="16" />
      <ellipse cx="0" cy="5" fill="none" opacity="0.6" rx="58" ry="11" stroke="#C8B48E" strokeWidth="3" />
      <path d="M-58 -52 L58 -52 Q54 2 26 8 L-26 8 Q-54 2 -58 -52 Z" fill={color} stroke="#C8B48E" strokeWidth="3.4" />
      <path d="M-58 -52 L-30 -52 Q-32 0 -20 8 L-26 8 Q-54 2 -58 -52 Z" fill="#FFFFFF" opacity="0.45" />
      <path d="M58 -44 Q96 -40 92 -16 Q88 6 52 -2" fill="none" stroke={color} strokeLinecap="round" strokeWidth="13" />
      <path d="M58 -44 Q96 -40 92 -16 Q88 6 52 -2" fill="none" opacity="0.5" stroke="#C8B48E" strokeWidth="3" />
      <ellipse cx="0" cy="-52" fill={cold ? '#8A5A34' : '#A85E28'} rx="58" ry="13" />
      <ellipse cx="-14" cy="-54" fill={cold ? '#9A6E42' : '#C87E3A'} opacity="0.85" rx="34" ry="8" />
      {cold ? <path d="M-44 -54 Q-10 -62 30 -53 Q6 -47 -30 -49 Z" fill="#D8C8A8" opacity="0.55" /> : (
        <ellipse cx="-20" cy="-55" fill="#F2D8A8" opacity="0.7" rx="16" ry="4.4" />
      )}
      <path d="M-58 -34 L58 -34" opacity="0.75" stroke="#B04A3E" strokeWidth="6" />
      {[-36, -12, 12, 36].map((fx, i) => <circle cx={fx} cy={-20} fill="#B04A3E" key={i} opacity="0.8" r="4.6" />)}
      <g transform="translate(0 -58)"><Steam frame={frame} strength={steam} /></g>
    </g>
  );

/** Steel kettle, origin at base centre; tilt rotates around spout side. */
const Kettle: React.FC<{frame: number; s?: number; tilt?: number; pouring?: boolean}> =
  ({frame, s = 1, tilt = 0, pouring}) => (
    <g transform={`scale(${s}) rotate(${tilt} 60 -70)`}>
      <ellipse cx="0" cy="8" fill="#2A1608" opacity="0.3" rx="92" ry="14" />
      <path d="M-78 0 Q-86 -96 -40 -128 L44 -128 Q88 -96 80 0 Z" fill="#B9C2C9" />
      <path d="M-78 0 Q-86 -96 -40 -128 L-8 -128 Q-38 -80 -34 0 Z" fill="#E8EEF2" opacity="0.75" />
      <path d="M44 -128 Q88 -96 80 0 L52 0 Q58 -80 30 -128 Z" fill="#7E8A92" opacity="0.7" />
      <ellipse cx="2" cy="-128" fill="#9AA6AE" rx="46" ry="13" />
      <path d="M-30 -132 Q2 -162 34 -132 Z" fill="#8A969E" />
      <circle cx="2" cy="-158" fill="#3A2E22" r="12" />
      <path d="M-58 -118 Q-6 -196 62 -122" fill="none" stroke="#3A2E22" strokeLinecap="round" strokeWidth="15" />
      <path d="M74 -92 Q128 -116 142 -158 L116 -168 Q104 -128 62 -112 Z" fill="#A9B4BC" />
      <ellipse cx="130" cy="-162" fill="#6E7A82" rx="17" ry="9" transform="rotate(-38 130 -162)" />
      <path d="M-80 -108 Q-118 -88 -112 -44 Q-108 -12 -76 -16" fill="none" stroke="#5E6A72" strokeLinecap="round" strokeWidth="13" />
      {[-58, 0, 58].map((fx, i) => <line key={i} opacity="0.4" stroke="#E8EEF2" strokeWidth="6" x1={fx} x2={fx} y1="-104" y2="-18" />)}
      {pouring ? (
        <g>
          <path d="M138 -156 Q168 -96 166 -6" fill="none" opacity="0.9" stroke="#C87E3A" strokeLinecap="round" strokeWidth="9" />
          <path d="M138 -156 Q160 -100 158 -10" fill="none" opacity="0.65" stroke="#F2C88A" strokeLinecap="round" strokeWidth="4" />
          {[0, 1, 2].map((i) => {
            const ph = ((frame * 0.05 + i * 0.33) % 1);
            return <circle cx={140 + ph * 26} cy={-150 + ph * 140} fill="#E8A85E" key={i} opacity={1 - ph} r="5" />;
          })}
        </g>
      ) : null}
      <g transform="translate(132 -172)"><Steam frame={frame} s={0.55} strength={0.8} /></g>
    </g>
  );

/** Wall clock, origin centre. hour/min in clock units (4.5 / 30 = 4:30). */
const WallClock: React.FC<{frame: number; s?: number; hour?: number; min?: number; font: string; pendulum?: boolean}> =
  ({frame, s = 1, hour = 4.5, min = 30, font, pendulum}) => {
    const sec = (frame / 30) % 60;
    const hand = (ang: number, len: number, w: number, col: string) => {
      const a = ((ang - 90) * Math.PI) / 180;
      return <line stroke={col} strokeLinecap="round" strokeWidth={w} x1={-Math.cos(a) * len * 0.18} x2={Math.cos(a) * len}
        y1={-Math.sin(a) * len * 0.18} y2={Math.sin(a) * len} />;
    };
    const swing = Math.sin(frame / 9.5) * 13;
    return (
      <g transform={`scale(${s})`}>
        {pendulum ? (
          <g>
            <rect fill="#5E3A22" height="270" rx="26" width="150" x="-75" y="-30" />
            <rect fill="#3E2614" height="210" rx="18" width="106" x="-53" y="6" />
            <g transform={`rotate(${swing} 0 20)`}>
              <line stroke="#C8A85E" strokeWidth="8" x1="0" x2="0" y1="20" y2="168" />
              <circle cx="0" cy="186" fill="#D8B25C" r="34" stroke="#9A7A34" strokeWidth="5" />
              <circle cx="-10" cy="176" fill="#F6E2A8" opacity="0.8" r="11" />
            </g>
          </g>
        ) : null}
        <circle cx="6" cy="10" fill="#2A1608" opacity="0.32" r="152" />
        <circle cx="0" cy="0" fill="#6E4526" r="152" />
        <circle cx="0" cy="0" fill="#8A5A34" r="140" />
        <circle cx="0" cy="0" fill="#FBF3DE" r="126" />
        <circle cx="0" cy="0" fill="none" opacity="0.5" r="112" stroke="#D8C49C" strokeWidth="3" />
        {Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2; const big = i % 5 === 0;
          return <line key={i} stroke={big ? '#4A3220' : '#B8A888'} strokeLinecap="round" strokeWidth={big ? 7 : 3}
            x1={Math.sin(a) * (big ? 100 : 106)} x2={Math.sin(a) * 116} y1={-Math.cos(a) * (big ? 100 : 106)} y2={-Math.cos(a) * 116} />;
        })}
        {['১২', '৩', '৬', '৯'].map((n, i) => {
          const a = (i / 4) * Math.PI * 2;
          return <text fill="#4A3220" fontFamily={font} fontSize="42" fontWeight="bold" key={n} textAnchor="middle"
            x={Math.sin(a) * 82} y={-Math.cos(a) * 82 + 15}>{n}</text>;
        })}
        {hand((hour % 12) * 30, 66, 15, '#33241A')}
        {hand(min * 6, 98, 10, '#33241A')}
        {hand(sec * 6, 108, 4, '#B04A3E')}
        <circle cx="0" cy="0" fill="#8A5A34" r="13" stroke="#4A3220" strokeWidth="4" />
        <ellipse cx="-44" cy="-58" fill="#FFFFFF" opacity="0.3" rx="46" ry="26" transform="rotate(-32 -44 -58)" />
      </g>
    );
  };

/** Rattan armchair, origin at floor centre, seat top ≈ y=-205. */
const Chair: React.FC<{s?: number; cushion?: string; flip?: boolean}> = ({s = 1, cushion = '#9E4A3E', flip}) => (
  <g transform={`scale(${(flip ? -1 : 1) * s} ${s})`}>
    <ellipse cx="6" cy="8" fill="#2A1608" opacity="0.32" rx="150" ry="17" />
    {/* backrest */}
    <path d="M-118 -205 L-128 -470 Q0 -512 128 -470 L118 -205 Z" fill="#8A5F36" />
    <path d="M-102 -218 L-110 -452 Q0 -488 110 -452 L102 -218 Z" fill="#C8A468" />
    {[-72, -36, 0, 36, 72].map((fx, i) => (
      <path d={`M${fx} -452 Q${fx * 1.08} -340 ${fx} -224`} fill="none" key={i} opacity="0.55" stroke="#9A743F" strokeWidth="7" />
    ))}
    {[-420, -372, -324, -276].map((fy, i) => (
      <path d={`M-106 ${fy} Q0 ${fy - 18} 106 ${fy}`} fill="none" key={i} opacity="0.5" stroke="#9A743F" strokeWidth="7" />
    ))}
    <path d="M-128 -470 Q0 -512 128 -470" fill="none" stroke="#6E4A26" strokeLinecap="round" strokeWidth="17" />
    {/* seat + cushion */}
    <path d="M-132 -218 L132 -218 L118 -172 L-118 -172 Z" fill="#7A522C" />
    <rect fill={cushion} height="46" rx="20" width="248" x="-124" y="-232" />
    <rect fill="#FFFFFF" height="15" opacity="0.18" rx="8" width="228" x="-114" y="-228" />
    {[-76, 0, 76].map((fx, i) => <circle cx={fx} cy="-209" fill="#5E2A22" key={i} opacity="0.7" r="6" />)}
    {/* arms */}
    <path d="M-132 -218 Q-152 -300 -128 -352" fill="none" stroke="#6E4A26" strokeLinecap="round" strokeWidth="21" />
    <path d="M132 -218 Q152 -300 128 -352" fill="none" stroke="#6E4A26" strokeLinecap="round" strokeWidth="21" />
    <path d="M-128 -352 L-96 -352 M128 -352 L96 -352" stroke="#8A5F36" strokeLinecap="round" strokeWidth="19" />
    {/* legs */}
    <path d="M-112 -176 L-122 -6 M112 -176 L122 -6 M-70 -172 L-74 -8 M70 -172 L74 -8" stroke="#5E3E20" strokeLinecap="round" strokeWidth="17" />
    <path d="M-118 -64 L118 -64" opacity="0.8" stroke="#5E3E20" strokeWidth="11" />
  </g>
);

/** Small round side table, origin at floor centre, top ≈ y=-215. */
const SideTable: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="5" cy="8" fill="#2A1608" opacity="0.32" rx="168" ry="17" />
    <path d="M-24 -200 L-58 -8 M24 -200 L58 -8 M0 -200 L0 -10" stroke="#4E3018" strokeLinecap="round" strokeWidth="19" />
    <ellipse cx="0" cy="-64" fill="none" opacity="0.85" rx="66" ry="15" stroke="#4E3018" strokeWidth="10" />
    <ellipse cx="0" cy="-208" fill="#6E4526" rx="176" ry="34" />
    <ellipse cx="0" cy="-216" fill="#8A5F36" rx="176" ry="34" />
    <ellipse cx="-40" cy="-224" fill="#C89A62" opacity="0.55" rx="96" ry="17" />
    <ellipse cx="0" cy="-216" fill="none" opacity="0.6" rx="146" ry="26" stroke="#5E3E20" strokeWidth="4" />
    {/* lace doily */}
    <ellipse cx="0" cy="-218" fill="#FBF3DE" opacity="0.92" rx="118" ry="23" />
    {Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <circle cx={Math.cos(a) * 112} cy={-218 + Math.sin(a) * 21} fill="#FBF3DE" key={i} r="9" />;
    })}
  </g>
);

/** Framed couple photo, origin centre. garland for memorial. */
const PhotoFrame: React.FC<{s?: number; garland?: boolean; frame: number}> = ({s = 1, garland, frame}) => (
  <g transform={`scale(${s})`}>
    <rect fill="#2A1608" height="300" opacity="0.3" rx="10" width="252" x="-118" y="-138" />
    <rect fill="#6E4526" height="300" rx="10" width="252" x="-126" y="-150" />
    <rect fill="#D8B25C" height="272" width="224" x="-112" y="-136" />
    <rect fill="#E8D8B8" height="256" width="208" x="-104" y="-128" />
    <rect fill="#C8D8C0" height="150" width="208" x="-104" y="-128" />
    <circle cx="58" cy="-88" fill="#F6D88A" opacity="0.85" r="30" />
    <path d="M-104 22 Q-30 -28 40 8 Q80 -12 104 4 L104 128 L-104 128 Z" fill="#8AA87E" />
    {/* young couple busts */}
    <g transform="translate(-44 128) scale(0.62)"><Elder frame={frame} pose="stand" smile={0.8} young /></g>
    <g transform="translate(48 128) scale(0.6)"><Wife frame={frame} pose="stand" /></g>
    <rect fill="#FFFFFF" height="256" opacity="0.12" width="70" x="-104" y="-128" transform="skewX(-12)" />
    {garland ? (
      <g>
        <path d="M-126 -140 Q0 -30 126 -140" fill="none" stroke="#3E6E3A" strokeWidth="9" />
        {Array.from({length: 15}, (_, i) => {
          const t = i / 14; const x = -126 + t * 252; const y = -140 + Math.sin(t * Math.PI) * 92;
          return <g key={i}><circle cx={x} cy={y} fill={i % 2 ? '#F2A03E' : '#F6C94E'} r="14" />
            <circle cx={x} cy={y} fill="#E87E2E" r="6.4" /></g>;
        })}
      </g>
    ) : null}
  </g>
);

/** Rain streaks + splashes. */
const Rain: React.FC<{frame: number; portrait?: boolean; n?: number; opacity?: number; seed?: number}> =
  ({frame, portrait, n = 90, opacity = 0.5, seed = 0}) => {
    const W = HW(portrait); const top = TOP(portrait); const H = BOT(portrait) - top;
    return (
      <g opacity={opacity}>
        {Array.from({length: n}, (_, i) => {
          const x = -W + rnd(i * 3 + 77 + seed) * W * 2;
          const y = top + ((rnd(i * 7 + 3 + seed) * H + frame * (12 + rnd(i + seed) * 9)) % H);
          return <line key={i} stroke="#C8DCEC" strokeLinecap="round" strokeWidth="4" x1={x} x2={x - 13} y1={y} y2={y + 42} />;
        })}
      </g>
    );
  };

/** Swaying curtain pair framing a window, origin at rod centre. */
const Curtains: React.FC<{frame: number; w?: number; h?: number; color?: string}> =
  ({frame, w = 560, h = 640, color = '#B87E5E'}) => {
    const sway = Math.sin(frame / 26) * 14;
    const panel = (side: number) => (
      <g transform={`scale(${side} 1)`}>
        <path d={`M${w / 2} 0 L${w / 2 - 128} 6 Q${w / 2 - 96 + sway} ${h * 0.5} ${w / 2 - 118 + sway * 1.5} ${h} L${w / 2 + 8} ${h} Z`}
          fill={color} opacity="0.96" />
        {[0, 1, 2, 3].map((i) => (
          <path d={`M${w / 2 - 22 - i * 28} 8 Q${w / 2 - 34 - i * 24 + sway} ${h * 0.5} ${w / 2 - 30 - i * 26 + sway * 1.5} ${h - 8}`}
            fill="none" key={i} opacity="0.45" stroke="#7A4E34" strokeWidth="8" />
        ))}
        <path d={`M${w / 2 - 118 + sway * 1.5} ${h} L${w / 2 + 8} ${h}`} stroke="#D8B25C" strokeWidth="9" />
        <path d={`M${w / 2 - 104 + sway * 0.7} ${h * 0.62} Q${w / 2 - 40} ${h * 0.58} ${w / 2 + 4} ${h * 0.66}`}
          fill="none" stroke="#8E5E3E" strokeWidth="13" />
      </g>
    );
    return (
      <g>
        {panel(-1)}{panel(1)}
        <rect fill="#5E3E20" height="17" rx="8" width={w + 90} x={-(w + 90) / 2} y="-14" />
        <circle cx={-(w / 2 + 52)} cy="-5" fill="#8A5F36" r="17" /><circle cx={w / 2 + 52} cy="-5" fill="#8A5F36" r="17" />
      </g>
    );
  };

/** Floating dust motes in a light shaft. */
const Dust: React.FC<{frame: number; portrait?: boolean; n?: number; opacity?: number}> =
  ({frame, portrait, n = 42, opacity = 0.7}) => {
    const W = HW(portrait) * 0.8;
    return (
      <g opacity={opacity}>
        {Array.from({length: n}, (_, i) => {
          const x = -W + rnd(i * 3 + 51) * W * 2 + Math.sin(frame / (24 + rnd(i) * 20) + i * 2) * 30;
          const y = (portrait ? -780 : -460) + rnd(i * 7 + 9) * (portrait ? 1300 : 780) + Math.cos(frame / 31 + i) * 22;
          return <circle cx={x} cy={y} fill="#FFE9C0" key={i}
            opacity={0.25 + 0.55 * Math.abs(Math.sin(frame / 19 + i * 1.6))} r={2.4 + rnd(i * 5) * 4} />;
        })}
      </g>
    );
  };

/** Birds crossing the sky. */
const Birds: React.FC<{frame: number; portrait?: boolean; n?: number; dark?: string}> =
  ({frame, portrait, n = 7, dark = '#3A2A3E'}) => (
    <g stroke={dark} strokeLinecap="round" strokeWidth="6" fill="none">
      {Array.from({length: n}, (_, i) => {
        const span = portrait ? 1500 : 2300;
        const x = -span / 2 + ((frame * (1.5 + rnd(i) * 0.9) + i * 340) % span);
        const y = (portrait ? -820 : -470) + rnd(i * 7) * 190 + Math.sin(frame / 16 + i * 2) * 16;
        const flap = Math.sin(frame / 4.6 + i * 1.8) * 13;
        const s = 0.75 + rnd(i * 3) * 0.7;
        return <path d={`M${x - 30 * s} ${y + flap} Q${x - 10 * s} ${y - 12 * s} ${x} ${y} Q${x + 10 * s} ${y - 12 * s} ${x + 30 * s} ${y + flap}`} key={i} opacity="0.85" />;
      })}
    </g>
  );

/* ============================ ENVIRONMENTS ============================ */
const Shell: React.FC<{portrait?: boolean; opacity: number; bg: string; backdrop: React.ReactNode; children: React.ReactNode}> =
  ({opacity, bg, backdrop, children}) => (
    <>
      <Bg background={bg} opacity={opacity} />
      <Layer z={350}><Svg>{backdrop}</Svg></Layer>
      {children}
    </>
  );

/** Veranda at golden hour: sunset garden beyond pillars + railing, hanging
 *  plants, tiled floor. mood 0=dawn .. 1=dusk (sun height/colour). */
const VerandaBg: React.FC<{frame: number; portrait?: boolean; mood?: number; rain?: boolean}> =
  ({frame, portrait, mood = 0.8, rain}) => {
    const W = HW(portrait); const top = TOP(portrait); const bot = BOT(portrait);
    const floorY = GY(portrait) + 26;
    const sunY = (portrait ? -560 : -330) + mood * 190;
    const sunX = portrait ? 250 : 560;
    return (
      <g>
        {/* sky + sun + garden */}
        <rect fill={mixHex('#F6C88A', '#E88A5E', mood)} height={floorY - top} width={W * 2 + 300} x={-W - 150} y={top} />
        <rect fill={mixHex('#FBE3B8', '#F6B87E', mood)} height={(floorY - top) * 0.55} opacity="0.8" width={W * 2 + 300} x={-W - 150} y={top} />
        <circle cx={sunX} cy={sunY} fill="#FFF0C8" opacity="0.35" r="210" />
        <circle cx={sunX} cy={sunY} fill="#FFE9B0" opacity="0.55" r="132" />
        <circle cx={sunX} cy={sunY} fill="#FFF6D8" r="76" />
        {[[-0.72, 150], [-0.3, 110], [0.18, 130], [0.66, 165]].map(([fx, r], i) => (
          <g key={i} transform={`translate(${fx * W + Math.sin(frame / 46 + i * 2) * 16} ${(portrait ? -700 : -430) + i * 34})`}>
            <ellipse cx="0" cy="0" fill="#FBE8D8" opacity="0.75" rx={r} ry={r * 0.34} />
            <ellipse cx={r * 0.4} cy={-r * 0.2} fill="#FFF2E2" opacity="0.8" rx={r * 0.6} ry={r * 0.28} />
          </g>
        ))}
        <Birds frame={frame} portrait={portrait} />
        {/* distant trees + garden hedge */}
        {Array.from({length: portrait ? 7 : 11}, (_, i) => {
          const x = -W + 60 + i * ((W * 2 - 120) / (portrait ? 6 : 10)) + rnd(i * 3) * 50;
          const h = 210 + rnd(i * 7) * 190; const y = floorY - 120 - rnd(i * 5) * 60;
          return (
            <g key={i}>
              <rect fill="#5E4630" height={h * 0.5} width="20" x={x - 10} y={y - h * 0.5} />
              <circle cx={x} cy={y - h * 0.78} fill={i % 2 ? '#4E7A4A' : '#5E8A52'} r={h * 0.36} />
              <circle cx={x - h * 0.3} cy={y - h * 0.56} fill="#6E9A5E" r={h * 0.27} />
              <circle cx={x + h * 0.3} cy={y - h * 0.6} fill="#446E42" r={h * 0.28} />
              <circle cx={x - h * 0.14} cy={y - h * 0.86} fill="#F2C88A" opacity="0.35" r={h * 0.2} />
            </g>
          );
        })}
        <path d={`M${-W - 150} ${floorY - 96} Q0 ${floorY - 170} ${W + 150} ${floorY - 84} L${W + 150} ${floorY} L${-W - 150} ${floorY} Z`} fill="#3E6E42" />
        {Array.from({length: 46}, (_, i) => {
          const x = -W + rnd(i * 3 + 13) * W * 2; const y = floorY - 60 - rnd(i * 7) * 74;
          return <g key={i}><circle cx={x} cy={y} fill={['#E88AA8', '#F6C94E', '#F2E8F2', '#E87E5E'][i % 4]} opacity="0.9" r="9" />
            <circle cx={x} cy={y} fill="#FFF6D8" r="3.6" /></g>;
        })}
        {/* railing */}
        <rect fill="#6E4A2E" height="20" width={W * 2 + 300} x={-W - 150} y={floorY - 252} />
        <rect fill="#8A5F36" height="9" width={W * 2 + 300} x={-W - 150} y={floorY - 252} />
        {Array.from({length: portrait ? 17 : 27}, (_, i) => {
          const x = -W + 30 + i * ((W * 2 - 60) / (portrait ? 16 : 26));
          return <g key={i}><rect fill="#7A522C" height="168" rx="9" width="19" x={x - 9} y={floorY - 234} />
            <circle cx={x} cy={floorY - 160} fill="#96683A" r="14" /></g>;
        })}
        <rect fill="#6E4A2E" height="17" width={W * 2 + 300} x={-W - 150} y={floorY - 82} />
        {/* floor tiles + warm light pool */}
        <rect fill="#B87E5E" height={bot - floorY} width={W * 2 + 300} x={-W - 150} y={floorY} />
        {Array.from({length: 6}, (_, i) => (
          <line key={i} opacity="0.5" stroke="#8E5E42" strokeWidth="6" x1={-W - 150} x2={W + 150}
            y1={floorY + 44 + i * ((bot - floorY) / 5)} y2={floorY + 44 + i * ((bot - floorY) / 5)} />
        ))}
        {Array.from({length: portrait ? 7 : 11}, (_, i) => {
          const x = -W + i * ((W * 2) / (portrait ? 6 : 10));
          return <line key={i} opacity="0.42" stroke="#8E5E42" strokeWidth="6" x1={x} x2={x + (x > 0 ? 130 : -130)} y1={floorY} y2={bot} />;
        })}
        <ellipse cx={sunX * 0.4} cy={floorY + 120} fill="#FFD88A" opacity="0.24" rx={W * 0.72} ry="130" />
        {/* pillars + roof edge */}
        {[-1, 1].map((side, i) => (
          <g key={i} transform={`translate(${side * (W - (portrait ? 66 : 120))} 0)`}>
            <rect fill="#E8D8BE" height={floorY - top} width="104" x="-52" y={top} />
            <rect fill="#F6ECD4" height={floorY - top} width="38" x="-52" y={top} />
            <rect fill="#C8AE86" height={floorY - top} width="26" x="26" y={top} />
            <rect fill="#9E4A3E" height="44" width="128" x="-64" y={top + (portrait ? 300 : 196)} />
            <rect fill="#9E4A3E" height="52" width="128" x="-64" y={floorY - 52} />
            {[0, 1, 2, 3].map((k) => <line key={k} opacity="0.5" stroke="#C8AE86" strokeWidth="6"
              x1="-52" x2="52" y1={top + 420 + k * 240} y2={top + 420 + k * 240} />)}
          </g>
        ))}
        <rect fill="#7A3E2E" height={portrait ? 250 : 150} width={W * 2 + 300} x={-W - 150} y={top} />
        {Array.from({length: portrait ? 12 : 20}, (_, i) => {
          const x = -W + i * ((W * 2) / (portrait ? 11 : 19));
          return <path d={`M${x} ${top + (portrait ? 250 : 150)} q34 44 68 0`} fill="none" key={i} stroke="#5E2E22" strokeWidth="10" />;
        })}
        <rect fill="#5E2E22" height="20" width={W * 2 + 300} x={-W - 150} y={top + (portrait ? 238 : 140)} />
        {/* hanging plants */}
        {(portrait ? [-330, 330] : [-680, -240, 680]).map((x, i) => {
          const sway = Math.sin(frame / 24 + i * 2.1) * 10;
          return (
            <g key={i} transform={`translate(${x} ${top + (portrait ? 258 : 160)})`}>
              <line stroke="#5E4630" strokeWidth="6" x1="0" x2={sway} y1="0" y2="92" />
              <g transform={`translate(${sway} 92)`}>
                <path d="M-52 0 L52 0 L36 62 L-36 62 Z" fill="#A85E42" />
                <rect fill="#8E4A34" height="17" width="112" x="-56" y="-8" />
                {[-44, -22, 0, 22, 44].map((fx, k) => (
                  <path d={`M${fx} -6 Q${fx * 1.5 + Math.sin(frame / 20 + k) * 8} 44 ${fx * 1.35} ${96 + (k % 3) * 30}`}
                    fill="none" key={k} stroke={k % 2 ? '#4E7A4A' : '#6E9A5E'} strokeLinecap="round" strokeWidth="10" />
                ))}
                {[-40, -12, 18, 42].map((fx, k) => <circle cx={fx} cy={-26 - (k % 2) * 18} fill="#5E8A52" key={k} r="24" />)}
              </g>
            </g>
          );
        })}
        {rain ? <Rain frame={frame} n={70} opacity={0.4} portrait={portrait} seed={5} /> : null}
        <Dust frame={frame} n={26} opacity={0.5} portrait={portrait} />
      </g>
    );
  };

/** Warm interior: plaster wall, window with curtains + light shaft, skirting,
 *  wooden floor, rug. windowMood: 'day' | 'rain' | 'night' | 'dawn'. */
const InteriorBg: React.FC<{frame: number; portrait?: boolean; windowMood?: 'day' | 'rain' | 'night' | 'dawn'; wall?: string}> =
  ({frame, portrait, windowMood = 'day', wall = '#E3CFA8'}) => {
    const W = HW(portrait); const top = TOP(portrait); const bot = BOT(portrait);
    const floorY = GY(portrait) + 30;
    const winX = portrait ? 0 : 520; const winY = portrait ? -560 : -300;
    const winW = portrait ? 640 : 600; const winH = portrait ? 720 : 620;
    const sky = windowMood === 'rain' ? '#7E94A8' : windowMood === 'night' ? '#24365E' : windowMood === 'dawn' ? '#F6C88A' : '#FBE3B8';
    return (
      <g>
        <rect fill={wall} height={floorY - top} width={W * 2 + 300} x={-W - 150} y={top} />
        <rect fill="#FFFFFF" height={(floorY - top) * 0.4} opacity="0.16" width={W * 2 + 300} x={-W - 150} y={top} />
        {Array.from({length: 26}, (_, i) => (
          <circle cx={-W + rnd(i * 3 + 31) * W * 2} cy={top + rnd(i * 7 + 4) * (floorY - top)}
            fill="#C8AE86" key={i} opacity="0.16" r={26 + rnd(i) * 60} />
        ))}
        {/* window */}
        <g transform={`translate(${winX} ${winY})`}>
          <rect fill="#5E3E20" height={winH + 36} rx="14" width={winW + 36} x={-(winW + 36) / 2} y={-18} />
          <rect fill={sky} height={winH} width={winW} x={-winW / 2} y="0" />
          {windowMood === 'day' || windowMood === 'dawn' ? (
            <g>
              <circle cx={winW * 0.26} cy={winH * 0.3} fill="#FFF6D8" opacity="0.9" r="62" />
              <circle cx={winW * 0.26} cy={winH * 0.3} fill="#FFE9B0" opacity="0.4" r="108" />
              <path d={`M${-winW / 2} ${winH} Q${-winW * 0.2} ${winH * 0.62} ${winW * 0.16} ${winH * 0.8} Q${winW * 0.36} ${winH * 0.66} ${winW / 2} ${winH * 0.84} L${winW / 2} ${winH} Z`} fill="#6E9A5E" opacity="0.85" />
            </g>
          ) : null}
          {windowMood === 'night' ? (
            <g>
              <circle cx={winW * 0.24} cy={winH * 0.26} fill="#F6EFD2" r="46" />
              {Array.from({length: 34}, (_, i) => (
                <circle cx={-winW / 2 + rnd(i * 3 + 7) * winW} cy={rnd(i * 7 + 2) * winH * 0.8} fill="#EAF2FF" key={i}
                  opacity={0.4 + 0.6 * Math.abs(Math.sin(frame / 21 + i))} r={2 + rnd(i) * 2.6} />
              ))}
            </g>
          ) : null}
          {windowMood === 'rain' ? (
            <g>
              <ellipse cx={-winW * 0.2} cy={winH * 0.2} fill="#5E7286" opacity="0.85" rx="190" ry="64" />
              <ellipse cx={winW * 0.24} cy={winH * 0.14} fill="#6E8296" opacity="0.85" rx="170" ry="56" />
              <path d={`M${-winW / 2} ${winH} Q0 ${winH * 0.7} ${winW / 2} ${winH * 0.82} L${winW / 2} ${winH} Z`} fill="#4E6E52" opacity="0.8" />
              {Array.from({length: 44}, (_, i) => {
                const x = -winW / 2 + rnd(i * 3 + 91) * winW;
                const y = (rnd(i * 7 + 3) * winH + frame * (2.2 + rnd(i) * 2.6)) % winH;
                return <g key={i}><line opacity="0.65" stroke="#DCEAF2" strokeLinecap="round" strokeWidth="4"
                  x1={x} x2={x} y1={y} y2={y + 34} /><circle cx={x} cy={y + 38} fill="#DCEAF2" opacity="0.7" r="4" /></g>;
              })}
            </g>
          ) : null}
          <line stroke="#5E3E20" strokeWidth="17" x1="0" x2="0" y1="0" y2={winH} />
          <line stroke="#5E3E20" strokeWidth="17" x1={-winW / 2} x2={winW / 2} y1={winH / 2} y2={winH / 2} />
          <rect fill="#FFFFFF" height={winH} opacity="0.1" width={winW * 0.3} x={-winW / 2} y="0" transform="skewX(-8)" />
          <g transform={`translate(0 -34)`}><Curtains frame={frame} h={winH + 60} w={winW + 60} /></g>
          <rect fill="#6E4A2E" height="26" rx="8" width={winW + 90} x={-(winW + 90) / 2} y={winH + 16} />
          {/* plant on sill */}
          <g transform={`translate(${-winW / 2 + 86} ${winH + 16})`}>
            <path d="M-40 0 L40 0 L28 -52 L-28 -52 Z" fill="#A85E42" />
            {[-30, -10, 12, 32].map((fx, k) => (
              <path d={`M0 -50 Q${fx} -104 ${fx * 1.5 + Math.sin(frame / 22 + k) * 7} -138`} fill="none" key={k}
                stroke={k % 2 ? '#4E7A4A' : '#6E9A5E'} strokeLinecap="round" strokeWidth="11" />
            ))}
          </g>
        </g>
        {/* light shaft + dust */}
        {windowMood !== 'night' ? (
          <polygon fill="#FFE9B8" opacity={windowMood === 'rain' ? 0.1 : 0.2}
            points={`${winX - winW / 2},${winY + winH} ${winX + winW / 2},${winY + winH} ${winX + winW * 0.1},${floorY + 90} ${winX - winW * 1.05},${floorY + 90}`} />
        ) : null}
        {/* skirting + floor + rug */}
        <rect fill="#8A6E4E" height="34" width={W * 2 + 300} x={-W - 150} y={floorY - 34} />
        <rect fill="#9A6E46" height={bot - floorY} width={W * 2 + 300} x={-W - 150} y={floorY} />
        {Array.from({length: portrait ? 8 : 13}, (_, i) => {
          const x = -W + i * ((W * 2) / (portrait ? 7 : 12));
          return <line key={i} opacity="0.45" stroke="#75502E" strokeWidth="6" x1={x} x2={x + (x > 0 ? 150 : -150)} y1={floorY} y2={bot} />;
        })}
        {[0.34, 0.68].map((f, i) => (
          <line key={i} opacity="0.4" stroke="#75502E" strokeWidth="6" x1={-W - 150} x2={W + 150}
            y1={floorY + (bot - floorY) * f} y2={floorY + (bot - floorY) * f} />
        ))}
        <ellipse cx={portrait ? 0 : -120} cy={floorY + (portrait ? 210 : 120)} fill="#8E3E34" opacity="0.92"
          rx={portrait ? 500 : 640} ry={portrait ? 120 : 92} />
        <ellipse cx={portrait ? 0 : -120} cy={floorY + (portrait ? 210 : 120)} fill="none" opacity="0.7"
          rx={portrait ? 440 : 570} ry={portrait ? 96 : 72} stroke="#D8B25C" strokeWidth="7" />
        <ellipse cx={portrait ? 0 : -120} cy={floorY + (portrait ? 210 : 120)} fill="none" opacity="0.55"
          rx={portrait ? 350 : 470} ry={portrait ? 68 : 50} stroke="#E8C86E" strokeWidth="5" />
        <Dust frame={frame} portrait={portrait} />
      </g>
    );
  };

/** Kitchen: tiled wall, shelves with jars, stove counter, hanging utensils,
 *  rain window. Counter top ≈ GY-215. */
const KitchenBg: React.FC<{frame: number; portrait?: boolean; rain?: boolean}> = ({frame, portrait, rain}) => {
  const W = HW(portrait); const top = TOP(portrait); const bot = BOT(portrait);
  const floorY = GY(portrait) + 30; const counterY = GY(portrait) - 208;
  const jars: [number, string, string][] = [[-0.78, '#C87E3A', 'চাল'], [-0.6, '#B04A3E', 'ডাল'], [-0.42, '#E8C86E', 'হলুদ'],
    [0.42, '#7E9E8A', 'চা'], [0.6, '#F2E8D8', 'চিনি'], [0.78, '#9E6E4A', 'মশলা']];
  return (
    <g>
      <rect fill="#E8DCC2" height={floorY - top} width={W * 2 + 300} x={-W - 150} y={top} />
      {/* tiles */}
      {Array.from({length: 9}, (_, r) => (
        <g key={r}>
          {Array.from({length: portrait ? 8 : 13}, (_, c) => {
            const tw = (W * 2 + 300) / (portrait ? 8 : 13);
            return <rect fill={(r + c) % 2 ? '#DCE4D2' : '#CBD8BC'} height="86" key={c} opacity="0.85"
              stroke="#A8B894" strokeWidth="3" width={tw - 6} x={-W - 150 + c * tw + 3} y={counterY - 86 * (r + 1)} />;
          })}
        </g>
      ))}
      <rect fill="#F2E6CC" height={counterY - 774 - top} opacity="0.9" width={W * 2 + 300} x={-W - 150} y={top} />
      {/* shelves + jars */}
      {[0, 1].map((row) => {
        const y = (portrait ? -760 : -470) + row * 190;
        return (
          <g key={row}>
            <rect fill="#7A522C" height="22" rx="8" width={W * 2 - 120} x={-W + 60} y={y} />
            <path d={`M${-W + 130} ${y + 22} l26 44 M${W - 130} ${y + 22} l-26 44`} stroke="#5E3E20" strokeWidth="13" />
            {jars.map(([fx, col], i) => {
              if ((i + row) % 2 === 1 && row === 1) return null;
              const x = fx * W + (row ? 60 : 0); const h = 96 + rnd(i * 7 + row) * 40;
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <rect fill="rgba(240,246,240,0.55)" height={h} rx="16" stroke="#9AA88E" strokeWidth="4" width="92" x="-46" y={-h} />
                  <rect fill={col} height={h * 0.68} rx="12" width="80" x="-40" y={-h * 0.68 - 4} />
                  <rect fill="#8A5F36" height="20" rx="8" width="100" x="-50" y={-h - 16} />
                  <rect fill="#FFFFFF" height={h * 0.6} opacity="0.3" width="17" x="-34" y={-h + 12} />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* hanging utensils */}
      {(portrait ? [-430, -330, 430] : [-880, -760, 820, 930]).map((x, i) => {
        const sway = Math.sin(frame / 21 + i * 1.7) * 6;
        return (
          <g key={i} transform={`translate(${x} ${portrait ? -330 : -250}) rotate(${sway} 0 0)`}>
            <line stroke="#6E6E6E" strokeWidth="7" x1="0" x2="0" y1="0" y2="86" />
            {i % 2 ? <ellipse cx="0" cy="126" fill="#B9C2C9" rx="42" ry="40" stroke="#7E8A92" strokeWidth="5" />
              : <path d="M-46 92 Q0 168 46 92 Z" fill="#A9B4BC" stroke="#7E8A92" strokeWidth="5" />}
          </g>
        );
      })}
      {/* counter + cabinets */}
      <rect fill="#5E4630" height={floorY - counterY} width={W * 2 + 300} x={-W - 150} y={counterY} />
      {Array.from({length: portrait ? 4 : 6}, (_, i) => {
        const cw = (W * 2) / (portrait ? 4 : 6); const x = -W + i * cw;
        return (
          <g key={i}>
            <rect fill="#6E5438" height={floorY - counterY - 46} rx="12" stroke="#4A341E" strokeWidth="5"
              width={cw - 30} x={x + 15} y={counterY + 30} />
            <rect fill="none" height={floorY - counterY - 110} opacity="0.6" rx="10" stroke="#8A6E4A" strokeWidth="5"
              width={cw - 86} x={x + 43} y={counterY + 58} />
            <circle cx={x + cw - 58} cy={counterY + 84} fill="#D8B25C" r="10" />
          </g>
        );
      })}
      <rect fill="#8E7A62" height="34" width={W * 2 + 300} x={-W - 150} y={counterY - 16} />
      <rect fill="#B8A888" height="13" width={W * 2 + 300} x={-W - 150} y={counterY - 16} />
      {/* floor */}
      <rect fill="#A8886A" height={bot - floorY} width={W * 2 + 300} x={-W - 150} y={floorY} />
      {Array.from({length: 5}, (_, i) => (
        <line key={i} opacity="0.45" stroke="#7A5E42" strokeWidth="6" x1={-W - 150} x2={W + 150}
          y1={floorY + 40 + i * ((bot - floorY) / 4)} y2={floorY + 40 + i * ((bot - floorY) / 4)} />
      ))}
      {rain ? <Rain frame={frame} n={36} opacity={0.22} portrait={portrait} seed={9} /> : null}
      <Dust frame={frame} n={22} opacity={0.45} portrait={portrait} />
    </g>
  );
};

/** Gas stove with flame, origin at counter top centre. */
const Stove: React.FC<{frame: number; s?: number; flame?: number}> = ({frame, s = 1, flame = 1}) => (
  <g transform={`scale(${s})`}>
    <rect fill="#3E4650" height="58" rx="14" width="330" x="-165" y="-58" />
    <rect fill="#565F6A" height="16" rx="8" width="330" x="-165" y="-58" />
    <ellipse cx="0" cy="-58" fill="#22282E" rx="104" ry="20" />
    {flame > 0 ? Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const fx = Math.cos(a) * 72; const fy = -60 + Math.sin(a) * 12;
      const fh = (30 + Math.sin(frame / 3.2 + i * 2.4) * 9) * flame;
      return <path d={`M${fx - 11} ${fy} Q${fx} ${fy - fh} ${fx + 11} ${fy} Q${fx} ${fy - fh * 0.4} ${fx - 11} ${fy} Z`}
        fill={i % 2 ? '#4E9EE8' : '#7EC4F2'} key={i} opacity="0.92" />;
    }) : null}
    {[-118, 118].map((x, i) => <circle cx={x} cy="-28" fill="#22282E" key={i} r="17" stroke="#8A949E" strokeWidth="5" />)}
    <path d="M-140 -58 L140 -58 M-96 -84 L96 -84" stroke="#22282E" strokeLinecap="round" strokeWidth="13" />
  </g>
);

/** Exterior: house in cloudy rain, warm windows, wet path, trees bending. */
const ExteriorRainBg: React.FC<{frame: number; portrait?: boolean}> = ({frame, portrait}) => {
  const W = HW(portrait); const top = TOP(portrait); const bot = BOT(portrait);
  const groundY = GY(portrait) + 60;
  const hx = portrait ? 0 : -240; const hw = portrait ? 760 : 880; const hh = portrait ? 620 : 540;
  return (
    <g>
      <rect fill="#5E7286" height={groundY - top} width={W * 2 + 300} x={-W - 150} y={top} />
      <rect fill="#7E94A8" height={(groundY - top) * 0.5} opacity="0.7" width={W * 2 + 300} x={-W - 150} y={top} />
      {[[-0.66, -0.9, 300], [-0.1, -1, 380], [0.55, -0.88, 320]].map(([fx, fy, r], i) => (
        <g key={i} transform={`translate(${fx * W + Math.sin(frame / 38 + i * 2) * 26} ${(portrait ? -900 : -520) + fy * -60})`}>
          {[[-r * 0.55, 26, r * 0.52], [0, -30, r * 0.66], [r * 0.55, 22, r * 0.5]].map(([cx, cy, rr], k) => (
            <circle cx={cx} cy={cy} fill={k === 1 ? '#46586A' : '#54687C'} key={k} opacity="0.97" r={rr} />
          ))}
          <ellipse cx="0" cy={r * 0.42} fill="#3E4E60" opacity="0.9" rx={r * 0.95} ry={r * 0.2} />
        </g>
      ))}
      {/* house */}
      <g transform={`translate(${hx} ${groundY})`}>
        <rect fill="#C8B294" height={hh} width={hw} x={-hw / 2} y={-hh} />
        <rect fill="#B8A07E" height={hh} opacity="0.5" width={hw * 0.34} x={hw / 2 - hw * 0.34} y={-hh} />
        {Array.from({length: 7}, (_, i) => (
          <line key={i} opacity="0.4" stroke="#9A8464" strokeWidth="5" x1={-hw / 2} x2={hw / 2}
            y1={-hh + 70 + i * (hh / 7)} y2={-hh + 70 + i * (hh / 7)} />
        ))}
        <polygon fill="#6E3E2E" points={`${-hw / 2 - 90},${-hh} 0,${-hh - 240} ${hw / 2 + 90},${-hh}`} />
        <polygon fill="#8A5040" points={`${-hw / 2 - 90},${-hh} 0,${-hh - 240} 0,${-hh}`} />
        {Array.from({length: 6}, (_, i) => (
          <line key={i} opacity="0.55" stroke="#4E2A1E" strokeWidth="7"
            x1={-hw / 2 - 40 + i * 60} x2={-70 + i * 26} y1={-hh - 14 - i * 34} y2={-hh - 196 + i * 6} />
        ))}
        <rect fill="#4A3220" height="300" rx="12" width="150" x="-75" y="-300" />
        <rect fill="none" height="250" opacity="0.6" rx="10" stroke="#6E4A2E" strokeWidth="7" width="104" x="-52" y="-276" />
        <circle cx="48" cy="-150" fill="#D8B25C" r="11" />
        {[-hw / 2 + 90, hw / 2 - 250].map((x, i) => (
          <g key={i}>
            <rect fill="#FFD88A" height="190" rx="10" stroke="#4A3220" strokeWidth="11" width="160" x={x} y={-hh + 110} />
            <line stroke="#4A3220" strokeWidth="9" x1={x + 80} x2={x + 80} y1={-hh + 110} y2={-hh + 300} />
            <line stroke="#4A3220" strokeWidth="9" x1={x} x2={x + 160} y1={-hh + 205} y2={-hh + 205} />
            <ellipse cx={x + 80} cy={-hh + 205} fill="#FFE9A8" opacity="0.35" rx="150" ry="130" />
            {/* silhouette inside window */}
            <circle cx={x + 80} cy={-hh + 240} fill="#7A4A26" opacity="0.75" r="34" />
            <path d={`M${x + 34} ${-hh + 300} Q${x + 80} ${-hh + 252} ${x + 126} ${-hh + 300} Z`} fill="#7A4A26" opacity="0.75" />
          </g>
        ))}
        {/* veranda strip */}
        <rect fill="#8A5F36" height="22" width={hw + 60} x={-hw / 2 - 30} y="-356" />
        {[-hw / 2 + 40, -140, 140, hw / 2 - 40].map((x, i) => (
          <rect fill="#E8D8BE" height="356" width="34" x={x - 17} y="-356" key={i} />
        ))}
        <rect fill="#6E4A2E" height="26" width={hw + 80} x={-hw / 2 - 40} y="-26" />
      </g>
      {/* bending trees */}
      {[-1, 1].map((side, i) => {
        const bend = Math.sin(frame / 17 + i * 2) * 16;
        return (
          <g key={i} transform={`translate(${side * (W - (portrait ? 90 : 170))} ${groundY})`}>
            <path d={`M-24 0 Q${-14 + bend * 0.4} -300 ${bend} -520 L${44 + bend} -520 Q${34 + bend * 0.4} -300 30 0 Z`} fill="#3E3226" />
            {[[-120, -600, 150], [30, -690, 180], [150, -590, 140]].map(([cx, cy, r], k) => (
              <circle cx={cx + bend * (1.4 + k * 0.3)} cy={cy} fill={k % 2 ? '#33523E' : '#3E6248'} key={k} opacity="0.96" r={r} />
            ))}
          </g>
        );
      })}
      {/* wet ground, path, puddles */}
      <rect fill="#4E6252" height={bot - groundY} width={W * 2 + 300} x={-W - 150} y={groundY} />
      <polygon fill="#8A7A62" points={`${hx - 110},${groundY} ${hx + 110},${groundY} ${hx + 260},${bot} ${hx - 260},${bot}`} />
      {[[-0.6, 90, 210], [0.15, 150, 300], [0.68, 80, 190], [-0.2, 250, 260]].map(([fx, dy, rx], i) => (
        <g key={i}>
          <ellipse cx={fx * W} cy={groundY + dy} fill="#9AB8CC" opacity="0.5" rx={rx} ry="30" />
          {[0, 1, 2].map((k) => {
            const ph = ((frame * 0.03 + k * 0.33 + i * 0.2) % 1);
            return <ellipse cx={fx * W + (k - 1) * rx * 0.4} cy={groundY + dy} fill="none" key={k}
              opacity={(1 - ph) * 0.7} rx={14 + ph * 52} ry={4 + ph * 13} stroke="#DCEAF2" strokeWidth="3.4" />;
          })}
        </g>
      ))}
      <Rain frame={frame} n={portrait ? 100 : 130} opacity={0.62} portrait={portrait} />
    </g>
  );
};

/** Hospital room: pale wall, window blinds, bed zone, monitor + IV stand drawn
 *  in scene; here backdrop + floor. */
const HospitalBg: React.FC<{frame: number; portrait?: boolean}> = ({frame, portrait}) => {
  const W = HW(portrait); const top = TOP(portrait); const bot = BOT(portrait);
  const floorY = GY(portrait) + 30;
  return (
    <g>
      <rect fill="#DCE6E2" height={floorY - top} width={W * 2 + 300} x={-W - 150} y={top} />
      <rect fill="#BFD4CC" height={(floorY - top) * 0.34} width={W * 2 + 300} x={-W - 150} y={floorY - (floorY - top) * 0.34} />
      <rect fill="#8AA89E" height="16" width={W * 2 + 300} x={-W - 150} y={floorY - (floorY - top) * 0.34 - 16} />
      {/* window with blinds, grey daylight */}
      <g transform={`translate(${portrait ? 0 : 560} ${portrait ? -720 : -430})`}>
        <rect fill="#7E9490" height="560" rx="12" width="560" x="-280" y="0" />
        <rect fill="#C4D4DC" height="528" width="528" x="-264" y="16" />
        {Array.from({length: 13}, (_, i) => (
          <rect fill="#E8F0EE" height="26" key={i} opacity={0.92} width="528" x="-264" y={24 + i * 40 + Math.sin(frame / 40 + i) * 1.6} />
        ))}
        <rect fill="#FFFFFF" height="528" opacity="0.14" width="150" x="-264" y="16" />
      </g>
      {/* wall clock + chart + cross sign */}
      <g transform={`translate(${portrait ? -380 : -760} ${portrait ? -700 : -420})`}>
        <rect fill="#FFFFFF" height="300" rx="14" stroke="#9AB4AC" strokeWidth="6" width="230" x="-115" y="-150" />
        <rect fill="#B04A3E" height="54" width="230" x="-115" y="-150" />
        {Array.from({length: 6}, (_, i) => (
          <rect fill="#B9CBC4" height="15" key={i} rx="7" width={170 - (i % 3) * 36} x="-88" y={-66 + i * 38} />
        ))}
      </g>
      <g transform={`translate(${portrait ? 400 : -420} ${portrait ? -240 : -470})`}>
        <circle cx="0" cy="0" fill="#FFFFFF" r="64" stroke="#7E9490" strokeWidth="9" />
        <path d="M-12 -36 L12 -36 L12 -12 L36 -12 L36 12 L12 12 L12 36 L-12 36 L-12 12 L-36 12 L-36 -12 L-12 -12 Z" fill="#C83E3E" />
      </g>
      {/* floor */}
      <rect fill="#A9BDB4" height={bot - floorY} width={W * 2 + 300} x={-W - 150} y={floorY} />
      {Array.from({length: portrait ? 7 : 11}, (_, i) => {
        const x = -W + i * ((W * 2) / (portrait ? 6 : 10));
        return <line key={i} opacity="0.5" stroke="#8AA89E" strokeWidth="5" x1={x} x2={x + (x > 0 ? 140 : -140)} y1={floorY} y2={bot} />;
      })}
      <ellipse cx="0" cy={floorY + 90} fill="#FFFFFF" opacity="0.16" rx={W * 0.8} ry="90" />
      <Dust frame={frame} n={16} opacity={0.3} portrait={portrait} />
    </g>
  );
};

/* ============================ SCENES ============================ */
/* Each scene: local progress p (0..1 over its sentence), split-shot halfway
 * via shotT(). Portrait recomposes: character centred, props stacked. */

/* clock430 — interior, pendulum clock hands sweep to 4:30, he looks up. */
const SceneClock: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const sweep = easeIO(Math.min(1, p * 1.7));
  const hour = 4.12 + sweep * 0.38; const min = 22 + sweep * 8;
  const chime = p > 0.58 ? Math.sin((p - 0.58) * 40) * Math.max(0, 1 - (p - 0.58) * 3) : 0;
  return (
    <Shell backdrop={<InteriorBg frame={frame} portrait={portrait} windowMood="day" />}
      bg="linear-gradient(180deg,#E8D4AE,#D8BE92 58%,#9A6E46)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 0 : -330, portrait ? -420 : -240, 0.2)}>
          <g transform={`translate(${portrait ? 0 : -430} ${portrait ? -430 : -250}) rotate(${chime * 1.6})`}>
            <WallClock font={font} frame={frame} hour={hour} min={min} pendulum s={portrait ? 1.28 : 1.34} />
          </g>
          <g transform={`translate(${portrait ? -360 : -800} ${portrait ? 60 : -60}) scale(0.82)`}>
            <PhotoFrame frame={frame} />
          </g>
          {/* calendar page */}
          <g transform={`translate(${portrait ? 380 : 120} ${portrait ? -120 : -380}) rotate(2)`}>
            <rect fill="#FBF3DE" height="240" rx="12" stroke="#C8AE86" strokeWidth="5" width="200" x="-100" y="-120" />
            <rect fill="#B04A3E" height="58" width="200" x="-100" y="-120" />
            <text fill="#FFFFFF" fontFamily={font} fontSize="38" textAnchor="middle" x="0" y="-78">আজ</text>
            <text fill="#4A3220" fontFamily={font} fontSize="96" fontWeight="bold" textAnchor="middle" x="0" y="42">৪:৩০</text>
            <text fill="#8A6E4A" fontFamily={font} fontSize="34" textAnchor="middle" x="0" y="94">বিকেলের চা</text>
          </g>
          <g transform={`translate(${portrait ? 90 : -60} ${GY(portrait)}) scale(${portrait ? 1.06 : 1.02})`}>
            <Elder frame={frame} pose="stand" smile={0.35} />
          </g>
          {/* armchair he rises from */}
          <g transform={`translate(${portrait ? -330 : -560} ${GY(portrait)}) scale(0.94)`}><Chair /></g>
          <Pill color="#d4af37" font={font} fontSize={50} opacity={easeIO((p - 0.52) * 3.4)}
            text="বিকেল সাড়ে চারটে" x={portrait ? 0 : -330} y={portrait ? 250 : 300} />
          {[0, 1, 2].map((i) => {
            const ph = ((frame / 34 + i / 3) % 1);
            return <circle cx={portrait ? 0 : -430} cy={portrait ? -430 : -250} fill="none" key={i}
              opacity={p > 0.58 ? (1 - ph) * 0.5 : 0} r={230 + ph * 190} stroke="#D8B25C" strokeWidth="7" />;
          })}
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* kitchenTea — he pours from kettle into two cups on a tray. */
const SceneKitchenTea: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const counterY = GY(portrait) - 208;
  const pour = easeIO((p - 0.22) * 2.6) * (1 - easeIO((p - 0.82) * 5));
  const tilt = -34 * pour;
  const kx = portrait ? 210 : 330; const ky = counterY - 128 - pour * 66;
  return (
    <Shell backdrop={<KitchenBg frame={frame} portrait={portrait} />}
      bg="linear-gradient(180deg,#F2E6CC,#E0CDA4 60%,#A8886A)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 60 : 220, counterY - 120, 0.18)}>
          <g transform={`translate(${portrait ? -330 : -620} ${counterY})`}><Stove flame={0.9} frame={frame} s={0.94} /></g>
          <g transform={`translate(${portrait ? -330 : -620} ${counterY - 92})`}>
            <path d="M-96 0 Q-104 -86 -58 -112 L58 -112 Q104 -86 96 0 Z" fill="#9AA6AE" />
            <path d="M-96 0 Q-104 -86 -58 -112 L-16 -112 Q-48 -66 -44 0 Z" fill="#E8EEF2" opacity="0.7" />
            <ellipse cx="0" cy="-112" fill="#7E8A92" rx="60" ry="15" />
            <circle cx="0" cy="-128" fill="#3A2E22" r="13" />
            <path d="M-98 -74 Q-140 -60 -134 -24 M98 -74 Q140 -60 134 -24" fill="none" stroke="#5E6A72" strokeLinecap="round" strokeWidth="13" />
            <g transform="translate(0 -122)"><Steam frame={frame} strength={0.9} /></g>
          </g>
          {/* tray + two cups */}
          <g transform={`translate(${portrait ? 150 : 470} ${counterY})`}>
            <ellipse cx="0" cy="-4" fill="#8A5F36" rx="300" ry="34" />
            <ellipse cx="0" cy="-12" fill="#B8874E" rx="300" ry="34" />
            <ellipse cx="0" cy="-14" fill="#D8AE72" rx="262" ry="27" />
            <g transform="translate(-138 -16)"><TeaCup frame={frame} steam={0.35 + pour * 0.65} /></g>
            <g transform="translate(132 -16)"><TeaCup color="#F2E2D8" frame={frame} steam={0.3 + pour * 0.7} /></g>
            {/* biscuits plate */}
            <g transform="translate(6 -10)">
              <ellipse cx="0" cy="0" fill="#FBF3DE" rx="86" ry="17" />
              {[-38, 0, 38].map((fx, i) => (
                <g key={i} transform={`translate(${fx} ${-16 - (i === 1 ? 12 : 0)}) rotate(${i * 22 - 18})`}>
                  <rect fill="#D8A85E" height="46" rx="12" stroke="#A87838" strokeWidth="4" width="64" x="-32" y="-23" />
                  {[-16, 0, 16].map((dx, k) => <circle cx={dx} cy={k % 2 ? 8 : -8} fill="#A87838" key={k} r="4.6" />)}
                </g>
              ))}
            </g>
          </g>
          <g transform={`translate(${portrait ? -90 : -150} ${GY(portrait)}) scale(${portrait ? 1.05 : 1.02})`}>
            <Elder frame={frame} pose="pour" smile={0.4} />
          </g>
          <g transform={`translate(${kx} ${ky})`}>
            <Kettle frame={frame} pouring={pour > 0.45} s={1.02} tilt={tilt} />
          </g>
          <Pill color="#d4af37" font={font} fontSize={48} opacity={easeIO((p - 0.4) * 3)}
            text="দুই কাপ চা" x={portrait ? 0 : 300} y={portrait ? -300 : -430} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* sugarCups — close-up: one spoon in his cup, two in hers. */
const SceneSugar: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const spoon1 = easeIO(p * 2.2); const spoon2 = easeIO((p - 0.48) * 2.4);
  const dip = (k: number) => Math.sin(Math.min(1, k) * Math.PI) * 46;
  const cupY = portrait ? 190 : 210;
  const spoon = (x: number, k: number, label: string, col: string) => (
    <g>
      <g transform={`translate(${x + 150 - k * 60} ${cupY - 300 + dip(k)}) rotate(${-38 + k * 20})`}>
        <rect fill="#B9C2C9" height="230" rx="11" width="22" x="-11" y="-230" />
        <ellipse cx="0" cy="16" fill="#D8DEE2" rx="44" ry="30" stroke="#8A949E" strokeWidth="4" />
        <ellipse cx="0" cy="8" fill="#FFFFFF" opacity={1 - k * 0.85} rx="36" ry="20" />
        {k > 0.55 && k < 0.95 ? [0, 1, 2, 3].map((i) => (
          <circle cx={-14 + i * 9} cy={44 + ((frame * 3 + i * 17) % 60)} fill="#FFFFFF" key={i} opacity="0.9" r="4.6" />
        )) : null}
      </g>
      <Pill color={col} font={font} fontSize={46} opacity={easeIO((k - 0.25) * 3)} text={label}
        x={x} y={cupY + 190} />
    </g>
  );
  return (
    <Shell backdrop={<KitchenBg frame={frame} portrait={portrait} />}
      bg="linear-gradient(180deg,#F2E6CC,#E0CDA4 60%,#A8886A)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 230 : 380, cupY - 160, 0.16)}>
          {/* big counter surface */}
          <rect fill="#8E7A62" height={BOT(portrait) - cupY - 40} width={HW(portrait) * 2 + 300}
            x={-HW(portrait) - 150} y={cupY + 40} />
          <rect fill="#B8A888" height="20" width={HW(portrait) * 2 + 300} x={-HW(portrait) - 150} y={cupY + 40} />
          <ellipse cx="0" cy={cupY + 74} fill="#FFD88A" opacity="0.2" rx={HW(portrait) * 0.8} ry="80" />
          <g transform={`translate(${portrait ? -250 : -400} ${cupY}) scale(1.85)`}>
            <TeaCup frame={frame} steam={0.95} />
          </g>
          <g transform={`translate(${portrait ? 250 : 400} ${cupY}) scale(1.85)`}>
            <TeaCup color="#F2E2D8" frame={frame} steam={0.95} />
          </g>
          {/* sugar bowl centre */}
          <g transform={`translate(0 ${cupY + 6}) scale(1.25)`}>
            <ellipse cx="0" cy="14" fill="#2A1608" opacity="0.28" rx="96" ry="15" />
            <path d="M-84 -58 L84 -58 Q78 8 34 14 L-34 14 Q-78 8 -84 -58 Z" fill="#7E9E8A" stroke="#4E6E5A" strokeWidth="4" />
            <ellipse cx="0" cy="-58" fill="#FFFFFF" rx="84" ry="19" />
            <path d="M-60 -60 Q0 -92 60 -60 Q0 -48 -60 -60 Z" fill="#FFFFFF" />
            {[-36, -8, 22, 44].map((fx, i) => <circle cx={fx} cy={-66 - (i % 2) * 8} fill="#E8E2D2" key={i} r="7" />)}
            <path d="M-84 -34 L84 -34" opacity="0.7" stroke="#D8B25C" strokeWidth="7" />
          </g>
          {spoon(portrait ? -250 : -400, spoon1, 'নিজেরটা — চিনি কম', '#7EC4A8')}
          {spoon(portrait ? 250 : 400, spoon2, 'ওরটা — একটু বেশি', '#F2A8B8')}
          {/* his hand steadying saucer edge */}
          <g transform={`translate(${portrait ? -470 : -700} ${cupY + 30}) scale(1.5)`}>
            <ellipse cx="0" cy="0" fill="#B97F52" rx="34" ry="26" />
            {[-22, -7, 8, 23].map((fx, i) => (
              <path d={`M${fx} -14 Q${fx + 16} -30 ${fx + 34} -24`} fill="none" key={i} stroke="#B97F52" strokeLinecap="round" strokeWidth="15" />
            ))}
          </g>
          <Pill color="#d4af37" font={font} fontSize={50} opacity={easeIO((p - 0.15) * 3)}
            text="চিনির হিসাবটা আজও মনে আছে" x={0} y={portrait ? -470 : -420} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* habit40 — calendar years flip; young couple at table fades to elderly alone. */
const SceneHabit: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const years = ['১৯৮৫', '১৯৯৫', '২০০৫', '২০১৫', '২০২৫'];
  const yi = Math.min(years.length - 1, Math.floor(p * years.length * 1.12));
  const age = easeIO((p - 0.35) * 1.7); // young -> old crossfade
  const flip = (p * years.length * 1.12) % 1;
  return (
    <Shell backdrop={<InteriorBg frame={frame} portrait={portrait} windowMood="day" />}
      bg="linear-gradient(180deg,#E8D4AE,#D8BE92 58%,#9A6E46)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, 0, portrait ? -140 : -80, 0.15)}>
          {/* big flipping calendar */}
          <g transform={`translate(${portrait ? 0 : -560} ${portrait ? -600 : -300})`}>
            <rect fill="#2A1608" height="360" opacity="0.28" rx="16" width="420" x="-202" y="-168" />
            <rect fill="#FBF3DE" height="360" rx="16" stroke="#C8AE86" strokeWidth="6" width="420" x="-210" y="-180" />
            <rect fill="#B04A3E" height="84" width="420" x="-210" y="-180" />
            <text fill="#FFFFFF" fontFamily={font} fontSize="50" textAnchor="middle" x="0" y="-122">ক্যালেন্ডার</text>
            <g transform={`scale(1 ${1 - Math.sin(Math.min(1, flip) * Math.PI) * 0.72})`}>
              <text fill="#4A3220" fontFamily={font} fontSize="138" fontWeight="bold" textAnchor="middle" x="0" y="66">{years[yi]}</text>
            </g>
            <text fill="#8A6E4A" fontFamily={font} fontSize="42" textAnchor="middle" x="0" y="140">প্রতিদিন · সাড়ে চারটে</text>
            {[-150, 150].map((x, i) => <circle cx={x} cy="-196" fill="#8A949E" key={i} r="16" />)}
          </g>
          {/* table with two cups, couple both sides */}
          <g transform={`translate(${portrait ? 0 : 300} ${GY(portrait)})`}>
            <g transform="translate(-330 0) scale(0.96)"><Chair /></g>
            <g transform="translate(330 0) scale(0.96)"><Chair cushion="#1E6E6A" flip /></g>
            <g opacity={1 - age}>
              <g transform="translate(-330 0) scale(0.96)"><Elder frame={frame} pose="sitCup" smile={0.85} young /></g>
              <g transform="translate(330 0) scale(0.94)"><Wife flip frame={frame} pose="sit" /></g>
            </g>
            <g opacity={age}>
              <g transform="translate(-330 0) scale(0.96)"><Elder frame={frame} pose="sitCup" smile={0.3} tear={age * 0.5} /></g>
            </g>
            <SideTable s={1.06} />
            <g transform="translate(-92 -238) scale(0.92)"><TeaCup frame={frame} steam={0.9} /></g>
            <g transform="translate(92 -238) scale(0.92)"><TeaCup color="#F2E2D8" frame={frame} steam={0.9 * (1 - age * 0.75)} /></g>
          </g>
          <g opacity={easeIO((p - 0.55) * 3)} transform={`translate(${portrait ? 0 : -560} ${portrait ? 260 : 250})`}>
            <rect fill="rgba(44,26,14,0.92)" height="196" rx="42" stroke="#d4af37" strokeWidth="6" width="560" x="-280" y="-98" />
            <text fill="#F6C94E" fontFamily={font} fontSize="104" fontWeight="bold" textAnchor="middle" x="0" y="22">৪০ বছর</text>
            <text fill="#FFF6E8" fontFamily={font} fontSize="44" textAnchor="middle" x="0" y="78">একই অভ্যাস, প্রতিদিন</text>
          </g>
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/** Shared veranda two-chairs composition (verandaTwoCups / emptyChair / tomorrow). */
const VerandaTable: React.FC<{frame: number; portrait?: boolean; ghostWife?: number; steamHis?: number;
  steamHers?: number; tear?: number; smile?: number; pose?: ElderPose}> =
  ({frame, portrait, ghostWife = 0, steamHis = 0.95, steamHers = 0.9, tear = 0, smile = 0.3, pose = 'sitCup'}) => {
    const spread = portrait ? 300 : 400;
    return (
      <g transform={`translate(0 ${GY(portrait)})`}>
        <g transform={`translate(${-spread} 0)`}><Chair /></g>
        <g transform={`translate(${spread} 0)`}><Chair cushion="#1E6E6A" flip /></g>
        {ghostWife > 0.02 ? (
          <g opacity={ghostWife} transform={`translate(${spread} 0) scale(0.97)`}>
            <Wife flip frame={frame} ghost={0.75} pose="sit" />
          </g>
        ) : null}
        <g transform={`translate(${-spread} 0)`}>
          <Elder frame={frame} pose={pose} smile={smile} tear={tear} />
        </g>
        <SideTable s={portrait ? 1.0 : 1.12} />
        <g transform={`translate(${-96} -240) scale(0.95)`}><TeaCup frame={frame} steam={steamHis} /></g>
        <g transform={`translate(${96} -240) scale(0.95)`}>
          <TeaCup cold={steamHers < 0.12} color="#F2E2D8" frame={frame} steam={steamHers} />
        </g>
        {/* newspaper + spectacles case on table */}
        <g transform="translate(0 -226) rotate(-4)">
          <rect fill="#F2EAD6" height="66" rx="6" stroke="#C8B48E" strokeWidth="3" width="150" x="-75" y="-33" />
          {[0, 1, 2].map((i) => <rect fill="#9A8A6E" height="8" key={i} width={118 - i * 22} x="-58" y={-18 + i * 17} />)}
        </g>
      </g>
    );
  };

/* verandaTwoCups — golden hour, both cups steaming, he sits. */
const SceneVeranda: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => (
  <Shell backdrop={<VerandaBg frame={frame} mood={0.82} portrait={portrait} />}
    bg="linear-gradient(180deg,#F6B87E,#E88A5E 55%,#B87E5E)" opacity={opacity} portrait={portrait}>
    <Layer blur z={0}><Svg>
      <g transform={shotT(p, portrait ? -120 : -240, GY(portrait) - 260, 0.16)}>
        <VerandaTable frame={frame} portrait={portrait} smile={0.38} />
        <Pill color="#d4af37" font={font} fontSize={48} opacity={easeIO((p - 0.3) * 3)}
          text="বারান্দা · দুই কাপ চা" x={portrait ? 0 : -420} y={portrait ? -560 : -430} />
      </g>
    </Svg></Layer>
  </Shell>
);

/* emptyChair — push toward the empty chair; her memory fades in, then out. */
const SceneEmptyChair: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const ghost = Math.sin(clamp01(p) * Math.PI) * 0.85;
  const spread = portrait ? 300 : 400;
  return (
    <Shell backdrop={<VerandaBg frame={frame} mood={0.94} portrait={portrait} />}
      bg="linear-gradient(180deg,#E8A06E,#D87E56 55%,#A86E52)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, spread, GY(portrait) - 280, 0.3)}>
          <VerandaTable frame={frame} ghostWife={ghost} portrait={portrait} pose="look"
            smile={0.18} steamHers={0.55 * (1 - p * 0.7)} tear={0.45} />
          {/* soft halo over empty chair as memory peaks */}
          <ellipse cx={spread} cy={GY(portrait) - 300} fill="#FFE9C8" opacity={ghost * 0.28} rx="240" ry="320" />
          <Pill color="#F2A8B8" font={font} fontSize={48} opacity={easeIO((p - 0.42) * 3)}
            text="চেয়ারটা খালি" x={spread} y={portrait ? -560 : -450} />
        </g>
      </Svg></Layer>
      <Callout anchor={{x: spread, y: GY(portrait) - 470, z: 0}} color="#F2A8B8"
        dx={portrait ? -60 : 90} dy={portrait ? -120 : -90} fontFamily={font} fontSize={36}
        progress={easeIO((p - 0.55) * 2.6)}>
        অপর্ণা বসতেন এখানে
      </Callout>
    </Shell>
  );
};

/* cloudyRain — exterior house in rain, warm window, memory begins. */
const SceneCloudy: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const warm = easeIO((p - 0.45) * 2.4);
  return (
    <Shell backdrop={<ExteriorRainBg frame={frame} portrait={portrait} />}
      bg="linear-gradient(180deg,#54687C,#46586A 55%,#4E6252)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 0 : -240, portrait ? -260 : -160, 0.2)}>
          <ellipse cx={portrait ? 0 : -240} cy={portrait ? -180 : -120} fill="#FFD88A"
            opacity={warm * 0.22} rx={portrait ? 520 : 640} ry={portrait ? 430 : 380} />
          <Pill color="#A8C8E8" font={font} fontSize={50} opacity={easeIO((p - 0.2) * 3)}
            text="সেই মেঘলা দিন…" x={portrait ? 0 : 430} y={portrait ? -760 : -460} />
          <g opacity={warm} transform={`translate(${portrait ? 0 : 430} ${portrait ? 330 : 260})`}>
            <rect fill="rgba(44,26,14,0.88)" height="150" rx="36" stroke="#d4af37" strokeWidth="5" width="520" x="-260" y="-75" />
            <text fill="#FFF6E8" fontFamily={font} fontSize="52" textAnchor="middle" x="0" y="-4">মনে পড়ে</text>
            <text fill="#F6C94E" fontFamily={font} fontSize="42" textAnchor="middle" x="0" y="50">অপর্ণার রান্নাঘর</text>
          </g>
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/** Big cooking pot with khichuri, origin at counter. */
const KhichuriPot: React.FC<{frame: number; s?: number; ladle?: boolean}> = ({frame, s = 1, ladle}) => {
  const stir = Math.sin(frame / 7) * 18;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx="0" cy="10" fill="#2A1608" opacity="0.3" rx="196" ry="20" />
      <path d="M-178 -150 L178 -150 Q172 -18 96 4 L-96 4 Q-172 -18 -178 -150 Z" fill="#8A949E" />
      <path d="M-178 -150 L-96 -150 Q-104 -40 -70 4 L-96 4 Q-172 -18 -178 -150 Z" fill="#D8DEE2" opacity="0.75" />
      <path d="M110 -150 L178 -150 Q172 -18 96 4 L64 4 Q104 -60 110 -150 Z" fill="#5E6A72" opacity="0.65" />
      <ellipse cx="0" cy="-150" fill="#6E7A82" rx="178" ry="34" />
      <ellipse cx="0" cy="-152" fill="#E8B85E" rx="164" ry="29" />
      <ellipse cx="-40" cy="-156" fill="#F2CE7E" rx="96" ry="18" />
      {Array.from({length: 26}, (_, i) => {
        const x = -140 + rnd(i * 3 + 17) * 280; const y = -162 + rnd(i * 7 + 5) * 22;
        return <circle cx={x} cy={y} fill={['#7E9E4A', '#E87E3E', '#F6E2A8', '#B04A3E'][i % 4]} key={i} r={6 + rnd(i) * 5} />;
      })}
      {/* bubbling */}
      {[0, 1, 2, 3].map((i) => {
        const ph = ((frame * 0.035 + i * 0.26) % 1);
        return <circle cx={-96 + i * 62} cy={-154} fill="#FBE8B0" key={i} opacity={(1 - ph) * 0.85} r={5 + ph * 13} />;
      })}
      <path d="M-180 -108 Q-226 -88 -218 -44 M180 -108 Q226 -88 218 -44" fill="none" stroke="#4E585F" strokeLinecap="round" strokeWidth="16" />
      {ladle ? (
        <g transform={`translate(${stir} 0) rotate(${stir * 0.5} 40 -150)`}>
          <rect fill="#7A522C" height="250" rx="12" transform="rotate(24 40 -150)" width="24" x="28" y="-392" />
          <ellipse cx="6" cy="-146" fill="#C8A468" rx="46" ry="24" transform="rotate(-16 6 -146)" />
          <ellipse cx="2" cy="-152" fill="#E8B85E" rx="38" ry="17" transform="rotate(-16 2 -152)" />
        </g>
      ) : null}
      <g transform="translate(0 -168)"><Steam frame={frame} s={1.7} strength={1} /></g>
    </g>
  );
};

/* memoryKitchen — অপর্ণা cooking, young অনিমেষ watching, rain window glow. */
const SceneMemoryKitchen: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const counterY = GY(portrait) - 208;
  return (
    <Shell backdrop={<KitchenBg frame={frame} portrait={portrait} rain />}
      bg="linear-gradient(180deg,#F2E0BC,#E4CCA0 60%,#A8886A)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 160 : 300, counterY - 200, 0.17)}>
          <ellipse cx={portrait ? 120 : 260} cy={counterY - 260} fill="#FFD88A" opacity="0.2"
            rx={portrait ? 480 : 620} ry="380" />
          <g transform={`translate(${portrait ? 300 : 560} ${counterY})`}><Stove flame={1} frame={frame} /></g>
          <g transform={`translate(${portrait ? 300 : 560} ${counterY - 78}) scale(0.92)`}>
            <KhichuriPot frame={frame} ladle />
          </g>
          <g transform={`translate(${portrait ? 30 : 190} ${GY(portrait)}) scale(1.02)`}>
            <Wife frame={frame} pose="stir" />
          </g>
          <g transform={`translate(${portrait ? -360 : -470} ${GY(portrait)}) scale(0.98)`}>
            <Elder frame={frame} pose="stand" smile={0.9} young />
          </g>
          {/* heart + laugh notes */}
          {[0, 1].map((i) => {
            const ph = ((frame * 0.012 + i * 0.5) % 1);
            const x = (portrait ? -120 : -120) + i * 190 + Math.sin(frame / 12 + i * 3) * 18;
            const y = (portrait ? -330 : -330) - ph * 150;
            return (
              <path d={`M${x} ${y + 26} Q${x - 42} ${y - 6} ${x - 36} ${y - 30} Q${x - 32} ${y - 50} ${x - 14} ${y - 49} Q${x - 3} ${y - 48} ${x} ${y - 36} Q${x + 3} ${y - 48} ${x + 14} ${y - 49} Q${x + 32} ${y - 50} ${x + 36} ${y - 30} Q${x + 42} ${y - 6} ${x} ${y + 26} Z`}
                fill="#F26E8A" key={i} opacity={Math.sin(ph * Math.PI) * 0.9} />
            );
          })}
          <Pill color="#F2A8B8" font={font} fontSize={48} opacity={easeIO((p - 0.3) * 3)}
            text="অপর্ণার খিচুড়ি" x={portrait ? 0 : 240} y={portrait ? -620 : -480} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* khichuri — close pot, she serves a steaming plate, ghee spoon. */
const SceneKhichuri: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const counterY = GY(portrait) - 208;
  const serve = easeIO((p - 0.3) * 2.4);
  return (
    <Shell backdrop={<KitchenBg frame={frame} portrait={portrait} rain />}
      bg="linear-gradient(180deg,#F2E0BC,#E4CCA0 60%,#A8886A)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? -140 : -260, counterY - 220, 0.18)}>
          <g transform={`translate(${portrait ? -190 : -380} ${counterY})`}><Stove flame={0.85} frame={frame} s={1.12} /></g>
          <g transform={`translate(${portrait ? -190 : -380} ${counterY - 88}) scale(1.14)`}>
            <KhichuriPot frame={frame} />
          </g>
          {/* served plate sliding in */}
          <g transform={`translate(${(portrait ? 300 : 430) + (1 - serve) * 260} ${counterY - 6})`} opacity={serve}>
            <ellipse cx="0" cy="10" fill="#2A1608" opacity="0.28" rx="190" ry="20" />
            <ellipse cx="0" cy="0" fill="#FBF3DE" rx="196" ry="40" />
            <ellipse cx="0" cy="-4" fill="#F2E2C4" rx="164" ry="32" />
            <path d="M-130 -8 Q-90 -84 0 -88 Q92 -84 130 -8 Q60 12 -60 10 Q-112 8 -130 -8 Z" fill="#E8B85E" />
            <path d="M-96 -30 Q-50 -78 16 -80 Q-30 -52 -62 -22 Z" fill="#F2CE7E" opacity="0.85" />
            {Array.from({length: 18}, (_, i) => {
              const x = -104 + rnd(i * 3 + 23) * 208; const y = -62 + rnd(i * 7 + 8) * 46;
              return <circle cx={x} cy={y} fill={['#7E9E4A', '#E87E3E', '#B04A3E'][i % 3]} key={i} r={6 + rnd(i) * 5} />;
            })}
            {/* ghee pool + fried onion */}
            <ellipse cx="6" cy="-72" fill="#F6D88A" opacity="0.95" rx="42" ry="13" />
            {[-30, -8, 16, 36].map((fx, i) => (
              <path d={`M${fx} -78 q12 -9 24 -2`} fill="none" key={i} stroke="#A85E28" strokeLinecap="round" strokeWidth="6" />
            ))}
            {/* boiled egg halves */}
            {[-112, 112].map((fx, i) => (
              <g key={i} transform={`translate(${fx} -22)`}>
                <ellipse cx="0" cy="0" fill="#FFFFFF" rx="34" ry="24" />
                <circle cx="0" cy="-2" fill="#F2A03E" r="14" />
              </g>
            ))}
            <g transform="translate(0 -86)"><Steam frame={frame} s={1.35} strength={0.95} /></g>
          </g>
          <g transform={`translate(${portrait ? 330 : 720} ${GY(portrait)}) scale(0.96)`}>
            <Wife flip frame={frame} pose="serve" />
          </g>
          <Pill color="#d4af37" font={font} fontSize={48} opacity={easeIO((p - 0.35) * 3)}
            text="ঘি আর ভাজা পেঁয়াজ" x={portrait ? 0 : -80} y={portrait ? -620 : -490} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* hospital — অপর্ণা in bed, IV drip, ECG slowing, he holds her hand. */
const SceneHospital: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const bedY = GY(portrait) - 190;
  const bedX = portrait ? -60 : -260;
  const flat = easeIO((p - 0.62) * 2.8); // ECG amplitude fades late
  const drip = ((frame * 0.045) % 1);
  const ecg = Array.from({length: 41}, (_, i) => {
    const x = -150 + i * 7.5;
    const ph = ((i / 40) * 3 + frame / 26) % 1;
    const beat = ph < 0.12 ? Math.sin((ph / 0.12) * Math.PI) * -52 : ph < 0.2 ? Math.sin(((ph - 0.12) / 0.08) * Math.PI) * 18 : 0;
    return `${i === 0 ? 'M' : 'L'}${x} ${beat * (1 - flat * 0.88)}`;
  }).join(' ');
  return (
    <Shell backdrop={<HospitalBg frame={frame} portrait={portrait} />}
      bg="linear-gradient(180deg,#DCE6E2,#BFD4CC 60%,#A9BDB4)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, bedX - 120, bedY - 130, 0.2)}>
          {/* monitor */}
          <g transform={`translate(${portrait ? 330 : 620} ${portrait ? -330 : -350})`}>
            <rect fill="#22282E" height="252" rx="26" width="380" x="-190" y="-126" />
            <rect fill="#0E1E1A" height="208" rx="16" width="336" x="-168" y="-104" />
            <path d={ecg} fill="none" opacity="0.95" stroke="#4EE8A8" strokeLinecap="round" strokeWidth="6"
              transform="translate(0 6)" />
            <text fill="#4EE8A8" fontFamily={font} fontSize="40" x="-150" y="-58">ECG</text>
            <text fill={flat > 0.6 ? '#F28A8A' : '#F6C94E'} fontFamily={font} fontSize="46" fontWeight="bold"
              textAnchor="end" x="152" y="-52">{flat > 0.6 ? '— —' : '৭২'}</text>
            <rect fill="#3E4650" height="90" width="34" x="-17" y="126" />
            <ellipse cx="0" cy="222" fill="#3E4650" rx="92" ry="16" />
          </g>
          {/* IV stand + bag + drip line to her arm */}
          <g transform={`translate(${bedX - (portrait ? 330 : 430)} ${GY(portrait)})`}>
            <path d="M0 0 L0 -640 M-64 0 L64 0 M0 -640 Q70 -656 104 -624" fill="none" stroke="#7E8A92" strokeLinecap="round" strokeWidth="13" />
            <g transform="translate(104 -618)">
              <rect fill="rgba(220,238,244,0.85)" height="168" rx="30" stroke="#9AB4C0" strokeWidth="5" width="104" x="-52" y="0" />
              <rect fill="#BFE0EE" height={104 - p * 26} rx="22" width="88" x="-44" y={168 - (104 - p * 26) - 6} />
              <rect fill="#7E9490" height="26" width="30" x="-15" y="168" />
              <circle cx="0" cy={196 + drip * 46} fill="#7EC4E8" opacity={1 - drip} r="6.4" />
            </g>
          </g>
          <path d={`M${bedX - (portrait ? 226 : 326)} ${GY(portrait) - 424} Q${bedX - 180} ${bedY - 190} ${bedX - 66} ${bedY - 66}`}
            fill="none" opacity="0.75" stroke="#9AB4C0" strokeWidth="6" />
          {/* bed */}
          <g transform={`translate(${bedX} ${bedY})`}>
            <ellipse cx="0" cy={GY(portrait) - bedY + 8} fill="#2A3A36" opacity="0.26" rx="480" ry="22" />
            <rect fill="#8AA89E" height="250" rx="22" width="86" x="-472" y="-196" />
            <rect fill="#A9C4BA" height="196" rx="16" width="60" x="-460" y="-182" />
            <rect fill="#8AA89E" height="190" rx="22" width="76" x="398" y="-136" />
            <rect fill="#E8F0EE" height="92" rx="20" width="920" x="-460" y="-58" />
            <rect fill="#FFFFFF" height="34" rx="16" width="920" x="-460" y="-58" />
            <path d="M-460 34 L460 34 L460 58 L-460 58 Z" fill="#B9CBC4" />
            {[-380, 380].map((x, i) => (
              <g key={i}><rect fill="#6E8880" height={GY(portrait) - bedY - 44} width="34" x={x - 17} y="52" />
                <circle cx={x} cy={GY(portrait) - bedY + 2} fill="#3E4E4A" r="24" /></g>
            ))}
            {/* pillow + অপর্ণা lying, eyes closed, saree edge over blanket */}
            <rect fill="#FFFFFF" height="104" rx="38" stroke="#C4D4CC" strokeWidth="5" width="300" x="-448" y="-152" />
            <g transform="translate(-316 -108)">
              <ellipse cx="0" cy="0" fill="#C98A5A" rx="62" ry="54" />
              <path d="M-62 -8 Q-66 -58 -8 -62 Q54 -60 60 -12 Q44 -38 18 -34 Q-16 -52 -40 -30 Q-58 -28 -62 -8 Z" fill="#3A2A20" />
              <circle cx="52" cy="-40" fill="#3A2A20" r="24" />
              <path d="M-38 2 Q-26 8 -14 2 M14 2 Q26 8 38 2" fill="none" stroke="#5E3A26" strokeLinecap="round" strokeWidth="5.4" />
              <path d="M-34 -16 Q-25 -20 -16 -17 M16 -17 Q25 -20 34 -16" fill="none" stroke="#4A3424" strokeWidth="4.6" />
              <circle cx="0" cy="-22" fill="#B81E2E" opacity="0.85" r="6" />
              <path d="M4 8 Q9 18 2 22" fill="none" stroke="#9A6238" strokeWidth="4.2" />
              <path d="M-14 36 Q2 42 18 35" fill="none" stroke="#8E5E4E" strokeLinecap="round" strokeWidth="5" />
              <ellipse cx="-34" cy="22" fill="#D89A72" opacity="0.5" rx="14" ry="9" />
            </g>
            {/* blanket with slow breathing */}
            <path d={`M-252 -66 Q-120 ${-118 - Math.sin(frame / 26) * 7} 60 -96 Q300 -84 448 -52 L448 30 L-252 30 Z`}
              fill="#7EA8A0" />
            <path d={`M-252 -66 Q-120 ${-118 - Math.sin(frame / 26) * 7} 60 -96 L60 30 L-252 30 Z`} fill="#96BDB2" opacity="0.8" />
            <path d="M-252 -66 Q-160 -104 -60 -104 L-60 -72 Q-160 -76 -252 -40 Z" fill="#8E2E3E" />
            <path d="M-252 -52 Q-160 -88 -60 -88" fill="none" stroke="#D8B25C" strokeWidth="6" />
            {/* her hand over blanket toward him */}
            <path d="M-190 -84 Q-96 -96 -30 -76" fill="none" stroke="#C98A5A" strokeLinecap="round" strokeWidth="27" />
            <ellipse cx="-18" cy="-74" fill="#C98A5A" rx="24" ry="17" />
            <circle cx="-58" cy="-86" fill="none" r="15" stroke="#D8B25C" strokeWidth="6" />
          </g>
          {/* অনিমেষ seated by bed, holding toward her hand, bowed */}
          <g transform={`translate(${bedX + (portrait ? 300 : 520)} ${GY(portrait)}) scale(0.98)`}>
            <Chair cushion="#5E7E76" flip />
          </g>
          <g transform={`translate(${bedX + (portrait ? 300 : 520)} ${GY(portrait)}) scale(0.98)`}>
            <Elder flip frame={frame} pose="bow" smile={0} tear={0.85} />
          </g>
          <Pill color="#8AA89E" font={font} fontSize={46} opacity={easeIO((p - 0.25) * 3)}
            text="হাসপাতালের নীরব ঘর" x={portrait ? 0 : -420} y={portrait ? -760 : -500} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/** Bowed mourner silhouette figure, origin feet. */
const Mourner: React.FC<{h?: number; color: string; sari?: boolean; sway?: number}> =
  ({h = 430, color, sari, sway = 0}) => (
    <g transform={`rotate(${sway} 0 0)`}>
      <ellipse cx="4" cy="6" fill="#1A0E06" opacity="0.3" rx="72" ry="12" />
      {sari ? (
        <path d={`M-34 ${-h * 0.52} L-62 -8 L62 -8 L34 ${-h * 0.52} Z`} fill={color} />
      ) : (
        <path d={`M-36 ${-h * 0.5} L-40 -8 L-10 -8 L0 ${-h * 0.34} L12 -8 L42 -8 L36 ${-h * 0.5} Z`} fill={color} />
      )}
      <path d={`M-44 ${-h * 0.82} Q0 ${-h * 0.9} 44 ${-h * 0.82} L52 ${-h * 0.46} Q0 ${-h * 0.4} -52 ${-h * 0.46} Z`} fill={color} />
      {sari ? <path d={`M-44 ${-h * 0.8} L40 ${-h * 0.88} L48 ${-h * 0.62} L-40 ${-h * 0.52} Z`} fill="#FFFFFF" opacity="0.16" /> : null}
      <path d={`M-44 ${-h * 0.8} Q-66 ${-h * 0.58} -58 ${-h * 0.4} M44 ${-h * 0.8} Q66 ${-h * 0.58} 58 ${-h * 0.4}`}
        fill="none" stroke={color} strokeLinecap="round" strokeWidth="27" />
      <g transform={`translate(6 ${-h * 0.92}) rotate(14)`}>
        <circle cx="0" cy="0" fill={color} r={h * 0.105} />
        {sari ? <circle cx={h * 0.09} cy={-h * 0.06} fill={color} r={h * 0.05} /> : null}
      </g>
    </g>
  );

/* houseCrowd — house full of mourners, garlanded photo, he sits centre. */
const SceneCrowd: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const rows: {y: number; s: number; xs: number[]; cols: string[]}[] = portrait
    ? [{y: -180, s: 0.72, xs: [-430, -250, 250, 430], cols: ['#5E4A3E', '#4A3E52', '#3E524A', '#5E3E3E']},
       {y: 90, s: 0.9, xs: [-470, 470], cols: ['#46362C', '#36463E']}]
    : [{y: -150, s: 0.74, xs: [-820, -620, -430, 430, 620, 820], cols: ['#5E4A3E', '#4A3E52', '#3E524A', '#5E3E3E', '#4E4636', '#3E4A5E']},
       {y: 120, s: 0.94, xs: [-880, -680, 680, 880], cols: ['#46362C', '#36463E', '#42344A', '#4A362C']}];
  return (
    <Shell backdrop={<InteriorBg frame={frame} portrait={portrait} wall="#D8C4A2" windowMood="rain" />}
      bg="linear-gradient(180deg,#DCC6A4,#C8AE86 58%,#8A6E4A)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, 0, portrait ? -60 : -30, 0.15)}>
          {/* garlanded photo + incense */}
          <g transform={`translate(0 ${portrait ? -560 : -360}) scale(${portrait ? 1.05 : 0.95})`}>
            <PhotoFrame frame={frame} garland />
          </g>
          {[0, 1, 2].map((i) => {
            const ph = ((frame * 0.008 + i * 0.33) % 1);
            return <path d={`M${-70 + i * 70} ${portrait ? -330 : -170} q16 -44 0 -84 q-16 -40 0 -76`}
              fill="none" key={i} opacity={Math.sin(ph * Math.PI) * 0.4} stroke="#E8E2D2" strokeLinecap="round" strokeWidth="8" />;
          })}
          {rows.map((row, r) => row.xs.map((x, i) => (
            <g key={`${r}-${i}`} transform={`translate(${x} ${GY(portrait) + row.y}) scale(${row.s})`}>
              <Mourner color={row.cols[i % row.cols.length]} h={440 + rnd(i * 7 + r) * 60}
                sari={(i + r) % 2 === 0} sway={Math.sin(frame / 27 + i * 1.9 + r) * 1.6} />
            </g>
          )))}
          {/* he sits centre, bowed, crowd parts around him */}
          <g transform={`translate(0 ${GY(portrait)}) scale(1.02)`}><Chair /></g>
          <g transform={`translate(0 ${GY(portrait)}) scale(1.02)`}>
            <Elder frame={frame} pose="bow" smile={0} tear={1} />
          </g>
          {/* flower petals on floor */}
          {Array.from({length: 30}, (_, i) => {
            const x = -HW(portrait) * 0.8 + rnd(i * 3 + 41) * HW(portrait) * 1.6;
            const y = GY(portrait) + 36 + rnd(i * 7 + 6) * 130;
            return <ellipse cx={x} cy={y} fill={i % 2 ? '#F2A03E' : '#F6C94E'} key={i} opacity="0.85"
              rx="13" ry="7" transform={`rotate(${rnd(i) * 160} ${x} ${y})`} />;
          })}
          <Pill color="#C8AE86" font={font} fontSize={48} opacity={easeIO((p - 0.3) * 3)}
            text="বাড়ি ভরা মানুষ, তবু তিনি একা" x={0} y={portrait ? 330 : 330} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* crying — close-up face, tears, lamp-lit dark room. */
const SceneCrying: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const faceS = portrait ? 2.5 : 2.35;
  const shake = Math.sin(frame / 3.6) * 3;
  return (
    <Shell backdrop={<InteriorBg frame={frame} portrait={portrait} wall="#C9B08A" windowMood="night" />}
      bg="linear-gradient(180deg,#8A6E52,#6E563E 58%,#4A3826)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 0 : -140, portrait ? -160 : -90, 0.14)}>
          <ellipse cx={portrait ? 0 : -140} cy={portrait ? -160 : -90} fill="#FFC87E" opacity="0.2"
            rx={portrait ? 460 : 540} ry={portrait ? 520 : 440} />
          {/* table lamp */}
          <g transform={`translate(${portrait ? 380 : 620} ${GY(portrait)})`}>
            <rect fill="#4E3018" height="230" width="26" x="-13" y="-230" />
            <ellipse cx="0" cy="4" fill="#3E2614" rx="86" ry="16" />
            <path d="M-104 -230 L104 -230 L66 -392 L-66 -392 Z" fill="#F2C88A" />
            <path d="M-104 -230 L-30 -230 L-22 -392 L-66 -392 Z" fill="#FBE3B8" />
            <ellipse cx="0" cy="-306" fill="#FFE9B8" opacity={0.55 + Math.sin(frame / 7) * 0.06} rx="150" ry="130" />
            <circle cx="0" cy="-300" fill="#FFF6D8" opacity="0.9" r="34" />
          </g>
          <g transform={`translate(${portrait ? -360 : -680} ${portrait ? -420 : -300}) scale(0.8)`}>
            <PhotoFrame frame={frame} />
          </g>
          {/* seated figure, face large via scale, head bowed */}
          <g transform={`translate(${portrait ? 0 : -140} ${GY(portrait) + 150 + shake}) scale(${faceS})`}>
            <Elder frame={frame} pose="bow" smile={0} tear={1} />
          </g>
          {/* handkerchief in lap */}
          <g transform={`translate(${portrait ? 120 : -10} ${GY(portrait) - 60}) rotate(-8)`}>
            <path d="M-86 0 Q-40 -34 30 -26 Q92 -20 86 14 Q40 40 -34 34 Q-88 28 -86 0 Z" fill="#F6EFE0" stroke="#C8B48E" strokeWidth="4" />
            <path d="M-60 -8 Q0 -26 62 -10" fill="none" opacity="0.6" stroke="#B04A3E" strokeWidth="5" />
            <ellipse cx="-18" cy="6" fill="#B9CBC4" opacity="0.55" rx="26" ry="12" />
          </g>
          <Pill color="#A8C8E8" font={font} fontSize={48} opacity={easeIO((p - 0.35) * 3)}
            text="কোনো কথা ছিল না" x={portrait ? 0 : -140} y={portrait ? 420 : 360} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* quietHouse — wide empty rooms, ticking clock, slow fan, he small. */
const SceneQuiet: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const fanA = frame * 2.6;
  return (
    <Shell backdrop={<InteriorBg frame={frame} portrait={portrait} wall="#DCC8A6" windowMood="day" />}
      bg="linear-gradient(180deg,#E4D0AA,#D0B88C 58%,#96754E)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 0 : 260, portrait ? 60 : 40, 0.16)}>
          {/* ceiling fan */}
          <g transform={`translate(${portrait ? 0 : -180} ${portrait ? -860 : -520})`}>
            <rect fill="#6E563E" height="120" width="20" x="-10" y="-120" />
            <g transform={`rotate(${fanA})`} opacity="0.88">
              {[0, 120, 240].map((a) => (
                <path d="M26 0 L300 -34 Q336 0 300 34 L26 0 Z" fill="#8A6E4A" key={a} transform={`rotate(${a})`} />
              ))}
            </g>
            <circle cx="0" cy="0" fill="#5E4630" r="40" />
            <circle cx="-12" cy="-12" fill="#C8AE86" opacity="0.7" r="13" />
          </g>
          <g transform={`translate(${portrait ? -380 : -780} ${portrait ? -420 : -300}) scale(0.86)`}>
            <WallClock font={font} frame={frame} hour={5.4} min={24} />
          </g>
          {/* empty sofa + folded shawl */}
          <g transform={`translate(${portrait ? -300 : -560} ${GY(portrait)})`}>
            <rect fill="#7A5E52" height="250" rx="44" width="560" x="-280" y="-330" />
            <rect fill="#8E7264" height="200" rx="38" width="500" x="-250" y="-312" />
            <rect fill="#6E5246" height="150" rx="36" width="120" x="-310" y="-240" />
            <rect fill="#6E5246" height="150" rx="36" width="120" x="190" y="-240" />
            <rect fill="#9E8474" height="96" rx="30" width="230" x="-238" y="-176" />
            <rect fill="#947A68" height="96" rx="30" width="230" x="8" y="-176" />
            <path d="M40 -190 Q150 -214 238 -186 L228 -96 Q140 -122 52 -100 Z" fill="#8E2E3E" />
            <path d="M52 -172 Q150 -194 230 -170" fill="none" stroke="#D8B25C" strokeWidth="7" />
            {[-240, 240].map((x, i) => <rect fill="#4E382C" height="86" key={i} width="34" x={x - 17} y="-86" />)}
          </g>
          {/* doorway to dark inner room */}
          <g transform={`translate(${portrait ? 390 : 800} ${GY(portrait)})`}>
            <rect fill="#4E3A26" height="640" width="250" x="-125" y="-640" />
            <rect fill="#2E2118" height="600" width="206" x="-103" y="-618" />
            <rect fill="#1E150E" height="600" opacity="0.7" width="90" x="13" y="-618" />
            <circle cx="-72" cy="-300" fill="#D8B25C" r="11" />
          </g>
          {/* he sits small at table, one cup */}
          <g transform={`translate(${portrait ? 240 : 330} ${GY(portrait)}) scale(0.9)`}><Chair /></g>
          <g transform={`translate(${portrait ? 240 : 330} ${GY(portrait)}) scale(0.9)`}>
            <Elder frame={frame} pose="sit" smile={0.12} tear={0.35} />
          </g>
          <g transform={`translate(${portrait ? 240 : 330} ${GY(portrait)}) scale(0.9)`}>
            <SideTable s={0.92} />
            <g transform="translate(-70 -222) scale(0.85)"><TeaCup frame={frame} steam={0.5} /></g>
          </g>
          {/* tick marks radiating from clock */}
          {[0, 1, 2].map((i) => {
            const ph = ((frame / 30 + i / 3) % 1);
            return <circle cx={portrait ? -380 : -780} cy={portrait ? -420 : -300} fill="none" key={i}
              opacity={(1 - ph) * 0.4} r={150 + ph * 170} stroke="#8A6E4A" strokeWidth="6" />;
          })}
          <Pill color="#C8AE86" font={font} fontSize={48} opacity={easeIO((p - 0.3) * 3)}
            text="বাড়িটা বড় চুপচাপ" x={portrait ? 0 : -300} y={portrait ? 330 : 330} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* coldTea — her cup cold, skin on tea, clock moved on, his hand hovers. */
const SceneColdTea: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const cupY = portrait ? 220 : 230;
  const hover = Math.sin(frame / 15) * 10;
  const flyA = frame / 6.5;
  return (
    <Shell backdrop={<VerandaBg frame={frame} mood={1} portrait={portrait} />}
      bg="linear-gradient(180deg,#D88A62,#C4744E 55%,#96644A)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? 180 : 300, cupY - 140, 0.2)}>
          <rect fill="#6E4526" height={BOT(portrait) - cupY - 30} width={HW(portrait) * 2 + 300}
            x={-HW(portrait) - 150} y={cupY + 30} />
          <ellipse cx="0" cy={cupY + 34} fill="#8A5F36" rx={HW(portrait) * 0.92} ry="42" />
          <ellipse cx="0" cy={cupY + 30} fill="#FBF3DE" opacity="0.9" rx={portrait ? 430 : 560} ry="34" />
          <g transform={`translate(${portrait ? -260 : -420} ${cupY}) scale(1.8)`}>
            <TeaCup frame={frame} steam={0.28} />
          </g>
          <g transform={`translate(${portrait ? 240 : 380} ${cupY}) scale(1.95)`}>
            <TeaCup cold color="#F2E2D8" frame={frame} steam={0} />
          </g>
          {/* fly circling the cold cup */}
          <g transform={`translate(${(portrait ? 240 : 380) + Math.cos(flyA) * 150} ${cupY - 190 + Math.sin(flyA * 1.7) * 44})`}>
            <ellipse cx="0" cy="0" fill="#33241A" rx="15" ry="11" />
            <ellipse cx="-12" cy="-12" fill="#DCEAF2" opacity="0.75" rx="17" ry="8" transform="rotate(-32)" />
            <ellipse cx="12" cy="-12" fill="#DCEAF2" opacity="0.75" rx="17" ry="8" transform="rotate(32)" />
          </g>
          {/* his trembling hand reaching, not touching */}
          <g transform={`translate(${(portrait ? 60 : 120) + hover} ${cupY - 210 + hover * 0.5}) rotate(18) scale(1.7)`}>
            <path d="M-190 30 Q-90 -6 -30 6" fill="none" stroke="#EFE3C8" strokeLinecap="round" strokeWidth="52" />
            <ellipse cx="0" cy="8" fill="#B97F52" rx="38" ry="29" />
            {[-26, -9, 8, 25].map((fx, i) => (
              <path d={`M${fx} 26 Q${fx + 8} 58 ${fx + 2} 82`} fill="none" key={i} stroke="#B97F52" strokeLinecap="round" strokeWidth="16" />
            ))}
            <path d="M34 0 Q58 12 52 36" fill="none" stroke="#B97F52" strokeLinecap="round" strokeWidth="16" />
            <path d="M-24 2 Q0 10 24 1" fill="none" opacity="0.45" stroke="#96633C" strokeWidth="4" />
          </g>
          <g transform={`translate(${portrait ? -380 : -720} ${portrait ? -480 : -360}) scale(0.78)`}>
            <WallClock font={font} frame={frame} hour={5.85} min={51} />
          </g>
          <Pill color="#A8C8E8" font={font} fontSize={50} opacity={easeIO((p - 0.35) * 3)}
            text="চাটা ঠান্ডা হয়ে গেছে" x={portrait ? 120 : 300} y={portrait ? -520 : -440} />
          <Pill color="#F2A8B8" font={font} fontSize={44} opacity={easeIO((p - 0.6) * 3)}
            text="কেউ খায় না" x={portrait ? 240 : 380} y={cupY + 210} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* wetEyes — face close, tear rolls, faint smile, empty chair behind. */
const SceneWetEyes: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const smile = 0.15 + easeIO((p - 0.45) * 2.4) * 0.5;
  return (
    <Shell backdrop={<VerandaBg frame={frame} mood={0.97} portrait={portrait} />}
      bg="linear-gradient(180deg,#E09A6A,#CE7E54 55%,#9E6A4E)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? -60 : -260, portrait ? -120 : -70, 0.13)}>
          {/* empty chair + her cup, soft behind right */}
          <g opacity="0.92" transform={`translate(${portrait ? 330 : 560} ${GY(portrait)}) scale(0.92)`}>
            <Chair cushion="#1E6E6A" flip />
          </g>
          <g opacity={Math.sin(clamp01(p) * Math.PI) * 0.5} transform={`translate(${portrait ? 330 : 560} ${GY(portrait)}) scale(0.9)`}>
            <Wife flip frame={frame} ghost={0.8} pose="sit" />
          </g>
          <g transform={`translate(${portrait ? 330 : 560} ${GY(portrait)}) scale(0.92)`}>
            <SideTable s={0.9} />
            <g transform="translate(0 -222) scale(0.88)"><TeaCup cold color="#F2E2D8" frame={frame} steam={0.06} /></g>
          </g>
          <ellipse cx={portrait ? -60 : -260} cy={portrait ? -140 : -90} fill="#FFD88A" opacity="0.18"
            rx={portrait ? 430 : 500} ry={portrait ? 500 : 420} />
          <g transform={`translate(${portrait ? -60 : -260} ${GY(portrait) + 170}) scale(${portrait ? 2.45 : 2.3})`}>
            <Elder frame={frame} pose="look" smile={smile} tear={0.95} />
          </g>
          <Pill color="#d4af37" font={font} fontSize={48} opacity={easeIO((p - 0.4) * 3)}
            text="চোখ ভিজে, মুখে হালকা হাসি" x={portrait ? 0 : -180} y={portrait ? 460 : 380} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* tomorrow — dawn veranda, calendar flips, he pours two cups again, hopeful. */
const SceneTomorrow: React.FC<SceneProps> = ({frame, font, portrait, p, opacity}) => {
  const pour = easeIO((p - 0.3) * 2.4);
  const pageFlip = Math.sin(clamp01(p * 1.6) * Math.PI);
  return (
    <Shell backdrop={<VerandaBg frame={frame} mood={0.18} portrait={portrait} />}
      bg="linear-gradient(180deg,#F6D8A8,#F0BE8A 55%,#C49A72)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, portrait ? -80 : -160, GY(portrait) - 240, 0.15)}>
          {/* calendar page turning to tomorrow */}
          <g transform={`translate(${portrait ? 360 : 700} ${portrait ? -560 : -380}) rotate(2)`}>
            <rect fill="#FBF3DE" height="270" rx="14" stroke="#C8AE86" strokeWidth="6" width="230" x="-115" y="-135" />
            <rect fill="#1E6E6A" height="66" width="230" x="-115" y="-135" />
            <text fill="#FFFFFF" fontFamily={font} fontSize="44" textAnchor="middle" x="0" y="-88">কাল</text>
            <g transform={`scale(${1 - pageFlip * 0.55} 1)`}>
              <text fill="#4A3220" fontFamily={font} fontSize="92" fontWeight="bold" textAnchor="middle" x="0" y="48">৪:৩০</text>
            </g>
            <text fill="#8A6E4A" fontFamily={font} fontSize="38" textAnchor="middle" x="0" y="108">আবার দুই কাপ</text>
          </g>
          <VerandaTable frame={frame} portrait={portrait} pose="sitCup" smile={0.55}
            steamHers={0.35 + pour * 0.6} steamHis={0.95} tear={0.3} />
          {/* kettle on table edge, fresh steam */}
          <g transform={`translate(${portrait ? -430 : -640} ${GY(portrait) - 196}) scale(0.82)`}>
            <Kettle frame={frame} tilt={-16 * pour} />
          </g>
          <Pill color="#7EC4A8" font={font} fontSize={50} opacity={easeIO((p - 0.4) * 3)}
            text="কাল আবার সাড়ে চারটে" x={portrait ? 0 : -260} y={portrait ? -620 : -470} />
        </g>
      </Svg></Layer>
    </Shell>
  );
};

/* cta — dawn veranda, follow pill + subscribe pulse + bell + comment question. */
const SceneCta: React.FC<SceneProps> = ({frame, fps, font, portrait, p, opacity, local}) => {
  const appear = prog(frame, frame - Math.round(local * fps) + 4, 20);
  const pulse = 1 + 0.055 * Math.sin(frame / 5.2);
  const bellSwing = Math.sin(frame / 4.4) * 16 * Math.min(1, p * 3);
  const btn = (bg: string, label: string, icon: React.ReactNode, scale: number) => (
    <div style={{alignItems: 'center', background: bg, borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      color: '#FFFFFF', display: 'flex', fontFamily: font, fontSize: portrait ? 42 : 50, gap: 16, lineHeight: 1.25,
      padding: portrait ? '15px 32px 19px' : '17px 48px 21px', transform: `scale(${scale})`, whiteSpace: 'nowrap'}}>
      {icon}{label}
    </div>
  );
  return (
    <Shell backdrop={<VerandaBg frame={frame} mood={0.3} portrait={portrait} />}
      bg="linear-gradient(180deg,#F6D0A0,#EEB47E 55%,#BE9470)" opacity={opacity} portrait={portrait}>
      <Layer blur z={0}><Svg>
        <g transform={shotT(p, 0, GY(portrait) - 300, 0.1)}>
          <VerandaTable frame={frame} ghostWife={0.4} portrait={portrait} smile={0.6} tear={0.25} />
          <Pill color="#d4af37" font={font} fontSize={52} text="এমন গল্প আরও শুনতে"
            x={0} y={portrait ? -700 : -470} />
          <Pill color="#F2A8B8" font={font} fontSize={44} opacity={easeIO((p - 0.45) * 3)}
            text="আপনার বাড়িতেও কি এমন অভ্যাস আছে?" x={0} y={portrait ? 380 : 320} />
        </g>
      </Svg></Layer>
      <div style={{alignItems: 'center', display: 'flex', gap: portrait ? 24 : 32, left: '50%',
        maxWidth: portrait ? 940 : 1500, opacity: appear, position: 'absolute', top: portrait ? 1150 : 700,
        transform: `translateX(-50%) translateY(${(1 - appear) * 30}px)`, width: 'max-content'}}>
        {btn('linear-gradient(180deg,#F04438,#C81E1E)', 'সাবস্ক্রাইব',
          <span style={{borderBottom: '14px solid transparent', borderLeft: '24px solid #FFFFFF',
            borderTop: '14px solid transparent', display: 'inline-block', height: 0, width: 0}} />, pulse)}
        {btn('linear-gradient(180deg,#2E7DE0,#1756B8)', '+ ফলো', null, 2 - pulse)}
        <div style={{alignItems: 'center', background: 'rgba(44,26,14,0.92)', border: '2px solid #F6C94E',
          borderRadius: '50%', display: 'flex', height: portrait ? 98 : 106, justifyContent: 'center',
          transform: `rotate(${bellSwing}deg)`, transformOrigin: '50% 12%', width: portrait ? 98 : 106}}>
          <svg height="56" viewBox="0 0 24 24" width="56">
            <path d="M12 3a6 6 0 0 1 6 6c0 4 1.4 5.6 2.4 6.6.3.3.1.9-.4.9H4c-.5 0-.7-.6-.4-.9C4.6 14.6 6 13 6 9a6 6 0 0 1 6-6Z" fill="#F6C94E" />
            <circle cx="12" cy="19.4" fill="#F6C94E" r="2.1" />
          </svg>
        </div>
      </div>
    </Shell>
  );
};

/** Scene-type registry — SENTENCES[].scene keys map here. */
const SCENES: Record<string, React.FC<SceneProps>> = {
  clock430: SceneClock,
  kitchenTea: SceneKitchenTea,
  sugarCups: SceneSugar,
  habit40: SceneHabit,
  verandaTwoCups: SceneVeranda,
  emptyChair: SceneEmptyChair,
  cloudyRain: SceneCloudy,
  memoryKitchen: SceneMemoryKitchen,
  khichuri: SceneKhichuri,
  hospital: SceneHospital,
  houseCrowd: SceneCrowd,
  crying: SceneCrying,
  quietHouse: SceneQuiet,
  coldTea: SceneColdTea,
  wetEyes: SceneWetEyes,
  tomorrow: SceneTomorrow,
  cta: SceneCta,
};

/** Warm nostalgic grade: amber wash, soft vignette, film grain. */
const Grade: React.FC = () => (
  <div style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}>
    <div style={{background: 'radial-gradient(circle at 50% 30%, rgba(255,196,110,0.14) 0%, transparent 54%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'linear-gradient(180deg, rgba(214,138,74,0.08) 0%, transparent 32%, transparent 66%, rgba(46,22,8,0.24) 100%)', inset: 0, position: 'absolute'}} />
    <div style={{background: 'radial-gradient(ellipse at 50% 47%, transparent 52%, rgba(38,18,6,0.5) 100%)', inset: 0, position: 'absolute'}} />
    <Grain opacity={0.05} />
  </div>
);

const AN: React.FC<{portrait?: boolean}> = ({portrait}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const t = frame / fps;
  // Active sentence = last whose start has passed (scene spans follow VO).
  const idx = SENTENCES.reduce((acc, s, i) => (t >= s.start - 0.001 ? i : acc), 0);
  const cur = SENTENCES[idx];
  const sceneStart = idx === 0 ? 0 : cur.start;
  const sceneEnd = idx < SENTENCES.length - 1 ? SENTENCES[idx + 1].start : TOTAL;
  const p = clamp01((t - sceneStart) / Math.max(0.1, sceneEnd - sceneStart));
  const fadeIn = idx === 0 ? 1 : Math.min(1, (t - sceneStart) / 0.34 + 1);
  const prevOpacity = idx === 0 ? 0 : Math.max(0, 1 - (t - sceneStart + 0.34) / 0.34);
  // Gentle camera drift; direction alternates per sentence, split-shot push
  // happens inside each scene (shotT) so the two moves layer.
  const dir = idx % 2 ? -1 : 1;
  const camera = {
    x: dir * (-34 + 68 * p),
    y: (portrait ? -30 : 0) + ((idx % 3) - 1) * 16 * p,
    zoom: portrait ? 0.92 : 1.0,
    dolly: 90 * p,
    roll: Math.sin(p * Math.PI) * dir * 0.45,
    focusZ: 0,
  };
  const titleP = window01(frame, 4, TOTAL * fps - 30, 18, 16);
  const renderScene = (i: number, opacity: number) => {
    const s = SENTENCES[i];
    const C = SCENES[s.scene] ?? SceneVeranda;
    const start = i === 0 ? 0 : s.start;
    const end = i < SENTENCES.length - 1 ? SENTENCES[i + 1].start : TOTAL;
    return (
      <C font={font} fps={fps} frame={frame} local={t - start} opacity={opacity}
        p={i === idx ? p : clamp01((t - start) / Math.max(0.1, end - start))} portrait={portrait} />
    );
  };
  return (
    <Stage background="#3A2412" camera={camera}>
      {prevOpacity > 0.01 ? renderScene(idx - 1, prevOpacity) : null}
      {renderScene(idx, Math.min(1, fadeIn))}
      <ScreenLayer>
        <Grade />
        {/* HUD title, small, top-left inside safe zone */}
        <div style={{background: 'rgba(44,26,14,0.82)', border: '1px solid rgba(255,233,200,0.28)',
          borderLeft: '8px solid #d4af37', borderRadius: 16, left: portrait ? 56 : 96, opacity: titleP,
          padding: '11px 24px 13px', position: 'absolute', top: portrait ? 262 : 104,
          transform: `translateY(${(1 - titleP) * -16}px)`}}>
          <div style={{color: '#FFFFFF', fontFamily: font, fontSize: portrait ? 44 : 42, lineHeight: 1.2}}>
            অনিমেষ বাবুর দুই কাপ চা
          </div>
          <div style={{color: '#F2D8A8', fontFamily: font, fontSize: portrait ? 29 : 27}}>
            প্রতিদিন বিকেল সাড়ে চারটে
          </div>
        </div>
        {/* progress dots, top-right inside safe zone */}
        <div style={{background: 'rgba(44,26,14,0.55)', border: '1px solid rgba(255,233,200,0.22)',
          borderRadius: 999, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end',
          maxWidth: portrait ? 300 : 460, opacity: titleP, padding: '10px 14px', position: 'absolute',
          right: portrait ? 56 : 96, top: portrait ? 262 : 104}}>
          {SENTENCES.map((_, i) => (
            <div key={i} style={{background: i <= idx ? '#d4af37' : 'rgba(255,246,232,0.38)',
              borderRadius: '50%', height: 10, width: 10}} />
          ))}
        </div>
        <Caption font={font} fps={fps} frame={frame} portrait={portrait} />
      </ScreenLayer>
    </Stage>
  );
};

export const Animesh: React.FC = () => <AN />;
export const AnimeshShorts: React.FC = () => <AN portrait />;
