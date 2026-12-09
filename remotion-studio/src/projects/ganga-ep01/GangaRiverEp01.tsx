import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CinemaGrade,
  DocumentaryLowerThird,
  ExamOMRSheetMockup,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';
import {MapFlyoverRouteTemplate} from '../../kit25d-templates/maps-and-data/MapFlyoverRouteTemplate';
import {FlashcardFlipRecallTemplate} from '../../kit25d-templates/exam-and-teaching/FlashcardFlipRecallTemplate';
import {CinematicHookScene25D} from './scenes/CinematicHookScene25D';
import {DevprayagDocumentaryScene} from './scenes/DevprayagDocumentaryScene';
import {FiveStatesFlow25D} from './scenes/FiveStatesFlow25D';
import {FarakkaDelta25D} from './scenes/FarakkaDelta25D';
import {GangaTributariesRiver25D} from './scenes/GangaTributariesRiver25D';
import {DocumentaryOutroScene} from './scenes/DocumentaryOutroScene';

/**
 * DeshExam Academy — Episode #01: গঙ্গা নদী ব্যবস্থা (Ganga River System)
 * Built strictly on MUSE v2.1 Beat-by-Beat Photorealistic + 5-Second Activity Standard:
 * - Zero forced generic card templates
 * - Real 8K documentary imagery + Real Esri Satellite 3D Map Flyover + Custom 2.5D River Diagrams
 * - Mastered VO: Gemini 2.5 Pro Preview TTS (Orus) @ -16.0 LUFS (171.49s = 5160 frames @ 30fps)
 */
export const EP01_TOTAL_FRAMES = 5160; // 172.0s @ 30 fps

const T = {
  s1Hook: {dur: 699, from: 0}, // 0:00.00 – 0:23.30 (5 photorealistic beats)
  s2DevprayagDoc: {dur: 756, from: 699}, // 0:23.30 – 0:48.50 (5 photorealistic beats: Exam Trap → Gomukh → Alaknanda → Devprayag → Formula)
  s3aMapHaridwar: {dur: 410, from: 1455}, // 0:48.50 – 1:02.16 (Real Esri Satellite Flyover: Gangotri → Haridwar)
  s3bFiveStates25D: {dur: 192, from: 1865}, // 1:02.16 – 1:08.56 (Custom 2.5D 5-State river ribbon, pop every 0.9s!)
  s3cMapPrayagVaranasi: {dur: 358, from: 2057}, // 1:08.56 – 1:20.50 (Real Esri Satellite Flyover: Prayagraj → Varanasi → Patna)
  s3dFarakkaDelta: {dur: 398, from: 2415}, // 1:20.50 – 1:33.78 (Farakka Split → 8K Sundarbans Delta Cut-In!)
  s4Tributaries25D: {dur: 885, from: 2813}, // 1:33.78 – 2:03.28 (Custom 2.5D Flowing Ganga + Left/Right Tributaries + Koshi Zoom!)
  s5aFlashcard: {dur: 388, from: 3698}, // 2:03.28 – 2:16.20 (Tactile 3D Physical Flashcard: Koshi)
  s5bOmrQuiz: {dur: 354, from: 4086}, // 2:16.20 – 2:28.00 (Board Exam OMR Sheet: Devprayag fills at 145.0s!)
  s6DocOutro: {dur: 720, from: 4440}, // 2:28.00 – 2:52.00 (8K Sundarbans 3-Act Documentary Outro + Live Subscribe Nudge!)
} as const;

const GangaOmrQuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const enterP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - 4});
  const cEnter = interpolate(enterP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const revealFrame = Math.round(8.8 * fps); // 145.0s in master VO: "সঠিক উত্তর অপশন গ — দেবপ্রয়াগ!"
  const isRevealed = frame >= revealFrame;
  const thinkP = interpolate(frame, [Math.round(5.0 * fps), revealFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeStage = frame < Math.round(5.0 * fps) ? 0 : !isRevealed ? 1 : 2;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <Sequence durationInFrames={16} from={revealFrame - 2}>
        <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.26} />
      </Sequence>
      <Sequence durationInFrames={24} from={revealFrame + 6}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.26} />
      </Sequence>

      <StudioBackdrop frame={frame} gridStyle="dots" theme="quiz" />
      <TitleBadge
        fontFamily={font}
        frame={frame}
        kicker="DeshExam Academy · বোর্ড পরীক্ষা OMR কুইজ"
        title="গঙ্গা নদী ব্যবস্থা — MCQ যাচাই"
      />

      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          inset: 0,
          justifyContent: 'center',
          paddingTop: 46,
          position: 'absolute',
        }}
      >
        <div
          style={{
            opacity: cEnter,
            transform: `translateY(${(1 - cEnter) * 32}px) scale(${0.95 + cEnter * 0.05})`,
            width: 1240,
          }}
        >
          <ExamOMRSheetMockup
            examTitle="ভারতীয় ভূগোল · গঙ্গা নদী ব্যবস্থা"
            filledIndex={isRevealed ? 2 : -1}
            options={['রুদ্রপ্রয়াগ', 'কর্ণপ্রয়াগ', 'দেবপ্রয়াগ', 'বিষ্ণুপ্রয়াগ']}
            question="প্রশ্ন: কোন প্রয়াগে ভাগীরথী ও অলকনন্দা মিলিত হয়ে ‘গঙ্গা’ নাম ধারণ করে?"
            style={{minHeight: 495}}
          />
        </div>

        <div style={{height: 88, marginTop: 28, position: 'relative', width: 1240}}>
          {!isRevealed ? (
            <div
              style={{
                alignItems: 'center',
                borderLeft: '6px solid #F6C94E',
                display: 'flex',
                gap: 24,
                height: 64,
                paddingLeft: 24,
              }}
            >
              <span style={{color: '#FDE68A', fontSize: 28, whiteSpace: 'nowrap'}}>সঠিক অপশন বাছাই করো...</span>
              <div style={{background: 'rgba(255,255,255,0.14)', borderRadius: 99, flex: 1, height: 10, overflow: 'hidden'}}>
                <div
                  style={{
                    background: 'linear-gradient(90deg, #38BDF8, #F6C94E)',
                    borderRadius: 99,
                    height: '100%',
                    width: `${thinkP * 100}%`,
                  }}
                />
              </div>
            </div>
          ) : (
            <DocumentaryLowerThird
              accent="#34D399"
              bottom={0}
              eyebrow="✓ সঠিক উত্তর · অপশন গ"
              eyebrowColor="#6EE7B7"
              fontFamily={font}
              fps={fps}
              frame={frame}
              highlightText="ভাগীরথী + অলকনন্দা = গঙ্গা"
              left={0}
              startFrame={revealFrame + 2}
              title="দেবপ্রয়াগ —"
              titleSize={40}
            />
          )}
        </div>
      </div>

      <StepProgressBar
        activeIndex={activeStage}
        fontFamily={font}
        frame={frame}
        steps={['OMR প্রশ্ন', 'অপশন যাচাই', 'সঠিক উত্তর (গ)']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};

