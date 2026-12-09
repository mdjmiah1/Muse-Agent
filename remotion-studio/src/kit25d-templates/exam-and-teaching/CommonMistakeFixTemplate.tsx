import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  FlowCurve,
  FlowDots,
  GlassCard,
  makeCues,
  MathFormula,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type CommonMistakeFixProps = {
  kicker?: string;
  title?: string;
  wrongBadge?: string;
  /** গাণিতিক ভুল হলে LaTeX সূত্র (ঐচ্ছিক) */
  wrongTex?: string;
  /** বাংলা ব্যাখ্যা বা ভুল বাক্য */
  wrongText?: string;
  rightBadge?: string;
  /** গাণিতিক সঠিক রূপ হলে LaTeX সূত্র (ঐচ্ছিক) */
  rightTex?: string;
  /** বাংলা ব্যাখ্যা বা সঠিক বাক্য */
  rightText?: string;
  tipBadge?: string;
  tipText?: string;
  theme?: BackdropTheme;
  cues?: Partial<typeof CUES>;
  enableSfx?: boolean;
};

const CUES = {wrong: 0.4, strike: 2.2, arrow: 3.4, right: 4.1, tip: 6.7, end: 9.8};

/**
 * Starter Template: Common Exam Mistake vs Correct Fix (1920×1080, 30 fps, 10s).
 * Supports both KaTeX math expressions (wrongTex/rightTex) and plain Bengali
 * science/grammar myths. Animates: Wrong Card → Red Strike Stamp → Curved Flow Arrow
 * → Emerald Fix Card → Golden "Why / Memory Tip" Card.
 */
