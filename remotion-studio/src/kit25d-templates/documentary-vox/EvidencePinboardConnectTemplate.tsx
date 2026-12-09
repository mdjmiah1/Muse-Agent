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
import {
  cameraAt,
  CinemaGrade,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StampSlam,
  useBanglaFont,
  useSvgId,
} from '../../kit25d';

export interface EvidenceNode {
  tag: string;
  yearOrCode: string;
  title: string;
  body: string;
  accent: string;
  /** Optional photo inside `remotion-studio/public/` for Polaroid-style evidence cards */
  imagePath?: string;
  /** World-space board position relative to center `(0, 0)` */
  x: number;
  y: number;
  rotateDeg?: number;
}

export interface EvidenceLink {
  from: number;
  to: number;
  label?: string;
}

export interface EvidencePinboardConnectProps {
  boardKicker?: string;
  boardTitle?: string;
  nodes?: EvidenceNode[];
  links?: EvidenceLink[];
  stampLabel?: string;
  stampColor?: string;
  summaryText?: string;
  yarnColor?: string;
  enableSfx?: boolean;
}

const DEFAULT_NODES: EvidenceNode[] = [
  {
    accent: '#F59E0B',
    body: 'অতিরিক্ত ভূমি রাজস্ব ও কুটিরশিল্পের ধ্বংসে সাধারণ মানুষের তীব্র ক্ষোভ।',
    rotateDeg: -2.4,
    tag: '১ · অর্থনৈতিক পটভূমি',
    title: 'কোম্পানির শতবর্ষের শোষণ',
    x: -470,
    y: -195,
    yearOrCode: '১৭৫৭ – ১৮৫৬',
  },
  {
    accent: '#38BDF8',
    body: 'সাতারা, ঝাঁসি, নাগপুর ও অযোধ্যা দখলের ফলে দেশীয় রাজ্যগুলিতে বিদ্রোহের আগুন।',
    rotateDeg: 2.1,
    tag: '২ · রাজনৈতিক কারণ',
    title: 'ডালহৌসির স্বত্ববিলোপ নীতি',
    x: 470,
    y: -185,
    yearOrCode: '১৮৪৮ – ১৮৫৬',
  },
  {
    accent: '#FB7185',
    body: 'নতুন এনফিল্ড রাইফেলের টোটা ঘিরে সিপাহিদের ধর্মীয় ও সামাজিক অসন্তোষ চরমে ওঠে।',
    rotateDeg: 1.8,
    tag: '৩ · তাৎক্ষণিক স্ফুলিঙ্গ',
    title: 'এনফিল্ড রাইফেলের টোটা বিতর্ক',
    x: -455,
    y: 195,
    yearOrCode: 'মার্চ ১৮৫৭',
  },
  {
    accent: '#34D399',
    body: 'ব্যারাকপুর থেকে মিরাট ও দিল্লি — সমগ্র উত্তর ও মধ্য ভারতে প্রথম মহাবিদ্রোহের বিস্তার।',
    imagePath: 'templates/documentary-vox/rebellion_1857_fort.jpg',
    rotateDeg: -1.8,
    tag: '৪ · চূড়ান্ত বিস্ফোরণ',
    title: '১৮৫৭ সালের মহাবিদ্রোহ',
    x: 475,
    y: 190,
    yearOrCode: 'মে ১৮৫৭',
  },
];

const DEFAULT_LINKS: EvidenceLink[] = [
  {from: 0, label: 'রাজনৈতিক ক্ষোভ যোগ', to: 1},
  {from: 1, label: 'সেনাবাহিনীতে প্রভাব', to: 2},
  {from: 2, label: 'সশস্ত্র অভ্যুত্থান', to: 3},
  {from: 0, to: 2},
];

/**
 * Johnny Harris / Vox-style Detective Corkboard & Red-Yarn String Connection Template.
 * - Camera dollies across 4 pinned evidence cards while glowing red yarn strings draw catenary arcs connecting pins
 * - Pulls back at the climax to reveal the full causal network + archival StampSlam & bottom takeaway banner
 */
