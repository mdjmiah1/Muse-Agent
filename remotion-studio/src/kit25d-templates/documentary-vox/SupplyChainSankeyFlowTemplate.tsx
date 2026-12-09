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
  prog,
  StudioBackdrop,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export interface SankeyBranchItem {
  sharePercent: number;
  title: string;
  detail: string;
  accent: string;
}

export interface SupplyChainSankeyFlowProps {
  kicker?: string;
  title?: string;
  sourceTag?: string;
  sourceTitle?: string;
  sourceTotalUnits?: number;
  sourceUnitLabel?: string;
  sourceNote?: string;
  branches?: SankeyBranchItem[];
  balanceSummary?: string;
  enableSfx?: boolean;
}

const DEFAULT_BRANCHES: SankeyBranchItem[] = [
  {
    accent: '#38BDF8',
    detail: 'মেঘ (২৭%), তুষার ও ধূলিকণা থেকে সরাসরি মহাকাশে ফিরে যায় — পৃথিবীকে উত্তপ্ত করে না।',
    sharePercent: 35,
    title: 'মহাকাশে প্রতিফলিত (অ্যালবেডো)',
  },
  {
    accent: '#F6C94E',
    detail: 'বায়ুমণ্ডলের জলীয় বাষ্প, ওজোন ও ধূলিকণা সরাসরি এই অংশ শোষণ করে।',
    sharePercent: 14,
    title: 'বায়ুমণ্ডল দ্বারা প্রত্যক্ষ শোষণ',
  },
  {
    accent: '#34D399',
    detail: 'স্থলভাগ ও মহাসাগর শোষণ করে এবং পরে পার্থিব বিকিরণ রূপে বায়ুমণ্ডলকে উত্তপ্ত করে।',
    sharePercent: 51,
    title: 'ভূপৃষ্ঠ ও মহাসাগর দ্বারা শোষিত',
  },
];

const cubicPt = (
  p0: {x: number; y: number},
  p1: {x: number; y: number},
  p2: {x: number; y: number},
  p3: {x: number; y: number},
  t: number,
) => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};

/**
 * Vox / Wendover Multi-Branch Proportional Sankey Energy & Resource Flow Template (13s = 390f @ 30fps).
 * - True proportional ribbon widths (`totalStackHeight = 220px`, zero-gap stacked seams at source hub!)
 * - Travelling energy packets stream along all 3 cubic-Bézier ribbons into live Bangla counting destination cards!
 */
