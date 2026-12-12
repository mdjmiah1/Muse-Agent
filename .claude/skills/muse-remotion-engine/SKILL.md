---
name: muse-remotion-engine
description: Core Remotion 4.x engineering, composition architecture, media/audio/captions, rendering CLI, and MUSE StarterTemplates guide. Use before creating, editing, previewing, or rendering any Remotion composition or template in MUSE.
---

# MUSE Remotion Core & Composition Engine

Remotion 4.0.546+ (React + TypeScript) দিয়ে KG–Class 12 বাংলা শিক্ষামূলক ভিডিও কম্পোজিশন, অডিও-সিঙ্ক, সাবটাইটেল, প্রিভিউ এবং ফাইনাল রেন্ডারিংয়ের Authoritative গাইড। অফিশিয়াল `@remotion/skills` (v4.0.547) ও MUSE স্ট্যান্ডার্ডের সমন্বয়ে তৈরি।

> **প্রাধান্য:** যেকোনো বিরোধে `CLAUDE.md` প্রাধান্য পাবে। 2.5D ক্যামেরা ও প্রপসের জন্য `muse-25d-explainer` এবং Manim দৃশ্যের জন্য `muse-manim-math` সাথে পড়ো।

---

## ১. অবশ্য-পালনীয় Remotion 4.x নিয়ম (Non-Negotiable)

1. **`useCurrentFrame()` স্কোপিং:** পুরো কম্পোজিশনে `useCurrentFrame()` না বসিয়ে যে ছোট সাব-কম্পোনেন্টের ফ্রেম দরকার শুধু সেখানেই ব্যবহার করো — নাহলে অপ্রয়োজনীয় চাইল্ড প্রতি ফ্রেমে রি-রেন্ডার হবে।
2. **সবসময় `fps` নেবে `useVideoConfig()` থেকে:** `from`, `durationInFrames`, `trimBefore` বা `interpolate()`-এ হার্ডকোডেড `30` না লিখে `seconds * fps` ব্যবহার করো।
3. **কোনো CSS `transition` বা `@keyframes` নয়:** Remotion ফ্রেম-বাই-ফ্রেম রেন্ডার করে; CSS অ্যানিমেশন রেন্ডারে ভেঙে যায় বা ফ্লিকার করে। সব মোশন `interpolate()`, `spring()`, বা `kit25d`-এর `prog()`/`enterStyle()` দিয়ে চালাও।
4. **`interpolate()` Strictly Monotonic + Clamp:** `inputRange` অবশ্যই ছোট থেকে বড় ক্রমে (`[a, b]`, যেখানে `a < b`) হতে হবে, আর সবসময় `{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}` দাও (অথবা `kit25d`-এর `safeInterpolate()` ব্যবহার করো)।
5. **`<Folder name="...">` নেমিং রুল:** Remotion `<Folder>`-এর নামে শুধু `a-z`, `A-Z`, `0-9` এবং `-` অনুমোদিত। **ডট (`.`), স্পেস বা আন্ডারস্কোর দিলে Studio ক্র্যাশ করবে** (যেমন: `2.5D-Demos` ❌ → `Demos-25D` ✅)।
6. **কখনো ডিবাগ `<Solid>` বা ওভারলে কোডে রেখে দেবে না:** রেন্ডারের আগে নিশ্চিত করো কোনো ধূসর বা টেম্পোরারি ওভারলে নেই।
7. **ফন্ট লোডিং ও `cancelRender`:** বাংলা ফন্ট (`TiroBangla-Regular.ttf`) `kit25d`-এর `useBanglaFont()` দিয়ে লোড করো (যা `delayRender`/`continueRender`/`cancelRender` হ্যান্ডেল করে)। `TiroBangla` রেগুলার-ওনলি ফন্ট — তাই বাংলা টেক্সটে `fontWeight: 700` দিয়ে ব্রাউজার fake-bold তৈরি করবে না।
8. **ব্যবহারকারীর এডিট সংরক্ষণ:** কোডে ব্যবহারকারীর করা কোনো পরিবর্তন দেখলে তা নীরবে overwrite করবে না।

---

## ২. ওয়ার্কস্পেস কাঠামো ও ২৫টি StarterTemplates

প্রজেক্ট রুট: `remotion-studio/`