export const GangaRiverEp01: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#050E1C'}}>
      {/* Master Gemini 2.5 Pro Bengali Voiceover (-16.0 LUFS) */}
      <Audio src={staticFile('projects/ganga-ep01/vo_master.mp3')} volume={1} />

      {/* 1. Photorealistic 5-Beat Documentary Hook (0:00.00 – 0:23.30) */}
      <Sequence durationInFrames={T.s1Hook.dur} from={T.s1Hook.from} name="S1-PhotorealisticHook">
        <CinematicHookScene25D />
      </Sequence>

      {/* 2. Photorealistic 5-Beat Devprayag & Exam Trap Documentary (0:23.30 – 0:48.50) */}
      <Sequence durationInFrames={T.s2DevprayagDoc.dur} from={T.s2DevprayagDoc.from} name="S2-DevprayagDocumentary">
        <DevprayagDocumentaryScene />
      </Sequence>

      {/* 3A. 3D Voyager Map Flyover Part 1: Gangotri → Haridwar Plains (0:48.50 – 1:02.16) */}
      <Sequence durationInFrames={T.s3aMapHaridwar.dur} from={T.s3aMapHaridwar.from} name="S3A-MapHaridwar">
        <MapFlyoverRouteTemplate
          kicker="DeshExam Academy · ৩ডি মানচিত্র যাত্রা"
          mapStyle="voyager"
          sceneDurationInFrames={T.s3aMapHaridwar.dur}
          stops={[
            {
              accent: '#0284C7',
              bnTitle: 'গঙ্গোত্রী হিমবাহ',
              calloutSub: 'উৎপত্তিস্থল · ৩,৮৯২ মি.',
              coordinates: [78.9398, 30.9947],
              note: 'হিমালয়ের পাহাড়ি পথ পেরিয়ে গঙ্গা সমভূমির দিকে যাত্রা শুরু করে।',
              pinLabel: 'গঙ্গোত্রী',
            },
            {
              accent: '#0EA5E9',
              bnTitle: 'হরিদ্বার',
              calloutSub: 'সমভূমিতে প্রথম প্রবেশ',
              coordinates: [78.1642, 29.9457],
              note: 'হরিদ্বারে এসে গঙ্গা প্রথম উত্তর ভারতের বিশাল সমভূমিতে প্রবেশ করে।',
              pinLabel: 'হরিদ্বার',
            },
          ]}
          title="গঙ্গোত্রী থেকে হরিদ্বার — সমভূমিতে প্রবেশ"
          totalDistanceKm={2525}
        />
      </Sequence>

      {/* 3B. Custom 2.5D Five States River Ribbon (1:02.16 – 1:08.56) */}
      <Sequence durationInFrames={T.s3bFiveStates25D.dur} from={T.s3bFiveStates25D.from} name="S3B-FiveStates25D">
        <FiveStatesFlow25D />
      </Sequence>

      {/* 3C. 3D Dark Documentary Map Flyover Part 2: Prayagraj → Varanasi → Patna (1:08.56 – 1:20.50) */}
      <Sequence durationInFrames={T.s3cMapPrayagVaranasi.dur} from={T.s3cMapPrayagVaranasi.from} name="S3C-MapPrayagVaranasi">
        <MapFlyoverRouteTemplate
          kicker="DeshExam Academy · ডার্ক ডকুমেন্টারি ম্যাপ"
          mapStyle="dark"
          sceneDurationInFrames={T.s3cMapPrayagVaranasi.dur}
          stops={[
            {
              accent: '#F59E0B',
              bnTitle: 'প্রয়াগরাজ (ত্রিবেণী সঙ্গম)',
              calloutSub: 'দীর্ঘতম উপনদী যমুনা মিলনস্থল',
              coordinates: [81.8463, 25.4358],
              note: 'উত্তর প্রদেশের প্রয়াগরাজে এসে মেশে গঙ্গার দীর্ঘতম উপনদী যমুনা — ত্রিবেণী সঙ্গম।',
              pinLabel: 'প্রয়াগরাজ',
            },
            {
              accent: '#8B5CF6',
              bnTitle: 'বারাণসী',
              calloutSub: 'প্রাচীন ঐতিহাসিক নগরী',
              coordinates: [83.0068, 25.3176],
              note: 'প্রাচীন নগরী বারাণসীর ঘাট পেরিয়ে গঙ্গা পূর্বদিকে এগিয়ে চলে।',
              pinLabel: 'বারাণসী',
            },
            {
              accent: '#10B981',
              bnTitle: 'পাটনা (বিহার)',
              calloutSub: 'মধ্য গাঙ্গেয় সমভূমি',
              coordinates: [85.1376, 25.5941],
              note: 'বিহারের রাজধানী পাটনা পেরিয়ে নদী পশ্চিমবঙ্গের ফরাক্কার দিকে এগিয়ে যায়।',
              pinLabel: 'পাটনা',
            },
          ]}
          title="প্রয়াগরাজ, বারাণসী ও পাটনা যাত্রাপথ"
          totalDistanceKm={2525}
        />
      </Sequence>

      {/* 3D. Farakka Split → 8K Sundarbans Delta Cut-In (1:20.50 – 1:33.78) */}
      <Sequence durationInFrames={T.s3dFarakkaDelta.dur} from={T.s3dFarakkaDelta.from} name="S3D-FarakkaSundarbans">
        <FarakkaDelta25D />
      </Sequence>

      {/* 4. Custom 2.5D Flowing Ganga Tributaries Diagram + Koshi Zoom-IN (1:33.78 – 2:03.28) */}
      <Sequence durationInFrames={T.s4Tributaries25D.dur} from={T.s4Tributaries25D.from} name="S4-Tributaries25D">
        <GangaTributariesRiver25D />
      </Sequence>

      {/* 5A. Tactile 3D Physical Flashcard: Koshi River (2:03.28 – 2:16.20) */}
      <Sequence durationInFrames={T.s5aFlashcard.dur} from={T.s5aFlashcard.from} name="S5A-Flashcard">
        <FlashcardFlipRecallTemplate
          answer="কোশী নদী (Koshi River)"
          backBadge="সঠিক উত্তর"
          cues={{end: 12.7, enter: 0.2, explain: 10.4, flipEnd: 10.0, flipStart: 9.1, thinkStart: 4.5}}
          enableSfx
          explanation="নেপাল হিমালয় থেকে নেমে আসা কোশী নদী বারবার গতিপথ বদলে বন্যা ঘটায়, তাই একে বিহারের দুঃখ বলা হয়।"
          frontBadge="দ্রুত ফ্ল্যাশকার্ড · মনে করে বলো"
          hint="ইঙ্গিত: এটি গঙ্গার একটি বাম তীরের উপনদী..."
          kicker="DeshExam Academy · ৩ডি ফিজিক্যাল ফ্ল্যাশকার্ড"
          question="গঙ্গার কোন উপনদীকে ‘বিহারের দুঃখ’ (Sorrow of Bihar) বলা হয়?"
          theme="quiz"
          title="দ্রুত রিভিশন ফ্ল্যাশকার্ড"
        />
      </Sequence>

      {/* 5B. Board Exam OMR MCQ Quiz: Devprayag (2:16.20 – 2:28.00) */}
      <Sequence durationInFrames={T.s5bOmrQuiz.dur} from={T.s5bOmrQuiz.from} name="S5B-OmrQuiz">
        <GangaOmrQuizScene />
      </Sequence>

      {/* 6. 8K Sundarbans 3-Act Documentary Outro + Live Subscribe Nudge (2:28.00 – 2:52.00) */}
      <Sequence durationInFrames={T.s6DocOutro.dur} from={T.s6DocOutro.from} name="S6-DocumentaryOutro">
        <DocumentaryOutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
