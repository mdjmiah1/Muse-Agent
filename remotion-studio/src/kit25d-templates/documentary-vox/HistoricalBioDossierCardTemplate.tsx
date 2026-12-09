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
import {
  CinemaGrade,
  GlassCard,
  prog,
  StampSlam,
  StudioBackdrop,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export interface BioContributionItem {
  year: string;
  title: string;
  detail: string;
  accent: string;
}

export interface HistoricalBioDossierCardProps {
  catalogCode?: string;
  subjectName?: string;
  subjectRole?: string;
  lifespan?: string;
  institutionLine?: string;
  fieldBadges?: string[];
  /** Optional archival artifact / instrument photo inside `remotion-studio/public/` (strictly non-avatar!) */
  artifactImagePath?: string;
  artifactCaption?: string;
  contributions?: BioContributionItem[];
  stampLabel?: string;
  legacyFooter?: string;
  enableSfx?: boolean;
}

const DEFAULT_CONTRIBUTIONS: BioContributionItem[] = [
  {
    accent: '#38BDF8',
    detail: 'কলকাতার টাউন হলে বেতার তরঙ্গের সাহায্যে দূরবর্তী ঘণ্টা বাজিয়ে যুগান্তকারী পরীক্ষা প্রদর্শন।',
    title: 'মিলিমিটার বেতার তরঙ্গ ও সেমিকন্ডাক্টর গবেষণা',
    year: '১৮৯৫',
  },
  {
    accent: '#34D399',
    detail: 'উদ্ভিদের অতি সূক্ষ্ম বৃদ্ধি ১০,০০০ গুণ বিবর্ধিত করে উদ্ভিদেও প্রাণের সংবেদনশীল সাড়া প্রমাণ।',
    title: '‘ক্রেসকোগ্রাফ’ যন্ত্র উদ্ভাবন ও উদ্ভিদ সংবেদনশীলতা',
    year: '১৯০১',
  },
  {
    accent: '#F59E0B',
    detail: 'কলকাতায় এশিয়ার অন্যতম প্রথম আধুনিক আন্তঃবিষয়ক বৈজ্ঞানিক গবেষণা প্রতিষ্ঠান স্থাপন।',
    title: 'বসু বিজ্ঞান মন্দির (Bose Institute) প্রতিষ্ঠা',
    year: '১৯১৭',
  },
];

/**
 * Bespoke Animated Museum Scientific Apparatus Emblem:
 * Acharya Jagadish Chandra Bose's Crescograph Plant-Response Magnification & Millimeter Radio-Wave Horn.
 * (Strictly non-avatar / non-human per CLAUDE.md Rule 1!)
 */
const CrescographMuseumArtifact: React.FC<{frame: number; fontFamily: string}> = ({fontFamily, frame}) => {
  const brassId = useSvgId('brassCresco');
  const needleAngle = -14 + Math.sin(frame / 14) * 18;
  const waveOp = 0.55 + Math.sin(frame / 9) * 0.28;

  return (
    <svg height={340} viewBox="0 0 510 340" width={510}>
      <defs>
        <linearGradient id={brassId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      {/* Dark Blueprint Museum Backing */}
      <rect fill="#071526" height={320} rx={12} stroke="rgba(246,201,78,0.38)" strokeWidth={2} width={490} x={10} y={10} />

      {/* Subtle Millimeter Grid */}
      {Array.from({length: 15}).map((_, i) => (
        <line
          key={`vg-${i}`}
          stroke="rgba(56,189,248,0.10)"
          strokeWidth={1}
          x1={25 + i * 33}
          x2={25 + i * 33}
          y1={14}
          y2={326}
        />
      ))}
      {Array.from({length: 9}).map((_, i) => (
        <line
          key={`hg-${i}`}
          stroke="rgba(56,189,248,0.10)"
          strokeWidth={1}
          x1={14}
          x2={496}
          y1={30 + i * 36}
          y2={30 + i * 36}
        />
      ))}

      {/* Left: Potted Botanical Specimen Connected by Silk Thread to Brass Fulcrum */}
      <g transform="translate(105 245)">
        <polygon fill="#92400E" points="-34,0 34,0 24,48 -24,48" stroke="#F59E0B" strokeWidth={2} />
        <path d="M 0 0 Q -4 -52 0 -105" fill="none" stroke="#34D399" strokeLinecap="round" strokeWidth={5} />
        <path d="M -2 -38 C -42 -58 -44 -22 -2 -28 Z" fill="#10B981" stroke="#A7F3D0" strokeWidth={1.5} />
        <path d="M 2 -62 C 44 -82 46 -46 2 -52 Z" fill="#10B981" stroke="#A7F3D0" strokeWidth={1.5} />
        <path d="M 0 -92 C -26 -118 26 -118 0 -92 Z" fill="#34D399" />
      </g>

      {/* Brass Crescograph Fulcrum Pillar & Magnifying Recording Lever */}
      <rect fill={`url(#${brassId})`} height={152} rx={4} width={16} x={222} y={142} />
      <rect fill={`url(#${brassId})`} height={14} rx={4} width={140} x={165} y={288} />

      {/* Delicate Connecting Thread from Plant Tip to Fulcrum */}
      <line stroke="#FDE68A" strokeDasharray="4 3" strokeWidth={1.8} x1={105} x2={230} y1={140} y2={146} />

      {/* Graduated Brass Scale Arc */}
      <path d="M 356 82 A 135 135 0 0 1 390 218" fill="none" stroke="#F6C94E" strokeDasharray="5 5" strokeWidth={3} />

      {/* Oscillating Magnification Pointer Needle (10,000x Scale!) */}
      <g transform={`translate(230 146) rotate(${needleAngle})`}>
        <line stroke="#FDE047" strokeLinecap="round" strokeWidth={3.5} x1={-24} x2={155} y1={0} y2={0} />
        <circle cx={156} cy={0} fill="#34D399" r={5.5} stroke="#FFFFFF" strokeWidth={1.8} />
      </g>
      <circle cx={230} cy={146} fill="#FEF08A" r={7} stroke="#78350F" strokeWidth={2} />

      {/* Millimeter Radio-Wave Horn & Concentric Wavefronts in Upper-Right */}
      <g opacity={waveOp} transform="translate(396 68)">
        {[18, 34, 50].map((r, i) => (
          <path
            d={`M ${r * 0.6} ${-r * 0.7} A ${r} ${r} 0 0 1 ${r * 0.6} ${r * 0.7}`}
            fill="none"
            key={i}
            stroke="#38BDF8"
            strokeLinecap="round"
            strokeWidth={2.4}
          />
        ))}
      </g>

      {/* Live Biopotential Pulse Trace at Bottom Right */}
      <polyline
        fill="none"
        points="290,275 330,275 344,262 356,286 370,242 384,292 398,255 412,275 474,275"
        stroke="#34D399"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.8}
      />

      <text fill="#BAE6FD" fontFamily={fontFamily} fontSize={18} x={28} y={42}>
        ক্রেসকোগ্রাফ (১০,০০০× বিবর্ধন) ও ৬০ GHz তরঙ্গ
      </text>
    </svg>
  );
};

/**
 * Museum-Grade Pioneer / Scientist Archival Profile Dossier Card Template (13s = 390f @ 30fps).
 * - Strictly non-avatar per CLAUDE.md Rule 1: showcases framed scientific apparatus / historical emblem (or custom `artifactImagePath`),
 *   lifespan plaque, 3 staggered chronological contribution cards, archival `StampSlam`, and legacy footer!
 */
export const HistoricalBioDossierCardTemplate: React.FC<HistoricalBioDossierCardProps> = ({
  artifactCaption = 'ক্রেসকোগ্রাফ যন্ত্র ও মিলিমিটার বেতার তরঙ্গ গবেষণা (১৮৯৫–১৯০১)',
  artifactImagePath,
  catalogCode = 'আর্কাইভ প্রোফাইল ডসিয়ার · নথি নং ১৮৫৮-জেসিবি',
  contributions = DEFAULT_CONTRIBUTIONS,
  enableSfx = true,
  fieldBadges = ['পদার্থবিজ্ঞান', 'জীবপদার্থবিজ্ঞান', 'বাংলা বিজ্ঞান সাহিত্য'],
  institutionLine = 'প্রেসিডেন্সি কলেজ ও বসু বিজ্ঞান মন্দির, কলকাতা',
  legacyFooter = 'বিখ্যাত বাংলা গ্রন্থ: ‘অব্যক্ত’ (১৯২১) — আধুনিক বিজ্ঞান ও বাংলা সাহিত্যের অনন্য মেলবন্ধন।',
  lifespan = '৩০ নভেম্বর ১৮৫৮ – ২৩ নভেম্বর ১৯৩৭',
  stampLabel = '★ ভারতীয় বিজ্ঞানের পথিকৃৎ',
  subjectName = 'আচার্য জগদীশচন্দ্র বসু',
  subjectRole = 'বেতার তরঙ্গ, সেমিকন্ডাক্টর ও উদ্ভিদ সংবেদনশীলতা গবেষণার বিশ্বপথিকৃৎ',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tLeft = f(0.2);
  const tHeader = f(0.6);
  const tCard0 = f(1.8);
  const tCard1 = f(3.9);
  const tCard2 = f(6.0);
  const tStamp = f(8.3);
  const tFooter = f(9.2);

  const cardStarts = [tCard0, tCard1, tCard2];

  const leftSp = spring({config: {damping: 16, stiffness: 120}, fps, frame: frame - tLeft});
  const leftC = interpolate(leftSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const headerP = prog(frame, tHeader, f(0.75));
  const footerSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tFooter});
  const footerC = interpolate(footerSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="literature" />

      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tLeft}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.2} />
          </Sequence>
          {cardStarts.map((st, idx) => (
            <Sequence durationInFrames={16} from={st} key={idx}>
              <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.21} />
            </Sequence>
          ))}
          <Sequence durationInFrames={16} from={tStamp}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={24} from={tFooter}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      {/* LEFT COLUMN: Ornate Museum Apparatus Pedestal Card */}
      <div
        style={{
          left: 76,
          opacity: leftC,
          position: 'absolute',
          top: 64,
          transform: `translateX(${(1 - leftC) * -32}px) scale(${0.94 + leftC * 0.06})`,
          width: 590,
          zIndex: 12,
        }}
      >
        <GlassCard
          accent="#F6C94E"
          focused
          sheenProgress={leftC}
          style={{
            background: 'linear-gradient(160deg, rgba(16, 22, 38, 0.92) 0%, rgba(9, 14, 26, 0.94) 100%)',
            padding: '28px 30px 30px',
          }}
        >
          {/* Archival Instrument Display */}
          <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center'}}>
            {artifactImagePath ? (
              <Img
                src={staticFile(artifactImagePath)}
                style={{
                  border: '2px solid rgba(246, 201, 78, 0.45)',
                  borderRadius: 12,
                  height: 340,
                  objectFit: 'cover',
                  width: '100%',
                }}
              />
            ) : (
              <CrescographMuseumArtifact fontFamily={font} frame={frame} />
            )}
          </div>

          <div style={{color: '#FDE68A', fontSize: 21, marginTop: 14, textAlign: 'center'}}>
            {artifactCaption}
          </div>

          {/* Brass Lifespan Plaque */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.18) 0%, rgba(120, 53, 15, 0.24) 100%)',
              border: '1.5px solid rgba(246, 201, 78, 0.55)',
              borderRadius: 14,
              marginTop: 22,
              padding: '16px 20px',
              textAlign: 'center',
            }}
          >
            <div style={{color: '#F6C94E', fontSize: 20}}>জীবনকাল (Lifespan)</div>
            <div style={{color: '#FFFFFF', fontSize: 30, marginTop: 4}}>{lifespan}</div>
            <div style={{color: '#CBD5E1', fontSize: 21, marginTop: 6}}>{institutionLine}</div>
          </div>

          {/* Field Tags */}
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 18}}>
            {fieldBadges.map((b, idx) => (
              <span
                key={idx}
                style={{
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.45)',
                  borderRadius: 999,
                  color: '#BAE6FD',
                  fontSize: 20,
                  padding: '5px 16px',
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* RIGHT COLUMN: Biographical Header + 3 Chronological Milestone Cards + Archival Seal */}
      <div
        style={{
          left: 716,
          position: 'absolute',
          right: 76,
          top: 64,
          zIndex: 14,
        }}
      >
        {/* Header Block */}
        <div
          style={{
            borderBottom: '1.5px solid rgba(246, 201, 78, 0.32)',
            opacity: headerP,
            paddingBottom: 18,
            position: 'relative',
            transform: `translateY(${(1 - headerP) * -16}px)`,
          }}
        >
          <div style={{color: '#F6C94E', fontSize: 21, letterSpacing: 0.8}}>{catalogCode}</div>
          <div style={{color: '#FFFFFF', fontSize: 56, lineHeight: 1.2, marginTop: 4}}>{subjectName}</div>
          <div style={{color: '#CBD5E1', fontSize: 26, lineHeight: 1.38, marginTop: 6}}>{subjectRole}</div>

          {/* Archival Pioneer StampSlam in Top-Right Header Corner */}
          <div style={{position: 'absolute', right: 6, top: 8}}>
            <StampSlam
              color="#F59E0B"
              fontFamily={font}
              fontSize={25}
              fps={fps}
              frame={frame}
              label={stampLabel}
              rotateDeg={-5}
              startFrame={tStamp}
              style={{background: 'rgba(20, 14, 8, 0.88)'}}
            />
          </div>
        </div>

        {/* 3 Chronological Contribution Cards */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 24}}>
          {contributions.slice(0, 3).map((item, idx) => {
            const st = cardStarts[idx] ?? 0;
            const sp = spring({config: {damping: 15, stiffness: 140}, fps, frame: frame - st});
            const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

            return (
              <div
                key={idx}
                style={{
                  opacity: c,
                  transform: `translateX(${(1 - c) * 32}px)`,
                }}
              >
                <GlassCard
                  accent={item.accent}
                  focused={c > 0.5}
                  sheenProgress={c}
                  style={{
                    alignItems: 'center',
                    display: 'flex',
                    gap: 24,
                    padding: '22px 28px',
                  }}
                >
                  <div
                    style={{
                      background: `${item.accent}22`,
                      border: `2px solid ${item.accent}`,
                      borderRadius: 14,
                      color: '#FFFFFF',
                      flexShrink: 0,
                      fontSize: 36,
                      padding: '10px 20px',
                      textAlign: 'center',
                      width: 132,
                    }}
                  >
                    {item.year}
                  </div>
                  <div style={{flex: 1}}>
                    <div style={{color: '#FFFFFF', fontSize: 31, lineHeight: 1.24}}>{item.title}</div>
                    <div style={{color: '#CBD5E1', fontSize: 24, lineHeight: 1.42, marginTop: 6}}>{item.detail}</div>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Literary & Scientific Legacy Banner */}
      {footerC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(14px)',
            background: 'rgba(10, 18, 34, 0.94)',
            border: '1.5px solid rgba(246, 201, 78, 0.55)',
            borderRadius: 999,
            bottom: 26,
            boxShadow: '0 16px 42px rgba(0,0,0,0.72)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 25,
            gap: 14,
            left: '50%',
            opacity: footerC,
            padding: '12px 36px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - footerC) * 22}px)`,
            whiteSpace: 'nowrap',
            zIndex: 25,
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
          <span>{legacyFooter}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.042} vignette={0.32} warmBloom={0.12} />
    </AbsoluteFill>
  );
};
