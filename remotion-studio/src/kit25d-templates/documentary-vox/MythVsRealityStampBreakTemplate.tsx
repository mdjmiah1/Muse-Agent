import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CinemaGrade,
  GlassCard,
  HighlighterSweep,
  prog,
  StampSlam,
  StudioBackdrop,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export interface MythVsRealityStampBreakProps {
  kicker?: string;
  mythTag?: string;
  mythStatement?: string;
  mythSubnote?: string;
  mythStampLabel?: string;
  realityTag?: string;
  realityBefore?: string;
  realityHighlight?: string;
  realityAfter?: string;
  realityProofNote?: string;
  examTipText?: string;
  enableSfx?: boolean;
}

/** Built-in 2.5D Key-Lit Earth 23.5° Axial Tilt & Direct Sunrays Diagram */
const AxialTiltProofDiagram: React.FC<{frame: number; fontFamily: string}> = ({fontFamily, frame}) => {
  const earthGradId = useSvgId('earthTiltGrad');
  const rayPulse = 0.72 + Math.sin(frame / 10) * 0.18;

  return (
    <svg height={340} viewBox="0 0 430 340" width={430}>
      <defs>
        <radialGradient cx="35%" cy="35%" id={earthGradId} r="68%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>

      {/* Incoming Parallel Golden Sunrays from Left */}
      {[78, 126, 174, 222, 268].map((ry, i) => (
        <g key={i} opacity={rayPulse}>
          <line
            stroke="#F6C94E"
            strokeDasharray={i === 1 || i === 2 ? undefined : '6 5'}
            strokeLinecap="round"
            strokeWidth={i === 1 || i === 2 ? 4 : 2.2}
            x1={18}
            x2={i === 1 || i === 2 ? 176 : 165}
            y1={ry}
            y2={ry}
          />
          <polygon
            fill="#F6C94E"
            points={`${i === 1 || i === 2 ? 182 : 171},${ry} ${i === 1 || i === 2 ? 168 : 159},${ry - 6} ${i === 1 || i === 2 ? 168 : 159},${ry + 6}`}
          />
        </g>
      ))}
      <text fill="#FDE68A" fontFamily={fontFamily} fontSize={19} x={20} y={52}>
        লম্ব সূর্যরশ্মি (বেশি তাপ)
      </text>

      {/* Vertical Orbital Reference Perpendicular */}
      <line
        stroke="rgba(148, 163, 184, 0.45)"
        strokeDasharray="5 5"
        strokeWidth={1.8}
        x1={270}
        x2={270}
        y1={22}
        y2={318}
      />

      {/* Tilted Earth Group (-23.5deg toward the Left Sunrays -> Northern Summer!) */}
      <g transform="translate(270 174) rotate(-23.5)">
        {/* Tilted Rotational Axis Pole */}
        <line stroke="#34D399" strokeLinecap="round" strokeWidth={3.5} x1={0} x2={0} y1={-136} y2={136} />
        <circle cx={0} cy={-138} fill="#34D399" r={5} />
        <circle cx={0} cy={138} fill="#34D399" r={5} />

        {/* Globe Sphere */}
        <circle cx={0} cy={0} fill={`url(#${earthGradId})`} r={96} stroke="#7DD3FC" strokeWidth={2.5} />

        {/* Equator & Tropic of Cancer (23.5° N) */}
        <line stroke="rgba(255,255,255,0.65)" strokeDasharray="6 4" strokeWidth={2} x1={-95} x2={95} y1={0} y2={0} />
        <line stroke="#FDE047" strokeWidth={2.5} x1={-87} x2={87} y1={-38} y2={-38} />

        {/* Night Terminator Shade on Right Half (in non-rotated world coordinates, approximated cleanly) */}
      </g>

      {/* 23.5° Angle Arc Indicator */}
      <path d="M 270 64 A 110 110 0 0 0 226 73" fill="none" stroke="#34D399" strokeWidth={2.5} />
      <text fill="#34D399" fontFamily={fontFamily} fontSize={21} x={282} y={54}>
        ২৩.৫° কোণ
      </text>
    </svg>
  );
};

