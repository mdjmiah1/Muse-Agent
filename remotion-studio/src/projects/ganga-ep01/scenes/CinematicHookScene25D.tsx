import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CinemaGrade, DocumentaryLowerThird, GlassCard, HighlighterSweep, prog, useBanglaFont} from '../../../kit25d';

/**
 * Photorealistic 5-Beat Documentary Hook for DeshExam Academy EP01 (0:00.00 – 0:23.30 = 699 frames @ 30fps)
 * Locked to exact waveform-verified Bengali VO timestamps:
 * - Beat 1 (0..128f | 0.00–4.25s): Realistic Exam Question Paper + Red Highlighter + WBCS/SSC Stamp
 * - Beat 2 (128..221f | 4.25–7.36s): 8K Gangotri Glacier & Gomukh Photo (Ken Burns Push-in)
 * - Beat 3 (221..365f | 7.36–12.15s): Plot Twist! "গঙ্গা" bold crimson slash at 10.55s (316f) + "?" Mystery
 * - Beat 4 (365..530f | 12.15–17.65s): Split-Screen Gangotri Glacier → 2,525 km → Sundarbans & Bay of Bengal
 * - Beat 5 (530..699f | 17.65–23.30s): 8K Devprayag Aerial Confluence + Tributaries/Quiz Cards + Hero Title
 */