export const SupplyChainSankeyFlowTemplate: React.FC<SupplyChainSankeyFlowProps> = ({
  balanceSummary = 'উত্তাপের সমতা সূত্র: ৩৫ একক (অ্যালবেডো) + ১৪ একক (বায়ুমণ্ডল) + ৫১ একক (ভূপৃষ্ঠ) = ১০০ একক!',
  branches = DEFAULT_BRANCHES,
  enableSfx = true,
  kicker = 'শাখা-প্রশাখা প্রবাহ বিশ্লেষণ (Sankey Flow) · ভূগোল ও বিজ্ঞান',
  sourceNote = 'সূর্য থেকে পৃথিবীর বায়ুমণ্ডলের শীর্ষে আপতিত মোট সৌরশক্তি (Insolation)',
  sourceTag = 'মূল শক্তি উৎস · ১০০%',
  sourceTitle = 'আগত সৌরবিকিরণ',
  sourceTotalUnits = 100,
  sourceUnitLabel = 'একক',
  title = 'পৃথিবীর উত্তাপের সমতা (Heat Budget): ১০০ একক সৌরশক্তির বিভাজন',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const items = branches.slice(0, 3);
  const totalPct = Math.max(1, items.reduce((acc, b) => acc + b.sharePercent, 0));

  const f = (sec: number) => Math.round(sec * fps);
  const tSource = f(0.2);
  const tBranch0 = f(1.5);
  const tBranch1 = f(3.7);
  const tBranch2 = f(5.9);
  const tBalance = f(8.8);

  const branchStarts = [tBranch0, tBranch1, tBranch2];
  const destCentersY = [255, 515, 775];

  // Proportional ribbon geometry at source hub (x = 466, centered vertically around y = 515)
  const TOTAL_RIBBON_H = 220;
  const SRC_X = 466;
  const DST_X = 1176;
  const CTRL_X = 820;

  let runningTop = 515 - TOTAL_RIBBON_H / 2;
  const ribbonSpecs = items.map((b, idx) => {
    const h = (b.sharePercent / totalPct) * TOTAL_RIBBON_H;
    const srcY = runningTop + h / 2;
    runningTop += h;
    const dstY = destCentersY[idx] ?? 515;
    return {
      ...b,
      dstY,
      srcY,
      strokeW: Math.max(14, h),
    };
  });

  const sourceSp = spring({config: {damping: 16, stiffness: 130}, fps, frame: frame - tSource});
  const sourceC = interpolate(sourceSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const balanceSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tBalance});
  const balanceC = interpolate(balanceSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const sunPulse = 1 + Math.sin(frame / 12) * 0.05;

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="dots" theme="cosmos" />

      {/* Impact-Synced Flow SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tSource}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.2} />
          </Sequence>
          {branchStarts.map((st, idx) => (
            <React.Fragment key={idx}>
              <Sequence durationInFrames={24} from={st}>
                <Audio src={staticFile('sfx/bar_rise.wav')} volume={0.2} />
              </Sequence>
              <Sequence durationInFrames={16} from={st + f(0.55)}>
                <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
              </Sequence>
            </React.Fragment>
          ))}
          <Sequence durationInFrames={24} from={tBalance}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* Top Header */}
      <div style={{left: 76, opacity: prog(frame, 4, 18), position: 'absolute', top: 34, zIndex: 20}}>
        <div style={{color: '#F6C94E', fontSize: 21, letterSpacing: 0.8}}>{kicker}</div>
        <div style={{color: '#FFFFFF', fontSize: 44, lineHeight: 1.22, marginTop: 3}}>{title}</div>
      </div>

      {/* SVG Proportional Sankey Ribbons & Travelling Energy Packets */}
      <svg height={1080} style={{inset: 0, position: 'absolute', zIndex: 6}} viewBox="0 0 1920 1080" width={1920}>
        {ribbonSpecs.map((rib, idx) => {
          const st = branchStarts[idx] ?? 0;
          const drawP = interpolate(frame, [st, st + f(1.1)], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (drawP <= 0.005) return null;

          const p0 = {x: SRC_X, y: rib.srcY};
          const p1 = {x: CTRL_X, y: rib.srcY};
          const p2 = {x: CTRL_X, y: rib.dstY};
          const p3 = {x: DST_X, y: rib.dstY};
          const d = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;
          const approxLen = 920;

          return (
            <g key={idx}>
              {/* Translucent Wide Proportional Sankey Stream Ribbon */}
              <path
                d={d}
                fill="none"
                stroke={rib.accent}
                strokeDasharray={approxLen}
                strokeDashoffset={approxLen * (1 - drawP)}
                strokeOpacity={0.34}
                strokeWidth={rib.strokeW}
              />
              {/* Bright Center Core Spine */}
              <path
                d={d}
                fill="none"
                stroke={rib.accent}
                strokeDasharray={approxLen}
                strokeDashoffset={approxLen * (1 - drawP)}
                strokeLinecap="round"
                strokeOpacity={0.92}
                strokeWidth={3.5}
              />

              {/* Travelling Energy Packets Along the Cubic Ribbon */}
              {drawP > 0.75
                ? Array.from({length: 5}).map((_, pIdx) => {
                    const t = ((frame / fps / 1.9) + pIdx / 5 + idx * 0.17) % 1;
                    const pt = cubicPt(p0, p1, p2, p3, t);
                    const edgeOp = Math.min(1, t / 0.12, (1 - t) / 0.12);
                    return (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        fill="#FFFFFF"
                        key={pIdx}
                        opacity={edgeOp * 0.95}
                        r={6}
                        stroke={rib.accent}
                        strokeWidth={3}
                      />
                    );
                  })
                : null}
            </g>
          );
        })}
      </svg>

      {/* Left Hero Source Hub Card (`x: 76..466`, centered around `y = 515`) */}
      <div
        style={{
          left: 76,
          opacity: sourceC,
          position: 'absolute',
          top: 305,
          transform: `translateX(${(1 - sourceC) * -28}px) scale(${0.94 + sourceC * 0.06})`,
          width: 390,
          zIndex: 12,
        }}
      >
        <GlassCard accent="#F6C94E" focused sheenProgress={sourceC} style={{padding: '30px 30px 32px', textAlign: 'center'}}>
          {/* Glowing Animated Solar Core Icon */}
          <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', marginBottom: 14}}>
            <div
              style={{
                alignItems: 'center',
                background: 'radial-gradient(circle, #FEF08A 0%, #F59E0B 62%, #B45309 100%)',
                borderRadius: '50%',
                boxShadow: '0 0 42px rgba(245, 158, 11, 0.75)',
                display: 'flex',
                height: 82,
                justifyContent: 'center',
                transform: `scale(${sunPulse})`,
                width: 82,
              }}
            >
              <span style={{color: '#451A03', fontSize: 38}}>☀</span>
            </div>
          </div>

          <div style={{color: '#F6C94E', fontSize: 20, letterSpacing: 0.6}}>{sourceTag}</div>
          <div style={{color: '#FFFFFF', fontSize: 36, lineHeight: 1.24, marginTop: 4}}>{sourceTitle}</div>
          <div
            style={{
              color: '#FDE68A',
              fontSize: 58,
              lineHeight: 1.15,
              marginTop: 10,
              textShadow: '0 0 28px rgba(246, 201, 78, 0.45)',
            }}
          >
            {toBanglaNum(sourceTotalUnits)} {sourceUnitLabel}
          </div>
          <div style={{color: '#CBD5E1', fontSize: 22, lineHeight: 1.4, marginTop: 12}}>{sourceNote}</div>
        </GlassCard>
      </div>

      {/* Right 3 Destination Branch Cards (`left: 1176, width: 668`) */}
      {ribbonSpecs.map((rib, idx) => {
        const st = (branchStarts[idx] ?? 0) + f(0.45);
        const cardSp = spring({config: {damping: 15, stiffness: 140}, fps, frame: frame - st});
        const cardC = interpolate(cardSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const countP = interpolate(frame, [st, st + f(0.95)], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const liveVal = Math.round(countP * rib.sharePercent);

        return (
          <div
            key={idx}
            style={{
              left: DST_X,
              opacity: Math.max(0.18, cardC),
              position: 'absolute',
              top: rib.dstY - 106,
              transform: `translateX(${(1 - cardC) * 28}px)`,
              width: 668,
              zIndex: 12,
            }}
          >
            <GlassCard
              accent={rib.accent}
              focused={cardC > 0.4}
              sheenProgress={cardC}
              style={{
                alignItems: 'center',
                display: 'flex',
                gap: 24,
                minHeight: 212,
                padding: '22px 28px',
              }}
            >
              {/* Proportional Share Badge */}
              <div
                style={{
                  background: `${rib.accent}20`,
                  border: `2px solid ${rib.accent}`,
                  borderRadius: 18,
                  color: rib.accent,
                  flexShrink: 0,
                  padding: '14px 18px',
                  textAlign: 'center',
                  width: 138,
                }}
              >
                <div style={{color: '#FFFFFF', fontSize: 44, lineHeight: 1.05}}>{toBanglaNum(liveVal)}%</div>
                <div style={{fontSize: 19, marginTop: 4}}>
                  {toBanglaNum(liveVal)} {sourceUnitLabel}
                </div>
              </div>

              {/* Destination Explanation */}
              <div style={{flex: 1}}>
                <div style={{color: '#FFFFFF', fontSize: 32, lineHeight: 1.24}}>{rib.title}</div>
                <div style={{color: '#CBD5E1', fontSize: 23, lineHeight: 1.42, marginTop: 8}}>{rib.detail}</div>
              </div>
            </GlassCard>
          </div>
        );
      })}

      {/* Bottom Conservation Equation Strip */}
      {balanceC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(14px)',
            background: 'rgba(6, 18, 34, 0.94)',
            border: '1.5px solid rgba(52, 211, 153, 0.58)',
            borderRadius: 999,
            bottom: 28,
            boxShadow: '0 16px 42px rgba(0,0,0,0.72)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 25,
            gap: 14,
            left: '50%',
            opacity: balanceC,
            padding: '12px 36px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - balanceC) * 24}px)`,
            whiteSpace: 'nowrap',
            zIndex: 25,
          }}
        >
          <span
            style={{
              background: '#34D399',
              borderRadius: '50%',
              boxShadow: '0 0 12px #34D399',
              display: 'inline-block',
              height: 11,
              width: 11,
            }}
          />
          <span>{balanceSummary}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.038} vignette={0.28} warmBloom={0.1} />
    </AbsoluteFill>
  );
};