export const EvidencePinboardConnectTemplate: React.FC<EvidencePinboardConnectProps> = ({
  boardKicker = 'কারণ ও যোগসূত্র বিশ্লেষণ · ইতিহাস নেটওয়ার্ক',
  boardTitle = '১৮৫৭ সালের মহাবিদ্রোহের মূল যোগসূত্র',
  enableSfx = true,
  links = DEFAULT_LINKS,
  nodes = DEFAULT_NODES,
  stampColor = '#EF4444',
  stampLabel = '★ ঐতিহাসিক যোগসূত্র',
  summaryText = 'অর্থনৈতিক শোষণ + স্বত্ববিলোপ নীতি + টোটা বিতর্ক একত্রে ১৮৫৭-এর মহাবিদ্রোহ ঘটিয়েছিল।',
  yarnColor = '#EF4444',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const yarnGlowId = useSvgId('yarnGlow');

  const f = (sec: number) => Math.round(sec * fps);

  // Node & Link timing milestones (every ~2.3s new visual beat!)
  const tNode0 = f(0.35);
  const tNode1 = f(2.4);
  const tLink0 = f(2.8);
  const tNode2 = f(4.9);
  const tLink1 = f(5.3);
  const tNode3 = f(7.4);
  const tLink2 = f(7.8);
  const tLink3 = f(9.6);
  const tPullback = f(9.4);
  const tStamp = f(10.6);
  const tSummary = f(11.1);
  const tEnd = f(14.0);

  const nodeStarts = [tNode0, tNode1, tNode2, tNode3];
  const linkStarts = [tLink0, tLink1, tLink2, tLink3];

  const n0 = nodes[0] ?? DEFAULT_NODES[0];
  const n1 = nodes[1] ?? DEFAULT_NODES[1];
  const n2 = nodes[2] ?? DEFAULT_NODES[2];
  const n3 = nodes[3] ?? DEFAULT_NODES[3];

  // 2.5D camera tours each pinned card, then pulls out to reveal the complete red-string network
  const cam = cameraAt(frame, [
    {cam: {dolly: -10, roll: 0, x: 0, y: 0, zoom: 0.96}, frame: 0},
    {cam: {dolly: 38, roll: -0.5, x: n0.x * 0.42, y: n0.y * 0.42, zoom: 1.14}, frame: f(1.2)},
    {cam: {dolly: 38, roll: -0.5, x: n0.x * 0.42, y: n0.y * 0.42, zoom: 1.14}, frame: f(2.1)},
    {cam: {dolly: 38, roll: 0.5, x: n1.x * 0.42, y: n1.y * 0.42, zoom: 1.14}, frame: f(3.5)},
    {cam: {dolly: 38, roll: 0.5, x: n1.x * 0.42, y: n1.y * 0.42, zoom: 1.14}, frame: f(4.6)},
    {cam: {dolly: 38, roll: -0.4, x: n2.x * 0.42, y: n2.y * 0.42, zoom: 1.14}, frame: f(6.0)},
    {cam: {dolly: 38, roll: -0.4, x: n2.x * 0.42, y: n2.y * 0.42, zoom: 1.14}, frame: f(7.1)},
    {cam: {dolly: 40, roll: 0.4, x: n3.x * 0.42, y: n3.y * 0.42, zoom: 1.15}, frame: f(8.5)},
    {cam: {dolly: 40, roll: 0.4, x: n3.x * 0.42, y: n3.y * 0.42, zoom: 1.15}, frame: tPullback},
    {cam: {dolly: 0, roll: 0, x: 0, y: 10, zoom: 0.96}, frame: f(10.8)},
    {cam: {dolly: 6, roll: 0, x: 0, y: 10, zoom: 0.98}, frame: tEnd},
  ]);

  // Establishing board title (fades out during close-up tour, returns or stays clean)
  const headerEnter = prog(frame, f(0.1), f(0.5));
  const summarySp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tSummary});
  const summaryC = interpolate(summarySp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const CARD_W = 540;
  // Place each glossy push-pin on the card's inner edge facing the central corkboard corridor
  // so red yarn connections never cross over any card's Bangla text!
  const pinPos = (node: EvidenceNode) => ({
    px: node.x < 0 ? node.x + CARD_W / 2 - 18 : node.x - CARD_W / 2 + 18,
    py: node.y < 0 ? node.y + 42 : node.y - 118,
  });

  return (
    <AbsoluteFill style={{background: '#080C14', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={16} from={tNode0}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tNode1}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={20} from={tLink0}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tNode2}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={20} from={tLink1}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tNode3}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={20} from={tLink2}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={16} from={tStamp}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={24} from={tSummary}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Far Studio Wall Layer */}
        <Layer z={800}>
          <div
            style={{
              background: 'radial-gradient(ellipse at 50% 40%, #1A2234 0%, #0C121E 60%, #05080F 100%)',
              height: 2400,
              left: -1920,
              position: 'absolute',
              top: -1200,
              width: 3840,
            }}
          />
        </Layer>

        {/* Hero Cork & Slate Investigation Pinboard Layer */}
        <Layer z={0}>
          <div
            style={{
              background: 'linear-gradient(145deg, #5C3A1E 0%, #3A2210 100%)',
              borderRadius: 26,
              boxShadow: '0 44px 110px rgba(0, 0, 0, 0.85), inset 0 2px 0 rgba(255, 224, 180, 0.32)',
              height: 920,
              left: -880,
              padding: 20,
              position: 'absolute',
              top: -450,
              width: 1760,
            }}
          >
            {/* Inner Dark-Warm Corkboard Surface */}
            <div
              style={{
                background:
                  'radial-gradient(ellipse at 50% 42%, #3D2B1F 0%, #2B1E16 62%, #1D140E 100%)',
                backgroundImage:
                  'radial-gradient(rgba(255, 215, 165, 0.08) 1.5px, transparent 1.5px), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '22px 22px, 88px 88px, 88px 88px',
                borderRadius: 16,
                boxShadow: 'inset 0 12px 38px rgba(0, 0, 0, 0.68)',
                height: '100%',
                overflow: 'hidden',
                position: 'relative',
                width: '100%',
              }}
            >
              {/* Warm Spotlight Cone on Board */}
              <div
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 34%, rgba(251, 191, 36, 0.14) 0%, transparent 68%)',
                  inset: 0,
                  pointerEvents: 'none',
                  position: 'absolute',
                }}
              />
            </div>
          </div>

          {/* Evidence Cards Pinned on the Board */}
          {nodes.slice(0, 4).map((node, idx) => {
            const start = nodeStarts[idx] ?? f(0.5 + idx * 2);
            const sp = spring({config: {damping: 15, stiffness: 145}, fps, frame: frame - start});
            const c = interpolate(sp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            if (c <= 0.005) return null;

            const scale = interpolate(c, [0, 1], [1.18, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const hasPhoto = Boolean(node.imagePath);

            return (
              <div
                key={idx}
                style={{
                  background: hasPhoto
                    ? 'linear-gradient(160deg, #FDFBF5 0%, #EFE6D2 100%)'
                    : 'linear-gradient(160deg, #FAF3E0 0%, #EADBC0 100%)',
                  border: '1.5px solid #CBB894',
                  borderRadius: 10,
                  boxShadow: '0 24px 46px rgba(0, 0, 0, 0.62), 0 6px 14px rgba(0,0,0,0.38)',
                  color: '#1C1917',
                  left: node.x - CARD_W / 2,
                  opacity: c,
                  padding: '34px 28px 24px',
                  position: 'absolute',
                  top: node.y - 156,
                  transform: `scale(${scale}) rotate(${node.rotateDeg ?? 0}deg)`,
                  width: CARD_W,
                  zIndex: 4 + idx,
                }}
              >
                {/* Top Accent Strip + Year Tag */}
                <div
                  style={{
                    alignItems: 'center',
                    borderBottom: '1.5px solid rgba(44, 36, 27, 0.18)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    paddingBottom: 8,
                  }}
                >
                  <span
                    style={{
                      background: `${node.accent}26`,
                      border: `1.5px solid ${node.accent}`,
                      borderRadius: 6,
                      color: '#0F172A',
                      fontSize: 20,
                      padding: '2px 12px',
                    }}
                  >
                    {node.tag}
                  </span>
                  <span style={{color: '#57534E', fontSize: 21}}>{node.yearOrCode}</span>
                </div>

                {/* Card Body (Optional Thumbnail + Text) */}
                <div style={{alignItems: 'center', display: 'flex', gap: 18}}>
                  {node.imagePath ? (
                    <div
                      style={{
                        border: '1.5px solid #C7B89B',
                        borderRadius: 6,
                        flexShrink: 0,
                        height: 118,
                        overflow: 'hidden',
                        width: 138,
                      }}
                    >
                      <Img
                        src={staticFile(node.imagePath)}
                        style={{
                          filter: 'sepia(0.28) contrast(1.08)',
                          height: '100%',
                          objectFit: 'cover',
                          width: '100%',
                        }}
                      />
                    </div>
                  ) : null}

                  <div style={{flex: 1}}>
                    <div style={{color: '#14110F', fontSize: 31, lineHeight: 1.24, marginBottom: 8}}>
                      {node.title}
                    </div>
                    <div style={{color: '#3F3A34', fontSize: 23, lineHeight: 1.42}}>{node.body}</div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Red Yarn Strings & 3D Glossy Push-Pins Overlay (Same World Layer z=0 so zero drift!) */}
          <svg
            height={1080}
            style={{left: -960, overflow: 'visible', pointerEvents: 'none', position: 'absolute', top: -540, zIndex: 20}}
            viewBox="-960 -540 1920 1080"
            width={1920}
          >
            <defs>
              <filter height="160%" id={yarnGlowId} width="160%" x="-30%" y="-30%">
                <feDropShadow dx="0" dy="8" floodColor="#000000" floodOpacity="0.62" stdDeviation="5" />
              </filter>
            </defs>

            {/* Catenary Red Yarn Connections */}
            {links.map((lnk, idx) => {
              const a = nodes[lnk.from];
              const b = nodes[lnk.to];
              if (!a || !b) return null;
              const start = linkStarts[idx] ?? f(3 + idx * 2);
              const drawP = interpolate(frame, [start, start + f(1.0)], [0, 1], {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              if (drawP <= 0.005) return null;

              const pa = pinPos(a);
              const pb = pinPos(b);
              const mx = (pa.px + pb.px) / 2;
              const my = (pa.py + pb.py) / 2 + 46; // Natural gravity sag
              const pathD = `M ${pa.px} ${pa.py} Q ${mx} ${my} ${pb.px} ${pb.py}`;
              const approxLen = Math.hypot(pb.px - pa.px, pb.py - pa.py) * 1.18;

              return (
                <g filter={`url(#${yarnGlowId})`} key={idx}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={yarnColor}
                    strokeDasharray={approxLen}
                    strokeDashoffset={approxLen * (1 - drawP)}
                    strokeLinecap="round"
                    strokeWidth={5.5}
                  />
                  {/* Subtle Highlight Thread Twist */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#FCA5A5"
                    strokeDasharray={approxLen}
                    strokeDashoffset={approxLen * (1 - drawP)}
                    strokeLinecap="round"
                    strokeOpacity={0.55}
                    strokeWidth={1.6}
                  />
                </g>
              );
            })}

            {/* Glossy 3D Push-Pins Anchored on Top of Every Card */}
            {nodes.slice(0, 4).map((node, idx) => {
              const start = nodeStarts[idx] ?? f(0.5 + idx * 2);
              const p = prog(frame, start, f(0.35));
              if (p <= 0.01) return null;
              const {px, py} = pinPos(node);
              return (
                <g key={idx} opacity={p} transform={`translate(${px} ${py}) scale(${0.6 + p * 0.4})`}>
                  <ellipse cx={3} cy={8} fill="rgba(0,0,0,0.52)" rx={13} ry={8} />
                  <circle cx={0} cy={0} fill="#991B1B" r={15} />
                  <circle cx={-2} cy={-2} fill="#EF4444" r={12} />
                  <circle cx={-5} cy={-6} fill="#FECACA" r={4.5} />
                </g>
              );
            })}
          </svg>

          {/* Center StampSlam in Open Upper-Center Cork Gap on Pullback */}
          <div style={{left: -175, position: 'absolute', top: -295, zIndex: 30}}>
            <StampSlam
              color={stampColor}
              fontFamily={font}
              fontSize={34}
              fps={fps}
              frame={frame}
              label={stampLabel}
              rotateDeg={-5}
              startFrame={tStamp}
              style={{
                backdropFilter: 'blur(8px)',
                background: 'rgba(20, 10, 12, 0.84)',
              }}
            />
          </div>
        </Layer>

        {/* Screen-Space Header & Summary Takeaway HUD */}
        <ScreenLayer>
          {/* Top Frosted Investigation Header */}
          <div
            style={{
              alignItems: 'center',
              backdropFilter: 'blur(12px)',
              background: 'rgba(8, 16, 30, 0.86)',
              border: '1.5px solid rgba(255,255,255,0.2)',
              borderRadius: 18,
              boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
              display: 'flex',
              gap: 18,
              left: 52,
              opacity: headerEnter,
              padding: '10px 26px',
              position: 'absolute',
              top: 26,
            }}
          >
            <div
              style={{
                background: yarnColor,
                borderRadius: 99,
                boxShadow: `0 0 14px ${yarnColor}`,
                height: 36,
                width: 6,
              }}
            />
            <div>
              <div style={{color: '#F6C94E', fontSize: 19, letterSpacing: 0.7}}>{boardKicker}</div>
              <div style={{color: '#FFFFFF', fontSize: 34, lineHeight: 1.2}}>{boardTitle}</div>
            </div>
          </div>

          {/* Bottom Causal Summary Pill */}
          {summaryC > 0.005 ? (
            <div
              style={{
                alignItems: 'center',
                backdropFilter: 'blur(14px)',
                background: 'rgba(8, 18, 34, 0.92)',
                border: '1.5px solid rgba(246, 201, 78, 0.55)',
                borderRadius: 999,
                bottom: 32,
                boxShadow: '0 18px 44px rgba(0,0,0,0.68)',
                color: '#FFFFFF',
                display: 'flex',
                fontSize: 27,
                gap: 14,
                left: '50%',
                opacity: summaryC,
                padding: '13px 36px',
                position: 'absolute',
                transform: `translateX(-50%) translateY(${(1 - summaryC) * 26}px)`,
                whiteSpace: 'nowrap',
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
              <span>{summaryText}</span>
            </div>
          ) : null}

          <CinemaGrade grain={0.045} vignette={0.32} warmBloom={0.12} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