/**
 * Veritasium / Cleo Abram-style Myth-Shatter vs Scientific Reality Reveal Template (12s = 360f @ 30fps).
 * - Beat 1 (0–2.5s): Common misconception / Exam Trap card takes center stage
 * - Beat 2 (2.5–4.8s): Red "✕ ভুল ধারণা!" StampSlam hits + jagged crack splits the card into 2 flying shards!
 * - Beat 3 (4.5–8.8s): Golden-emerald Scientific Reality showcase + 2.5D Axial Tilt Proof Diagram + highlighter sweep
 * - Beat 4 (8.8–12.0s): Bottom exam proof takeaway pill & clean hold
 */
export const MythVsRealityStampBreakTemplate: React.FC<MythVsRealityStampBreakProps> = ({
  enableSfx = true,
  examTipText = 'পরীক্ষার তথ্য: ৪ জুলাই (অপসূর) পৃথিবী সূর্য থেকে সবচেয়ে দূরে (১৫.২ কোটি কিমি) থাকলেও উত্তর গোলার্ধে গ্রীষ্মকাল থাকে!',
  kicker = 'ভুল ধারণা বনাম আসল সত্য · বিজ্ঞান ও ভূগোল',
  mythStampLabel = '✕ ভুল ধারণা!',
  mythStatement = '“গ্রীষ্মকালে পৃথিবী সূর্যের সবচেয়ে কাছে চলে আসে বলেই এত গরম পড়ে!”',
  mythSubnote = 'পরীক্ষায় ও দৈনন্দিন জীবনে সবচেয়ে প্রচলিত ভুল ধারণাগুলোর একটি',
  mythTag = 'প্রচলিত ধারণা · অনেকেই যা ভাবেন',
  realityAfter = ' উত্তর বা দক্ষিণ গোলার্ধে সূর্যরশ্মি লম্বভাবে পড়ায় ঋতু পরিবর্তন ও গ্রীষ্মকাল হয়।',
  realityBefore = 'পৃথিবী থেকে সূর্যের দূরত্ব নয় — বরং পৃথিবীর ',
  realityHighlight = '২৩.৫° হেলানো অক্ষের কারণে',
  realityProofNote = 'যে গোলার্ধ সূর্যের দিকে হেলে থাকে সেখানে দিন বড় হয় ও লম্ব কিরণে বেশি তাপ সঞ্চিত হয়।',
  realityTag = '✓ পরীক্ষিত বৈজ্ঞানিক সত্য',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tMythEnter = f(0.2);
  const tStamp = f(2.5);
  const tCrack = f(3.6);
  const tSplitEnd = f(4.7);
  const tRealityEnter = f(4.35);
  const tHighlight = f(5.6);
  const tTip = f(8.6);

  // Myth card entrance
  const mythSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tMythEnter});
  const mythC = interpolate(mythSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Impact micro-shake right when the red stamp slams at `tStamp`
  const shakeEnv = interpolate(frame, [tStamp, tStamp + 14], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = frame >= tStamp ? Math.sin((frame - tStamp) * 2.8) * 9 * shakeEnv : 0;
  const shakeY = frame >= tStamp ? Math.cos((frame - tStamp) * 3.4) * 6 * shakeEnv : 0;

  // Crack & Split physics (`0` intact -> `1` shattered & flown apart)
  const crackOp = interpolate(frame, [tCrack - 4, tCrack + 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const splitP = interpolate(frame, [tCrack + 3, tSplitEnd], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shardFade = 1 - interpolate(splitP, [0.45, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Scientific Reality card emergence from behind the splitting myth shards
  const realSp = spring({config: {damping: 15, stiffness: 130}, fps, frame: frame - tRealityEnter});
  const realC = interpolate(realSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const tipSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tTip});
  const tipC = interpolate(tipSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Reusable Myth Card Inner JSX (rendered inside Left & Right polygon-clipped shards during split!)
  const renderMythCardContent = () => (
    <div
      style={{
        background: 'linear-gradient(155deg, rgba(30, 18, 28, 0.96) 0%, rgba(15, 12, 22, 0.96) 100%)',
        border: '2px solid rgba(248, 113, 113, 0.55)',
        borderRadius: 26,
        boxShadow: '0 34px 80px rgba(0,0,0,0.75)',
        height: 450,
        padding: '44px 64px',
        position: 'relative',
        width: 1260,
      }}
    >
      <div
        style={{
          background: 'rgba(248, 113, 113, 0.16)',
          border: '1.5px solid #F87171',
          borderRadius: 999,
          color: '#FECACA',
          display: 'inline-block',
          fontSize: 23,
          marginBottom: 26,
          padding: '6px 22px',
        }}
      >
        {mythTag}
      </div>

      <div style={{color: '#FFFFFF', fontSize: 50, lineHeight: 1.34}}>{mythStatement}</div>

      <div style={{color: '#94A3B8', fontSize: 25, marginTop: 28}}>{mythSubnote}</div>

      {/* Slamming Red Stamp on Myth Card */}
      <div style={{bottom: 42, position: 'absolute', right: 56}}>
        <StampSlam
          color="#EF4444"
          fontFamily={font}
          fontSize={40}
          fps={fps}
          frame={frame}
          label={mythStampLabel}
          rotateDeg={-8}
          startFrame={tStamp}
          style={{background: 'rgba(28, 8, 12, 0.88)'}}
        />
      </div>

      {/* Jagged Glowing Fracture Crack Line right along the polygon seam */}
      {crackOp > 0.01 ? (
        <svg
          height={450}
          style={{inset: 0, opacity: crackOp, pointerEvents: 'none', position: 'absolute'}}
          viewBox="0 0 1260 450"
          width={1260}
        >
          <polyline
            fill="none"
            points="668,0 622,95 675,182 598,275 648,362 592,450"
            stroke="#FCA5A5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={5}
          />
        </svg>
      ) : null}
    </div>
  );

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="cosmos" />

      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tMythEnter}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tStamp}>
            <Audio src={staticFile('sfx/wrong_buzz.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={18} from={tCrack}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={18} from={tRealityEnter + 6}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={22} from={tHighlight}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={24} from={tTip}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* Top Header Kicker */}
      <div style={{left: 84, opacity: prog(frame, 4, 18), position: 'absolute', top: 38, zIndex: 25}}>
        <div style={{color: '#F6C94E', fontSize: 22, letterSpacing: 0.8}}>{kicker}</div>
      </div>

      {/* SCIENTIFIC REALITY SHOWCASE (Emerges Underneath as Myth Shards Split!) */}
      {realC > 0.005 ? (
        <div
          style={{
            left: '50%',
            opacity: realC,
            position: 'absolute',
            top: 158,
            transform: `translateX(-50%) scale(${0.88 + realC * 0.12}) translateY(${(1 - realC) * 28}px)`,
            width: 1540,
            zIndex: 10,
          }}
        >
          <GlassCard
            accent="#34D399"
            focused
            sheenProgress={realC}
            style={{
              alignItems: 'center',
              display: 'flex',
              gap: 44,
              minHeight: 540,
              padding: '40px 52px',
            }}
          >
            {/* Left 2.5D Axial Tilt Proof Diagram */}
            <div
              style={{
                background: 'rgba(4, 12, 26, 0.72)',
                border: '1.5px solid rgba(56, 189, 248, 0.35)',
                borderRadius: 20,
                flexShrink: 0,
                padding: '20px 18px',
              }}
            >
              <AxialTiltProofDiagram fontFamily={font} frame={frame} />
            </div>

            {/* Right Verified Truth Explanation */}
            <div style={{flex: 1}}>
              <div
                style={{
                  background: 'rgba(52, 211, 153, 0.18)',
                  border: '2px solid #34D399',
                  borderRadius: 999,
                  boxShadow: '0 0 24px rgba(52, 211, 153, 0.35)',
                  color: '#A7F3D0',
                  display: 'inline-block',
                  fontSize: 25,
                  marginBottom: 22,
                  padding: '7px 26px',
                }}
              >
                {realityTag}
              </div>

              <div style={{color: '#FFFFFF', fontSize: 44, lineHeight: 1.42}}>
                <span>{realityBefore}</span>
                <HighlighterSweep
                  color="rgba(52, 211, 153, 0.42)"
                  durationInFrames={f(1.1)}
                  frame={frame}
                  startFrame={tHighlight}
                  variant="marker"
                >
                  <span style={{color: '#FEF3C7'}}>{realityHighlight}</span>
                </HighlighterSweep>
                <span>{realityAfter}</span>
              </div>

              <div
                style={{
                  borderLeft: '4px solid #F6C94E',
                  color: '#CBD5E1',
                  fontSize: 26,
                  lineHeight: 1.44,
                  marginTop: 26,
                  paddingLeft: 18,
                }}
              >
                {realityProofNote}
              </div>
            </div>
          </GlassCard>
        </div>
      ) : null}

      {/* MYTH CARD & SHATTERING LEFT/RIGHT POLYGON SHARDS */}
      {shardFade > 0.005 ? (
        <div
          style={{
            height: 450,
            left: '50%',
            opacity: mythC * shardFade,
            position: 'absolute',
            top: 235,
            transform: `translateX(calc(-50% + ${shakeX}px)) translateY(${(1 - mythC) * 36 + shakeY}px) scale(${0.92 + mythC * 0.08})`,
            width: 1260,
            zIndex: 20,
          }}
        >
          {splitP <= 0.001 ? (
            renderMythCardContent()
          ) : (
            <>
              {/* Left Broken Shard */}
              <div
                style={{
                  clipPath: 'polygon(0% 0%, 53% 0%, 49.4% 21%, 53.6% 40%, 47.5% 61%, 51.4% 80%, 47% 100%, 0% 100%)',
                  inset: 0,
                  position: 'absolute',
                  transform: `translate(${-splitP * 540}px, ${splitP * 65}px) rotate(${-splitP * 13}deg)`,
                  transformOrigin: '25% 50%',
                }}
              >
                {renderMythCardContent()}
              </div>

              {/* Right Broken Shard */}
              <div
                style={{
                  clipPath:
                    'polygon(53% 0%, 100% 0%, 100% 100%, 47% 100%, 51.4% 80%, 47.5% 61%, 53.6% 40%, 49.4% 21%)',
                  inset: 0,
                  position: 'absolute',
                  transform: `translate(${splitP * 540}px, ${splitP * 75}px) rotate(${splitP * 13}deg)`,
                  transformOrigin: '75% 50%',
                }}
              >
                {renderMythCardContent()}
              </div>
            </>
          )}
        </div>
      ) : null}

      {/* Bottom Exam Fact Pill */}
      {tipC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(14px)',
            background: 'rgba(6, 18, 34, 0.94)',
            border: '1.5px solid rgba(246, 201, 78, 0.58)',
            borderRadius: 999,
            bottom: 34,
            boxShadow: '0 16px 42px rgba(0,0,0,0.72)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 25,
            gap: 14,
            left: '50%',
            opacity: tipC,
            padding: '13px 36px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - tipC) * 24}px)`,
            whiteSpace: 'nowrap',
            zIndex: 26,
          }}
        >
          <span
            style={{
              background: '#F6C94E',
              borderRadius: '50%',
              boxShadow: '0 0 12px #F6C94E',
              display: 'inline-block',
              height: 11,
              width: 11,
            }}
          />
          <span>{examTipText}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.04} vignette={0.3} warmBloom={0.1} />
    </AbsoluteFill>
  );
};
