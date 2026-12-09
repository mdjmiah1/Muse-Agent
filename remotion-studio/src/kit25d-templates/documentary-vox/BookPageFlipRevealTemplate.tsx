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
import {CinemaGrade, HighlighterSweep, prog, TitleBadge, useBanglaFont, useSvgId} from '../../kit25d';

export interface BookAnnotationNote {
  label: string;
  text: string;
  accent: string;
}

export interface BookPageFlipRevealProps {
  bookKicker?: string;
  bookTitle?: string;
  chapterHeading?: string;
  authorLine?: string;
  /** Page 2 (Initial Right Page before turn) */
  page2Heading?: string;
  page2Lines?: string[];
  page2Highlight?: string;
  /** Page 3 (New Left Page revealed after 3D turn) */
  page3Heading?: string;
  page3Lines?: string[];
  page3Highlight?: string;
  /** Page 4 (New Right Page revealed underneath the turning leaf) */
  page4Heading?: string;
  annotations?: BookAnnotationNote[];
  enableSfx?: boolean;
}

const DEFAULT_ANNOTATIONS: BookAnnotationNote[] = [
  {
    accent: '#D97706',
    label: 'মূল ভাবার্থ',
    text: 'যৌবনের অদম্য সাহস ও আত্মশক্তিতে জেগে ওঠার কালজয়ী আহ্বান।',
  },
  {
    accent: '#0284C7',
    label: 'শব্দার্থ ও প্রতীক',
    text: '‘অরুণ প্রাতের তরুণ দল’ — নতুন যুগের অগ্রদূত ও নবজাগরণের প্রতীক।',
  },
  {
    accent: '#059669',
    label: 'পরীক্ষার গুরুত্বপূর্ণ সূত্র',
    text: 'রচয়িতা: কাজী নজরুল ইসলাম · ছন্দ ও সুরে দেশপ্রেম ও তারুণ্যের জগানিয়া গান।',
  },
];

const renderBookLine = (
  line: string,
  highlightPhrase: string | undefined,
  frame: number,
  startFrame: number,
  durFrames: number,
  color: string,
) => {
  if (!highlightPhrase || !line.includes(highlightPhrase)) return line;
  const idx = line.indexOf(highlightPhrase);
  return (
    <>
      {line.slice(0, idx)}
      <HighlighterSweep color={color} durationInFrames={durFrames} frame={frame} startFrame={startFrame} variant="marker">
        {highlightPhrase}
      </HighlighterSweep>
      {line.slice(idx + highlightPhrase.length)}
    </>
  );
};

/**
 * Realistic 3D Turning Book / Historical & Literary Chronicle Pages Template (13s).
 * - Spread 1 (0–4.6s): Chapter medallion cover (Page 1) + Primary passage with marker highlight (Page 2)
 * - 3D Leaf Turn (4.6–6.6s): Seamless two-hinge `perspective` 3D page flip (`0 -> -90` / `+90 -> 0`) with dynamic curl shadow & zero mirrored text
 * - Spread 2 (6.6–13.0s): Second passage + highlight (Page 3) + Structured Meaning / Literary Analysis cards (Page 4)
 */
