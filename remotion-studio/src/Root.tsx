import React from 'react';
import {Composition, Folder} from 'remotion';
import {AllMotionsDemo} from './AllMotionsDemo';
import {AllTransitionsDemo} from './AllTransitionsDemo';
import {PhotosynthesisExplainer} from './projects/photosynthesis/PhotosynthesisExplainer';
import {EP01_TOTAL_FRAMES, GangaRiverEp01} from './projects/ganga-ep01/GangaRiverEp01';
import {CH3_TOTAL_FRAMES, Chandrayaan3VoxDemo} from './projects/chandrayaan-3/Chandrayaan3VoxDemo';
import {FullStory25D} from './projects/gadha-story-25d/FullStory25D';
import {ESKER_TOTAL_FRAMES, EskerVideo} from './projects/esker-explainer/EskerVideo';
import {DeshExamSampleGyaanchakshu50Q, TOTAL_GYAAN50Q} from './projects/gyaanchakshu-project-files/src/Composition';
import {Kit25DDemo} from './kit25d-demos/Kit25DDemo';
import {WaterCycle25DDemo} from './kit25d-demos/WaterCycle25DDemo';
import {Volcano25DDemo} from './kit25d-demos/Volcano25DDemo';
import {HumanHeart25DDemo} from './kit25d-demos/HumanHeart25DDemo';
import {ElectricCircuit25DDemo} from './kit25d-demos/ElectricCircuit25DDemo';
import {PrismLight25DDemo} from './kit25d-demos/PrismLight25DDemo';
import {SolarEclipse25DDemo} from './kit25d-demos/SolarEclipse25DDemo';
import {PlantCellZoom25DDemo} from './kit25d-demos/PlantCellZoom25DDemo';
import {SolarPanel25DDemo} from './kit25d-demos/SolarPanel25DDemo';
import {AtmosphereLayers25DDemo} from './kit25d-demos/AtmosphereLayers25DDemo';
import {Pythagoras25DDemo} from './kit25d-demos/Pythagoras25DDemo';
import {ManimHybridMathDemo} from './kit25d-demos/ManimHybridMathDemo';
import {Class10TrigSolve25DDemo} from './kit25d-demos/Class10TrigSolve25DDemo';
import {JogAnkoManimHybridDemo} from './kit25d-demos/JogAnkoManimHybridDemo';
import {TuktukJog25DDemo} from './kit25d-demos/TuktukJog25DDemo';
import {
  AnatomyCrossSectionLayersTemplate,
  AnimatedChartStatTemplate,
  ARCHIVAL_CREDIT_PILL_DURATION,
  archivalCreditPillDefaultProps,
  ArchivalCreditPillOverlay,
  AUDIO_WAVEFORM_SPEECH_DURATION,
  audioWaveformSpeechDefaultProps,
  AudioWaveformSpeechTemplate,
  BarChartRaceTemplate,
  BlueprintXrayScannerTemplate,
  blueprintDefaultProps,
  BeforeAfterRevealTemplate,
  BengaliGrammarVocabTemplate,
  BookPageFlipRevealTemplate,
  BORDER_TERRITORY_SHIFT_DURATION,
  BORDER_TERRITORY_SHIFT_PRO_DURATION,
  borderTerritoryShiftDefaultProps,
  borderTerritoryShiftProDefaultProps,
  BorderTerritoryShiftProTemplate,
  BorderTerritoryShiftTemplate,
  BrowserResearchScrollZoomTemplate,
  BulletPointsSlide,
  calculateBlueprintMetadata,
  calculateChronoMetadata,
  calculateKineticMetadata,
  calculatePowerNetworkMetadata,
  calculatePowersOfTenMetadata,
  CausalDominoChainTemplate,
  ChapterSummaryOutroTemplate,
  ChapterTitleCardCinematicTemplate,
  chronoDefaultProps,
  ChronoDialTimeLapseTemplate,
  ClassifiedDossierFolderTemplate,
  CodeAlgoDryRunTemplate,
  CommonMistakeFixTemplate,
  ComparisonSplit,
  ComparisonSplitTemplate,
  COURT_ARTICLE_LAW_DURATION,
  courtArticleLawDefaultProps,
  CourtArticleLawTemplate,
  defaultQuizMulti,
  defaultRadarProps,
  DefinitionCard,
  DeshExamLaunch,
  DeshExamQuiz,
  DeshExamResult,
  DiagramLabelCalloutTemplate,
  DocumentaryQuotePhotoTemplate,
  DocumentHighlightCutoutTemplate,
  EffectsGalleryShowcase,
  EvidencePinboardConnectTemplate,
  ExplodedView25DTemplate,
  FlashcardFlipRecallTemplate,
  FormulaSheetSummaryTemplate,
  HistoricalBioDossierCardTemplate,
  INTERCEPTED_RADIO_COMMS_DURATION,
  interceptedRadioCommsDefaultProps,
  InterceptedRadioCommsTemplate,
  KEN_BURNS_GRID_MONTAGE_DURATION,
  kenBurnsGridMontageDefaultProps,
  KenBurnsGridMontageTemplate,
  KidsStoryMathTemplate,
  KineticLyricsSubtitleTemplate,
  kineticSubtitleDefaultProps,
  KineticStatHeroRevealTemplate,
  LessonIntroHookTemplate,
  MagnifierLensInspectTemplate,
  ManimHybridTemplate,
  MapFlyoverRouteTemplate,
  MathSplit16x9Template,
  MicrofilmReelCarouselTemplate,
  MindMapTreeTemplate,
  MockupGalleryShowcase,
  MultiHeadlineMontageTemplate,
  MythVsRealityStampBreakTemplate,
  NEWSPAPER_FRONT_PAGE_ZOOM_DURATION,
  NEWSPAPER_FRONT_PAGE_ZOOM_PRO_DURATION,
  newspaperFrontPageZoomDefaultProps,
  newspaperFrontPageZoomProDefaultProps,
  NewspaperFrontPageZoomTemplate,
  NewspaperFrontPageZoomTemplatePro,
  OfflineMapRouteTemplate,
  ParallaxPhotoCutoutTemplate,
  powerNetworkGraphDefaultProps,
  PowerNetworkGraphTemplate,
  powersOfTenDefaultProps,
  PowersOfTenTunnelZoomTemplate,
  ProcessFlowTemplate,
  QuizMcqTemplate,
  RadarPolygonCompareTemplate,
  SatelliteRadarTargetZoomTemplate,
  ScaleSizeComparisonTemplate,
  Science25D16x9Template,
  Shorts9x16Template,
  SplitScreenEventCompareTemplate,
  STOCK_CRASH_SPIKE_DURATION,
  stockCrashSpikeChartDefaultProps,
  StockCrashSpikeChartTemplate,
  SupplyChainSankeyFlowTemplate,
  TimelineHistoryTemplate,
  TimelineSlide,
  TvSignalOffEffectDemo,
  YouTubeSubscribeNudge,
} from './kit25d-templates';
import {CaptionStylesDemo} from './captions';
import {ArmanCharacterDemo, PostmanCharacterDemo, PriyaCharacterDemo, ThreeCharacterDemo} from './characters';
import {
  CameraMoveDemo,
  CrossfadeDemo,
  CutDemo,
  DiagramToDiagramDemo,
  FadeThroughDemo,
  MorphDemo,
  SlideDemo,
  WhiteboardClearDemo,
} from './demos';
import {
  AnimatedEmojiLibraryDemo,
  CheckMarkEmojiDemo,
  ClapEmojiDemo,
  DiagramBuildDemo,
  FireEmojiDemo,
  FoldedHandsEmojiDemo,
  GraphDrawDemo,
  HtmlInCanvasDemo,
  IndexFingerEmojiDemo,
  KineticTypographyDemo,
  KolkataDarjeelingMapDemo,
  LightBulbEmojiDemo,
  LogoRevealDemo,
  MapRouteDrawDemo,
  MapLibreRouteDemo,
  NumberCounterDemo,
  PartyingFaceEmojiDemo,
  ParticleBurstDemo,
  PointerHighlightDemo,
  RaisingHandsEmojiDemo,
  RedHeartEmojiDemo,
  RocketEmojiDemo,
  SmileEmojiDemo,
  SparklesEmojiDemo,
  StarStruckEmojiDemo,
  ShapeMorphDemo,
  StepRevealDemo,
  ThinkingFaceEmojiDemo,
  ThumbsDownEmojiDemo,
  ThumbsUpEmojiDemo,
  TextRevealDemo,
  WhiteboardStrokeDemo,
  VintageWaterCycleDemo,
  WatercolorMapDemo,
} from './motion-demos';