export const CommonMistakeFixTemplate: React.FC<CommonMistakeFixProps> = ({
  cues,
  enableSfx = false,
  kicker = 'MUSE EXAM TRAP · পরীক্ষায় যে ভুলটা প্রায় সবাই করে',
  rightBadge = 'সঠিক নিয়ম',
  rightTex = '(a + b)^2 = a^2 + 2ab + b^2',
  rightText = 'মাঝখানের গুণফল পদ (+2ab) কখনোই বাদ দেওয়া যাবে না!',
  theme = 'physics',
  tipBadge = 'মনে রাখার সহজ প্রমাণ',
  tipText = 'সংখ্যা বসিয়ে যাচাই করো: a = ২, b = ৩ হলে (২ + ৩)² = ২৫; কিন্তু ২² + ৩² = ৪ + ৯ = ১৩ (২৫ নয়!)।',
  title = 'বীজগণিতের সবচেয়ে সাধারণ ভুল বনাম সঠিক সূত্র',
  wrongBadge = 'সাধারণ ভুল',
  wrongTex = '(a + b)^2 = a^2 + b^2',
  wrongText = 'অনেকেই মাঝের 2ab পদটি ভুলে সরাসরি বর্গ করে দেয়।',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues({...CUES, ...cues}, fps);

  const wrongP = spring({config: {damping: 18, stiffness: 125}, fps, frame: frame - cue('wrong')});
  const strikeP = prog(frame, cue('strike'), 14);
  const arrowP = prog(frame, cue('arrow'), 20);
  const rightP = spring({config: {damping: 18, stiffness: 125}, fps, frame: frame - cue('right')});
  const tipP = spring({config: {damping: 18, stiffness: 120}, fps, frame: frame - cue('tip')});

  const cWrong = interpolate(wrongP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cRight = interpolate(rightP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cTip = interpolate(tipP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Tiny horizontal shake right when the red X strikes
  const shakeX =
    frame >= cue('strike') && frame < cue('strike') + 14
      ? Math.sin((frame - cue('strike')) * 2.1) * (1 - strikeP) * 10
      : 0;

  const rightSheen = prog(frame, cue('right') + 8, 34);
  const tipSheen = prog(frame, cue('tip') + 8, 34);
  const activeStage = frame < cue('right') ? 0 : frame < cue('tip') ? 1 : 2;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {enableSfx ? (
        <>
          <Sequence durationInFrames={16} from={cue('strike')}>
            <Audio src={staticFile('sfx/wrong_buzz.wav')} volume={0.34} />
          </Sequence>
          <Sequence durationInFrames={16} from={cue('arrow')}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.28} />
          </Sequence>
          <Sequence durationInFrames={24} from={cue('tip')}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.32} />
          </Sequence>
        </>
      ) : null}
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Curved Animated Arrow from Wrong Card → Right Card */}
      {arrowP > 0.01 ? (
        <svg
          height={1080}
          style={{inset: 0, pointerEvents: 'none', position: 'absolute', zIndex: 4}}
          viewBox="0 0 1920 1080"
          width={1920}
        >
          <FlowCurve
            color="#34D399"
            ctrl={{x: 960, y: 385}}
            from={{x: 865, y: 440}}
            progress={arrowP}
            to={{x: 1055, y: 440}}
            width={6}
          />
          {arrowP > 0.4 ? (
            <FlowDots
              active={arrowP}
              count={3}
              ctrl={{x: 960, y: 385}}
              fps={fps}
              frame={frame}
              from={{x: 865, y: 440}}
              render={() => <circle fill="#34D399" r={6} />}
              to={{x: 1055, y: 440}}
              travelSeconds={1.2}
            />
          ) : null}
        </svg>
      ) : null}

      {/* Left Card: Common Mistake (Red Accent + Premium Header Divider + Bold Cross-Out) */}
      <GlassCard
        accent="#FB7185"
        borderRadius={28}
        focused={activeStage === 0}
        padding="28px 38px 34px"
        style={{
          border: '1.5px solid rgba(251, 113, 133, 0.58)',
          display: 'flex',
          flexDirection: 'column',
          height: 500,
          justifyContent: 'space-between',
          left: 115,
          opacity: cWrong * (activeStage >= 1 ? 0.88 : 1),
          position: 'absolute',
          top: 190,
          transform: `translateX(${interpolate(cWrong, [0, 1], [-60, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) + shakeX}px)`,
          width: 755,
        }}
      >
        <div>
          <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between', paddingBottom: 20}}>
            <span
              style={{
                background: 'rgba(251, 113, 133, 0.22)',
                border: '1.5px solid #FB7185',
                borderRadius: 99,
                color: '#FDA4AF',
                fontSize: 25,
                padding: '7px 26px',
              }}
            >
              ✕ {wrongBadge}
            </span>
            <span
              style={{
                alignItems: 'center',
                background: '#F43F5E',
                borderRadius: '50%',
                boxShadow: '0 0 28px rgba(244, 63, 94, 0.7)',
                color: '#FFFFFF',
                display: 'flex',
                fontSize: 30,
                height: 52,
                justifyContent: 'center',
                opacity: strikeP,
                transform: `scale(${interpolate(strikeP, [0, 1], [1.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
                width: 52,
              }}
            >
              ✕
            </span>
          </div>
          {/* Premium Luminous Header Divider */}
          <div
            style={{
              background: 'linear-gradient(90deg, rgba(251, 113, 133, 0.55) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(251, 113, 133, 0.35) 100%)',
              height: 1.5,
              width: '100%',
            }}
          />
        </div>

        {/* Wrong Expression / Statement (clean directly inside GlassCard, no nested box) */}
        <div
          style={{
            alignItems: 'center',
            display: 'flex',
            flex: 1,
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {wrongTex ? (
            <MathFormula color="#FFE4E6" displayMode fontSize={56} tex={wrongTex} />
          ) : (
            <div style={{color: '#FFE4E6', fontSize: 40, lineHeight: 1.4, textAlign: 'center'}}>{wrongText}</div>
          )}

          {/* Bold Animated Diagonal Red Slash (top-left → bottom-right) */}
          {strikeP > 0.02 ? (
            <svg
              height="100%"
              style={{inset: 0, pointerEvents: 'none', position: 'absolute'}}
              viewBox="0 0 675 220"
              width="100%"
            >
              <line
                stroke="#F43F5E"
                strokeDasharray={620}
                strokeDashoffset={(1 - strikeP) * 620}
                strokeLinecap="round"
                strokeWidth={9}
                style={{filter: 'drop-shadow(0 0 10px rgba(244, 63, 94, 0.85))'}}
                x1={75}
                x2={600}
                y1={28}
                y2={192}
              />
            </svg>
          ) : null}
        </div>

        <div style={{color: '#FECDD3', fontSize: 27, lineHeight: 1.45, textAlign: 'center'}}>
          {wrongTex ? wrongText : 'পরীক্ষায় এই ভুল করলে পুরো নম্বর কাটা যায়।'}
        </div>
      </GlassCard>

      {/* Right Card: Correct Fix (Emerald Accent + Premium Header Divider + Light Sheen) */}
      <GlassCard
        accent="#34D399"
        borderRadius={28}
        focused={activeStage >= 1}
        padding="28px 38px 34px"
        sheenProgress={rightSheen}
        style={{
          border: '1.5px solid rgba(52, 211, 153, 0.65)',
          display: 'flex',
          flexDirection: 'column',
          height: 500,
          justifyContent: 'space-between',
          opacity: cRight,
          position: 'absolute',
          right: 115,
          top: 190,
          transform: `translateX(${interpolate(cRight, [0, 1], [60, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px) scale(${activeStage === 1 ? 1.02 : 1})`,
          width: 755,
        }}
      >
        <div>
          <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between', paddingBottom: 20}}>
            <span
              style={{
                background: 'rgba(52, 211, 153, 0.22)',
                border: '1.5px solid #34D399',
                borderRadius: 99,
                color: '#6EE7B7',
                fontSize: 25,
                padding: '7px 26px',
              }}
            >
              ✓ {rightBadge}
            </span>
            <span
              style={{
                alignItems: 'center',
                background: '#34D399',
                borderRadius: '50%',
                boxShadow: '0 0 28px rgba(52, 211, 153, 0.65)',
                color: '#071424',
                display: 'flex',
                fontSize: 30,
                height: 52,
                justifyContent: 'center',
                width: 52,
              }}
            >
              ✓
            </span>
          </div>
          {/* Premium Luminous Header Divider */}
          <div
            style={{
              background: 'linear-gradient(90deg, rgba(52, 211, 153, 0.60) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(52, 211, 153, 0.40) 100%)',
              height: 1.5,
              width: '100%',
            }}
          />
        </div>

        <div
          style={{
            alignItems: 'center',
            display: 'flex',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          {rightTex ? (
            <MathFormula color="#FFFFFF" displayMode fontSize={56} tex={rightTex} />
          ) : (
            <div style={{color: '#FFFFFF', fontSize: 40, lineHeight: 1.4, textAlign: 'center'}}>{rightText}</div>
          )}
        </div>

        <div style={{color: '#D1FAE5', fontSize: 27, lineHeight: 1.45, textAlign: 'center'}}>
          {rightTex ? rightText : 'সঠিক ধারণা ও সূত্র মনে রাখলে কখনো ভুল হবে না।'}
        </div>
      </GlassCard>

      {/* Bottom Full-Width Golden Memory Card with Floating Top-Left Legend Pill */}
      <div
        style={{
          bottom: 112,
          left: 115,
          opacity: cTip,
          position: 'absolute',
          right: 115,
          top: 734,
          transform: `translateY(${interpolate(cTip, [0, 1], [28, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
        }}
      >
        {/* Floating Pill Notch sitting cleanly on the Top-Left Border */}
        <div
          style={{
            background: '#F6C94E',
            border: '3px solid #091B33',
            borderRadius: 99,
            boxShadow: '0 0 26px rgba(246, 201, 78, 0.48), 0 8px 20px rgba(0,0,0,0.45)',
            color: '#071424',
            fontSize: 25,
            left: 36,
            padding: '8px 28px',
            position: 'absolute',
            top: -24,
            zIndex: 6,
          }}
        >
          ✦ {tipBadge}
        </div>

        <GlassCard
          accent="#F6C94E"
          borderRadius={26}
          focused={activeStage === 2}
          padding="42px 44px 30px"
          sheenProgress={tipSheen}
          style={{
            alignItems: 'center',
            border: '1.5px solid rgba(246, 201, 78, 0.65)',
            display: 'flex',
            height: '100%',
            justifyContent: 'flex-start',
          }}
        >
          <div style={{color: '#FEF9C3', fontSize: 34, lineHeight: 1.45}}>{tipText}</div>
        </GlassCard>
      </div>

      <StepProgressBar
        activeIndex={activeStage}
        fontFamily={font}
        frame={frame}
        steps={['সাধারণ ভুল', 'সঠিক নিয়ম', 'মনে রাখার কৌশল']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
