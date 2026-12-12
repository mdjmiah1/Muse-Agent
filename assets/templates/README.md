# MUSE Starter Templates

নতুন ভিডিও শুরু করার সময় শূন্য থেকে কোড না লিখে নিচের ক্যাটাগরি-ভিত্তিক রেডিমেড টেমপ্লেট কপি করে ব্যবহার করো। সবগুলো `remotion-studio/src/kit25d-templates/`-এ ক্যাটাগরি ফোল্ডার অনুযায়ী সাজানো আছে এবং Remotion Studio-র **`StarterTemplates`** ফোল্ডারে একই ক্যাটাগরিতে প্রিভিউ করা যায়।

---

## ১. Documentary & Vox-Style (`documentary-vox/` → `StarterTemplates/Documentary-Vox`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `DocumentHighlightCutoutTemplate` | `1920×1080`, 30 fps | Vox-স্টাইল পুরোনো সংবাদপত্র / পাণ্ডুলিপি / পাঠ্যবই জুম-ইন, হলুদ মার্কার হাইলাইট, ছেঁড়া কাগজ (torn-paper) পপ-আউট ও আর্কাইভ সিল (`StampSlam`) | `remotion-studio/src/kit25d-templates/documentary-vox/DocumentHighlightCutoutTemplate.tsx` |
| `DocumentaryQuotePhotoTemplate` | `1920×1080`, 30 fps | ফটোরিয়েলিস্টিক বা আর্কাইভ ছবির ওপর 2.5D Ken Burns, লাইন-বাই-লাইন বাংলা উক্তি রিভিল, আন্ডারলাইন হাইলাইট ও `DocumentaryLowerThird` (`cinematic-full` ও `archival-frame` উভয় মোড) | `remotion-studio/src/kit25d-templates/documentary-vox/DocumentaryQuotePhotoTemplate.tsx` |
| `BeforeAfterRevealTemplate` | `1920×1080`, 30 fps | আগে বনাম পরে স্লাইডিং কার্টেন ওয়াইপ রিভিল (গ্লোয়িং হ্যান্ডেল, ৫০/৫০ তুলনা কার্ড ও বটম টেকওয়ে বার; ছবি বা কাস্টম 2.5D ভিজ্যুয়াল উভয় সাপোর্ট) | `remotion-studio/src/kit25d-templates/documentary-vox/BeforeAfterRevealTemplate.tsx` |
| `EvidencePinboardConnectTemplate` | `1920×1080`, 30 fps | Johnny Harris / ডিটেক্টিভ কর্কবোর্ডে পিন করা প্রমাণ কার্ড ও লাল সুতার (Red-Yarn) ক্যাটিনারি কানেকশন + 2.5D ক্যামেরা ট্যুর ও `StampSlam` | `remotion-studio/src/kit25d-templates/documentary-vox/EvidencePinboardConnectTemplate.tsx` |
| `MultiHeadlineMontageTemplate` | `1920×1080`, 30 fps | ফাস্ট-কাট ৪টি ছেঁড়া সংবাদপত্রের হেডলাইন স্ল্যাম, মার্কার হাইলাইট ও শেষে কৌতূহল-জাগানো হুক প্রশ্ন (ডকুমেন্টারি কোল্ড-ওপেনার) | `remotion-studio/src/kit25d-templates/documentary-vox/MultiHeadlineMontageTemplate.tsx` |
| `MagnifierLensInspectTemplate` | `1920×1080`, 30 fps | পিক্সেল-লকড চলমান ম্যাগনিফাইং গ্লাস / X-Ray স্ক্যানার লেন্স (`2.15×` জুম) + অটো-পজিশনড ইনস্পেকশন কলআউট কার্ড (`optical-glass` ও `xray-cyan` মোড) | `remotion-studio/src/kit25d-templates/documentary-vox/MagnifierLensInspectTemplate.tsx` |
| `ParallaxPhotoCutoutTemplate` | `1920×1080`, 30 fps | ৩-স্তরের 2.5D ডেপথ কাটআউট স্যান্ডউইচ (দূরের ব্যাকগ্রাউন্ড + মাঝের স্তরে বিশাল কাইনেটিক টাইপোগ্রাফি + সামনে কাটআউট সাবজেক্ট ও ক্যামেরা-গ্লুড `Callout`) | `remotion-studio/src/kit25d-templates/documentary-vox/ParallaxPhotoCutoutTemplate.tsx` |
| `KineticStatHeroRevealTemplate` | `1920×1080`, 30 fps | Vox / Kurzgesagt বিগ-নাম্বার বাংলা কাউন্টার + ১০×১০ (১০০ ঘরের) ইলুমিনেটেড ওয়াফল/পিক্টোগ্রাম গ্রিড ও সাব-ফ্যাক্ট স্পটলাইট | `remotion-studio/src/kit25d-templates/documentary-vox/KineticStatHeroRevealTemplate.tsx` |
| `SplitScreenEventCompareTemplate` | `1920×1080`, 30 fps | "একই সময়ে দুই প্রান্তে" ডুয়াল-ইভেন্ট স্প্লিট স্ক্রিন (মাঝে সমান্তরাল সাল ঘড়ি, দুই পাশে Ken Burns ভিউপোর্ট ও নিচে ঐতিহাসিক যোগসূত্র বার) | `remotion-studio/src/kit25d-templates/documentary-vox/SplitScreenEventCompareTemplate.tsx` |
| `BookPageFlipRevealTemplate` | `1920×1080`, 30 fps | রিয়ালিস্টিক ৩ডি বইয়ের পাতা ওল্টানো (`perspective` ৩ডি পেজ-টার্ন, দুই স্তবকের মার্কার হাইলাইট ও ভাবার্থ/পরীক্ষা নোট পৃষ্ঠা) | `remotion-studio/src/kit25d-templates/documentary-vox/BookPageFlipRevealTemplate.tsx` |
| `ChapterTitleCardCinematicTemplate` | `1920×1080`, 30 fps | লং-ফর্ম ভিডিওর অধ্যায় বিভাজক সিনেম্যাটিক চ্যাপ্টার কার্ড (বিশাল ব্যাকড্রপ সংখ্যা `০২`, গ্লোয়িং হরাইজন লাইন ও চ্যাপ্টার প্রগ্রেস ডট) | `remotion-studio/src/kit25d-templates/documentary-vox/ChapterTitleCardCinematicTemplate.tsx` |
| `ClassifiedDossierFolderTemplate` | `1920×1080`, 30 fps | ম্যানিলা আর্কাইভ ফাইল ফোল্ডার ৩ডি খোলা, পেপারক্লিপ ব্লুপ্রিন্ট এবং কালো রিডাকশন বার সরে গোপন তথ্য প্রকাশ (Un-redaction reveal + `StampSlam`) | `remotion-studio/src/kit25d-templates/documentary-vox/ClassifiedDossierFolderTemplate.tsx` |
| `SatelliteRadarTargetZoomTemplate` | `1920×1080`, 30 fps | ৩-ধাপে স্যাটেলাইট ট্যাকটিক্যাল জুম, ভেক্টর উপকূল/রাডার ম্যাপ, লাইভ GPS স্থানাঙ্ক ও উচ্চতা মিটার, `TargetReticle` ও ক্যামেরা-গ্লুড `Callout` | `remotion-studio/src/kit25d-templates/documentary-vox/SatelliteRadarTargetZoomTemplate.tsx` |
| `AnatomyCrossSectionLayersTemplate` | `1920×1080`, 30 fps | উপর থেকে গভীরে এলিভেটর-ড্রপ ফুল-উইডথ কাট-অ্যাওয়ে স্তর বিশ্লেষণ + লাইভ গভীরতা, তাপমাত্রা ও চাপ মিটার (সমুদ্র, বায়ুমণ্ডল, ভূ-অভ্যন্তর) | `remotion-studio/src/kit25d-templates/documentary-vox/AnatomyCrossSectionLayersTemplate.tsx` |
| `ScaleSizeComparisonTemplate` | `1920×1080`, 30 fps | Kurzgesagt-স্টাইল আসল গাণিতিক অনুপাতে উচ্চতা ও স্কেল তুলনা (ক্যামেরা এক্সপোনেনশিয়াল জুম-আউট হলে আগের অট্টালিকা এভারেস্টের পাশে ছোট হয়ে যায়) | `remotion-studio/src/kit25d-templates/documentary-vox/ScaleSizeComparisonTemplate.tsx` |
| `CausalDominoChainTemplate` | `1920×1080`, 30 fps | ২.৫ডি কারণ → ফলাফল চেইন রিঅ্যাকশন (৪টি ডমিনো পিলার হেলে পড়া, শকওয়েভ রিং, `FlowCurve`/`FlowDots` ও সমাধান বার) | `remotion-studio/src/kit25d-templates/documentary-vox/CausalDominoChainTemplate.tsx` |
| `MicrofilmReelCarouselTemplate` | `1920×1080`, 30 fps | ভিন্টেজ ৩৫মিমি পারফোরেটেড ফিল্মস্ট্রিপ রিল ও প্রজেক্টর লাইট গেট (শাটার অ্যাডভান্স ক্লিক, সেপিয়া আর্কাইভ প্লেট ও সালভিত্তিক ইতিহাস কনসোল) | `remotion-studio/src/kit25d-templates/documentary-vox/MicrofilmReelCarouselTemplate.tsx` |
| `MythVsRealityStampBreakTemplate` | `1920×1080`, 30 fps | প্রচলিত ভুল ধারণা কার্ডে লাল স্ট্যাম্প পড়ে ফাটল ধরে দু’টুকরো হয়ে সরে যাওয়া ও পেছন থেকে ২.৫ডি প্রমাণ ডায়াগ্রামসহ আসল সত্য বেরিয়ে আসা | `remotion-studio/src/kit25d-templates/documentary-vox/MythVsRealityStampBreakTemplate.tsx` |
| `BrowserResearchScrollZoomTemplate` | `1920×1080`, 30 fps | ডার্ক-গ্লাস রিসার্চ ব্রাউজার পেজ স্মুথ স্ক্রল, ২.৫ডি টিল্ট-জুম, মার্কার হাইলাইট ও মূল উপসংহার ৩ডি কার্ড হয়ে ভেসে ওঠা | `remotion-studio/src/kit25d-templates/documentary-vox/BrowserResearchScrollZoomTemplate.tsx` |
| `SupplyChainSankeyFlowTemplate` | `1920×1080`, 30 fps | ১০০% উৎস থেকে ৩টি আনুপাতিক চওড়া রিবনে শাখা-প্রশাখা প্রবাহ (Sankey Stream + চলমান শক্তি কণা ও সমতা সমীকরণ) | `remotion-studio/src/kit25d-templates/documentary-vox/SupplyChainSankeyFlowTemplate.tsx` |
| `HistoricalBioDossierCardTemplate` | `1920×1080`, 30 fps | বিজ্ঞানী ও পথিকৃতের আর্কাইভ মিউজিয়াম ডসিয়ার (যন্ত্র/প্রতীক ডিসপ্লে, জীবনকাল ফলক, ৩টি কালানুক্রমিক অবদান কার্ড ও সিলমোহর — অ্যাভাটারমুক্ত) | `remotion-studio/src/kit25d-templates/documentary-vox/HistoricalBioDossierCardTemplate.tsx` |
| `BlueprintXrayScannerTemplate` | `1920×1080`, 30 fps | চলমান X-Ray স্ক্যান-বিমের ভেতর দিয়ে যন্ত্রের বাস্তব বাইরের কাঠামো থেকে ভেতরের ব্লুপ্রিন্ট ও বাংলা লেবেল-কলআউট উন্মোচন (`turbine`, `steam`, `fiber`, `all`) | `remotion-studio/src/kit25d-templates/documentary-vox/BlueprintXrayScannerTemplate.tsx` |
| `ChronoDialTimeLapseTemplate` | `1920×1080`, 30 fps | NatGeo-স্টাইল পিতলের ক্রোনোমিটার ডায়াল ঘুরে ৪টি যুগে ২.৫ডি দৃশ্য ও বাংলা যুগ-ক্যাপশন রূপান্তর (`delta`, `drift`, `city`, `all`) | `remotion-studio/src/kit25d-templates/documentary-vox/ChronoDialTimeLapseTemplate.tsx` |
| `RadarPolygonCompareTemplate` | `1920×1080`, 30 fps | ৫-মাপকাঠির গ্লোয়িং রাডার/পেন্টাগন চার্টে দুই বিষয়ের তুলনা, পলিগন ওভারলে, শতাংশ-বার সারাংশ ও সোর্স কার্ড | `remotion-studio/src/kit25d-templates/documentary-vox/RadarPolygonCompareTemplate.tsx` |
| `PowerNetworkGraphTemplate` | `1920×1080`, 30 fps | ক্ষমতা, অর্থ ও সংযোগের ডেটা-চালিত নেটওয়ার্ক গ্রাফ (রিং-ভিত্তিক নোড, গ্লোয়িং প্রবাহ, ক্যামেরা স্পটলাইট জুম ও পাথ ট্রেস) | `remotion-studio/src/kit25d-templates/documentary-vox/PowerNetworkGraphTemplate.tsx` |
| `PowersOfTenTunnelZoomTemplate` | `1920×1080`, 30 fps | ম্যাক্রো থেকে মাইক্রো (১০⁰ → ১০⁻⁹ মিটার) টানেল জুম, স্কেল-রিং ও লাইভ স্কেল রুলার (`leaf`, `body`, `drop`, `all`) | `remotion-studio/src/kit25d-templates/documentary-vox/PowersOfTenTunnelZoomTemplate.tsx` |
| `BorderTerritoryShiftTemplate` | `1920×1080`, 30 fps | অফলাইন SVG সীমান্ত পরিবর্তন ও ভূখণ্ড দখল/বিভাজন ম্যাপ (পাথ-মর্ফ, তীর প্রবাহ ও "মূল প্রভাব" শতাংশ কার্ড) | `remotion-studio/src/kit25d-templates/documentary-vox/BorderTerritoryShiftTemplate.tsx` |
| `BorderTerritoryShiftProTemplate` | `1920×1080`, 30 fps | Pro আপগ্রেডেড সীমান্ত পরিবর্তন ম্যাপ (পরিবর্তনশীল সীমান্তে ডায়নামিক ক্যামেরা জুম, অটো-সেন্ট্রয়েড লেবেল, হ্যাচড ডিস্পিউটেড জোন ও বেজিয়ার এরিয়া) | `remotion-studio/src/kit25d-templates/documentary-vox/BorderTerritoryShiftProTemplate.tsx` |
| `StockCrashSpikeChartTemplate` | `1920×1080`, 30 fps | অর্থনীতি, শেয়ার বাজার বা সূচকের উত্থান-পতন লাইন চার্ট, ইভেন্ট পজ-কলআউট, লাল ক্র্যাশ ফ্ল্যাশ ও কী-ইনসাইট বার | `remotion-studio/src/kit25d-templates/documentary-vox/StockCrashSpikeChartTemplate.tsx` |
| `InterceptedRadioCommsTemplate` | `1920×1080`, 30 fps | মিশন কন্ট্রোল / গোপন রেডিও বার্তা ও টেলিমেট্রি ট্রান্সক্রিপ্ট (CRT স্ক্যানলাইন, অসিলোস্কোপ, ৪৮-বার ওয়েভফর্ম ও ক্রিটিক্যাল অ্যালার্ট) | `remotion-studio/src/kit25d-templates/documentary-vox/InterceptedRadioCommsTemplate.tsx` |
| `AudioWaveformSpeechTemplate` | `1920×1080`, 30 fps | ঐতিহাসিক ভাষণ, পডকাস্ট ও সাক্ষাৎকার অডিও প্লেয়ার (অ্যানালগ VU মিটার, ৬০-বার হরিজন্টাল/সার্কুলার ওয়েভফর্ম, লাইন হাইলাইট ও লোয়ার-থার্ড — অ্যাভাটারমুক্ত) | `remotion-studio/src/kit25d-templates/documentary-vox/AudioWaveformSpeechTemplate.tsx` |
| `KenBurnsGridMontageTemplate` | `1920×1080`, 30 fps | ২/৩-ছবির সিনেম্যাটিক B-Roll কোলাজ (`triptych-3`, `split-asym-3`, `dual-wide`) + অটো ফোকাস-গ্লো ও Ken Burns প্যান-জুম | `remotion-studio/src/kit25d-templates/documentary-vox/KenBurnsGridMontageTemplate.tsx` |
| `CourtArticleLawTemplate` | `1920×1080`, 30 fps | সংবিধান, আইন ও আদালতের রায় ডসিয়ার (দাঁড়িপাল্লা ফিজিক্স, `**...**` হাইলাইটার সোয়াইপ, অভিযোগ বনাম রায় ও গ্যাভেল সিলমোহর) | `remotion-studio/src/kit25d-templates/documentary-vox/CourtArticleLawTemplate.tsx` |
| `NewspaperFrontPageZoomTemplate` | `1920×1080`, 30 fps | ঐতিহাসিক সংবাদপত্রের প্রথম পাতা স্পিন-ইন, ২.৫ডি ক্যামেরা কলাম জুম, হলুদ মার্কার সুইপ ও আধুনিক বাংলা সারাংশ পিল | `remotion-studio/src/kit25d-templates/documentary-vox/NewspaperFrontPageZoomTemplate.tsx` |
| `NewspaperFrontPageZoomTemplatePro` | `1920×1080`, 30 fps | HTML/CSS ভিত্তিক Pro সংবাদপত্রের প্রথম পাতা (`Stage`, `interpolateCamera`, `HighlighterSweep`), কলাম জুম ও ভাসমান সারাংশ-পিল | `remotion-studio/src/kit25d-templates/documentary-vox/NewspaperFrontPageZoomTemplatePro.tsx` |