const width = 1280;
const height = 720;
const fps = 30;
const regularDemoFrames = 112;
const diagramDemoFrames = 113;
const motionDemoFrames = 150;

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Projects">
      <Composition
        id="Chandrayaan3VoxDemo"
        component={Chandrayaan3VoxDemo}
        durationInFrames={CH3_TOTAL_FRAMES}
        fps={fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="DeshExamGangaEp01"
        component={GangaRiverEp01}
        durationInFrames={EP01_TOTAL_FRAMES}
        fps={fps}
        width={1920}
        height={1080}
      />
      <Composition id="PhotosynthesisExplainerV01" component={PhotosynthesisExplainer} durationInFrames={1943} fps={fps} width={1920} height={1080} />
      <Composition id="GadhaStory25D" component={FullStory25D} durationInFrames={4050} fps={fps} width={1080} height={1920} />
      <Composition id="EskerExplainer35s" component={EskerVideo} durationInFrames={ESKER_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="Gyaanchakshu50Q" component={DeshExamSampleGyaanchakshu50Q} durationInFrames={TOTAL_GYAAN50Q} fps={fps} width={1920} height={1080} />
    </Folder>
    <Folder name="Library">
      <Folder name="Transition-And-Motion-Demos">
        <Folder name="Transitions">
          <Composition id="CutDemo" component={CutDemo} durationInFrames={regularDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="CrossfadeDemo" component={CrossfadeDemo} durationInFrames={regularDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="FadeThroughDemo" component={FadeThroughDemo} durationInFrames={regularDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="SlideDemo" component={SlideDemo} durationInFrames={regularDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="MorphDemo" component={MorphDemo} durationInFrames={diagramDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="CameraMoveDemo" component={CameraMoveDemo} durationInFrames={diagramDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="WhiteboardClearDemo" component={WhiteboardClearDemo} durationInFrames={diagramDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="DiagramToDiagramDemo" component={DiagramToDiagramDemo} durationInFrames={diagramDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="AllTransitions30s" component={AllTransitionsDemo} durationInFrames={900} fps={fps} width={width} height={height} />
        </Folder>
        <Folder name="Animated-Emojis">
          <Composition id="SmileEmojiDemo" component={SmileEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="AnimatedEmojiLibraryDemo" component={AnimatedEmojiLibraryDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="ThinkingFaceEmojiDemo" component={ThinkingFaceEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="StarStruckEmojiDemo" component={StarStruckEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="PartyingFaceEmojiDemo" component={PartyingFaceEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="FireEmojiDemo" component={FireEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="SparklesEmojiDemo" component={SparklesEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="RedHeartEmojiDemo" component={RedHeartEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="ThumbsUpEmojiDemo" component={ThumbsUpEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="ThumbsDownEmojiDemo" component={ThumbsDownEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="RaisingHandsEmojiDemo" component={RaisingHandsEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="IndexFingerEmojiDemo" component={IndexFingerEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="LightBulbEmojiDemo" component={LightBulbEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="RocketEmojiDemo" component={RocketEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="CheckMarkEmojiDemo" component={CheckMarkEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="ClapEmojiDemo" component={ClapEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="FoldedHandsEmojiDemo" component={FoldedHandsEmojiDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
        </Folder>
        <Folder name="Map-Motions">
          <Composition id="MapRouteDrawDemo" component={MapRouteDrawDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="MapLibreRouteDemo" component={MapLibreRouteDemo} durationInFrames={300} fps={fps} width={width} height={height} />
          <Composition id="KolkataDarjeelingMapDemo" component={KolkataDarjeelingMapDemo} durationInFrames={300} fps={fps} width={width} height={height} />
          <Composition id="WatercolorMapDemo" component={WatercolorMapDemo} durationInFrames={300} fps={fps} width={width} height={height} />
        </Folder>
        <Folder name="Text-And-Data-Motions">
          <Composition id="KineticTypographyDemo" component={KineticTypographyDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="TextRevealDemo" component={TextRevealDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="LogoRevealDemo" component={LogoRevealDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="NumberCounterDemo" component={NumberCounterDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="WhiteboardStrokeDemo" component={WhiteboardStrokeDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="GraphDrawDemo" component={GraphDrawDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="HtmlInCanvasDemo" component={HtmlInCanvasDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="ShapeMorphDemo" component={ShapeMorphDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="ParticleBurstDemo" component={ParticleBurstDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="DiagramBuildDemo" component={DiagramBuildDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="PointerHighlightDemo" component={PointerHighlightDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="StepRevealDemo" component={StepRevealDemo} durationInFrames={motionDemoFrames} fps={fps} width={width} height={height} />
          <Composition id="VintageWaterCycleDemo" component={VintageWaterCycleDemo} durationInFrames={270} fps={fps} width={width} height={height} />
          <Composition id="AllMotions30s" component={AllMotionsDemo} durationInFrames={900} fps={fps} width={width} height={height} />
        </Folder>
      </Folder>
    <Folder name="Demos-25D">
      <Composition id="Kit25DDemo" component={Kit25DDemo} durationInFrames={240} fps={fps} width={1920} height={1080} />
      <Composition id="WaterCycle25DDemo" component={WaterCycle25DDemo} durationInFrames={450} fps={fps} width={1920} height={1080} />
      <Composition id="Volcano25DDemo" component={Volcano25DDemo} durationInFrames={420} fps={fps} width={1920} height={1080} />
      <Composition id="HumanHeart25DDemo" component={HumanHeart25DDemo} durationInFrames={420} fps={fps} width={1920} height={1080} />
      <Composition id="ElectricCircuit25DDemo" component={ElectricCircuit25DDemo} durationInFrames={420} fps={fps} width={1920} height={1080} />
      <Composition id="PrismLight25DDemo" component={PrismLight25DDemo} durationInFrames={420} fps={fps} width={1920} height={1080} />
      <Composition id="SolarEclipse25DDemo" component={SolarEclipse25DDemo} durationInFrames={420} fps={fps} width={1920} height={1080} />
      <Composition id="PlantCellZoom25DDemo" component={PlantCellZoom25DDemo} durationInFrames={420} fps={fps} width={1920} height={1080} />
      <Composition id="SolarPanel25DDemo" component={SolarPanel25DDemo} durationInFrames={450} fps={fps} width={1920} height={1080} />
      <Composition id="AtmosphereLayers25DDemo" component={AtmosphereLayers25DDemo} durationInFrames={1800} fps={fps} width={1920} height={1080} />
      <Composition id="Pythagoras25DDemo" component={Pythagoras25DDemo} durationInFrames={480} fps={fps} width={1920} height={1080} />
      <Composition id="ManimHybridMathDemo" component={ManimHybridMathDemo} durationInFrames={360} fps={fps} width={1920} height={1080} />
      <Composition id="Class10TrigSolve25DDemo" component={Class10TrigSolve25DDemo} durationInFrames={600} fps={fps} width={1920} height={1080} />
      <Composition id="JogAnkoManimHybridDemo" component={JogAnkoManimHybridDemo} durationInFrames={360} fps={fps} width={1920} height={1080} />
      <Composition id="TuktukJog25DDemo" component={TuktukJog25DDemo} durationInFrames={360} fps={fps} width={1920} height={1080} />
    </Folder>
    <Folder name="StarterTemplates">
      <Folder name="Documentary-Vox">
        <Composition
          id="DocumentHighlightCutoutTemplate"
          component={DocumentHighlightCutoutTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            paperStyle: 'newspaper',
            masthead: 'বঙ্গদর্শন ঐতিহাসিক গেজেট',
            dateLine: 'কলকাতা · ১৬ অক্টোবর, ১৯০৫',
            headline: 'বঙ্গভঙ্গের বিরুদ্ধে বাংলাজুড়ে স্বদেশী আন্দোলন',
            stampLabel: '★ ঐতিহাসিক দলিল',
            enableSfx: true,
          }}
        />
        <Composition
          id="DocumentaryQuotePhotoTemplate"
          component={DocumentaryQuotePhotoTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            imagePath: 'templates/documentary-vox/space_dream_observatory.jpg',
            layout: 'cinematic-full',
            photoGrade: 'cinematic',
            letterbox: true,
            speakerName: 'ড. এ.পি.জে. আব্দুল কালাম',
            speakerHighlight: '(১৯৩১–২০১৫)',
            enableSfx: true,
          }}
        />
        <Composition
          id="BeforeAfterRevealTemplate"
          component={BeforeAfterRevealTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'জলবায়ু পরিবর্তন: হিমালয় নদীখাতের রূপান্তর',
            beforeImage: 'templates/documentary-vox/river_gorge_healthy_before.jpg',
            afterImage: 'templates/documentary-vox/river_gorge_drought_after.jpg',
            beforeBadge: 'আগে · হিমবাহ-পুষ্ট খরস্রোতা নদী',
            afterBadge: 'পরে · হিমবাহ ক্ষয় ও তীব্র খরা',
            enableSfx: true,
          }}
        />
        <Composition
          id="EvidencePinboardConnectTemplate"
          component={EvidencePinboardConnectTemplate}
          durationInFrames={420}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            boardTitle: '১৮৫৭ সালের মহাবিদ্রোহের মূল যোগসূত্র',
            stampLabel: '★ ঐতিহাসিক যোগসূত্র',
            enableSfx: true,
          }}
        />
        <Composition
          id="MultiHeadlineMontageTemplate"
          component={MultiHeadlineMontageTemplate}
          durationInFrames={300}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            finaleKicker: 'স্পেস ডকুমেন্টারি · বিশেষ অনুসন্ধান',
            finaleQuestion: 'কীভাবে অসম্ভবকে সম্ভব করল ভারতের বিজ্ঞানীরা?',
            enableSfx: true,
          }}
        />
        <Composition
          id="MagnifierLensInspectTemplate"
          component={MagnifierLensInspectTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'দেবপ্রয়াগে গঙ্গা নদীর উৎপত্তি পর্যবেক্ষণ',
            imagePath: 'templates/documentary-vox/confluence_inspect_aerial.jpg',
            lensMode: 'optical-glass',
            enableSfx: true,
          }}
        />
        <Composition
          id="ParallaxPhotoCutoutTemplate"
          component={ParallaxPhotoCutoutTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            backdropWord: 'চন্দ্রযান-৩',
            backgroundImagePath: 'templates/documentary-vox/lunar_south_pole_horizon.jpg',
            title: 'বিক্রম ল্যান্ডার ·',
            highlightText: 'শিবশক্তি পয়েন্ট',
            enableSfx: true,
          }}
        />
        <Composition
          id="KineticStatHeroRevealTemplate"
          component={KineticStatHeroRevealTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'পৃথিবীর পৃষ্ঠে জল বনাম স্থলভাগের প্রকৃত অনুপাত',
            primaryPercent: 71,
            subHighlightCount: 3,
            enableSfx: true,
          }}
        />
        <Composition
          id="SplitScreenEventCompareTemplate"
          component={SplitScreenEventCompareTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            syncEraLabel: 'একই সময়কাল · ১৭৬০ – ১৮৩০ খ্রিস্টাব্দ',
            enableSfx: true,
          }}
        />
        <Composition
          id="BookPageFlipRevealTemplate"
          component={BookPageFlipRevealTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            bookTitle: 'চল্ চল্ চল্ · জাগরণের কবিতা',
            authorLine: 'কাজী নজরুল ইসলাম (১৮৯৯ – ১৯৭৬)',
            enableSfx: true,
          }}
        />
        <Composition
          id="ChapterTitleCardCinematicTemplate"
          component={ChapterTitleCardCinematicTemplate}
          durationInFrames={180}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            chapterIndex: 2,
            totalChapters: 4,
            chapterTitle: 'হিমালয় পেরিয়ে বিশাল সমভূমিতে প্রবেশ',
            imagePath: 'templates/documentary-vox/indo_gangetic_plains_dawn.jpg',
            enableSfx: true,
          }}
        />
        <Composition
          id="ClassifiedDossierFolderTemplate"
          component={ClassifiedDossierFolderTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            coverTitle: 'পোখরান-১ মহাফেজখানা ফাইল (১৯৭৪)',
            finalStampLabel: '✓ ডিক্লাসিফায়েড দলিল',
            enableSfx: true,
          }}
        />
        <Composition
          id="SatelliteRadarTargetZoomTemplate"
          component={SatelliteRadarTargetZoomTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            missionTitle: 'কেন ভারতের সব রকেট শ্রীহরিকোটা থেকেই উৎক্ষেপণ হয়?',
            targetLatDeg: 13.72,
            targetLonDeg: 80.23,
            enableSfx: true,
          }}
        />
        <Composition
          id="AnatomyCrossSectionLayersTemplate"
          component={AnatomyCrossSectionLayersTemplate}
          durationInFrames={420}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'মহাসাগরের ৫টি গভীরতা স্তর: পৃষ্ঠতল থেকে মারিয়ানা ট্রেঞ্চ',
            enableSfx: true,
          }}
        />
        <Composition
          id="ScaleSizeComparisonTemplate"
          component={ScaleSizeComparisonTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'মানবনির্মিত স্থাপত্য বনাম মাউন্ট এভারেস্ট: আসল উচ্চতার তুলনা',
            enableSfx: true,
          }}
        />
        <Composition
          id="CausalDominoChainTemplate"
          component={CausalDominoChainTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'গ্রিনহাউস ইফেক্ট থেকে সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি: ৪-ধাপের চেইন রিঅ্যাকশন',
            enableSfx: true,
          }}
        />
        <Composition
          id="MicrofilmReelCarouselTemplate"
          component={MicrofilmReelCarouselTemplate}
          durationInFrames={420}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'ভারতের স্বাধীনতা সংগ্রামের ৪টি প্রধান অধ্যায় (১৯০৫ – ১৯৪৭)',
            enableSfx: true,
          }}
        />
        <Composition
          id="MythVsRealityStampBreakTemplate"
          component={MythVsRealityStampBreakTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            mythStampLabel: '✕ ভুল ধারণা!',
            enableSfx: true,
          }}
        />
        <Composition
          id="BrowserResearchScrollZoomTemplate"
          component={BrowserResearchScrollZoomTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            popoutMetric: '৩০০+ রৌদ্রোজ্জ্বল দিন / বছর',
            enableSfx: true,
          }}
        />
        <Composition
          id="SupplyChainSankeyFlowTemplate"
          component={SupplyChainSankeyFlowTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'পৃথিবীর উত্তাপের সমতা (Heat Budget): ১০০ একক সৌরশক্তির বিভাজন',
            sourceTotalUnits: 100,
            enableSfx: true,
          }}
        />
        <Composition
          id="HistoricalBioDossierCardTemplate"
          component={HistoricalBioDossierCardTemplate}
          durationInFrames={390}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            subjectName: 'আচার্য জগদীশচন্দ্র বসু',
            stampLabel: '★ ভারতীয় বিজ্ঞানের পথিকৃৎ',
            enableSfx: true,
          }}
        />
        <Composition
          id="BlueprintXrayScannerTemplate"
          component={BlueprintXrayScannerTemplate}
          durationInFrames={840}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={blueprintDefaultProps}
          calculateMetadata={calculateBlueprintMetadata}
        />
        <Composition
          id="ChronoDialTimeLapseTemplate"
          component={ChronoDialTimeLapseTemplate}
          durationInFrames={1140}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={chronoDefaultProps}
          calculateMetadata={calculateChronoMetadata}
        />
        <Composition
          id="RadarPolygonCompareTemplate"
          component={RadarPolygonCompareTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={defaultRadarProps}
        />
        <Composition
          id="PowerNetworkGraphTemplate"
          component={PowerNetworkGraphTemplate}
          durationInFrames={577}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={powerNetworkGraphDefaultProps}
          calculateMetadata={calculatePowerNetworkMetadata}
        />
        <Composition
          id="PowersOfTenTunnelZoomTemplate"
          component={PowersOfTenTunnelZoomTemplate}
          durationInFrames={990}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={powersOfTenDefaultProps}
          calculateMetadata={calculatePowersOfTenMetadata}
        />
        <Composition
          id="BorderTerritoryShiftTemplate"
          component={BorderTerritoryShiftTemplate}
          durationInFrames={BORDER_TERRITORY_SHIFT_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={borderTerritoryShiftDefaultProps}
        />
        <Composition
          id="BorderTerritoryShiftProTemplate"
          component={BorderTerritoryShiftProTemplate}
          durationInFrames={BORDER_TERRITORY_SHIFT_PRO_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={borderTerritoryShiftProDefaultProps}
        />
        <Composition
          id="StockCrashSpikeChartTemplate"
          component={StockCrashSpikeChartTemplate}
          durationInFrames={STOCK_CRASH_SPIKE_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={stockCrashSpikeChartDefaultProps}
        />
        <Composition
          id="InterceptedRadioCommsTemplate"
          component={InterceptedRadioCommsTemplate}
          durationInFrames={INTERCEPTED_RADIO_COMMS_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={interceptedRadioCommsDefaultProps}
        />
        <Composition
          id="AudioWaveformSpeechTemplate"
          component={AudioWaveformSpeechTemplate}
          durationInFrames={AUDIO_WAVEFORM_SPEECH_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={audioWaveformSpeechDefaultProps}
        />
        <Composition
          id="KenBurnsGridMontageTemplate"
          component={KenBurnsGridMontageTemplate}
          durationInFrames={KEN_BURNS_GRID_MONTAGE_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={kenBurnsGridMontageDefaultProps}
        />
        <Composition
          id="CourtArticleLawTemplate"
          component={CourtArticleLawTemplate}
          durationInFrames={COURT_ARTICLE_LAW_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={courtArticleLawDefaultProps}
        />
        <Composition
          id="NewspaperFrontPageZoomTemplate"
          component={NewspaperFrontPageZoomTemplate}
          durationInFrames={NEWSPAPER_FRONT_PAGE_ZOOM_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={newspaperFrontPageZoomDefaultProps}
        />
        <Composition
          id="NewspaperFrontPageZoomTemplatePro"
          component={NewspaperFrontPageZoomTemplatePro}
          durationInFrames={NEWSPAPER_FRONT_PAGE_ZOOM_PRO_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={newspaperFrontPageZoomProDefaultProps}
        />
      </Folder>
      <Folder name="Maps-And-Data">
        <Composition
          id="MapFlyoverRouteTemplate"
          component={MapFlyoverRouteTemplate}
          durationInFrames={660}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'গঙ্গা নদীর যাত্রাপথ (Voyager ম্যাপ)',
            totalDistanceKm: 2525,
            mapStyle: 'voyager',
          }}
        />
        <Composition
          id="MapFlyoverDarkTemplate"
          component={MapFlyoverRouteTemplate}
          durationInFrames={660}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'গঙ্গা নদীর যাত্রাপথ (Dark ডকুমেন্টারি ম্যাপ)',
            totalDistanceKm: 2525,
            mapStyle: 'dark',
          }}
        />
        <Composition
          id="MapFlyoverSatelliteTemplate"
          component={MapFlyoverRouteTemplate}
          durationInFrames={660}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'গঙ্গা নদীর যাত্রাপথ (Satellite ম্যাপ)',
            totalDistanceKm: 2525,
            mapStyle: 'satellite',
          }}
        />
        <Composition
          id="OfflineMapRouteTemplate"
          component={OfflineMapRouteTemplate}
          durationInFrames={480}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'গঙ্গা নদীর যাত্রাপথ (১০০% অফলাইন Vox ম্যাপ)',
            totalDistanceKm: 2525,
            theme: 'editorial-dark',
            enableSfx: true,
          }}
        />
        <Composition id="TimelineHistoryTemplate" component={TimelineHistoryTemplate} durationInFrames={360} fps={fps} width={1920} height={1080} />
        <Composition id="TimelineSlide" component={TimelineSlide} durationInFrames={270} fps={fps} width={1920} height={1080} />
        <Composition
          id="AnimatedChartStatTemplate"
          component={AnimatedChartStatTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'পৃথিবীর বায়ুমণ্ডলে গ্যাসের শতকরা হার',
            theme: 'biology',
            enableSfx: true,
          }}
        />
        <Composition
          id="BarChartRaceTemplate"
          component={BarChartRaceTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'ভারতের শীর্ষ ৫ রাজ্যের জনসংখ্যা পরিবর্তন (কোটি)',
            unitLabel: 'কোটি',
          }}
        />
      </Folder>
      <Folder name="Science-And-Math-25D">
        <Composition id="Science25D16x9Template" component={Science25D16x9Template} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition
          id="ExplodedView25DTemplate"
          component={ExplodedView25DTemplate}
          durationInFrames={360}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'সৌরকোষের অভ্যন্তরীণ স্তরসমূহ (Exploded View)',
            theme: 'physics',
          }}
        />
        <Composition id="MathSplit16x9Template" component={MathSplit16x9Template} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition id="ManimHybridTemplate" component={ManimHybridTemplate} durationInFrames={360} fps={fps} width={1920} height={1080} />
        <Composition id="DiagramLabelCalloutTemplate" component={DiagramLabelCalloutTemplate} durationInFrames={360} fps={fps} width={1920} height={1080} />
        <Composition id="ProcessFlowTemplate" component={ProcessFlowTemplate} durationInFrames={360} fps={fps} width={1920} height={1080} />
        <Composition
          id="MindMapTreeTemplate"
          component={MindMapTreeTemplate}
          durationInFrames={660}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'একনজরে পদার্থের শ্রেণিবিভাগ',
            rootTitle: 'পদার্থের ভৌত অবস্থা',
            rootSubtitle: 'Classification of Matter',
            theme: 'cosmos',
          }}
        />
        <Composition id="FormulaSheetSummaryTemplate" component={FormulaSheetSummaryTemplate} durationInFrames={330} fps={fps} width={1920} height={1080} />
        <Composition
          id="CodeAlgoDryRunTemplate"
          component={CodeAlgoDryRunTemplate}
          durationInFrames={420}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'লুপ কীভাবে কাজ করে? (ধাপে ধাপে ড্রাই-রান)',
            language: 'Python 3',
            enableSfx: true,
          }}
        />
      </Folder>
      <Folder name="Characters">
        <Composition id="ArmanCharacterDemo" component={ArmanCharacterDemo} durationInFrames={180} fps={fps} width={1920} height={1080} />
        <Composition id="PriyaCharacterDemo" component={PriyaCharacterDemo} durationInFrames={180} fps={fps} width={1920} height={1080} />
        <Composition id="PostmanCharacterDemo" component={PostmanCharacterDemo} durationInFrames={180} fps={fps} width={1920} height={1080} />
        <Composition id="ThreeCharacterDemo" component={ThreeCharacterDemo} durationInFrames={180} fps={fps} width={1920} height={1080} />
      </Folder>
      <Folder name="DeshExam">
        <Composition id="DeshExamLaunch" component={DeshExamLaunch} durationInFrames={180} fps={fps} width={1920} height={1080} />
        <Composition id="DeshExamQuiz" component={DeshExamQuiz} durationInFrames={900} fps={fps} width={1920} height={1080} defaultProps={defaultQuizMulti} />
        <Composition id="DeshExamResult" component={DeshExamResult} durationInFrames={180} fps={fps} width={1920} height={1080} />
      </Folder>
      <Folder name="Exam-And-Teaching">
        <Composition
          id="LessonIntroHookTemplate"
          component={LessonIntroHookTemplate}
          durationInFrames={300}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            subjectBadge: 'শ্রেণি ১০ · পদার্থবিজ্ঞান · অধ্যায় ৫',
            hookQuestion: 'আকাশের রঙ নীল কেন, আর সূর্যাস্তে লাল হয় কেন?',
            chapterTitle: 'আলোর বিচ্ছুরণ ও বিক্ষেপণ',
            chapterSubtitle: 'Dispersion & Scattering of Light',
            objectives: [
              {title: 'র‍্যালে বিক্ষেপণ নীতি', subtitle: 'কেন ছোট তরঙ্গদৈর্ঘ্যের আলো বেশি ছড়ায়', accent: '#38BDF8'},
              {title: 'আকাশের রঙের রহস্য', subtitle: 'দুপুরে নীল আকাশ বনাম সন্ধ্যায় লাল সূর্য', accent: '#F6C94E'},
              {title: 'প্রিজম ও বর্ণালী', subtitle: 'সাদা আলো কীভাবে ৭টি রঙে ভেঙে যায়', accent: '#34D399'},
              {title: 'রামধনু সৃষ্টির কারণ', subtitle: 'বৃষ্টির কণায় প্রতিসরণ ও অভ্যন্তরীণ প্রতিফলন', accent: '#A78BFA'},
              {title: 'বিপদ সংকেত লাল কেন', subtitle: 'দীর্ঘ তরঙ্গদৈর্ঘ্য ও কম বিক্ষেপণের বাস্তব প্রয়োগ', accent: '#FB7185'},
              {title: 'পরীক্ষার প্রস্তুতি', subtitle: 'বোর্ড পরীক্ষার গুরুত্বপূর্ণ ২টি প্রশ্ন সমাধান', accent: '#2DD4BF'},
            ],
          }}
        />
        <Composition
          id="ChapterSummaryOutroTemplate"
          component={ChapterSummaryOutroTemplate}
          durationInFrames={330}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'একনজরে আজ যা শিখলাম',
            challengeQuestion: 'চাঁদের আকাশে দাঁড়িয়ে দেখলে আকাশের রঙ কেমন দেখাবে — নীল নাকি কালো? কেন?',
            nextEpisodeTitle: 'অধ্যায় ৬: উত্তল ও অবতল লেন্স',
            nextEpisodeSubtitle: 'লেন্সের সূত্র, বিবর্ধন ও বোর্ড পরীক্ষার গাণিতিক সমস্যা সমাধান',
          }}
        />
        <Composition id="QuizMcqTemplate" component={QuizMcqTemplate} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition
          id="FlashcardFlipRecallTemplate"
          component={FlashcardFlipRecallTemplate}
          durationInFrames={330}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'ফ্ল্যাশকার্ড রিভিশন',
            question: 'উদ্ভিদ ও প্রাণীকোষের কোন অঙ্গাণুকে ‘কোষের শক্তিঘর’ (Powerhouse of the Cell) বলা হয়?',
            answer: 'মাইটোকন্ড্রিয়া (Mitochondria)',
            enableSfx: true,
          }}
        />
        <Composition
          id="CommonMistakeFixTemplate"
          component={CommonMistakeFixTemplate}
          durationInFrames={300}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'বীজগণিতের সবচেয়ে সাধারণ ভুল বনাম সঠিক সূত্র',
            wrongTex: '(a + b)^2 = a^2 + b^2',
            wrongText: 'অনেকেই মাঝের 2ab পদটি ভুলে সরাসরি বর্গ করে দেয়।',
            rightTex: '(a + b)^2 = a^2 + 2ab + b^2',
            rightText: 'মাঝখানের গুণফল পদ (+2ab) কখনোই বাদ দেওয়া যাবে না!',
            tipText: 'সংখ্যা বসিয়ে যাচাই করো: a = ২, b = ৩ হলে (২ + ৩)² = ২৫; কিন্তু ২² + ৩² = ৪ + ৯ = ১৩ (২৫ নয়!)।',
          }}
        />
        <Composition id="ComparisonSplitTemplate" component={ComparisonSplitTemplate} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition id="ComparisonSplit" component={ComparisonSplit} durationInFrames={280} fps={fps} width={1920} height={1080} />
        <Composition id="BengaliGrammarVocabTemplate" component={BengaliGrammarVocabTemplate} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition id="KidsStoryMathTemplate" component={KidsStoryMathTemplate} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition id="BulletPointsSlide" component={BulletPointsSlide} durationInFrames={300} fps={fps} width={1920} height={1080} />
        <Composition id="DefinitionCard" component={DefinitionCard} durationInFrames={240} fps={fps} width={1920} height={1080} />
      </Folder>
      <Folder name="Shorts-And-Overlays">
        <Composition id="CaptionStylesDemo" component={CaptionStylesDemo} durationInFrames={270} fps={fps} width={1920} height={1080} />
        <Composition id="Shorts9x16Template" component={Shorts9x16Template} durationInFrames={300} fps={fps} width={1080} height={1920} />
        <Composition
          id="YouTubeSubscribeNudge"
          component={YouTubeSubscribeNudge}
          durationInFrames={135}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            channelName: 'DeshExam Academy',
            channelHandle: '@DeshExamAcademy',
            logoMark: 'DE',
            showPreviewBackdrop: true,
            enableSfx: true,
          }}
        />
        <Composition
          id="ArchivalCreditPillOverlay"
          component={ArchivalCreditPillOverlay}
          durationInFrames={ARCHIVAL_CREDIT_PILL_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={archivalCreditPillDefaultProps}
        />
        <Composition
          id="KineticLyricsSubtitleTemplate"
          component={KineticLyricsSubtitleTemplate}
          durationInFrames={5920}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={kineticSubtitleDefaultProps}
          calculateMetadata={calculateKineticMetadata}
        />
      </Folder>
      <Folder name="Effects-And-Mockups">
        <Composition
          id="MockupGalleryShowcase"
          component={MockupGalleryShowcase}
          durationInFrames={1200}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            selectedIndex: -1,
            enableSfx: true,
          }}
        />
        <Composition
          id="EffectsGalleryShowcase"
          component={EffectsGalleryShowcase}
          durationInFrames={540}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            selectedIndex: -1,
            imagePath: 'effects-poster.svg',
          }}
        />
        <Composition
          id="TvSignalOffEffectDemo"
          component={TvSignalOffEffectDemo}
          durationInFrames={180}
          fps={fps}
          width={1920}
          height={1080}
          defaultProps={{
            imagePath: 'effects-poster.svg',
            enableSfx: true,
          }}
        />
      </Folder>
    </Folder>
    </Folder>
  </>
);