- **`src/Root.tsx`** — সব `<Composition>` ও `<Folder>` রেজিস্ট্রেশন (`Demos-25D`, `StarterTemplates`, `Projects`)।
- **`src/kit25d/`** — কোর 2.5D ইঞ্জিন (`Stage`, `Layer`, `ScreenLayer`, `cameraAt`, `Callout`, `FlowCurve`, `FlowDots`, `CinemaGrade`, `makeCues`, `safeInterpolate`, `useBanglaFont`)।
- **`src/kit25d/props/`** — Reusable প্রপস (`StudioBackdrop`, `GlassCard`, `TitleBadge`, `StepProgressBar`, `MathFormula`, `TallyCountGroup`, `RiggedBunny`, `VolumetricCloud`, `RealisticTree`, `Apple`, এবং ১৬টি ফিজিক্যাল মকআপ `mockups.tsx`: `FlashcardPaperMockup`, `LaptopDeviceMockup`, `ChalkboardFrameMockup`, `NotebookPageMockup`, `OpenTextbookMockup`, `LabClipboardMockup`, `TabletMockup`, `SmartphoneMockup`, `StickyNoteBoardMockup`, `VintageNewspaperMockup`, `WhiteboardMarkerMockup`, `AncientScrollMockup`, `ExamOMRSheetMockup`, `BlueprintDraftMockup`, `PolaroidPhotoMockup`, `BrowserWindowMockup`)।
- **`src/transitions/` ও `src/motions/`** — Named reusable transitions ও motions।
- **`src/kit25d-templates/`** — **ক্যাটাগরি-ভিত্তিক StarterTemplates** (`src/kit25d-templates/index.ts` থেকে একসাথে import করা যায়; `public/sfx/`-এ ১১টি রয়্যালটি-ফ্রি SFX আছে):
  - **`documentary-vox/` (`Documentary-Vox`, ৩৫টি টেমপ্লেট):** `DocumentHighlightCutoutTemplate`, `DocumentaryQuotePhotoTemplate`, `BeforeAfterRevealTemplate`, `EvidencePinboardConnectTemplate`, `MultiHeadlineMontageTemplate`, `MagnifierLensInspectTemplate`, `ParallaxPhotoCutoutTemplate`, `KineticStatHeroRevealTemplate`, `SplitScreenEventCompareTemplate`, `BookPageFlipRevealTemplate`, `ChapterTitleCardCinematicTemplate`, `ClassifiedDossierFolderTemplate`, `SatelliteRadarTargetZoomTemplate`, `AnatomyCrossSectionLayersTemplate`, `ScaleSizeComparisonTemplate`, `CausalDominoChainTemplate`, `MicrofilmReelCarouselTemplate`, `MythVsRealityStampBreakTemplate`, `BrowserResearchScrollZoomTemplate`, `SupplyChainSankeyFlowTemplate`, `HistoricalBioDossierCardTemplate`, `BlueprintXrayScannerTemplate`, `ChronoDialTimeLapseTemplate`, `RadarPolygonCompareTemplate`, `PowerNetworkGraphTemplate`, `PowersOfTenTunnelZoomTemplate`, `BorderTerritoryShiftTemplate`, `BorderTerritoryShiftProTemplate`, `StockCrashSpikeChartTemplate`, `InterceptedRadioCommsTemplate`, `AudioWaveformSpeechTemplate`, `KenBurnsGridMontageTemplate`, `CourtArticleLawTemplate`, `NewspaperFrontPageZoomTemplate`, `NewspaperFrontPageZoomTemplatePro`।
  - **`maps-and-data/` (`Maps-And-Data`):** `MapFlyoverRouteTemplate`, `OfflineMapRouteTemplate`, `TimelineHistoryTemplate`, `TimelineSlide`, `AnimatedChartStatTemplate`, `BarChartRaceTemplate`।
  - **`science-and-math/` (`Science-And-Math-25D`):** `Science25D16x9Template`, `ExplodedView25DTemplate`, `MathSplit16x9Template`, `ManimHybridTemplate`, `DiagramLabelCalloutTemplate`, `ProcessFlowTemplate`, `MindMapTreeTemplate`, `FormulaSheetSummaryTemplate`, `CodeAlgoDryRunTemplate`, `ChemReactionBalancerTemplate`, `QuadraticOppositeRootsKatex`, `SimpleInterestKatex`।
  - **`exam-and-teaching/` (`Exam-And-Teaching`):** `LessonIntroHookTemplate`, `ChapterSummaryOutroTemplate`, `QuizMcqTemplate`, `FlashcardFlipRecallTemplate`, `CommonMistakeFixTemplate`, `ComparisonSplitTemplate`, `ComparisonSplit`, `BengaliGrammarVocabTemplate`, `KidsStoryMathTemplate`, `BulletPointsSlide`, `DefinitionCard`, `MatchTheFollowingTemplate`, `FillInTheBlanksClozeTemplate`, `QuoteFlashcardVSAQTemplate`, `GrammarTransformLabTemplate`, `BonganubadLineByLineTemplate`, `DialogueChatScriptTemplate`, `NewspaperReportFormatTemplate`, `EssayMindmapOutlineTemplate` (+ `theme-kit/` ১৮-থিম × ৯-ব্যাকগ্রাউন্ড ইঞ্জিন)।
  - **`deshexam/` (`DeshExam`):** `DeshExamLaunch`, `DeshExamQuiz`, `DeshExamResult`।
  - **`shorts-and-overlays/` (`Shorts-And-Overlays`):** `Shorts9x16Template` (Top 150px, Bottom 360px, Right 120px UI safe-zone), `YouTubeSubscribeNudge`, `ArchivalCreditPillOverlay`, `KineticLyricsSubtitleTemplate`, `ProductReviewReel` (9:16), `SimpleInterestKatex9x16` (9:16), `QuadraticOppositeRootsKatex9x16` (9:16)।
  - **`effects-and-mockups/` (`Effects-And-Mockups`):** `MockupGalleryShowcase`, `EffectsGalleryShowcase`, `TvSignalOffEffectDemo`।

