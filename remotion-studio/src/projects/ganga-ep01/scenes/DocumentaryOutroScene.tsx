import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CinemaGrade, GlassCard, prog, toBanglaNum, useBanglaFont} from '../../../kit25d';
import {YouTubeSubscribeNudge} from '../../../kit25d-templates/shorts-and-overlays/YouTubeSubscribeNudge';

const RECAP_BEATS = [
  {accent: '#38BDF8', sub: 'ভাগীরথী + অলকনন্দা = দেবপ্রয়াগ', title: 'গঙ্গার উৎপত্তি'},
  {accent: '#F6C94E', sub: 'উত্তরাখণ্ড → ইউপি → বিহার → ঝাড়খণ্ড → পশ্চিমবঙ্গ', title: '৫টি রাজ্য ও ২,৫২৫ কিমি'},
  {accent: '#34D399', sub: 'বামে কোশী (বিহারের দুঃখ), ডানে যমুনা ও শোন', title: 'সব প্রধান উপনদী'},
] as const;

/**
 * Photorealistic Documentary Outro (2:28.00 – 2:52.00 = 720 frames @ 30fps)
 * 8K Sundarbans golden-hour aerial backdrop + 3 beat-by-beat acts (activity every 3–5s):
 * - Act 1 (0..240f   | 0–8.0s): 3 quick kinetic recap pills popping with VO ("উৎপত্তি... ৫ রাজ্য... উপনদী")
 * - Act 2 (240..435f | 8.0–14.5s): Full-focus Golden Comment Challenge ("গঙ্গার দীর্ঘতম উপনদী কোনটি ও কোথায় মেশে?")
 * - Act 3 (435..720f | 14.5–24.0s): DeshExam Academy Subscribe Nudge + Ep 02 Fundamental Rights Preview!
 */