export const CinematicHookScene25D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  // Beat 1 (0..128f): Realistic Printed Board/WBCS Exam Question Paper
  const beat1Op = interpolate(frame, [0, 8, 120, 129], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const paperScale = interpolate(frame, [0, 128], [0.96, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampP = spring({config: {damping: 14, stiffness: 180}, fps, frame: frame - 18});
  const cStamp = interpolate(stampP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Beat 2 & 3 (128..365f): 8K Gangotri Glacier Photo → Plot Twist Desaturate & Red Cross-Out
  const beat23Op = interpolate(frame, [122, 132, 356, 366], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glacierScale = interpolate(frame, [128, 365], [1.02, 1.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const twistDim = interpolate(frame, [222, 248], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gangaLabelP = spring({config: {damping: 16, stiffness: 150}, fps, frame: frame - 265});
  const cGangaLabel = interpolate(gangaLabelP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const slashP = prog(frame, 314, 14); // Exact hit on "গঙ্গাই থাকে না?" (10.47s)
  const shakeX =
    frame >= 314 && frame < 328 ? Math.sin((frame - 314) * 2.3) * (1 - slashP) * 14 : 0;
  const mysteryP = spring({config: {damping: 16, stiffness: 140}, fps, frame: frame - 324});
  const cMystery = interpolate(mysteryP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Beat 4 (365..530f): Split-Screen Origin (Gangotri) → 2,525 km → Bay of Bengal (Sundarbans)
  const beat4Op = interpolate(frame, [358, 370, 522, 532], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftSplitX = interpolate(frame, [365, 388], [-60, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightSplitP = prog(frame, 420, 22);
  const bridgeP = prog(frame, 438, 32);

  // Beat 5 (530..699f): 8K Devprayag Aerial Photo + Word-Synced Cards + Hero Title
  const beat5Op = interpolate(frame, [524, 536, 686, 699], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const devScale = interpolate(frame, [530, 699], [1.03, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tribCardP = spring({config: {damping: 16, stiffness: 145}, fps, frame: frame - 532}); // 17.7s: "উপনদী"
  const quizCardP = spring({config: {damping: 16, stiffness: 145}, fps, frame: frame - 576}); // 19.2s: "পরীক্ষার সেরা প্রশ্ন"
  const heroTitleP = spring({config: {damping: 18, stiffness: 125}, fps, frame: frame - 618}); // 20.6s: "ছবির মতো মনে গেঁথে নেব"

  const cTrib = interpolate(tribCardP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cQuiz = interpolate(quizCardP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cHero = interpolate(heroTitleP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#050E1C', fontFamily: font, overflow: 'hidden'}}>
      {/* Precision-Synced, Restrained Documentary SFX (exact visual impact frames only!) */}
      <Sequence durationInFrames={16} from={50}>
        <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={16} from={126}>
        <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={16} from={314}>
        <Audio src={staticFile('sfx/wrong_buzz.wav')} volume={0.28} />
      </Sequence>
      <Sequence durationInFrames={16} from={368}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={8} from={532}>
        <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={8} from={576}>
        <Audio playbackRate={1.1} src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
      </Sequence>
      <Sequence durationInFrames={24} from={620}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
      </Sequence>

      {/* ==================== BEAT 1: REALISTIC EXAM PAPER (0.00s – 4.25s) ==================== */}
      {beat1Op > 0.01 ? (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            background: 'radial-gradient(circle at 50% 42%, #1C2738 0%, #090F1A 100%)',
            display: 'flex',
            justifyContent: 'center',
            opacity: beat1Op,
            perspective: 1400,
          }}
        >
          <div
            style={{
              background: 'linear-gradient(168deg, #FAF7F0 0%, #F1EBDD 65%, #E7DFCE 100%)',
              border: '1px solid rgba(120, 100, 75, 0.35)',
              borderRadius: 10,
              boxShadow: '0 45px 110px rgba(0,0,0,0.78), inset 0 0 80px rgba(160, 130, 85, 0.14)',
              color: '#141B24',
              padding: '62px 78px',
              position: 'relative',
              transform: `scale(${paperScale}) rotateX(5deg) rotate(-0.8deg)`,
              width: 1320,
            }}
          >
            {/* Exam Sheet Official Header */}
            <div
              style={{
                alignItems: 'center',
                borderBottom: '2.5px solid #1E293B',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 42,
                paddingBottom: 18,
              }}
            >
              <div>
                <div style={{color: '#475569', fontSize: 22, letterSpacing: 1}}>
                  DESHEXAM ACADEMY · ভারতীয় ভূগোল প্রশ্নপত্র
                </div>
                <div style={{color: '#0F172A', fontSize: 30, marginTop: 4}}>পর্ব ০১ · সর্বাধিক পরীক্ষিত প্রশ্ন</div>
              </div>
              <div
                style={{
                  border: '3px solid #B91C1C',
                  borderRadius: 10,
                  color: '#B91C1C',
                  fontSize: 26,
                  opacity: cStamp,
                  padding: '8px 22px',
                  transform: `rotate(-5deg) scale(${interpolate(cStamp, [0, 1], [1.65, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
                }}
              >
                ★ WBCS · SSC · রেল
              </div>
            </div>

            {/* Highlighted Question Line */}
            <div style={{fontSize: 54, lineHeight: 1.45, marginBottom: 44, position: 'relative'}}>
              <span style={{color: '#B91C1C', marginRight: 18}}>প্রশ্ন ১.</span>
              <HighlighterSweep durationInFrames={46} frame={frame} startFrame={48}>
                গঙ্গা নদীর উৎপত্তি কোথায়?
              </HighlighterSweep>
            </div>

            {/* 4 Realistic Exam Options */}
            <div style={{display: 'grid', gap: 22, gridTemplateColumns: '1fr 1fr'}}>
              {['(ক) গঙ্গোত্রী হিমবাহ', '(খ) যমুনোত্রী হিমবাহ', '(গ) মানস সরোবর', '(ঘ) সতোপন্থ হিমবাহ'].map((opt, idx) => (
                <div
                  key={opt}
                  style={{
                    background: idx === 0 && frame > 88 ? 'rgba(220, 38, 38, 0.08)' : 'rgba(15, 23, 42, 0.04)',
                    border: `2px solid ${idx === 0 && frame > 88 ? '#DC2626' : '#CBD5E1'}`,
                    borderRadius: 12,
                    color: '#1E293B',
                    fontSize: 32,
                    padding: '18px 28px',
                  }}
                >
                  {opt}
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ==================== BEAT 2 & 3: 8K GANGOTRI GLACIER + PLOT TWIST (4.25s – 12.15s) ==================== */}
      {beat23Op > 0.01 ? (
        <AbsoluteFill style={{opacity: beat23Op, transform: `translateX(${shakeX}px)`}}>
          <Img
            src={staticFile('projects/ganga-ep01/gangotri_glacier.jpg')}
            style={{
              filter: `saturate(${1 - twistDim * 0.6}) brightness(${1 - twistDim * 0.36})`,
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${glacierScale})`,
              width: '100%',
            }}
          />
          {/* Rich Documentary Gradient Scrim */}
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(4,12,24,0.35) 0%, rgba(4,12,24,0.18) 45%, rgba(4,12,24,0.86) 100%)',
            }}
          />

          {/* Beat 2 Animated Documentary Lower-Third ("গঙ্গোত্রী হিমবাহ") */}
          <DocumentaryLowerThird
            accent="#38BDF8"
            eyebrow="উত্তরাখণ্ড · হিমালয় (৩,৮৯২ মি.)"
            eyebrowColor="#7DD3FC"
            fontFamily={font}
            fps={fps}
            frame={frame}
            left={88}
            opacity={1 - twistDim * 0.7}
            startFrame={134}
            title="গঙ্গোত্রী হিমবাহ"
            titleSize={64}
          />

          {/* Beat 3 Plot Twist Overlay: "গঙ্গা" Bold Red Cross-Out at 10.5s! */}
          {frame >= 260 ? (
            <AbsoluteFill style={{alignItems: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              <div
                style={{
                  opacity: cGangaLabel,
                  padding: '18px 68px',
                  position: 'relative',
                  transform: `scale(${0.86 + cGangaLabel * 0.14})`,
                }}
              >
                <div
                  style={{
                    color: '#FFFFFF',
                    fontSize: 132,
                    lineHeight: 1.1,
                    textShadow: '0 14px 48px rgba(0,0,0,0.92)',
                  }}
                >
                  গঙ্গা
                </div>
                {/* Animated Crimson X Slash directly across "গঙ্গা" */}
                {slashP > 0.01 ? (
                  <svg
                    height="100%"
                    style={{inset: 0, overflow: 'visible', position: 'absolute'}}
                    viewBox="0 0 420 180"
                    width="100%"
                  >
                    <line
                      stroke="#EF4444"
                      strokeDasharray={460}
                      strokeDashoffset={(1 - slashP) * 460}
                      strokeLinecap="round"
                      strokeWidth={16}
                      style={{filter: 'drop-shadow(0 0 18px rgba(239, 68, 68, 0.9))'}}
                      x1={30}
                      x2={390}
                      y1={155}
                      y2={25}
                    />
                  </svg>
                ) : null}
              </div>

              {cMystery > 0.02 ? (
                <div
                  style={{
                    marginTop: 26,
                    opacity: cMystery,
                    transform: `translateY(${(1 - cMystery) * 24}px)`,
                  }}
                >
                  <GlassCard
                    accent="#F6C94E"
                    borderRadius={99}
                    focused
                    padding="16px 46px"
                    style={{border: '2px solid #F6C94E'}}
                  >
                    <span style={{color: '#F6C94E', fontSize: 40, marginRight: 16}}>?</span>
                    <span style={{color: '#FFFFFF', fontSize: 38}}>তাহলে শুরুতে নদীটির নাম কী থাকে?</span>
                  </GlassCard>
                </div>
              ) : null}
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ==================== BEAT 4: SPLIT-SCREEN GLACIER → 2,525 KM → SUNDARBANS (12.15s – 17.65s) ==================== */}
      {beat4Op > 0.01 ? (
        <AbsoluteFill style={{opacity: beat4Op}}>
          {/* Left Half: Gangotri Glacier */}
          <div
            style={{
              height: '100%',
              left: 0,
              overflow: 'hidden',
              position: 'absolute',
              top: 0,
              transform: `translateX(${leftSplitX}px)`,
              width: '50%',
            }}
          >
            <Img
              src={staticFile('projects/ganga-ep01/gangotri_glacier.jpg')}
              style={{height: '100%', objectFit: 'cover', transform: 'scale(1.06)', width: '100%'}}
            />
            <div style={{background: 'linear-gradient(180deg, rgba(4,12,24,0.2) 0%, rgba(4,12,24,0.82) 100%)', inset: 0, position: 'absolute'}} />
            <div style={{bottom: 92, left: 68, position: 'absolute'}}>
              <div style={{color: '#7DD3FC', fontSize: 25}}>শুরু · হিমালয়</div>
              <div style={{color: '#FFFFFF', fontSize: 52}}>গঙ্গোত্রী ও দেবপ্রয়াগ</div>
            </div>
          </div>

          {/* Right Half: Sundarbans & Bay of Bengal */}
          <div
            style={{
              height: '100%',
              opacity: rightSplitP,
              overflow: 'hidden',
              position: 'absolute',
              right: 0,
              top: 0,
              transform: `translateX(${(1 - rightSplitP) * 60}px)`,
              width: '50%',
            }}
          >
            <Img
              src={staticFile('projects/ganga-ep01/sundarbans_bay.jpg')}
              style={{height: '100%', objectFit: 'cover', transform: 'scale(1.06)', width: '100%'}}
            />
            <div style={{background: 'linear-gradient(180deg, rgba(4,12,24,0.2) 0%, rgba(4,12,24,0.82) 100%)', inset: 0, position: 'absolute'}} />
            <div style={{bottom: 92, position: 'absolute', right: 68, textAlign: 'right'}}>
              <div style={{color: '#6EE7B7', fontSize: 25}}>মোহনা · বিশ্বের বৃহত্তম বদ্বীপ</div>
              <div style={{color: '#FFFFFF', fontSize: 52}}>সুন্দরবন ও বঙ্গোপসাগর</div>
            </div>
          </div>

          {/* Glowing Vertical Split Divider + Center 2,525 km Badge */}
          <div
            style={{
              background: 'linear-gradient(180deg, transparent, #F6C94E, #38BDF8, transparent)',
              bottom: 0,
              left: '50%',
              position: 'absolute',
              top: 0,
              transform: 'translateX(-50%)',
              width: 4,
            }}
          />
          <div
            style={{
              left: '50%',
              opacity: bridgeP,
              position: 'absolute',
              top: '50%',
              transform: `translate(-50%, -50%) scale(${0.86 + bridgeP * 0.14})`,
            }}
          >
            <GlassCard
              accent="#F6C94E"
              borderRadius={26}
              focused
              padding="22px 48px"
              style={{border: '2px solid #F6C94E', textAlign: 'center'}}
            >
              <div style={{color: '#F6C94E', fontSize: 24}}>সম্পূর্ণ যাত্রাপথ</div>
              <div style={{color: '#FFFFFF', fontSize: 58, lineHeight: 1.15}}>২,৫২৫ কিমি</div>
              <div style={{color: '#CFE5FA', fontSize: 24, marginTop: 4}}>হিমালয় → ৫টি রাজ্য → বঙ্গোপসাগর</div>
            </GlassCard>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ==================== BEAT 5: 8K DEVPRAYAG AERIAL + WORD-SYNCED CARDS + HERO TITLE (17.65s – 23.30s) ==================== */}
      {beat5Op > 0.01 ? (
        <AbsoluteFill style={{opacity: beat5Op}}>
          <Img
            src={staticFile('projects/ganga-ep01/devprayag_aerial.jpg')}
            style={{
              filter: 'brightness(0.56) contrast(1.08)',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${devScale})`,
              width: '100%',
            }}
          />
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 45%, rgba(6, 18, 36, 0.35) 0%, rgba(4, 12, 24, 0.85) 100%)',
            }}
          />

          {/* Top Channel Badge */}
          <div style={{display: 'flex', justifyContent: 'center', left: 0, position: 'absolute', right: 0, top: 64}}>
            <div
              style={{
                backdropFilter: 'blur(12px)',
                background: 'rgba(8, 22, 42, 0.86)',
                border: '1.5px solid rgba(246, 201, 78, 0.65)',
                borderRadius: 99,
                color: '#F6C94E',
                fontSize: 26,
                padding: '10px 34px',
              }}
            >
              DeshExam Academy · ভারতীয় ভূগোল · পর্ব ০১
            </div>
          </div>

          {/* Center Hero Title (blooms at 20.6s on "ছবির মতো মনে গেঁথে নেব") */}
          <div
            style={{
              left: '50%',
              opacity: cHero,
              position: 'absolute',
              top: 255,
              transform: `translateX(-50%) scale(${0.9 + cHero * 0.1})`,
              width: 1020,
            }}
          >
            <GlassCard
              accent="#38BDF8"
              borderRadius={30}
              focused
              padding="34px 64px"
              sheenProgress={prog(frame, 626, 36)}
              style={{border: '2px solid rgba(56, 189, 248, 0.72)', textAlign: 'center'}}
            >
              <div style={{color: '#FFFFFF', fontSize: 78, lineHeight: 1.18}}>গঙ্গা নদী ব্যবস্থা</div>
              <div
                style={{
                  background: 'linear-gradient(90deg, transparent, #38BDF8, #F6C94E, transparent)',
                  height: 4,
                  margin: '16px auto',
                  width: 440,
                }}
              />
              <div style={{color: '#BAE6FD', fontSize: 28}}>Ganga River System · সম্পূর্ণ ভিজ্যুয়াল গাইড</div>
            </GlassCard>
          </div>

          {/* Word-Synced Bottom Preview Cards ("উপনদী" @ 17.7s, "পরীক্ষার সেরা প্রশ্ন" @ 19.2s) */}
          <div
            style={{
              bottom: 112,
              display: 'grid',
              gap: 36,
              gridTemplateColumns: '1fr 1fr',
              left: 220,
              position: 'absolute',
              right: 220,
            }}
          >
            <GlassCard
              accent="#38BDF8"
              borderRadius={24}
              focused
              padding="24px 34px"
              style={{
                border: '1.5px solid #38BDF8AA',
                opacity: cTrib,
                transform: `translateY(${(1 - cTrib) * 32}px)`,
              }}
            >
              <div style={{color: '#7DD3FC', fontSize: 23}}>বাম ও ডান তীর</div>
              <div style={{color: '#FFFFFF', fontSize: 38, marginTop: 4}}>সব প্রধান উপনদী</div>
              <div style={{color: '#CFE5FA', fontSize: 22, marginTop: 6}}>যমুনা, কোশী, শোন, গণ্ডক, মহানন্দা ও দামোদর</div>
            </GlassCard>

            <GlassCard
              accent="#34D399"
              borderRadius={24}
              focused
              padding="24px 34px"
              style={{
                border: '1.5px solid #34D399AA',
                opacity: cQuiz,
                transform: `translateY(${(1 - cQuiz) * 32}px)`,
              }}
            >
              <div style={{color: '#6EE7B7', fontSize: 23}}>WBCS · SSC · বোর্ড প্রস্তুতি</div>
              <div style={{color: '#FFFFFF', fontSize: 38, marginTop: 4}}>পরীক্ষার সেরা প্রশ্ন</div>
              <div style={{color: '#D1FAE5', fontSize: 22, marginTop: 6}}>৩ডি ফ্ল্যাশকার্ড + লাইভ বোর্ড OMR কুইজ</div>
            </GlassCard>
          </div>
        </AbsoluteFill>
      ) : null}

      <CinemaGrade vignette={0.32} />
    </AbsoluteFill>
  );
};