---

## ৩. স্টুডিও-গ্রেড ভিজ্যুয়াল স্ট্যান্ডার্ড (BG, Cards & TitleBadge)

- সাধারণ ফ্ল্যাট `radial-gradient` না লিখে **`<StudioBackdrop frame={frame} theme="physics|biology|literature|quiz|cosmos" gridStyle="dots|blueprint|none" />`** ব্যবহার করো।
- সাধারণ `div` কার্ডের বদলে **`<GlassCard accent="..." focused={...} sheenProgress={...}>`** ব্যবহার করো যাতে টপ-লেফট কী-লাইট বেভেল, অ্যাকসেন্ট রিম স্ট্রিপ এবং অ্যানিমেটেড শিন সুইপ থাকে।
- **YouTube রিটেনশন `TitleBadge` নিয়ম:** ফাইনাল ভিডিওতে কখনো `MUSE ... TEMPLATE` প্লেসহোল্ডার কিকার থাকবে না। সিনেম্যাটিক ভিজ্যুয়াল সিনে (ম্যাপ, এক্সপ্লোডেড ভিউ, মাইন্ড ম্যাপ, 2.5D ডায়াগ্রাম) `hideAfterFrames={105}` (৩.৫ সেকেন্ড পর অটো ফেড-আউট) ব্যবহার করো; শুধু নোট/কুইজ/ফর্মুলা স্লাইডে শিরোনাম স্থায়ী রাখো।
- **৫-সেকেন্ড ভিজ্যুয়াল অ্যাক্টিভিটি ও বিট-বাই-বিট সিঙ্ক রুল (বাধ্যতামূলক):**
  - কোনো ফাইনাল ভিডিওতে **৫ সেকেন্ডের বেশি সময় স্ক্রিন স্থির বা অ্যাক্টিভিটি-শূন্য থাকবে না** — প্রতি ৩–৫ সেকেন্ড পরপর VO-এর কথার সাথে মিল রেখে নতুন ভিজ্যুয়াল অ্যাক্টিভিটি (ফটোরিয়েলিস্টিক ইমেজ/কাট, কাইনেটিক টেক্সট পপ, হাইলাইটার আন্ডারলাইন, কলআউট, ক্যামেরা জুম/প্যান বা ডায়াগ্রাম রিভিল) আসতে হবে।
  - **প্রয়োজন ছাড়া জেনেরিক কার্ড টেমপ্লেট চাপিয়ে দেওয়া নিষেধ:** `StarterTemplates`-এর কার্ড টেমপ্লেট তখনই ব্যবহার করবে যখন তা দৃশ্যের সাথে সত্যিই মানানসই; নাহলে বিট-বাই-বিট টাইমস্ট্যাম্প অনুযায়ী ফটোরিয়েলিস্টিক ছবি (`image-generator`) + কাস্টম 2.5D অ্যানিমেশন ও কাইনেটিক টেক্সট বানাবে।
  - **SFX সংযম ও নিখুঁত ইমপ্যাক্ট সিঙ্ক:** SFX শুধু আসল ভিজ্যুয়াল ইমপ্যাক্ট ফ্রেমেই (`volume: 0.18–0.28`) বাজবে — কখনো VO-এর সাথে অমিল বা অপ্রয়োজনীয় পপ সাউন্ড নয়।

