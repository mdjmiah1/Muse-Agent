import React from 'react';
import {Composition, Folder} from 'remotion';
import {AllMotionsDemo} from './AllMotionsDemo';
import {AllTransitionsDemo} from './AllTransitionsDemo';
import {PhotosynthesisExplainer} from './projects/photosynthesis/PhotosynthesisExplainer';
import {PATA_TOTAL_FRAMES, PataSobujKeno} from './projects/pata-sobuj/PataSobujKeno';
import {PATA_V2_TOTAL_FRAMES, PataSobujKenoV2} from './projects/pata-sobuj/PataSobujKenoV2';
import {PATA_V3_TOTAL_FRAMES, PataSobujKenoShorts, PataSobujKenoV3} from './projects/pata-sobuj/PataSobujKenoV3';
import {AKASH_TOTAL_FRAMES, AkashNeelKeno, AkashNeelKenoShorts} from './projects/akash-neel/AkashNeelKeno';
import {HRIDPINDO_TOTAL_FRAMES, HridpindoShorts, HridpindoVideo} from './projects/hridpindo/Hridpindo';
import {HRIDPINDO_V3_TOTAL_FRAMES, HridpindoV3Shorts, HridpindoV3Video} from './projects/hridpindo/HridpindoV3';
import {PANIR_TOTAL_FRAMES, PanirChokro, PanirChokroShorts} from './projects/panir-chokro/PanirChokro';
import {SURJO_TOTAL_FRAMES, Surjogrohon, SurjogrohonShorts} from './projects/surjogrohon/Surjogrohon';
import {AGNEO_TOTAL_FRAMES, Agneogiri, AgneogiriShorts} from './projects/agneogiri/Agneogiri';
import {PC_TOTAL_FRAMES, PressureCooker, PressureCookerShorts} from './projects/pressure-cooker/PressureCooker';
import {PF_TOTAL_FRAMES, PanirFonta, PanirFontaShorts} from './projects/panir-fonta/PanirFonta';
import {JK_TOTAL_FRAMES, Jonaki, JonakiShorts} from './projects/jonaki/Jonaki';
import {BJ_TOTAL_FRAMES, Bojropat, BojropatShorts} from './projects/bojropat/Bojropat';
import {AN_TOTAL_FRAMES, Animesh, AnimeshShorts} from './projects/animesh/Animesh';
import {RD_TOTAL_FRAMES, Rongdhonu, RongdhonuShorts} from './projects/rongdhonu/Rongdhonu';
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
  bonganubadSchema,
  BonganubadLineByLineTemplate,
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
  calculateBonganubadMetadata,
  calculateChemReactionMetadata,
  calculateChronoMetadata,
  calculateClozeMetadata,
  calculateDialogueMetadata,
  calculateEssayMetadata,
  calculateGrammarMetadata,
  calculateKineticMetadata,
  calculateMatchMetadata,
  calculateNewspaperReportMetadata,
  calculatePowerNetworkMetadata,
  calculatePowersOfTenMetadata,
  calculateProductReviewMetadata,
  calculateQuizMetadata,
  calculateVsaqMetadata,
  CausalDominoChainTemplate,
  ChapterSummaryOutroTemplate,
  ChapterTitleCardCinematicTemplate,
  chemReactionBalancerDefaultProps,
  chemReactionBalancerSchema,
  ChemReactionBalancerTemplate,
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
  dialogueChatScriptSchema,
  DialogueChatScriptTemplate,
  DocumentaryQuotePhotoTemplate,
  DocumentHighlightCutoutTemplate,
  EffectsGalleryShowcase,
  essayMindmapSchema,
  EssayMindmapOutlineTemplate,
  EvidencePinboardConnectTemplate,
  ExplodedView25DTemplate,
  FillInTheBlanksClozeTemplate,
  fillInTheBlanksSchema,
  FlashcardFlipRecallTemplate,
  FormulaSheetSummaryTemplate,
  grammarTransformLabSchema,
  GrammarTransformLabTemplate,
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
  MatchTheFollowingTemplate,
  matchTheFollowingSchema,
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
  newspaperReportSchema,
  NewspaperReportFormatTemplate,
  OfflineMapRouteTemplate,
  ParallaxPhotoCutoutTemplate,
  powerNetworkGraphDefaultProps,
  PowerNetworkGraphTemplate,
  powersOfTenDefaultProps,
  PowersOfTenTunnelZoomTemplate,
  ProcessFlowTemplate,
  ProductReviewReel,
  productReviewSchema,
  QUADRATIC_OPPOSITE_ROOTS_DURATION,
  quadraticOppositeRootsSchema,
  QuadraticOppositeRootsKatex,
  quizMcqSchema,
  QuizMcqTemplate,
  quoteFlashcardVSAQSchema,
  QuoteFlashcardVSAQTemplate,
  RadarPolygonCompareTemplate,
  SatelliteRadarTargetZoomTemplate,
  ScaleSizeComparisonTemplate,
  Science25D16x9Template,
  Shorts9x16Template,
  SIMPLE_INTEREST_KATEX_DURATION,
  simpleInterestSchema,
  SimpleInterestKatex,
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
      <Composition id="PataSobujKeno" component={PataSobujKeno} durationInFrames={PATA_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="PataSobujKenoV2" component={PataSobujKenoV2} durationInFrames={PATA_V2_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="PataSobujKenoV3" component={PataSobujKenoV3} durationInFrames={PATA_V3_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="PataSobujKenoShorts" component={PataSobujKenoShorts} durationInFrames={PATA_V3_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="AkashNeelKeno" component={AkashNeelKeno} durationInFrames={AKASH_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="AkashNeelKenoShorts" component={AkashNeelKenoShorts} durationInFrames={AKASH_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Hridpindo" component={HridpindoVideo} durationInFrames={HRIDPINDO_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="HridpindoShorts" component={HridpindoShorts} durationInFrames={HRIDPINDO_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="HridpindoV3" component={HridpindoV3Video} durationInFrames={HRIDPINDO_V3_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="HridpindoV3Shorts" component={HridpindoV3Shorts} durationInFrames={HRIDPINDO_V3_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="PanirChokro" component={PanirChokro} durationInFrames={PANIR_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="PanirChokroShorts" component={PanirChokroShorts} durationInFrames={PANIR_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Surjogrohon" component={Surjogrohon} durationInFrames={SURJO_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="SurjogrohonShorts" component={SurjogrohonShorts} durationInFrames={SURJO_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Agneogiri" component={Agneogiri} durationInFrames={AGNEO_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="AgneogiriShorts" component={AgneogiriShorts} durationInFrames={AGNEO_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="PressureCooker" component={PressureCooker} durationInFrames={PC_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="PressureCookerShorts" component={PressureCookerShorts} durationInFrames={PC_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="PanirFonta" component={PanirFonta} durationInFrames={PF_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="PanirFontaShorts" component={PanirFontaShorts} durationInFrames={PF_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Jonaki" component={Jonaki} durationInFrames={JK_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="JonakiShorts" component={JonakiShorts} durationInFrames={JK_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Bojropat" component={Bojropat} durationInFrames={BJ_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="BojropatShorts" component={BojropatShorts} durationInFrames={BJ_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Animesh" component={Animesh} durationInFrames={AN_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="AnimeshShorts" component={AnimeshShorts} durationInFrames={AN_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
      <Composition id="Rongdhonu" component={Rongdhonu} durationInFrames={RD_TOTAL_FRAMES} fps={fps} width={1920} height={1080} />
      <Composition id="RongdhonuShorts" component={RongdhonuShorts} durationInFrames={RD_TOTAL_FRAMES} fps={fps} width={1080} height={1920} />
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
        <Composition
          id="ChemReactionBalancerTemplate"
          component={ChemReactionBalancerTemplate}
          durationInFrames={780}
          fps={fps}
          width={1920}
          height={1080}
          schema={chemReactionBalancerSchema}
          defaultProps={chemReactionBalancerDefaultProps}
          calculateMetadata={calculateChemReactionMetadata}
        />
        <Composition
          id="QuadraticOppositeRootsKatex"
          component={QuadraticOppositeRootsKatex}
          durationInFrames={QUADRATIC_OPPOSITE_ROOTS_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          schema={quadraticOppositeRootsSchema}
          defaultProps={{
            lang: 'bn' as const,
          }}
        />
        <Composition
          id="SimpleInterestKatex"
          component={SimpleInterestKatex}
          durationInFrames={SIMPLE_INTEREST_KATEX_DURATION}
          fps={fps}
          width={1920}
          height={1080}
          schema={simpleInterestSchema}
          defaultProps={{lang: 'bn' as const, enableAudio: true}}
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
        <Composition
          id="QuizMcqTemplate"
          component={QuizMcqTemplate}
          durationInFrames={840}
          fps={fps}
          width={1920}
          height={1080}
          schema={quizMcqSchema}
          defaultProps={{
            theme: 'bengal-heritage' as const,
            bgStyle: 'floating-bokeh' as const,
            bgOverlayOpacity: 0.55,
            title: 'জ্ঞান যাচাই — MCQ কুইজ',
            subtitle: 'সঠিক উত্তরটি ভেবে বেছে নাও',
            questions: [{
              id: 'q1',
              question: 'সালোকসংশ্লেষণে শর্করা তৈরির কার্বন মূলত কোন উৎস থেকে আসে?',
              options: [
                'মাটি থেকে',
                'পানি থেকে',
                'বাতাসের কার্বন ডাই-অক্সাইড (CO₂)',
                'সূর্যের আলো থেকে',
              ],
              correctIndex: 2,
              explanation: 'CO₂-এর কার্বন দিয়ে শর্করার কাঠামো তৈরি হয়; মাটি কেবল পানি ও খনিজ লবণ জোগায়।',
            }, {
              id: 'q2',
              question: 'মানবদেহের সবচেয়ে বড় গ্রন্থি কোনটি?',
              options: ['অগ্ন্যাশয়', 'যকৃত (লিভার)', 'থাইরয়েড', 'পিটুইটারি'],
              correctIndex: 1,
              explanation: 'যকৃত (Liver) মানবদেহের সবচেয়ে বড় গ্রন্থি, যা পিত্তরস নিঃসরণ ও বিপাকে মুখ্য ভূমিকা রাখে।',
            }, {
              id: 'q3',
              question: 'শব্দের বেগ নিচের কোন মাধ্যমে সবচেয়ে বেশি হয়?',
              options: ['শূন্যস্থান', 'বাতাস', 'পানি', 'কঠিন ইস্পাত'],
              correctIndex: 3,
              explanation: 'মাধ্যমের ঘনত্ব ও স্থিতিস্থাপকতা বেশি হওয়ায় কঠিন পদার্থে (যেমন ইস্পাতে) শব্দের বেগ সর্বাধিক।',
            }],
            framesPerQuestion: 280,
            revealDelayFrames: 180,
            showOptionLabels: true,
          }}
          calculateMetadata={calculateQuizMetadata}
        />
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
        <Composition
          id="MatchTheFollowingTemplate"
          component={MatchTheFollowingTemplate}
          durationInFrames={405}
          fps={fps}
          width={1920}
          height={1080}
          schema={matchTheFollowingSchema}
          defaultProps={{
            theme: 'netflix-noir' as const,
            bgStyle: 'aurora-glow' as const,
            bgOverlayOpacity: 0.55,
            title: 'স্তম্ভ মেলাও — বিজ্ঞানী ও আবিষ্কার',
            subtitle: 'মাধ্যমিক ভৌতবিজ্ঞান ও সাধারণ জ্ঞান',
            leftColumnTitle: 'বাম স্তম্ভ (বিজ্ঞানী)',
            rightColumnTitle: 'ডান স্তম্ভ (আবিষ্কার)',
            leftItems: [{
              id: 'l1',
              label: '১. আলেকজান্ডার ফ্লেমিং',
            }, {
              id: 'l2',
              label: '২. জগদীশচন্দ্র বসু',
            }, {
              id: 'l3',
              label: '৩. আইজ্যাক নিউটন',
            }, {
              id: 'l4',
              label: '৪. মারি ক্যুরি',
            }],
            rightItems: [{
              id: 'r1',
              label: 'ক্রেস্কোগ্রাফ যন্ত্র',
            }, {
              id: 'r2',
              label: 'রেডিয়াম ও পোলোনিয়াম',
            }, {
              id: 'r3',
              label: 'পেনিসিলিন',
            }, {
              id: 'r4',
              label: 'মহাকর্ষ সূত্র',
            }],
            matches: [{
              leftId: 'l1',
              rightId: 'r3',
              color: '#38BDF8',
              note: '১৯২৮ সালে ফ্লেমিং প্রথম অ্যান্টিবায়োটিক পেনিসিলিন আবিষ্কার করেন।',
            }, {
              leftId: 'l2',
              rightId: 'r1',
              color: '#10B981',
              note: 'উদ্ভিদের প্রাণ ও বৃদ্ধি মাপার জন্য ক্রেস্কোগ্রাফ যন্ত্র তৈরি করেন।',
            }, {
              leftId: 'l3',
              rightId: 'r4',
              color: '#F59E0B',
              note: '১৬৮৭ সালে প্রিন্সিপিয়া ম্যাথমেটিকা গ্রন্থে মহাকর্ষ সূত্র প্রকাশ করেন।',
            }, {
              leftId: 'l4',
              rightId: 'r2',
              color: '#F43F5E',
              note: 'তেজস্ক্রিয়তা গবেষণায় দুটি নোবেল পুরস্কার অর্জন করেন।',
            }],
            introFrames: 45,
            framesPerMatch: 75,
          }}
          calculateMetadata={calculateMatchMetadata}
        />
        <Composition
          id="FillInTheBlanksClozeTemplate"
          component={FillInTheBlanksClozeTemplate}
          durationInFrames={450}
          fps={fps}
          width={1920}
          height={1080}
          schema={fillInTheBlanksSchema}
          defaultProps={{
            theme: 'chalkboard' as const,
            bgStyle: 'gradient-mesh' as const,
            bgOverlayOpacity: 0.55,
            title: 'শূন্যস্থান পূরণ — সাধারণ বিজ্ঞান ও GK',
            subtitle: 'সঠিক শব্দটি বেছে নিয়ে শূন্যস্থান পূর্ণ করো',
            questions: [{
              id: 'q1',
              beforeBlank: 'উদ্ভিদের খাদ্য তৈরির প্রক্রিয়াকে',
              afterBlank: 'বলে।',
              options: ['শ্বসন', 'সালোকসংশ্লেষ', 'বাষ্পমোচন', 'অভিস্রবণ'],
              correctAnswer: 'সালোকসংশ্লেষ',
              explanation: 'সূর্যালোক ও ক্লোরোফিলের উপস্থিতিতে উদ্ভিদ শর্করা জাতীয় খাদ্য তৈরি করে।',
            }, {
              id: 'q2',
              beforeBlank: 'ভারতের সংবিধানের জনক বলা হয়',
              afterBlank: '-কে।',
              options: [
                'মহাত্মা গান্ধী',
                'জওহরলাল নেহরু',
                'ড. বি. আর. আম্বেদকর',
                'সর্দার প্যাটেল',
              ],
              correctAnswer: 'ড. বি. আর. আম্বেদকর',
              explanation: 'তিনি ভারতীয় সংবিধানের খসড়া কমিটির (Drafting Committee) চেয়ারম্যান ছিলেন।',
            }, {
              id: 'q3',
              beforeBlank: 'বায়ুমণ্ডলে সবচেয়ে বেশি পরিমাণে থাকা গ্যাস হলো',
              afterBlank: '।',
              options: ['অক্সিজেন', 'কার্বন ডাই-অক্সাইড', 'নাইট্রোজেন', 'আর্গন'],
              correctAnswer: 'নাইট্রোজেন',
              explanation: 'বায়ুমণ্ডলের প্রায় ৭৮.০৮% অংশই নাইট্রোজেন গ্যাস দ্বারা গঠিত।',
            }],
            framesPerQuestion: 150,
            revealDelayFrames: 65,
          }}
          calculateMetadata={calculateClozeMetadata}
        />
        <Composition
          id="QuoteFlashcardVSAQTemplate"
          component={QuoteFlashcardVSAQTemplate}
          durationInFrames={495}
          fps={fps}
          width={1920}
          height={1080}
          schema={quoteFlashcardVSAQSchema}
          defaultProps={{
            theme: 'vox-paper' as const,
            bgStyle: 'editorial-waves' as const,
            bgOverlayOpacity: 0.55,
            title: 'অতি-সংক্ষিপ্ত প্রশ্নোত্তর (২০ শব্দ)',
            subtitle: 'মাধ্যমিক বাংলা — গদ্য, পদ্য ও প্রবন্ধ (১ নম্বর)',
            cards: [
              {
                id: 'v1',
                quote: '“দণ্ডচারি এই মতে”',
                sourceText: 'সিন্ধুতীরে — সৈয়দ আলাওল',
                question: 'এক দণ্ড মানে কত সময়?',
                answer: 'এক দণ্ড মানে ২৪ মিনিট সময়।',
                highlightWord: '২৪ মিনিট',
              },
              {
                id: 'v2',
                quote: '“যিনি কানে কলম গুঁজে দুনিয়া খোঁজেন”',
                sourceText: 'হারিয়ে যাওয়া কালি কলম — শ্রীপান্থ',
                question: 'তাঁকে কী বলা হয়?',
                answer: 'যিনি কানে কলম গুঁজে দুনিয়া খোঁজেন, তাঁকে দার্শনিক বলে।',
                highlightWord: 'দার্শনিক',
              },
              {
                id: 'v3',
                quote: '“সমস্ত সমতলে ধরে গেল আগুন”',
                sourceText: 'অসুখী একজন — পাবলো নেরুদা',
                question: 'সমতলে আগুন ধরার কারণ কী?',
                answer: 'ভয়াবহ যুদ্ধ শুরু হওয়ার কারণে সমস্ত সমতলে আগুন ধরে গিয়েছিল।',
                highlightWord: 'ভয়াবহ যুদ্ধ',
              },
            ],
            framesPerCard: 165,
            answerRevealFrame: 65,
          }}
          calculateMetadata={calculateVsaqMetadata}
        />
        <Composition
          id="GrammarTransformLabTemplate"
          component={GrammarTransformLabTemplate}
          durationInFrames={540}
          fps={fps}
          width={1920}
          height={1080}
          schema={grammarTransformLabSchema}
          defaultProps={{
            theme: 'chalkboard' as const,
            bgStyle: 'floating-bokeh' as const,
            bgOverlayOpacity: 0.55,
            title: 'ব্যাকরণ রূপান্তর ল্যাব',
            subtitle: 'সমাস, বাচ্য ও বাক্য পরিবর্তন — মাধ্যমিক ২০২৬',
            items: [
              {
                id: 'g1',
                topicTag: 'সমাস নির্ণয়',
                inputText: 'আকাশবাণী',
                focusSegment: 'আকাশবাণী',
                transformLabel: 'ব্যাসবাক্য বিশ্লেষণ',
                outputText: 'আকাশ থেকে আগত বাণী',
                ruleBadge: 'মধ্যপদলোপী কর্মধারয় সমাস',
                explanation: "ব্যাসবাক্যের মধ্যবর্তী 'থেকে আগত' পদটি সমাসবদ্ধ পদে লোপ পেয়েছে।",
              },
              {
                id: 'g2',
                topicTag: 'বাচ্য পরিবর্তন',
                inputText: 'বাড়িতে খবর দিয়েছেন।',
                focusSegment: 'দিয়েছেন',
                transformLabel: 'কর্মবাচ্যে রূপান্তর',
                outputText: 'তাঁর দ্বারা বাড়িতে খবর দেওয়া হয়েছে।',
                ruleBadge: 'কর্তৃবাচ্য → কর্মবাচ্য',
                explanation: "কর্তার সাথে 'দ্বারা' অনুসর্গ যুক্ত হয়ে ক্রিয়াটি কর্মের অনুগামী হয়েছে।",
              },
              {
                id: 'g3',
                topicTag: 'বাক্য পরিবর্তন',
                inputText: 'হয় বাংলা পড়ো, নয় ইংরেজি পড়ো।',
                focusSegment: 'হয় ... নয়',
                transformLabel: 'যৌগিক বাক্যে পরিবর্তন',
                outputText: 'বাংলা পড়ো অথবা ইংরেজি পড়ো।',
                ruleBadge: 'যৌগিক বাক্য (সংযোজক অব্যয়)',
                explanation: "দুটি স্বাধীন বাক্যকে 'অথবা' সংযোজক অব্যয় দ্বারা যুক্ত করা হয়েছে।",
              },
            ],
            framesPerItem: 180,
          }}
          calculateMetadata={calculateGrammarMetadata}
        />
        <Composition
          id="BonganubadLineByLineTemplate"
          component={BonganubadLineByLineTemplate}
          durationInFrames={690}
          fps={fps}
          width={1920}
          height={1080}
          schema={bonganubadSchema}
          defaultProps={{
            theme: 'midnight-studio' as const,
            bgStyle: 'aurora-glow' as const,
            bgOverlayOpacity: 0.55,
            title: 'চলিত বাংলায় বঙ্গানুবাদ (৪ নম্বর)',
            subtitle: 'মাধ্যমিক ২০২৬ বাংলা — লাইন-বাই-লাইন অনুবাদ',
            lines: [
              {
                english: 'We are living in an age of Science.',
                bangla: 'আমরা বিজ্ঞানের যুগে বাস করছি।',
                vocab: [
                  {en: 'living', bn: 'বাস করছি'},
                  {en: 'age of Science', bn: 'বিজ্ঞানের যুগ'},
                ],
              },
              {
                english: 'Science has discovered and invented many things.',
                bangla: 'বিজ্ঞান অনেক কিছু আবিষ্কার ও উদ্ভাবন করেছে।',
                vocab: [
                  {en: 'discovered', bn: 'আবিষ্কার করেছে'},
                  {en: 'invented', bn: 'উদ্ভাবন করেছে'},
                ],
              },
              {
                english: 'Electricity is one of the greatest gifts of Science to man.',
                bangla: 'বিদ্যুৎ মানুষের প্রতি বিজ্ঞানের অন্যতম শ্রেষ্ঠ উপহার।',
                vocab: [
                  {en: 'Electricity', bn: 'বিদ্যুৎ'},
                  {en: 'greatest gifts', bn: 'শ্রেষ্ঠ উপহার'},
                ],
              },
              {
                english: 'Electricity has almost changed the mode of our life.',
                bangla: 'বিদ্যুৎ আমাদের জীবনযাত্রার ধরন প্রায় পাল্টে দিয়েছে।',
                vocab: [
                  {en: 'almost changed', bn: 'প্রায় পাল্টে দিয়েছে'},
                  {en: 'mode of our life', bn: 'জীবনযাত্রার ধরন'},
                ],
              },
            ],
            framesPerLine: 135,
            finalSummaryFrames: 150,
          }}
          calculateMetadata={calculateBonganubadMetadata}
        />
        <Composition
          id="DialogueChatScriptTemplate"
          component={DialogueChatScriptTemplate}
          durationInFrames={480}
          fps={fps}
          width={1920}
          height={1080}
          schema={dialogueChatScriptSchema}
          defaultProps={{
            theme: 'whiteboard-clean' as const,
            bgStyle: 'editorial-waves' as const,
            bgOverlayOpacity: 0.55,
            title: 'কাল্পনিক সংলাপ — সাবধানে চালাও, জীবন বাঁচাও',
            subtitle: 'মাধ্যমিক ২০২৬ বাংলা • প্রশ্ন ১০.১ (৫ নম্বর)',
            leftSpeakerName: 'অর্ক',
            rightSpeakerName: 'রিয়া',
            messages: [
              {
                speaker: 'left' as const,
                sectionTag: 'কুশল বিনিময় ও সূচনা',
                text: 'কী রে রিয়া, কাল রাস্তার মোড়ে বাইক দুর্ঘটনাটা দেখলি?',
              },
              {
                speaker: 'right' as const,
                text: 'হ্যাঁ রে অর্ক, দেখে খুব খারাপ লাগল। হেলমেট না পরার জন্যই ছেলেটার মাথায় গুরুতর চোট লেগেছে।',
              },
              {
                speaker: 'left' as const,
                sectionTag: 'মূল বিষয় ও কারণ',
                text: 'একদম ঠিক! আজকাল অনেকেই দ্রুতগতিতে গাড়ি চালায় আর ট্রাফিক সিগন্যাল মানে না।',
              },
              {
                speaker: 'right' as const,
                text: 'তাছাড়া গাড়ি চালানোর সময় মোবাইল ফোন ব্যবহার করাটাও বড় দুর্ঘটনার কারণ হয়ে দাঁড়িয়েছে।',
              },
              {
                speaker: 'left' as const,
                sectionTag: 'সচেতনতা ও উপসংহার',
                text: "সত্যিই, সরকারের 'সেফ ড্রাইভ সেভ লাইফ' বার্তা সবার মেনে চলা উচিত।",
              },
              {
                speaker: 'right' as const,
                text: 'ঠিক বলেছিস। মনে রাখতে হবে—সময়ের চেয়ে জীবনের মূল্য অনেক বেশি।',
              },
            ],
            framesPerMessage: 70,
          }}
          calculateMetadata={calculateDialogueMetadata}
        />
        <Composition
          id="NewspaperReportFormatTemplate"
          component={NewspaperReportFormatTemplate}
          durationInFrames={380}
          fps={fps}
          width={1920}
          height={1080}
          schema={newspaperReportSchema}
          defaultProps={{
            theme: 'newspaper-archive' as const,
            bgStyle: 'theme-default' as const,
            bgOverlayOpacity: 0.55,
            paperName: 'দৈনিক সংবাদপত্র • প্রতিবেদন ফরম্যাট (৫ নম্বর)',
            headline: 'রক্তদান জীবনদান: শহরে মহতী স্বেচ্ছায় রক্তদান শিবির অনুষ্ঠিত',
            dateline: 'নিজস্ব প্রতিনিধি, হাওড়া, ১৫ ফেব্রুয়ারি:',
            bodyParagraphs: [
              'গতকাল স্থানীয় তরুণ সংঘ ক্লাবের উদ্যোগে একটি মহতী স্বেচ্ছায় রক্তদান শিবিরের আয়োজন করা হয়। সকাল ৯টায় শিবিরটির আনুষ্ঠানিক উদ্বোধন করেন শহরের বিশিষ্ট চিকিৎসকবৃন্দ।',
              'এই শিবিরে প্রায় ১২০ জন যুবক-যুবতী স্বতঃস্ফূর্তভাবে রক্তদান করেন। সংগৃহীত রক্ত জেলা ব্লাড ব্যাংকে জমা দেওয়া হয়। ক্লাবের এই মানবিক উদ্যোগকে এলাকাবাসী সাধুবাদ জানিয়েছেন।',
            ],
            stepDurationFrames: 95,
          }}
          calculateMetadata={calculateNewspaperReportMetadata}
        />
        <Composition
          id="EssayMindmapOutlineTemplate"
          component={EssayMindmapOutlineTemplate}
          durationInFrames={550}
          fps={fps}
          width={1920}
          height={1080}
          schema={essayMindmapSchema}
          defaultProps={{
            theme: 'bengal-heritage' as const,
            bgStyle: 'gradient-mesh' as const,
            bgOverlayOpacity: 0.55,
            essayTitle: 'বিজ্ঞানমনস্কতা ও কুসংস্কার',
            subtitle: 'প্রবন্ধ রচনা ব্লুপ্রিন্ট • ৪০০ শব্দ (১০ নম্বর)',
            nodes: [
              {
                id: 'n1',
                heading: '১. ভূমিকা',
                keyPoints: [
                  'বিজ্ঞানের জয়যাত্রা ও আধুনিক যুগ',
                  'বৈজ্ঞানিক যন্ত্র ব্যবহার করলেই বিজ্ঞানমনস্ক হওয়া যায় না',
                ],
                quote: '“বিজ্ঞান দিয়েছে বেগ, কিন্তু কেড়ে নিয়েছে আবেগ নয়—বরং দিয়েছে যুক্তির আলো।”',
              },
              {
                id: 'n2',
                heading: '২. বিজ্ঞানমনস্কতা কী?',
                keyPoints: [
                  'প্রতিটি ঘটনার পেছনে কার্যকারণ খোঁজা',
                  'অন্ধবিশ্বাস ত্যাগ করে যুক্তি ও প্রমাণের ওপর নির্ভর করা',
                ],
              },
              {
                id: 'n3',
                heading: '৩. সমাজে কুসংস্কারের প্রভাব',
                keyPoints: [
                  'ডাইনি প্রথা, ওঝা-গুনিনের ওপর নির্ভরতা ও প্রাণহানি',
                  'জাতপাত ও সামাজিক অগ্রগতিতে বাধা',
                ],
              },
              {
                id: 'n4',
                heading: '৪. দূর করার উপায়',
                keyPoints: [
                  'বিজ্ঞানভিত্তিক শিক্ষার প্রসার ও ছাত্রসমাজের ভূমিকা',
                  'গণমাধ্যম ও বিজ্ঞান মঞ্চের সচেতনতা প্রচার',
                ],
                quote: '“যুক্তি দিয়ে বিচার করো, অন্ধবিশ্বাস ত্যাগ করো।”',
              },
              {
                id: 'n5',
                heading: '৫. উপসংহার',
                keyPoints: [
                  'সুস্থ ও প্রগতিশীল সমাজ গড়তে বিজ্ঞানমনস্কতা অপরিহার্য',
                  'নতুন প্রজন্মের হাত ধরেই কুসংস্কারমুক্ত ভারত গড়ে উঠবে',
                ],
              },
            ],
            framesPerNode: 110,
          }}
          calculateMetadata={calculateEssayMetadata}
        />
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
        <Composition
          id="ProductReviewReel"
          component={ProductReviewReel}
          durationInFrames={750}
          fps={fps}
          width={1080}
          height={1920}
          schema={productReviewSchema}
          defaultProps={{
            brand: 'PUMA',
            productName: 'Mid Impact Full Coverage Dry Cell Training Sports Bra',
            colorName: 'Puma Black',
            hookText: 'জিমে ঘামে অস্বস্তি?',
            hookSub: 'এটা দেখো',
            featuresTitle: 'মূল ফিচার',
            features: [
              {title: 'মিড-ইম্প্যাক্ট সাপোর্ট', note: 'জিম, যোগা, হালকা রানিংয়ের জন্য'},
              {title: 'ফুল কভারেজ', note: 'ট্রেনিংয়ের সময় আরামদায়ক কভারেজ'},
              {title: 'dryCELL প্রযুক্তি', note: 'ঘাম শুষে নেওয়ার প্রযুক্তি (Puma-র দাবি)'},
            ],
            featuresFootnote: 'dryCELL: Puma-র নিজস্ব বর্ণনা অনুযায়ী',
            experienceTitle: 'আমার অভিজ্ঞতা',
            experienceLines: [
              '[এখানে তোমার নিজের কথা লেখো]',
              '[সাইজ ও ফিটিং কেমন]',
              '[কত দিন পরেছ, ধোয়ার পর কেমন]',
            ],
            priceLabel: 'Myntra-তে দাম',
            price: '₹১,০২৫',
            priceNote: 'দাম বদলাতে পারে',
            cta: 'লিংক কমেন্টে',
            ctaQuestion: 'তুমি কোন ব্র্যান্ডের স্পোর্টস ব্রা পরো?',
            disclosure: 'অ্যাফিলিয়েট লিংক',
            bgStyle: 'noir-spotlight',
            bgOverlayOpacity: 0.62,
            accent: '#E11D48',
            accent2: '#F5C26B',
            lightIntensity: 1,
            lightBlur: 2,
            grain: true,
            eyebrow: 'PRODUCT REVIEW',
            channelName: '[তোমার পেজের নাম]',
            followText: 'আরও রিভিউ পেতে ফলো করো',
            captions: [
              {text: 'জিম বা ওয়ার্কআউটে ঘাম আর সাপোর্ট নিয়ে ঝামেলা? এটা দেখো।', from: 8, to: 86},
              {text: 'এটা Puma-র মিড-ইম্প্যাক্ট ট্রেনিং স্পোর্টস ব্রা, কালো রঙে।', from: 100, to: 232},
              {text: 'মাঝারি সাপোর্ট, পুরো কভারেজ, আর ঘাম শুষে নেওয়ার প্রযুক্তি (Puma-র দাবি)।', from: 252, to: 440},
              {text: 'Myntra-য় দাম এখন ₹১,০২৫। লিংক কমেন্টে।', from: 612, to: 742},
            ],
            hookFrames: 90,
            introFrames: 150,
            featuresFrames: 210,
            experienceFrames: 150,
            ctaFrames: 150,
            musicVolume: 0.15,
          }}
          calculateMetadata={calculateProductReviewMetadata}
        />
        <Composition
          id="SimpleInterestKatex9x16"
          component={SimpleInterestKatex}
          durationInFrames={SIMPLE_INTEREST_KATEX_DURATION}
          fps={fps}
          width={1080}
          height={1920}
          schema={simpleInterestSchema}
          defaultProps={{
            lang: 'bn' as const,
            enableAudio: true,
          }}
        />
        <Composition
          id="QuadraticOppositeRootsKatex9x16"
          component={QuadraticOppositeRootsKatex}
          durationInFrames={QUADRATIC_OPPOSITE_ROOTS_DURATION}
          fps={fps}
          width={1080}
          height={1920}
          schema={quadraticOppositeRootsSchema}
          defaultProps={{
            lang: 'bn' as const,
          }}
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