## ২. Maps, Timelines & Data (`maps-and-data/` → `StarterTemplates/Maps-And-Data`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `MapFlyoverRouteTemplate` | `1920×1080`, 30 fps | MapLibre ম্যাপ ফ্লাইওভার ও রুট অ্যানিমেশন (`@turf/turf` রুট, Voyager/Dark/Satellite, বাংলা দূরত্ব কাউন্টার ও টাইমলাইন বার) | `remotion-studio/src/kit25d-templates/maps-and-data/MapFlyoverRouteTemplate.tsx` |
| `OfflineMapRouteTemplate` | `1920×1080`, 30 fps | ১০০% অফলাইন Vox-স্টাইল ভেক্টর রুট ম্যাপ অ্যানিমেশন | `remotion-studio/src/kit25d-templates/maps-and-data/OfflineMapRouteTemplate.tsx` |
| `TimelineHistoryTemplate` | `1920×1080`, 30 fps | 2.5D ক্যামেরা-প্যানিং টাইমলাইন (ইতিহাস, আবিষ্কার, জীবনচক্র) | `remotion-studio/src/kit25d-templates/maps-and-data/TimelineHistoryTemplate.tsx` |
| `TimelineSlide` | `1920×1080`, 30 fps | একনজরে সময়রেখা স্লাইড (সেগমেন্ট-বাই-সেগমেন্ট গ্লোয়িং ট্র্যাক, সাল পিল ও `GlassCard` ঘটনা কার্ড) | `remotion-studio/src/kit25d-templates/maps-and-data/TimelineSlide.tsx` |
| `AnimatedChartStatTemplate` | `1920×1080`, 30 fps | অ্যানিমেটেড বার + ডোনাট চার্ট ও পরিসংখ্যান (লাইভ বাংলা কাউন্টার, কী-ইনসাইট কার্ড ও বিল্ট-ইন SFX) | `remotion-studio/src/kit25d-templates/maps-and-data/AnimatedChartStatTemplate.tsx` |
| `BarChartRaceTemplate` | `1920×1080`, 30 fps | ডায়নামিক বার-চার্ট রেস ডেটা অ্যানিমেশন (বছরভিত্তিক র‍্যাঙ্কিং ও বাংলা সংখ্যা) | `remotion-studio/src/kit25d-templates/maps-and-data/BarChartRaceTemplate.tsx` |