---

## ৪. মিডিয়া, অডিও ও সাবটাইটেল

- লোকাল অ্যাসেট `public/` ফোল্ডারে রেখে সবসময় **`staticFile('path/to/file')`** দিয়ে লোড করো।
- **রয়্যালটি-ফ্রি SFX লাইব্রেরি (`public/sfx/`, ১১টি WAV — অ্যানিমেশন অনুযায়ী সঠিক সাউন্ড বেছে নাও, সব জায়গায় `pop` স্প্যাম করবে না):**
  - `bar_rise.wav` → চার্ট বার বা প্রগ্রেস গ্রো করা | `card_flip.wav` → 3D ফ্ল্যাশকার্ড ফ্লিপ | `key_click.wav` → কোড লাইন এক্সিকিউশন | `console_beep.wav` → কনসোল আউটপুট প্রিন্ট | `chalk_write.wav` → হোয়াইটবোর্ড/সূত্র লেখা | `wrong_buzz.wav` → ভুল উত্তর/Exam Trap | `whoosh_cam.wav` → ক্যামেরা জুম/প্যান | `pop_soft.wav` → নোড/পাতা পপ-ইন | `tick_light.wav` → সূক্ষ্ম মাইক্রো-টিক | `card_reveal.wav` → হিরো কার্ড রিভিল | `success_chime.wav` → সঠিক উত্তর/ফাইনাল সারাংশ।
- Manim বা অন্যান্য MP4 যুক্ত করতে `<OffthreadVideo>` (অথবা `@remotion/media`-এর `<Video>`) ব্যবহার করো এবং `trimBefore={sec * fps}` দিয়ে ট্রিম করো।
- ভয়েসওভার ও BGM-এর জন্য `<Audio>` ব্যবহার করো; ভয়েস চলাকালীন BGM ডাকিং (`volume` ফাংশন) দিয়ে চূড়ান্ত মিক্স `-16` থেকে `-14 LUFS` রাখো।
- `.srt` বাংলা সাবটাইটেলের জন্য `@remotion/captions`-এর `parseSrt()` + `useDelayRender()` ব্যবহার করো।

---

## ৫. Windows প্রিভিউ, টাইপ-চেক ও রেন্ডারিং লুপ

Windows PowerShell-এ `npx`/`npm` স্ক্রিপ্ট পলিসিতে আটকালে সবসময় **`npx.cmd`** ও **`npm.cmd`** ব্যবহার করো।

```powershell
cd "remotion-studio"

# ১. টাইপ-চেক (সব এডিটের পর বাধ্যতামূলক)
npx.cmd tsc --noEmit

# ২. লাইভ Studio প্রিভিউ (http://localhost:3000/<CompositionId>)
npx.cmd remotion studio src/index.tsx --port=3000

# ৩. সিঙ্গেল ফ্রেম QA স্টিল (দ্রুত যাচাই)
npx.cmd remotion still <CompositionId> out/still.png --frame=150

# ৪. ড্রাফট / টেস্ট রেন্ডার (দ্রুত চেক)
npx.cmd remotion render <CompositionId> out/draft.mp4 --scale=0.5 --crf=28

# ৫. ফাইনাল 1080p রেন্ডার (QA PASS-এর পর)
npx.cmd remotion render <CompositionId> out/final.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
```

- **Studio Preview ≠ Final Render:** Preview বা Draft রেন্ডার কখনো Final হিসেবে দেবে না।
- **প্রমাণভিত্তিক QA:** রেন্ডার বা লাইভ ব্রাউজার ভিউ চোখে না দেখে (বাংলা যুক্তাক্ষর, ওভারল্যাপ, ক্লিপিং, অডিও সিঙ্ক) কখনো QA PASS ঘোষণা করবে না।

বিস্তারিত কোড রেসিপির জন্য [references/recipes.md](./references/recipes.md) পড়ো।
