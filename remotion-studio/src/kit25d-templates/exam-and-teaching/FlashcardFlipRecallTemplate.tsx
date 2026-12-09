import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  FlashcardPaperMockup,
  makeCues,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type FlashcardFlipRecallProps = {
  kicker?: string;
  title?: string;
  frontBadge?: string;
  question?: string;
  hint?: string;
  backBadge?: string;
  answer?: string;
  explanation?: string;
  theme?: BackdropTheme;
  enableSfx?: boolean;
  cues?: Partial<typeof CUES>;
};

const CUES = {enter: 0.2, thinkStart: 1.4, flipStart: 4.8, flipEnd: 5.7, explain: 6.1, end: 10.8};

/**
 * Starter Template: Realistic 3D Physical Index-Card Deck Flashcard (1920×1080, 30 fps, 11s = 330f).
 * Renders a tactile stacked deck of cream index cards with ruled lines & brass binder ring,
 * lifts and flips in true 3D perspective with card_flip.wav, and reveals a rubber-stamped answer.
 */
export const FlashcardFlipRecallTemplate: React.FC<FlashcardFlipRecallProps> = ({
  answer = 'মাইটোকন্ড্রিয়া (Mitochondria)',
  backBadge = 'সঠিক উত্তর',
  cues,
  enableSfx = true,
  explanation = 'মাইটোকন্ড্রিয়া শ্বসন প্রক্রিয়ার মাধ্যমে ATP রূপে শক্তি উৎপাদন করে, তাই একে কোষের শক্তিঘর বলা হয়।',
  frontBadge = 'দ্রুত প্রশ্ন · মনে করে বলো',
  hint = 'ইঙ্গিত: এখানে ATP আকারে শক্তি তৈরি হয়...',
  kicker = 'MUSE FLASHCARD · ৩ডি ফিজিক্যাল ফ্ল্যাশকার্ড',
  question = 'উদ্ভিদ ও প্রাণীকোষের কোন অঙ্গাণুকে ‘কোষের শক্তিঘর’ (Powerhouse of the Cell) বলা হয়?',
  theme = 'quiz',
  title = 'ফ্ল্যাশকার্ড রিভিশন',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues({...CUES, ...cues}, fps);

  const enterP = prog(frame, cue('enter'), 20);
  const thinkP = interpolate(frame, [cue('thinkStart'), cue('flipStart')], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flipDeg = interpolate(frame, [cue('flipStart'), cue('flipEnd')], [0, 180], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const liftMid = interpolate(
    frame,
    [cue('flipStart'), (cue('flipStart') + cue('flipEnd')) / 2, cue('flipEnd')],
    [0, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const flipScale = 1 + liftMid * 0.08;
  const expP = prog(frame, cue('explain'), 18);

  const isFlipped = flipDeg >= 90;
  const activeStage = frame < cue('thinkStart') ? 0 : !isFlipped ? 1 : 2;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {enableSfx ? (
        <>
          <Sequence durationInFrames={12} from={cue('flipStart') + 2}>
            <Audio src={staticFile('sfx/card_flip.wav')} volume={0.45} />
          </Sequence>
          <Sequence durationInFrames={24} from={cue('flipEnd') - 1}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.34} />
          </Sequence>
        </>
      ) : null}

      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* 3D Physical Study-Card Deck Stage */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          inset: 0,
          justifyContent: 'center',
          perspective: 1650,
          position: 'absolute',
          paddingTop: 28,
        }}
      >
        <div
          style={{
            height: 585,
            opacity: enterP,
            position: 'relative',
            transform: `translateY(${(1 - enterP) * 34}px)`,
            width: 1240,
          }}
        >
          {/* Dynamic Soft Desk Shadow beneath the Stack (widens when card lifts to flip!) */}
          <div
            style={{
              background: 'radial-gradient(ellipse at center, rgba(2, 8, 20, 0.72) 0%, transparent 72%)',
              bottom: -48 - liftMid * 18,
              filter: `blur(${22 + liftMid * 14}px)`,
              height: 90,
              left: 40,
              position: 'absolute',
              right: 40,
              transform: `scale(${1 + liftMid * 0.08})`,
            }}
          />

          {/* Stacked Deck Card #3 (Bottom-most peeking edge) */}
          <div
            style={{
              background: '#DED5C2',
              borderRadius: 24,
              boxShadow: '0 14px 32px rgba(2, 8, 20, 0.45)',
              inset: 0,
              position: 'absolute',
              transform: 'translate(18px, 18px) rotate(2.1deg)',
            }}
          />

          {/* Stacked Deck Card #2 (Middle peeking edge) */}
          <div
            style={{
              background: '#EDE5D4',
              borderRadius: 24,
              boxShadow: '0 16px 36px rgba(2, 8, 20, 0.45)',
              inset: 0,
              position: 'absolute',
              transform: 'translate(-12px, 10px) rotate(-1.6deg)',
            }}
          />

          {/* Active Flipping 3D Physical Index Card */}
          <div
            style={{
              inset: 0,
              position: 'absolute',
              transform: `scale(${flipScale}) rotateY(${flipDeg}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* FRONT FACE: Cream Ruled Study Card */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                inset: 0,
                position: 'absolute',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <FlashcardPaperMockup variant="front">
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between', paddingLeft: 44}}>
                  <span style={{color: '#B91C1C', fontSize: 27}}>{frontBadge}</span>
                  <span
                    style={{
                      background: 'rgba(180, 83, 9, 0.12)',
                      border: '1.5px solid rgba(180, 83, 9, 0.4)',
                      borderRadius: 99,
                      color: '#92400E',
                      fontSize: 21,
                      padding: '4px 18px',
                    }}
                  >
                    কার্ড নং ০১
                  </span>
                </div>

                <div style={{color: '#142336', fontSize: 48, lineHeight: 1.44, padding: '10px 18px', textAlign: 'center'}}>
                  {question}
                </div>

                <div>
                  <div style={{color: '#475569', fontSize: 25, marginBottom: 16, textAlign: 'center'}}>{hint}</div>
                  <div style={{alignItems: 'center', display: 'flex', gap: 16, justifyContent: 'center'}}>
                    <span style={{color: '#B45309', fontSize: 22}}>একটু ভাবো...</span>
                    <div style={{background: 'rgba(20, 35, 54, 0.12)', borderRadius: 99, height: 11, overflow: 'hidden', width: 420}}>
                      <div
                        style={{
                          background: 'linear-gradient(90deg, #D97706, #0284C7)',
                          borderRadius: 99,
                          height: '100%',
                          width: `${thinkP * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </FlashcardPaperMockup>
            </div>

            {/* BACK FACE: Mint-Ivory Card with Rubber-Stamped Answer */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                inset: 0,
                position: 'absolute',
                transform: 'rotateY(180deg)',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <FlashcardPaperMockup variant="back">
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between', paddingLeft: 44}}>
                  <span
                    style={{
                      border: '2.5px solid #047857',
                      borderRadius: 10,
                      color: '#047857',
                      fontSize: 24,
                      padding: '4px 20px',
                      transform: 'rotate(-2deg)',
                    }}
                  >
                    ✓ {backBadge}
                  </span>
                  <span style={{color: '#0F766E', fontSize: 21}}>মনে রাখার নোট</span>
                </div>

                <div style={{textAlign: 'center'}}>
                  <div style={{color: '#064E3B', fontSize: 62, lineHeight: 1.25}}>{answer}</div>
                  <div
                    style={{
                      background: 'linear-gradient(90deg, transparent, #10B981, transparent)',
                      borderRadius: 99,
                      height: 4,
                      margin: '18px auto 0',
                      width: 440,
                    }}
                  />
                </div>

                <div
                  style={{
                    color: '#1E293B',
                    fontSize: 30,
                    lineHeight: 1.5,
                    opacity: expP,
                    padding: '0 24px',
                    textAlign: 'center',
                    transform: `translateY(${(1 - expP) * 14}px)`,
                  }}
                >
                  {explanation}
                </div>
              </FlashcardPaperMockup>
            </div>
          </div>
        </div>
      </div>

      <StepProgressBar
        activeIndex={activeStage}
        fontFamily={font}
        frame={frame}
        steps={['প্রশ্ন কার্ড', 'ভাবার সময়', '৩ডি ফ্লিপ ও উত্তর']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