## ৩. Science, Math & 2.5D (`science-and-math/` → `StarterTemplates/Science-And-Math-25D`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `Science25D16x9Template` | `1920×1080`, 30 fps | 16:9 2.5D বিজ্ঞান ও ভূগোল ব্যাখ্যা | `remotion-studio/src/kit25d-templates/science-and-math/Science25D16x9Template.tsx` |
| `ExplodedView25DTemplate` | `1920×1080`, 30 fps | 2.5D আইসোমেট্রিক এক্সপ্লোডেড ভিউ ও কলআউট (স্তরভিত্তিক আলাদা হওয়া, অ্যালাইনমেন্ট রেইল ও অটো-ক্ল্যাম্পড `Callout`) | `remotion-studio/src/kit25d-templates/science-and-math/ExplodedView25DTemplate.tsx` |
| `MathSplit16x9Template` | `1920×1080`, 30 fps | Class 9–12 গণিত (বাঁয়ে 2.5D চিত্র + ডানে ভগ্নাংশসহ হোয়াইটবোর্ড) | `remotion-studio/src/kit25d-templates/science-and-math/MathSplit16x9Template.tsx` |
| `ManimHybridTemplate` | `1920×1080`, 30 fps | Manim + Remotion Hybrid (অটো-অফসেট যুক্ত যাতে নিচের বার অক্ষ না ঢাকে) | `remotion-studio/src/kit25d-templates/science-and-math/ManimHybridTemplate.tsx` ও `assets/templates/manim/hybrid_starter_scene.py` |
| `DiagramLabelCalloutTemplate` | `1920×1080`, 30 fps | 2.5D চিহ্নিত চিত্র ও ক্যামেরা স্পটলাইট জুম (অটো-ক্ল্যাম্পড `Callout` ব্যাজ সহ) | `remotion-studio/src/kit25d-templates/science-and-math/DiagramLabelCalloutTemplate.tsx` |
| `ProcessFlowTemplate` | `1920×1080`, 30 fps | ধাপে ধাপে প্রক্রিয়া ও ফ্লোচার্ট (`FlowCurve` + `FlowDots` + সক্রিয় ধাপ স্পটলাইট) | `remotion-studio/src/kit25d-templates/science-and-math/ProcessFlowTemplate.tsx` |
| `MindMapTreeTemplate` | `1920×1080`, 30 fps | 2.5D ক্যাটাগরি ট্রি ও মাইন্ড ম্যাপ (রুট → ২–৪টি শাখা → উপ-উদাহরণ পাতা, গ্লোয়িং `FlowCurve`, ক্যামেরা জুম ও বিল্ট-ইন SFX) | `remotion-studio/src/kit25d-templates/science-and-math/MindMapTreeTemplate.tsx` |
| `FormulaSheetSummaryTemplate` | `1920×1080`, 30 fps | পরীক্ষার সূত্র ও দ্রুত রিভিশন (`KaTeX` ২×২ গ্রিড + প্রতীক পরিচিতি বার) | `remotion-studio/src/kit25d-templates/science-and-math/FormulaSheetSummaryTemplate.tsx` |
| `CodeAlgoDryRunTemplate` | `1920×1080`, 30 fps | ICT / প্রোগ্রামিং কোড ড্রাই-রান (ল্যাপটপ মকআপ, হাইলাইটেড লাইন, লাইভ RAM ভ্যারিয়েবল ও কনসোল আউটপুট + বিল্ট-ইন SFX) | `remotion-studio/src/kit25d-templates/science-and-math/CodeAlgoDryRunTemplate.tsx` |
| `ChemReactionBalancerTemplate` | `1920×1080`, `26s` (dynamic, Zod schema + props) | ধাপে ধাপে রাসায়নিক সমীকরণ সমতাকরণ (২.৫ডি সিস-স ব্যালেন্স মিটার, কণা কাউন্ট ও অ্যানিমেটেড সহগ) | `remotion-studio/src/kit25d-templates/science-and-math/chem-balancer/ChemReactionBalancerTemplate.tsx` |
| `QuadraticOppositeRootsKatex` | `1920×1080` / `1080×1920`, `86.2s` (2586f, Zod schema `bn/en/hi`) | দ্বিঘাত সমীকরণের সমান ও বিপরীত চিহ্নযুক্ত বীজের শর্ত (`ax²+bx+c=0`, KaTeX চকবোর্ড প্যারালাক্স; ১৬:৯ ও `QuadraticOppositeRootsKatex9x16`) | `remotion-studio/src/kit25d-templates/science-and-math/QuadraticOppositeRootsKatex.tsx` |
| `SimpleInterestKatex` | `1920×1080` / `1080×1920`, `43.3s` (1298f, Zod schema `bn/en/hi` + অডিও) | সরল সুদের অঙ্ক (দ্বিগুণ হওয়ার শর্ত ও সূত্রের বিশ্লেষণ, KaTeX চকবোর্ড + `simple-interest-vo/sfx.wav`; ১৬:৯ ও `SimpleInterestKatex9x16`) | `remotion-studio/src/kit25d-templates/science-and-math/SimpleInterestKatex.tsx` |