export const BookPageFlipRevealTemplate: React.FC<BookPageFlipRevealProps> = ({
  annotations = DEFAULT_ANNOTATIONS,
  authorLine = 'কাজী নজরুল ইসলাম (১৮৯৯ – ১৯৭৬)',
  bookKicker = 'সাহিত্য ও ইতিহাস সংকলন',
  bookTitle = 'চল্ চল্ চল্ · জাগরণের কবিতা',
  chapterHeading = 'অধ্যায় ১ · বাংলা কাব্য ও নবজাগরণ',
  enableSfx = true,
  page2Heading = 'প্রথম স্তবক · প্রভাতি জাগরণ',
  page2Highlight = 'ঊর্ধ্ব গগনে বাজে মাদল',
  page2Lines = [
    'চল্ চল্ চল্!',
    'ঊর্ধ্ব গগনে বাজে মাদল,',
    'নিম্নে উতলা ধরণী-তল,',
    'অরুণ প্রাতের তরুণ দল — চল্ রে চল্ রে চল্!',
  ],
  page3Heading = 'দ্বিতীয় স্তবক · নবীন প্রাণের শপথ',
  page3Highlight = 'সজীব করিব মহাশ্মশান',
  page3Lines = [
    'ঊষার দুয়ারে হানি আঘাত',
    'আমরা আনিব রাঙা প্রভাত,',
    'আমরা টুটাব তিমির রাত — বাধার বিন্ধ্যাচল।',
    'নব নবীনের গাহিয়া গান, সজীব করিব মহাশ্মশান!',
  ],
  page4Heading = 'ভাবার্থ ও পাঠ বিশ্লেষণ',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const medallionId = useSvgId('bookMedallion');

  const f = (sec: number) => Math.round(sec * fps);
  const tEnter = f(0.15);
  const tHighlight1 = f(2.0);
  const tFlipStart = f(4.6);
  const tFlipEnd = f(6.5);
  const tHighlight2 = f(7.2);
  const tNotesStart = f(8.0);
  const tEnd = f(13.0);

  // Book entrance + subtle cinematic push-in across 13s
  const enterSp = spring({config: {damping: 17, stiffness: 115}, fps, frame: frame - tEnter});
  const enterC = interpolate(enterSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bookZoom = interpolate(frame, [0, tEnd], [0.97, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3D Page Flip Progress (0 -> 1) and Angle (0 -> -180)
  const flipP = interpolate(frame, [tFlipStart, tFlipEnd], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flipAngle = -180 * flipP;
  const isFirstHalf = flipAngle >= -90;
  const curlShadowOp = Math.sin(flipP * Math.PI) * 0.48;

  const BOOK_W = 1480;
  const HALF_W = BOOK_W / 2;
  const BOOK_H = 790;

  const pagePaperBg = 'linear-gradient(160deg, #FDF8EC 0%, #F3E7CC 64%, #E8D7B4 100%)';

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 50% 35%, #231A14 0%, #110E12 58%, #07070A 100%)',
        fontFamily: font,
        overflow: 'hidden',
      }}
    >
      {/* Subtle Study Desk Grain & Warm Lamp Glow */}
      <div
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          inset: 0,
          position: 'absolute',
        }}
      />
      <div
        style={{
          background: 'radial-gradient(ellipse at 50% 24%, rgba(251, 191, 36, 0.14) 0%, transparent 65%)',
          inset: 0,
          pointerEvents: 'none',
          position: 'absolute',
        }}
      />

      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tEnter}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.18} />
          </Sequence>
          <Sequence durationInFrames={22} from={tHighlight1}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={22} from={tFlipStart}>
            <Audio src={staticFile('sfx/card_flip.wav')} volume={0.26} />
          </Sequence>
          <Sequence durationInFrames={22} from={tHighlight2}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tNotesStart}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={24} from={tNotesStart + f(1.2)}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      {/* Top TitleBadge (Auto-Hides After 3.2s) */}
      <TitleBadge
        accent="#F6C94E"
        fontFamily={font}
        frame={frame}
        hideAfterFrames={f(3.2)}
        kicker={bookKicker}
        title={bookTitle}
      />

      {/* Open Hardcover Book Stage */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          inset: 0,
          justifyContent: 'center',
          opacity: enterC,
          position: 'absolute',
          transform: `translateY(${(1 - enterC) * 40 + 18}px) scale(${bookZoom})`,
        }}
      >
        {/* Hardcover Leather Outer Binding + Stacked Page Edges */}
        <div
          style={{
            background: 'linear-gradient(145deg, #3F1D14 0%, #24100B 100%)',
            border: '2.5px solid #78350F',
            borderRadius: 20,
            boxShadow: '0 46px 110px rgba(0,0,0,0.85), 0 14px 32px rgba(0,0,0,0.6)',
            height: BOOK_H + 44,
            padding: '22px 26px',
            position: 'relative',
            width: BOOK_W + 52,
          }}
        >
          {/* Stacked Cream Paper Block Rim */}
          <div
            style={{
              background: '#DFC9A1',
              borderRadius: 10,
              boxShadow: 'inset 0 0 0 3px #C8AE82',
              height: BOOK_H,
              perspective: 2200,
              position: 'relative',
              width: BOOK_W,
            }}
          >
            {/* STATIC UNDER-LEFT PAGE: Page 1 (Visible before flip completes) */}
            <div
              style={{
                background: pagePaperBg,
                borderBottomLeftRadius: 8,
                borderRight: '1px solid #C8B28A',
                borderTopLeftRadius: 8,
                boxShadow: 'inset -26px 0 42px rgba(80, 50, 18, 0.18)',
                color: '#1E1812',
                display: 'flex',
                flexDirection: 'column',
                height: BOOK_H,
                justifyContent: 'space-between',
                left: 0,
                padding: '46px 56px 38px',
                position: 'absolute',
                top: 0,
                width: HALF_W,
                zIndex: 1,
              }}
            >
              <div style={{borderBottom: '2px double #6B4F2C', paddingBottom: 12, textAlign: 'center'}}>
                <div style={{color: '#7C5832', fontSize: 22}}>{chapterHeading}</div>
              </div>

              {/* Classical Bengali Mandala Medallion */}
              <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 18}}>
                <svg height={180} viewBox="0 0 180 180" width={180}>
                  <defs>
                    <radialGradient id={medallionId}>
                      <stop offset="0%" stopColor="#D97706" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#78350F" stopOpacity={0.04} />
                    </radialGradient>
                  </defs>
                  <circle cx={90} cy={90} fill={`url(#${medallionId})`} r={76} stroke="#855A28" strokeDasharray="6 4" strokeWidth={2} />
                  <circle cx={90} cy={90} fill="none" r={56} stroke="#855A28" strokeWidth={1.8} />
                  {Array.from({length: 8}).map((_, i) => (
                    <ellipse
                      cx={90}
                      cy={48}
                      fill="none"
                      key={i}
                      rx={12}
                      ry={26}
                      stroke="#92400E"
                      strokeOpacity={0.65}
                      strokeWidth={1.5}
                      transform={`rotate(${i * 45} 90 90)`}
                    />
                  ))}
                  <circle cx={90} cy={90} fill="#92400E" r={10} />
                </svg>

                <div style={{color: '#1C140D', fontSize: 44, lineHeight: 1.26, textAlign: 'center'}}>
                  {bookTitle}
                </div>
                <div style={{color: '#5C452C', fontSize: 26, textAlign: 'center'}}>{authorLine}</div>
              </div>

              <div
                style={{
                  borderTop: '1px solid rgba(107, 79, 44, 0.3)',
                  color: '#6B5335',
                  display: 'flex',
                  fontSize: 20,
                  justifyContent: 'space-between',
                  paddingTop: 10,
                }}
              >
                <span>পাঠ্য সংকলন</span>
                <span>পৃষ্ঠা ০১</span>
              </div>
            </div>

            {/* STATIC UNDER-RIGHT PAGE: Page 4 (Revealed underneath as Page 2 lifts & turns!) */}
            <div
              style={{
                background: pagePaperBg,
                borderBottomRightRadius: 8,
                borderTopRightRadius: 8,
                boxShadow: 'inset 26px 0 42px rgba(80, 50, 18, 0.18)',
                color: '#1E1812',
                display: 'flex',
                flexDirection: 'column',
                height: BOOK_H,
                justifyContent: 'space-between',
                left: HALF_W,
                padding: '46px 56px 38px',
                position: 'absolute',
                top: 0,
                width: HALF_W,
                zIndex: 1,
              }}
            >
              <div style={{borderBottom: '2px double #6B4F2C', paddingBottom: 12}}>
                <div style={{color: '#7C5832', fontSize: 21}}>সাহিত্য নোট ও ব্যাখ্যা</div>
                <div style={{color: '#1C140D', fontSize: 36, marginTop: 4}}>{page4Heading}</div>
              </div>

              <div style={{display: 'flex', flexDirection: 'column', gap: 18, margin: '18px 0'}}>
                {annotations.slice(0, 3).map((note, idx) => {
                  const noteP = prog(frame, tNotesStart + idx * f(0.45), f(0.55));
                  return (
                    <div
                      key={idx}
                      style={{
                        background: 'rgba(255, 252, 245, 0.76)',
                        border: `1.5px solid ${note.accent}66`,
                        borderLeft: `6px solid ${note.accent}`,
                        borderRadius: 10,
                        opacity: Math.max(0.25, noteP),
                        padding: '16px 22px',
                        transform: `translateX(${(1 - noteP) * 18}px)`,
                      }}
                    >
                      <div style={{color: note.accent, fontSize: 22}}>{note.label}</div>
                      <div style={{color: '#261E16', fontSize: 25, lineHeight: 1.4, marginTop: 4}}>{note.text}</div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  borderTop: '1px solid rgba(107, 79, 44, 0.3)',
                  color: '#6B5335',
                  display: 'flex',
                  fontSize: 20,
                  justifyContent: 'space-between',
                  paddingTop: 10,
                }}
              >
                <span>সারসংক্ষেপ ও পরীক্ষা প্রস্তুতি</span>
                <span>পৃষ্ঠা ০৪</span>
              </div>

              {/* Cast Shadow from Lifting Page */}
              {curlShadowOp > 0.01 ? (
                <div
                  style={{
                    background: `linear-gradient(90deg, rgba(20, 12, 4, ${curlShadowOp}) 0%, transparent 65%)`,
                    inset: 0,
                    pointerEvents: 'none',
                    position: 'absolute',
                  }}
                />
              ) : null}
            </div>

            {/* 3D TURNING LEAF — FIRST HALF (0deg -> -90deg: Page 2 Lifting off Right Side) */}
            {isFirstHalf ? (
              <div
                style={{
                  background: pagePaperBg,
                  borderBottomRightRadius: 8,
                  borderTopRightRadius: 8,
                  boxShadow: `-18px 0 38px rgba(0, 0, 0, ${0.15 + curlShadowOp}), inset 24px 0 40px rgba(80, 50, 18, 0.16)`,
                  color: '#1E1812',
                  display: 'flex',
                  flexDirection: 'column',
                  height: BOOK_H,
                  justifyContent: 'space-between',
                  left: HALF_W,
                  padding: '46px 56px 38px',
                  position: 'absolute',
                  top: 0,
                  transform: `rotateY(${flipAngle}deg)`,
                  transformOrigin: '0% 50%',
                  width: HALF_W,
                  zIndex: 8,
                }}
              >
                <div style={{borderBottom: '2px double #6B4F2C', paddingBottom: 12}}>
                  <div style={{color: '#7C5832', fontSize: 21}}>মূল পাঠ · প্রথম অংশ</div>
                  <div style={{color: '#1C140D', fontSize: 36, marginTop: 4}}>{page2Heading}</div>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: 22, padding: '16px 0'}}>
                  {page2Lines.map((line, idx) => (
                    <div key={idx} style={{color: '#1A130D', fontSize: 33, lineHeight: 1.46}}>
                      {renderBookLine(
                        line,
                        page2Highlight,
                        frame,
                        tHighlight1,
                        f(1.1),
                        'rgba(253, 224, 71, 0.78)',
                      )}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    borderTop: '1px solid rgba(107, 79, 44, 0.3)',
                    color: '#6B5335',
                    display: 'flex',
                    fontSize: 20,
                    justifyContent: 'space-between',
                    paddingTop: 10,
                  }}
                >
                  <span>কবিতা পাঠ</span>
                  <span>পৃষ্ঠা ০২</span>
                </div>
              </div>
            ) : (
              /* 3D TURNING LEAF — SECOND HALF (+90deg -> 0deg: Page 3 Settling onto Left Side, Zero Mirroring!) */
              <div
                style={{
                  background: pagePaperBg,
                  borderBottomLeftRadius: 8,
                  borderRight: '1px solid #C8B28A',
                  borderTopLeftRadius: 8,
                  boxShadow: `18px 0 38px rgba(0, 0, 0, ${0.12 + curlShadowOp}), inset -24px 0 40px rgba(80, 50, 18, 0.18)`,
                  color: '#1E1812',
                  display: 'flex',
                  flexDirection: 'column',
                  height: BOOK_H,
                  justifyContent: 'space-between',
                  left: 0,
                  padding: '46px 56px 38px',
                  position: 'absolute',
                  top: 0,
                  transform: `rotateY(${180 + flipAngle}deg)`,
                  transformOrigin: '100% 50%',
                  width: HALF_W,
                  zIndex: 8,
                }}
              >
                <div style={{borderBottom: '2px double #6B4F2C', paddingBottom: 12}}>
                  <div style={{color: '#7C5832', fontSize: 21}}>মূল পাঠ · দ্বিতীয় অংশ</div>
                  <div style={{color: '#1C140D', fontSize: 36, marginTop: 4}}>{page3Heading}</div>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: 22, padding: '16px 0'}}>
                  {page3Lines.map((line, idx) => (
                    <div key={idx} style={{color: '#1A130D', fontSize: 32, lineHeight: 1.46}}>
                      {renderBookLine(
                        line,
                        page3Highlight,
                        frame,
                        tHighlight2,
                        f(1.1),
                        'rgba(253, 224, 71, 0.80)',
                      )}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    borderTop: '1px solid rgba(107, 79, 44, 0.3)',
                    color: '#6B5335',
                    display: 'flex',
                    fontSize: 20,
                    justifyContent: 'space-between',
                    paddingTop: 10,
                  }}
                >
                  <span>কবিতা পাঠ</span>
                  <span>পৃষ্ঠা ০৩</span>
                </div>
              </div>
            )}

            {/* Central Book Spine Crease Shadow */}
            <div
              style={{
                background:
                  'linear-gradient(90deg, rgba(40,22,8,0) 0%, rgba(40,22,8,0.34) 48%, rgba(255,255,255,0.18) 51%, rgba(40,22,8,0) 100%)',
                bottom: 0,
                left: HALF_W - 22,
                pointerEvents: 'none',
                position: 'absolute',
                top: 0,
                width: 44,
                zIndex: 12,
              }}
            />
          </div>
        </div>
      </div>

      <CinemaGrade grain={0.045} vignette={0.34} warmBloom={0.14} />
    </AbsoluteFill>
  );
};