export const DocumentaryOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const bgScale = interpolate(frame, [0, 720], [1.02, 1.14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Act 1 (0..240f)
  const act1Op = interpolate(frame, [0, 12, 228, 244], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // Act 2 (240..435f)
  const act2Op = interpolate(frame, [236, 250, 424, 440], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const chalSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - 246});
  const cChal = interpolate(chalSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // Act 3 (435..720f)
  const act3Op = interpolate(frame, [432, 448, 704, 720], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nextSp = spring({config: {damping: 16, stiffness: 130}, fps, frame: frame - 515});
  const cNext = interpolate(nextSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#050E1C', fontFamily: font, overflow: 'hidden'}}>
      {/* Exact Impact-Synced SFX */}
      <Sequence durationInFrames={8} from={18}>
        <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={8} from={74}>
        <Audio playbackRate={1.06} src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={8} from={132}>
        <Audio playbackRate={1.12} src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
      </Sequence>
      <Sequence durationInFrames={16} from={244}>
        <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.24} />
      </Sequence>
      <Sequence durationInFrames={24} from={518}>
        <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
      </Sequence>

      {/* 8K Golden-Hour Sundarbans Aerial Documentary Backdrop */}
      <Img
        src={staticFile('projects/ganga-ep01/sundarbans_bay.jpg')}
        style={{
          filter: 'brightness(0.46) contrast(1.06)',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
          width: '100%',
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(5, 16, 32, 0.35) 0%, rgba(4, 12, 24, 0.88) 100%)',
        }}
      />

      {/* ACT 1: Beat-by-Beat 3-Point Recap (0..8.0s) */}
      {act1Op > 0.01 ? (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            opacity: act1Op,
            padding: '0 140px',
          }}
        >
          <div style={{color: '#F6C94E', fontSize: 28, marginBottom: 14}}>DeshExam Academy · পর্ব ০১ সারাংশ</div>
          <div style={{color: '#FFFFFF', fontSize: 64, marginBottom: 44}}>একনজরে আজ যা শিখলাম</div>
          <div style={{display: 'grid', gap: 30, gridTemplateColumns: 'repeat(3, 1fr)', width: '100%'}}>
            {RECAP_BEATS.map((r, i) => {
              const sp = spring({config: {damping: 16, stiffness: 140}, fps, frame: frame - (16 + i * 56)});
              const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              return (
                <GlassCard
                  accent={r.accent}
                  borderRadius={26}
                  focused
                  key={r.title}
                  padding="32px 30px"
                  style={{
                    border: `2px solid ${r.accent}BB`,
                    opacity: c,
                    transform: `translateY(${(1 - c) * 34}px)`,
                  }}
                >
                  <div style={{alignItems: 'center', display: 'flex', gap: 14, marginBottom: 16}}>
                    <span
                      style={{
                        alignItems: 'center',
                        background: r.accent,
                        borderRadius: '50%',
                        color: '#071424',
                        display: 'inline-flex',
                        fontSize: 24,
                        height: 44,
                        justifyContent: 'center',
                        width: 44,
                      }}
                    >
                      {toBanglaNum(i + 1)}
                    </span>
                    <span style={{color: '#FFFFFF', fontSize: 34}}>{r.title}</span>
                  </div>
                  <div style={{color: '#D8ECFF', fontSize: 25, lineHeight: 1.45}}>{r.sub}</div>
                </GlassCard>
              );
            })}
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ACT 2: Full-Focus Golden Comment Challenge (8.0..14.5s) */}
      {act2Op > 0.01 ? (
        <AbsoluteFill style={{alignItems: 'center', display: 'flex', justifyContent: 'center', opacity: act2Op}}>
          <div style={{opacity: cChal, transform: `scale(${0.9 + cChal * 0.1})`, width: 1320}}>
            <GlassCard
              accent="#F6C94E"
              borderRadius={32}
              focused
              padding="52px 64px"
              sheenProgress={prog(frame, 260, 40)}
              style={{border: '2.5px solid #F6C94E', textAlign: 'center'}}
            >
              <div
                style={{
                  background: '#F6C94E',
                  borderRadius: 99,
                  color: '#071424',
                  display: 'inline-block',
                  fontSize: 26,
                  marginBottom: 28,
                  padding: '8px 32px',
                }}
              >
                ★ এবার তোমার পালা · কমেন্ট চ্যালেঞ্জ!
              </div>
              <div style={{color: '#FFFFFF', fontSize: 54, lineHeight: 1.38, marginBottom: 30}}>
                গঙ্গা নদীর দীর্ঘতম উপনদী কোনটি এবং এটি কোন শহরে গঙ্গার সাথে মেশে?
              </div>
              <div style={{color: '#FDE68A', fontSize: 30}}>নিচে কমেন্টে তোমার উত্তর লেখো!</div>
            </GlassCard>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ACT 3: Next Episode Preview + Live Subscribe Nudge (14.5..24.0s) */}
      {act3Op > 0.01 ? (
        <AbsoluteFill style={{opacity: act3Op}}>
          {/* Top Next Episode Card (cleanly positioned above the lower-third Subscribe Nudge — ZERO overlap!) */}
          <div
            style={{
              left: '50%',
              opacity: cNext,
              position: 'absolute',
              top: 165,
              transform: `translateX(-50%) translateY(${(1 - cNext) * 28}px)`,
              width: 1180,
            }}
          >
            <GlassCard
              accent="#38BDF8"
              borderRadius={30}
              focused
              padding="40px 56px"
              sheenProgress={prog(frame, 530, 36)}
              style={{border: '2px solid #38BDF8', textAlign: 'center'}}
            >
              <div style={{color: '#7DD3FC', fontSize: 26, marginBottom: 14}}>পরবর্তী পর্ব · পর্ব ০২</div>
              <div style={{color: '#FFFFFF', fontSize: 58, lineHeight: 1.25}}>ভারতের সংবিধানের মৌলিক অধিকার</div>
              <div style={{color: '#CFE5FA', fontSize: 28, marginTop: 14}}>
                অনুচ্ছেদ ১২–৩৫ · ৬টি মৌলিক অধিকার ও পরীক্ষার সেরা প্রশ্ন — দেখা হচ্ছে পরের ক্লাসে!
              </div>
            </GlassCard>
          </div>

          {/* Live Subscribe Nudge at bottom (cleanly spaced below Next Episode card!) */}
          <Sequence durationInFrames={165} from={442}>
            <YouTubeSubscribeNudge
              channelHandle="@DeshExamAcademy"
              channelName="DeshExam Academy"
              enableSfx
              logoMark="DE"
              sceneDurationInFrames={165}
              showPreviewBackdrop={false}
            />
          </Sequence>
        </AbsoluteFill>
      ) : null}

      <CinemaGrade vignette={0.32} />
    </AbsoluteFill>
  );
};
