import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  FlowCurve,
  FlowDots,
  GlassCard,
  prog,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../../kit25d';

const FIVE_STATES = [
  {accent: '#38BDF8', city: 'হরিদ্বার · দেবপ্রয়াগ', name: 'উত্তরাখণ্ড', tag: 'উৎপত্তি রাজ্য'},
  {accent: '#F6C94E', city: 'প্রয়াগরাজ · বারাণসী', name: 'উত্তর প্রদেশ', tag: 'দীর্ঘতম প্রবাহপথ'},
  {accent: '#A78BFA', city: 'পাটনা · ভাগলপুর', name: 'বিহার', tag: 'মধ্য গাঙ্গেয় সমভূমি'},
  {accent: '#FB7185', city: 'সাহেবগঞ্জ জেলা', name: 'ঝাড়খণ্ড', tag: 'সংক্ষিপ্ততম প্রবাহ'},
  {accent: '#34D399', city: 'ফরাক্কা · কলকাতা', name: 'পশ্চিমবঙ্গ', tag: 'বদ্বীপ ও মোহনা'},
] as const;

/**
 * Custom 2.5D Illustrated Geography Scene 2:
 * ৫টি রাজ্যের বুক চিরে গঙ্গার প্রবাহ (উত্তরাখণ্ড → উত্তর প্রদেশ → বিহার → ঝাড়খণ্ড → পশ্চিমবঙ্গ)
 * Duration: 192 frames (6.40s @ 30fps), synced to VO 62.16s – 68.56s.
 */
export const FiveStatesFlow25D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const riverP = prog(frame, 4, 130);
  const startFrames = [10, 34, 58, 82, 108];

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {startFrames.map((sf, i) => (
        <Sequence durationInFrames={8} from={sf} key={`st-sfx-${i}`}>
          <Audio playbackRate={0.95 + i * 0.06} src={staticFile('sfx/pop_soft.wav')} volume={0.34} />
        </Sequence>
      ))}

      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="physics" />
      <TitleBadge
        fontFamily={font}
        frame={frame}
        kicker="DeshExam Academy · ভারতের ৫টি রাজ্য"
        title="কোন ৫টি রাজ্যের বুক চিরে গঙ্গা প্রবাহিত হয়?"
      />

      {/* Top-Right Counter Badge */}
      <GlassCard
        accent="#F6C94E"
        borderRadius={20}
        focused
        padding="14px 28px"
        style={{position: 'absolute', right: 56, textAlign: 'right', top: 44}}
      >
        <div style={{color: '#A7CBEB', fontSize: 19}}>মোট প্রবাহ রাজ্য</div>
        <div style={{color: '#F6C94E', fontSize: 38, lineHeight: 1.15}}>৫টি রাজ্য</div>
      </GlassCard>

      {/* Flowing Horizontal Glowing River Spine */}
      <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
        <FlowCurve
          color="#38BDF8"
          ctrl={{x: 960, y: 470}}
          from={{x: 140, y: 540}}
          progress={riverP}
          to={{x: 1780, y: 565}}
          width={18}
        />
        <FlowCurve
          color="#E0F2FE"
          ctrl={{x: 960, y: 470}}
          from={{x: 140, y: 540}}
          progress={riverP}
          to={{x: 1780, y: 565}}
          width={5}
        />
        {riverP > 0.15 ? (
          <FlowDots
            active={riverP}
            count={8}
            ctrl={{x: 960, y: 470}}
            fps={fps}
            frame={frame}
            from={{x: 140, y: 540}}
            render={() => <circle fill="#F6C94E" r={6} />}
            to={{x: 1780, y: 565}}
            travelSeconds={1.8}
          />
        ) : null}

        {/* Vertical Stem Nodes connecting River to each State Card */}
        {FIVE_STATES.map((st, i) => {
          const cx = 240 + i * 360;
          const isTop = i % 2 === 0;
          const riverY = 532 + Math.sin(i * 0.9) * 16;
          const p = prog(frame, startFrames[i] - 4, 14);
          if (p <= 0.01) return null;
          return (
            <g key={st.name} opacity={p}>
              <line
                stroke={st.accent}
                strokeDasharray="6 6"
                strokeWidth={3}
                x1={cx}
                x2={cx}
                y1={riverY}
                y2={isTop ? 395 : 675}
              />
              <circle cx={cx} cy={riverY} fill={st.accent} r={11} stroke="#FFFFFF" strokeWidth={3.5} />
            </g>
          );
        })}
      </svg>

      {/* 5 Alternating State GlassCards along the River */}
      {FIVE_STATES.map((st, i) => {
        const cx = 240 + i * 360;
        const isTop = i % 2 === 0;
        const sp = spring({config: {damping: 16, stiffness: 140}, fps, frame: frame - startFrames[i]});
        const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div
            key={st.name}
            style={{
              left: cx - 160,
              opacity: c,
              position: 'absolute',
              top: isTop ? 210 : 676,
              transform: `translateY(${(1 - c) * (isTop ? -26 : 26)}px) scale(${0.92 + c * 0.08})`,
              width: 320,
            }}
          >
            <GlassCard
              accent={st.accent}
              borderRadius={22}
              focused
              padding="20px 22px"
              sheenProgress={prog(frame, startFrames[i] + 6, 26)}
              style={{border: `1.5px solid ${st.accent}BB`}}
            >
              <div style={{alignItems: 'center', display: 'flex', gap: 12, marginBottom: 8}}>
                <span
                  style={{
                    alignItems: 'center',
                    background: st.accent,
                    borderRadius: '50%',
                    color: '#071424',
                    display: 'inline-flex',
                    fontSize: 22,
                    height: 38,
                    justifyContent: 'center',
                    width: 38,
                  }}
                >
                  {toBanglaNum(i + 1)}
                </span>
                <span style={{color: '#FFFFFF', fontSize: 30}}>{st.name}</span>
              </div>
              <div style={{color: st.accent, fontSize: 20}}>{st.city}</div>
              <div style={{color: '#CFE5FA', fontSize: 18, marginTop: 4}}>{st.tag}</div>
            </GlassCard>
          </div>
        );
      })}

      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