## ৪. Exam & Teaching Slides (`exam-and-teaching/` → `StarterTemplates/Exam-And-Teaching`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `LessonIntroHookTemplate` | `1920×1080`, 30 fps | সিনেম্যাটিক ভিডিও ইন্ট্রো ও কৌতূহল হুক (৩-ধাপে: কৌতূহল প্রশ্ন → অধ্যায়ের শিরোনাম → ১–৬ কার্ড রোডম্যাপ) | `remotion-studio/src/kit25d-templates/exam-and-teaching/LessonIntroHookTemplate.tsx` |
| `ChapterSummaryOutroTemplate` | `1920×1080`, 30 fps | অধ্যায়ের সারাংশ + কমেন্ট চ্যালেঞ্জ ও পরবর্তী পর্বের আউট্রো (৩ রিক্যাপ কার্ড + স্প্লিট ক্লোজিং) | `remotion-studio/src/kit25d-templates/exam-and-teaching/ChapterSummaryOutroTemplate.tsx` |
| `QuizMcqTemplate` | `1920×1080`, `18s` (dynamic, 18 themes × 9 BG styles + Zod schema) | ইন্টার‍্যাক্টিভ মাল্টি-প্রশ্ন MCQ কুইজ (১৮ থিম, ২×২ ক/খ/গ/ঘ গ্রিড, কাউন্টডাউন বার ও ব্যাখ্যা ব্যানার) | `remotion-studio/src/kit25d-templates/exam-and-teaching/QuizMcqTemplate.tsx` |
| `FlashcardFlipRecallTemplate` | `1920×1080`, 30 fps | ৩ডি ফ্লিপ অ্যাক্টিভ-রিকল ফ্ল্যাশকার্ড (ভাবার টাইমার → 3D `rotateY` ফ্লিপ → উত্তর ও ব্যাখ্যা + বিল্ট-ইন SFX) | `remotion-studio/src/kit25d-templates/exam-and-teaching/FlashcardFlipRecallTemplate.tsx` |
| `CommonMistakeFixTemplate` | `1920×1080`, 30 fps | ভুল বনাম সঠিক / Exam Trap (লাল ক্রস-আউট কার্ড → অ্যানিমেটেড তীর → সবুজ সঠিক কার্ড + প্রমাণ টিপস; KaTeX ও বাংলা উভয় সাপোর্ট) | `remotion-studio/src/kit25d-templates/exam-and-teaching/CommonMistakeFixTemplate.tsx` |
| `ComparisonSplitTemplate` | `1920×1080`, 30 fps | পাশাপাশি তুলনা (`A vs B` — কোষ, AC/DC, বেগ/দ্রুতি ইত্যাদি) | `remotion-studio/src/kit25d-templates/exam-and-teaching/ComparisonSplitTemplate.tsx` |
| `ComparisonSplit` | `1920×1080`, 30 fps | বাংলা "বনাম" ডুয়াল-প্যানেল তুলনা (স্লাইড-ইন `GlassCard` প্যানেল ও ১–৪ সারিবদ্ধ হাইলাইট) | `remotion-studio/src/kit25d-templates/exam-and-teaching/ComparisonSplit.tsx` |
| `BengaliGrammarVocabTemplate` | `1920×1080`, 30 fps | বাংলা/ইংরেজি ব্যাকরণ, সন্ধি-সমাস ও শব্দ-বিশ্লেষণ (অ্যানিমেটেড টাইল + উদাহরণ বাক্য) | `remotion-studio/src/kit25d-templates/exam-and-teaching/BengaliGrammarVocabTemplate.tsx` |
| `KidsStoryMathTemplate` | `1920×1080`, 30 fps | ছোটদের গল্পভিত্তিক গণিত (`RiggedBunny` + `TallyCountGroup` + আপেল বাগান) | `remotion-studio/src/kit25d-templates/exam-and-teaching/KidsStoryMathTemplate.tsx` |
| `BulletPointsSlide` | `1920×1080`, 30 fps | মূল পয়েন্ট স্লাইড (গ্লোয়িং প্রগ্রেস রেইল, বাংলা নম্বর ব্যাজ ১–৪ ও `GlassCard` স্পটলাইট) | `remotion-studio/src/kit25d-templates/exam-and-teaching/BulletPointsSlide.tsx` |
| `DefinitionCard` | `1920×1080`, 30 fps | পরিভাষা ও সংজ্ঞা কার্ড (বাঁয়ে মূল শব্দ হিরো প্যানেল, ডানে শব্দ-বাই-শব্দ সংজ্ঞা, উদাহরণ ও সূত্র) | `remotion-studio/src/kit25d-templates/exam-and-teaching/DefinitionCard.tsx` |
| `MatchTheFollowingTemplate` | `1920×1080`, `13.5s` (dynamic, 18 themes × 9 BG styles + custom image) | স্তম্ভ মেলাও — অ্যানিমেটেড SVG Bezier লাইন সংযোগ ও ব্যাখ্যা কার্ড (`theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/MatchTheFollowing/MatchTheFollowingTemplate.tsx` |
| `FillInTheBlanksClozeTemplate` | `1920×1080`, `15s` (dynamic, 18 themes × 9 BG styles + custom image) | শূন্যস্থান পূরণ / ক্লোজ টেস্ট (বড় ফন্টে প্রশ্ন, ২×২ অপশন গ্রিড, থিংকিং টাইমার ও ব্যাখ্যা; `theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/FillInTheBlanks/FillInTheBlanksClozeTemplate.tsx` |
| `QuoteFlashcardVSAQTemplate` | `1920×1080`, `16.5s` (dynamic, 18 themes × 9 BG styles + custom image) | ২০ শব্দের উদ্ধৃতিভিত্তিক অতি-সংক্ষিপ্ত প্রশ্নোত্তর (VSAQ + কীওয়ার্ড হাইলাইট; `theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/QuoteFlashcardVSAQ/QuoteFlashcardVSAQTemplate.tsx` |
| `GrammarTransformLabTemplate` | `1920×1080`, `18s` (dynamic, 18 themes × 9 BG styles + custom image) | বাংলা ব্যাকরণ রূপান্তর ল্যাব (সমাস, বাচ্য ও বাক্য পরিবর্তন + সূত্র ব্যাজ; `theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/GrammarTransformLab/GrammarTransformLabTemplate.tsx` |
| `BonganubadLineByLineTemplate` | `1920×1080`, `23s` (dynamic, 18 themes × 9 BG styles + custom image) | লাইন-বাই-লাইন ইংরেজি থেকে চলিত বাংলা বঙ্গানুবাদ + শব্দার্থ ও চূড়ান্ত অনুবাদ (`theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/BonganubadLineByLine/BonganubadLineByLineTemplate.tsx` |
| `DialogueChatScriptTemplate` | `1920×1080`, `16s` (dynamic, 18 themes × 9 BG styles + custom image) | দুই বন্ধুর কাল্পনিক সংলাপ চ্যাট-বাবল স্ক্রিপ্ট (মাধ্যমিক/উচ্চমাধ্যমিক বাংলা; `theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/DialogueChatScript/DialogueChatScriptTemplate.tsx` |
| `NewspaperReportFormatTemplate` | `1920×1080`, `12.7s` (dynamic, 18 themes × 9 BG styles + custom image) | সংবাদপত্রের প্রতিবেদন ফরম্যাট (শিরোনাম, স্থান-তারিখ ও মূল অংশ জোন-বাই-জোন কলআউট; `theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/NewspaperReportFormat/NewspaperReportFormatTemplate.tsx` |
| `EssayMindmapOutlineTemplate` | `1920×1080`, `18.3s` (dynamic, 18 themes × 9 BG styles + custom image) | ৪০০ শব্দের প্রবন্ধ রচনার মাইন্ডম্যাপ ব্লুপ্রিন্ট ও উদ্ধৃতি কার্ড (`theme-kit`) | `remotion-studio/src/kit25d-templates/exam-and-teaching/theme-kit/templates/EssayMindmapOutline/EssayMindmapOutlineTemplate.tsx` |

## ৫. DeshExam Academy (`deshexam/` → `StarterTemplates/DeshExam`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `DeshExamLaunch` | `1920×1080`, 30 fps | DeshExam ব্র্যান্ডেড লঞ্চ ইন্ট্রো | `remotion-studio/src/kit25d-templates/deshexam/DeshExamLaunch.tsx` |
| `DeshExamQuiz` | `1920×1080`, 30 fps | DeshExam মাল্টি-কোয়েশ্চেন কুইজ | `remotion-studio/src/kit25d-templates/deshexam/DeshExamQuiz.tsx` |
| `DeshExamResult` | `1920×1080`, 30 fps | DeshExam ফলাফল ও ট্রফি স্ক্রিন | `remotion-studio/src/kit25d-templates/deshexam/DeshExamResult.tsx` |

## ৬. Shorts & Broadcast Overlays (`shorts-and-overlays/` → `StarterTemplates/Shorts-And-Overlays`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `Shorts9x16Template` | `1080×1920`, 30 fps | YouTube Shorts / Instagram Reels (Top 150px, Bottom 360px, Right 120px UI safe-zone যুক্ত) | `remotion-studio/src/kit25d-templates/shorts-and-overlays/Shorts9x16Template.tsx` |
| `YouTubeSubscribeNudge` | `1920×1080`, 30 fps | YouTube Subscribe + Bell অ্যানিমেটেড লোয়ার-থার্ড ওভারলে (কার্সর ক্লিক, `✓ Subscribed`, বেল উইগল ও ক্লিক/ডিং SFX) | `remotion-studio/src/kit25d-templates/shorts-and-overlays/YouTubeSubscribeNudge.tsx` |
| `ArchivalCreditPillOverlay` | `1920×1080`, 30 fps (Transparent) | আর্কাইভ সূত্র, লোকেশন বা সিমুলেশন ক্রেডিট দেখানোর স্বচ্ছ লোয়ার-থার্ড/কর্নার পিল ওভারলে (১২০ ফ্রেম, পালস ডট ও ৪ কর্নার সাপোর্ট) | `remotion-studio/src/kit25d-templates/shorts-and-overlays/ArchivalCreditPillOverlay.tsx` |
| `KineticLyricsSubtitleTemplate` | `1920×1080` / `9:16`, 30 fps | ৩৭টি শব্দ-বাই-শব্দ কাইনেটিক বাংলা সাবটাইটেল ও লিরিক্স স্টাইল (`pop`, `karaoke`, `newsTicker`, `stamp`, `emojiSticker`, `all` ইত্যাদি; স্বচ্ছ ওভারলেও সাপোর্টেড) | `remotion-studio/src/kit25d-templates/shorts-and-overlays/KineticLyricsSubtitleTemplate.tsx` |
| `ProductReviewReel` | `1080×1920`, `25s` (dynamic, 10 studio BG styles + custom image) | প্রোডাক্ট রিভিউ ভার্টিকাল রিল (হুক, প্রোডাক্ট ইন্ট্রো, ফিচার কার্ড, অভিজ্ঞতা, দাম ও CTA; Reels সেফ-জোন) | `remotion-studio/src/kit25d-templates/shorts-and-overlays/ProductReviewReel.tsx` |
| `SimpleInterestKatex9x16` | `1080×1920`, `43.3s` (1298f, Zod schema `bn/en/hi`) | সরল সুদের অঙ্কের ৯:১৬ ভার্টিকাল Reels/Shorts সংস্করণ (KaTeX চকবোর্ড + অডিও) | `remotion-studio/src/kit25d-templates/science-and-math/SimpleInterestKatex.tsx` |
| `QuadraticOppositeRootsKatex9x16` | `1080×1920`, `86.2s` (2586f, Zod schema `bn/en/hi`) | দ্বিঘাত সমীকরণের বীজের শর্তের ৯:১৬ ভার্টিকাল Reels/Shorts সংস্করণ (KaTeX চকবোর্ড) | `remotion-studio/src/kit25d-templates/science-and-math/QuadraticOppositeRootsKatex.tsx` |

## ৭. Effects & Physical Mockups (`effects-and-mockups/` → `StarterTemplates/Effects-And-Mockups`)

| Template | Resolution / FPS | কোথায় ব্যবহার করবে | সোর্স ফাইল |
|---|---|---|---|
| `MockupGalleryShowcase` | `1920×1080`, 30 fps | ১৬টি রিয়েলিস্টিক ফিজিক্যাল মকআপ গ্যালারি (`mockups.tsx`) | `remotion-studio/src/kit25d-templates/effects-and-mockups/MockupGalleryShowcase.tsx` |
| `EffectsGalleryShowcase` | `1920×1080`, 30 fps | ভিজ্যুয়াল এফেক্ট শোকেস | `remotion-studio/src/kit25d-templates/effects-and-mockups/EffectsGalleryShowcase.tsx` |
| `TvSignalOffEffectDemo` | `1920×1080`, 30 fps | CRT টিভি সিগন্যাল-অফ ট্রানজিশন ও এফেক্ট | `remotion-studio/src/kit25d-templates/effects-and-mockups/TvSignalOffEffectDemo.tsx` |

---

## Manim Starter Templates (`assets/templates/manim/`)

সবগুলো `#081626` ব্যাকগ্রাউন্ড ও Remotion Hybrid safe-zone (`y ∈ [-2.0, +2.2]`) মেনে লেখা (LaTeX ছাড়াই চলে):

| File | Class | কী কাজে ব্যবহার করবে |
|---|---|---|
| `hybrid_starter_scene.py` | `HybridStarterScene` | সাধারণ ফাংশন গ্রাফ + Remotion Hybrid স্টার্টার |
| `algebra_steps_template.py` | `AlgebraStepsTemplate` | বীজগণিত সমীকরণ ধাপে ধাপে সমাধান (`2x + 6 = 14 → x = 4`) |
| `trig_unit_circle_template.py` | `TrigUnitCircleTemplate` | ত্রিকোণমিতি ইউনিট সার্কেল ও লাইভ `sin(θ)` তরঙ্গ |
| `geometry_3d_template.py` | `Geometry3DTemplate` | `ThreeDScene` অরবিটিং ক্যামেরাসহ 3D জ্যামিতি (সিলিন্ডার ও গোলক) |
| `examples/` (`8 scenes`) | `examples/README.md` | Manim Community Example Gallery (MIT) থেকে বাছাইকৃত ৮টি LaTeX-মুক্ত উদাহরণ (ভেন ডায়াগ্রাম, কোণ, সাইন-কস, argmin, এরিয়া, ভেক্টর, 3D সারফেস) |
