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
  DocumentaryLowerThird,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StampSlam,
  useBanglaFont,
} from '../../kit25d';

export interface RedactedFactItem {
  label: string;
  revealedText: string;
  accent?: string;
}

export interface ClassifiedDossierFolderProps {
  folderTabCode?: string;
  coverTitle?: string;
  coverSub?: string;
  coverStamp?: string;
  blueprintTitle?: string;
  blueprintCaption?: string;
  /** Optional custom photo inside `remotion-studio/public/` clipped to the inside-left flap */
  attachmentImagePath?: string;
  reportHeader?: string;
  reportIntro?: string;
  redactedFacts?: RedactedFactItem[];
  finalStampLabel?: string;
  eyebrow?: string;
  lowerTitle?: string;
  lowerHighlight?: string;
  enableSfx?: boolean;
}

const DEFAULT_FACTS: RedactedFactItem[] = [
  {
    accent: '#F59E0B',
    label: 'তারিখ ও স্থান',
    revealedText: '১৮ মে ১৯৭৪ · পোখরান মরুভূমি, রাজস্থান',
  },
  {
    accent: '#38BDF8',
    label: 'অভিযানের কোড নাম',
    revealedText: '‘স্মাইলিং বুদ্ধ’ — শান্তিপূর্ণ ভূগর্ভস্থ পরীক্ষা',
  },
  {
    accent: '#34D399',
    label: 'ঐতিহাসিক গুরুত্ব',
    revealedText: 'বিশ্বের ৬ষ্ঠ পারমাণবিক শক্তিধর দেশ হিসেবে ভারতের আত্মপ্রকাশ',
  },
];

/**
 * Lemmino / Johnny Harris-style Classified Manila Archive Dossier Folder & Un-Redaction Reveal Template (13s).
 * - Beat 1 (0–2.1s): Closed Kraft Manila folder with "গোপন নথি" ink stamp settles onto dark investigation desk
 * - Beat 2 (2.1–4.2s): Manila cover 3D-flips open (`rotateY`), revealing paperclipped technical blueprint + redacted briefing sheet
 * - Beat 3 (4.2–9.0s): Camera dollies in while black censor redaction bars slide away one by one, exposing highlighted facts!
 * - Beat 4 (9.0–13.0s): Emerald "✓ ডিক্লাসিফায়েড" StampSlam + broadcast `<DocumentaryLowerThird>`
 */
export const ClassifiedDossierFolderTemplate: React.FC<ClassifiedDossierFolderProps> = ({
  attachmentImagePath,
  blueprintCaption = 'ভূগর্ভস্থ শ্যাফট নকশা · থর মরুভূমি (গভীরতা: ১০৭ মিটার)',
  blueprintTitle = 'টেকনিক্যাল ব্লুপ্রিন্ট · POKHRAN-I',
  coverStamp = 'গোপন নথি · ARCHIVE',
  coverSub = 'বিজ্ঞান ও প্রতিরক্ষা গবেষণা সংরক্ষণাগার',
  coverTitle = 'পোখরান-১ মহাফেজখানা ফাইল (১৯৭৪)',
  enableSfx = true,
  eyebrow = 'ভারতের বিজ্ঞান ইতিহাস · ১৮ মে ১৯৭৪',
  finalStampLabel = '✓ ডিক্লাসিফায়েড দলিল',
  folderTabCode = 'FILE NO · 1974-PK1',
  lowerHighlight = 'পোখরান-১ (১৯৭৪)',
  lowerTitle = 'অপারেশন স্মাইলিং বুদ্ধ ·',
  redactedFacts = DEFAULT_FACTS,
  reportHeader = 'সংক্ষিপ্ত গোপন প্রতিবেদন · ফাইল ১৯৭৪/ক',
  reportIntro = 'ভাবা পরমাণু গবেষণা কেন্দ্রের (BARC) বিজ্ঞানীদের সম্পূর্ণ দেশীয় প্রযুক্তিতে পরিচালিত ঐতিহাসিক পরীক্ষার মূল তথ্যসমূহ:',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tEnter = f(0.15);
  const tOpenStart = f(2.0);
  const tOpenEnd = f(3.7);
  const tDollyIn = f(3.9);
  const tRedact0 = f(4.7);
  const tRedact1 = f(6.2);
  const tRedact2 = f(7.7);
  const tFinalStamp = f(9.3);
  const tLowerThird = f(9.9);
  const tEnd = f(13.0);

  const redactTimes = [tRedact0, tRedact1, tRedact2];

  // 2.5D camera: starts centered on closed folder -> widens slightly as cover swings left -> dollies into briefing report
  const cam = cameraAt(frame, [
    {cam: {dolly: -12, roll: -0.6, x: 160, y: 12, zoom: 0.98}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 180, y: 0, zoom: 1.02}, frame: tOpenStart - 4},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 0.96}, frame: tOpenEnd},
    {cam: {dolly: 34, roll: 0.4, x: 215, y: 15, zoom: 1.13}, frame: tDollyIn + f(1.3)},
    {cam: {dolly: 34, roll: 0.4, x: 215, y: 15, zoom: 1.13}, frame: tFinalStamp - 8},
    {cam: {dolly: 8, roll: 0, x: 20, y: 18, zoom: 0.98}, frame: tFinalStamp + f(0.9)},
    {cam: {dolly: 14, roll: 0, x: 20, y: 18, zoom: 1.0}, frame: tEnd},
  ]);

  const enterSp = spring({config: {damping: 17, stiffness: 115}, fps, frame: frame - tEnter});
  const enterC = interpolate(enterSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // 3D Manila cover opening (0 -> -180deg using clean two-hinge swap at -90deg so inside flap renders razor-sharp!)
  const openP = interpolate(frame, [tOpenStart, tOpenEnd], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const openAngle = -180 * openP;
  const isCoverClosedHalf = openAngle >= -90;
  const flapShadow = Math.sin(openP * Math.PI) * 0.45;

  const FOLDER_W = 730;
  const FOLDER_H = 810;

  return (
    <AbsoluteFill style={{background: '#060A12', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tEnter}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.18} />
          </Sequence>
          <Sequence durationInFrames={22} from={tOpenStart}>
            <Audio src={staticFile('sfx/card_flip.wav')} volume={0.26} />
          </Sequence>
          <Sequence durationInFrames={18} from={tDollyIn}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.2} />
          </Sequence>
          {redactTimes.map((rt, idx) => (
            <Sequence durationInFrames={18} from={rt} key={idx}>
              <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.2} />
            </Sequence>
          ))}
          <Sequence durationInFrames={16} from={tFinalStamp}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={24} from={tLowerThird}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Dark Slate Tactical Desk Surface */}
        <Layer z={850}>
          <div
            style={{
              background: 'radial-gradient(ellipse at 45% 32%, #1C2536 0%, #0D1320 56%, #05080F 100%)',
              height: 2400,
              left: -1920,
              position: 'absolute',
              top: -1200,
              width: 3840,
            }}
          >
            <div
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
                inset: 0,
                position: 'absolute',
              }}
            />
          </div>
        </Layer>

        {/* Hero Manila Dossier Assembly (World z=0) */}
        <Layer z={0}>
          <div
            style={{
              height: FOLDER_H,
              left: -FOLDER_W,
              opacity: enterC,
              perspective: 2200,
              position: 'absolute',
              top: -FOLDER_H / 2 - 20,
              transform: `translateY(${(1 - enterC) * 44}px) rotate(-0.8deg)`,
              width: FOLDER_W * 2,
            }}
          >
            {/* RIGHT BASE MANILA FOLDER BACK + TOP INDEX TAB */}
            <div
              style={{
                background: 'linear-gradient(155deg, #D9B37C 0%, #C2985E 65%, #AA8046 100%)',
                border: '2px solid #9A713B',
                borderRadius: '0 16px 16px 6px',
                boxShadow: '0 40px 95px rgba(0,0,0,0.82), 0 12px 28px rgba(0,0,0,0.5)',
                height: FOLDER_H,
                left: FOLDER_W,
                padding: '34px 38px',
                position: 'absolute',
                top: 0,
                width: FOLDER_W,
                zIndex: 1,
              }}
            >
              {/* Protruding Top Manila Index Tab */}
              <div
                style={{
                  alignItems: 'center',
                  background: 'linear-gradient(180deg, #E2BE88 0%, #D4AC73 100%)',
                  border: '2px solid #9A713B',
                  borderBottom: 'none',
                  borderRadius: '14px 14px 0 0',
                  color: '#2A1D0E',
                  display: 'flex',
                  fontSize: 20,
                  height: 38,
                  justifyContent: 'center',
                  letterSpacing: 1.4,
                  padding: '0 26px',
                  position: 'absolute',
                  right: 54,
                  top: -38,
                }}
              >
                {folderTabCode}
              </div>

              {/* Brass Two-Prong Acco Fastener Bar at Top of Sheet */}
              <div
                style={{
                  background: 'linear-gradient(90deg, #78350F 0%, #F59E0B 50%, #78350F 100%)',
                  borderRadius: 4,
                  height: 10,
                  left: '50%',
                  position: 'absolute',
                  top: 16,
                  transform: 'translateX(-50%)',
                  width: 160,
                  zIndex: 5,
                }}
              />

              {/* White Archival Briefing Report Sheet Clipped Inside Right Folder */}
              <div
                style={{
                  background: 'linear-gradient(165deg, #FCFBF7 0%, #F2ECE0 100%)',
                  border: '1.5px solid #D4C8B4',
                  borderRadius: 6,
                  boxShadow: '0 12px 26px rgba(0,0,0,0.24)',
                  color: '#18181B',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  justifyContent: 'space-between',
                  padding: '34px 36px 28px',
                  position: 'relative',
                }}
              >
                <div>
                  <div
                    style={{
                      alignItems: 'center',
                      borderBottom: '3px double #27272A',
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingBottom: 10,
                    }}
                  >
                    <span style={{color: '#18181B', fontSize: 27}}>{reportHeader}</span>
                    <span
                      style={{
                        border: '1.5px solid #B91C1C',
                        borderRadius: 4,
                        color: '#B91C1C',
                        fontSize: 17,
                        padding: '2px 10px',
                      }}
                    >
                      CLASSIFIED
                    </span>
                  </div>

                  <p style={{color: '#3F3F46', fontSize: 23, lineHeight: 1.46, margin: '16px 0 20px'}}>
                    {reportIntro}
                  </p>

                  {/* 3 Un-Redacting Classified Rows */}
                  <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
                    {redactedFacts.slice(0, 3).map((item, idx) => {
                      const rt = redactTimes[idx] ?? f(5 + idx * 1.5);
                      const unredactP = interpolate(frame, [rt, rt + f(0.85)], [0, 1], {
                        easing: Easing.inOut(Easing.cubic),
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                      });
                      const accent = item.accent ?? '#F59E0B';

                      return (
                        <div
                          key={idx}
                          style={{
                            background: 'rgba(24, 24, 27, 0.035)',
                            border: '1px solid #D6D3D1',
                            borderLeft: `5px solid ${accent}`,
                            borderRadius: 8,
                            padding: '13px 18px',
                            position: 'relative',
                          }}
                        >
                          <div style={{color: '#57534E', fontSize: 19, marginBottom: 5}}>{item.label}</div>

                          <div style={{overflow: 'hidden', position: 'relative'}}>
                            {/* Revealed Highlighted Fact underneath */}
                            <div
                              style={{
                                background: `rgba(253, 224, 71, ${0.42 * unredactP})`,
                                borderRadius: 4,
                                color: '#0F172A',
                                display: 'inline-block',
                                fontSize: 26,
                                lineHeight: 1.35,
                                padding: '2px 8px',
                              }}
                            >
                              {item.revealedText}
                            </div>

                            {/* Sliding Black Censor Redaction Bar (wipes right-to-off as unredactP goes 0 -> 1) */}
                            {unredactP < 0.995 ? (
                              <div
                                style={{
                                  alignItems: 'center',
                                  background:
                                    'repeating-linear-gradient(-45deg, #111827 0px, #111827 12px, #1F2937 12px, #1F2937 24px)',
                                  borderRadius: 4,
                                  bottom: 0,
                                  color: 'rgba(255,255,255,0.38)',
                                  display: 'flex',
                                  fontSize: 17,
                                  left: `${unredactP * 102}%`,
                                  letterSpacing: 3,
                                  paddingLeft: 14,
                                  position: 'absolute',
                                  right: 0,
                                  top: 0,
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                REDACTED · গোপনীয়
                              </div>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Footer + Declassified Stamp */}
                <div
                  style={{
                    alignItems: 'center',
                    borderTop: '1px solid #D6D3D1',
                    color: '#71717A',
                    display: 'flex',
                    fontSize: 19,
                    justifyContent: 'space-between',
                    paddingTop: 10,
                    position: 'relative',
                  }}
                >
                  <span>সত্যায়িত আর্কাইভ কপি · BARC / AEC</span>
                  <span>পৃষ্ঠা ০১ / ০১</span>

                  <div style={{bottom: 12, position: 'absolute', right: 8, zIndex: 10}}>
                    <StampSlam
                      color="#059669"
                      fontFamily={font}
                      fontSize={26}
                      fps={fps}
                      frame={frame}
                      label={finalStampLabel}
                      rotateDeg={-6}
                      startFrame={tFinalStamp}
                    />
                  </div>
                </div>

                {/* Shadow cast while front cover lifts */}
                {flapShadow > 0.01 ? (
                  <div
                    style={{
                      background: `linear-gradient(90deg, rgba(15, 10, 4, ${flapShadow}) 0%, transparent 65%)`,
                      inset: 0,
                      pointerEvents: 'none',
                      position: 'absolute',
                    }}
                  />
                ) : null}
              </div>
            </div>

            {/* 3D HINGED MANILA COVER: Closed Front Half (0 -> -90deg) vs Opened Left Inside Flap (+90 -> 0deg) */}
            {isCoverClosedHalf ? (
              <div
                style={{
                  background: 'linear-gradient(150deg, #E5C18A 0%, #CFA56A 58%, #B78B4E 100%)',
                  border: '2.5px solid #9A713B',
                  borderRadius: '6px 16px 16px 6px',
                  boxShadow: `-20px 24px 54px rgba(0,0,0,${0.45 + flapShadow})`,
                  color: '#26190C',
                  display: 'flex',
                  flexDirection: 'column',
                  height: FOLDER_H,
                  justifyContent: 'space-between',
                  left: FOLDER_W,
                  padding: '54px 52px',
                  position: 'absolute',
                  top: 0,
                  transform: `rotateY(${openAngle}deg)`,
                  transformOrigin: '0% 50%',
                  width: FOLDER_W,
                  zIndex: 10,
                }}
              >
                <div style={{borderBottom: '3px solid #5C3D1E', paddingBottom: 16}}>
                  <div style={{color: '#6B4823', fontSize: 22, letterSpacing: 1.4}}>{folderTabCode}</div>
                  <div style={{color: '#1F1409', fontSize: 44, lineHeight: 1.24, marginTop: 8}}>{coverTitle}</div>
                  <div style={{color: '#5C3D1E', fontSize: 25, marginTop: 8}}>{coverSub}</div>
                </div>

                {/* Red Classified Cover Box */}
                <div
                  style={{
                    alignSelf: 'center',
                    border: '4px double #B91C1C',
                    borderRadius: 10,
                    color: '#B91C1C',
                    fontSize: 36,
                    letterSpacing: 1.5,
                    padding: '14px 36px',
                    transform: 'rotate(-7deg)',
                  }}
                >
                  {coverStamp}
                </div>

                <div
                  style={{
                    borderTop: '1.5px solid rgba(92, 61, 30, 0.4)',
                    color: '#5C3D1E',
                    display: 'flex',
                    fontSize: 21,
                    justifyContent: 'space-between',
                    paddingTop: 12,
                  }}
                >
                  <span>ভারতীয় বিজ্ঞান সংরক্ষণাগার</span>
                  <span>অনুমোদিত পাঠ্য সংস্করণ</span>
                </div>
              </div>
            ) : (
              /* OPENED INSIDE-LEFT MANILA FLAP WITH PAPERCLIPPED TECHNICAL BLUEPRINT */
              <div
                style={{
                  background: 'linear-gradient(155deg, #D5AE76 0%, #BE945B 68%, #A67C44 100%)',
                  border: '2px solid #9A713B',
                  borderRadius: '16px 0 0 16px',
                  boxShadow: '0 38px 90px rgba(0,0,0,0.78), inset -24px 0 42px rgba(60, 36, 10, 0.25)',
                  height: FOLDER_H,
                  left: 0,
                  padding: '44px 44px',
                  position: 'absolute',
                  top: 0,
                  transform: `rotateY(${180 + openAngle}deg)`,
                  transformOrigin: '100% 50%',
                  width: FOLDER_W,
                  zIndex: 10,
                }}
              >
                {/* Paperclipped Technical Blueprint / Photo Card */}
                <div
                  style={{
                    background: 'linear-gradient(160deg, #0D2644 0%, #07172B 100%)',
                    border: '6px solid #F8FAFC',
                    borderRadius: 8,
                    boxShadow: '0 22px 44px rgba(0,0,0,0.48)',
                    padding: '26px 26px 22px',
                    position: 'relative',
                    transform: 'rotate(-1.8deg)',
                  }}
                >
                  {/* Realistic Metallic Silver Paperclip SVG at Top-Left */}
                  <svg
                    height={84}
                    style={{left: 26, position: 'absolute', top: -32, zIndex: 15}}
                    viewBox="0 0 44 90"
                    width={42}
                  >
                    <path
                      d="M14,68 L14,20 A12,12 0 0,1 38,20 L38,70 A16,16 0 0,1 6,70 L6,28"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeLinecap="round"
                      strokeWidth={5}
                    />
                    <path
                      d="M14,68 L14,20 A12,12 0 0,1 38,20 L38,70"
                      fill="none"
                      stroke="#94A3B8"
                      strokeLinecap="round"
                      strokeWidth={2}
                    />
                  </svg>

                  <div style={{color: '#7DD3FC', fontSize: 20, letterSpacing: 1, marginBottom: 12, paddingLeft: 42}}>
                    {blueprintTitle}
                  </div>

                  {attachmentImagePath ? (
                    <Img
                      src={staticFile(attachmentImagePath)}
                      style={{borderRadius: 4, height: 340, objectFit: 'cover', width: '100%'}}
                    />
                  ) : (
                    /* Bespoke Vector Technical Blueprint Schematic (Zero Borrowed Assets, Razor-Sharp at 4K) */
                    <div
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.14) 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                        border: '1.5px solid rgba(56,189,248,0.4)',
                        borderRadius: 4,
                        height: 350,
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      <svg height="100%" viewBox="0 0 560 350" width="100%">
                        {/* Desert Surface Horizon Line */}
                        <path
                          d="M 20 82 Q 150 68 280 82 T 540 78"
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth={2.5}
                        />
                        <text fill="#BAE6FD" fontFamily={font} fontSize={18} x={34} y={64}>
                          থর মরুভূমি পৃষ্ঠতল (০ মি.)
                        </text>

                        {/* L-Shaped Underground Test Shaft (107m deep) */}
                        <path
                          d="M 275 82 L 275 245 L 325 245"
                          fill="none"
                          stroke="#FDE047"
                          strokeDasharray="7 5"
                          strokeWidth={4}
                        />
                        {/* Concentric Seismic Pressure Rings */}
                        {[24, 48, 76, 106].map((r, i) => (
                          <circle
                            cx={325}
                            cy={245}
                            fill="none"
                            key={i}
                            r={r}
                            stroke={i === 0 ? '#FDE047' : '#38BDF8'}
                            strokeDasharray={i > 1 ? '6 6' : undefined}
                            strokeOpacity={0.85 - i * 0.18}
                            strokeWidth={2}
                          />
                        ))}
                        <circle cx={325} cy={245} fill="#FDE047" r={8} />
                        <text fill="#FDE047" fontFamily={font} fontSize={18} x={346} y={252}>
                          গভীরতা: ১০৭ মিটার
                        </text>

                        {/* Live Seismic Waveform Trace at Bottom */}
                        <polyline
                          fill="none"
                          points="24,312 120,312 145,305 162,320 178,284 192,334 208,266 224,338 240,278 256,322 274,306 300,312 536,312"
                          stroke="#34D399"
                          strokeWidth={2.4}
                        />
                      </svg>
                    </div>
                  )}

                  <div style={{color: '#BAE6FD', fontSize: 21, marginTop: 14, textAlign: 'center'}}>
                    {blueprintCaption}
                  </div>
                </div>

                {/* Sticky Archival Index Note below Blueprint */}
                <div
                  style={{
                    background: '#FEF3C7',
                    border: '1px solid #D97706',
                    borderRadius: 6,
                    boxShadow: '0 12px 24px rgba(0,0,0,0.28)',
                    color: '#451A03',
                    fontSize: 22,
                    lineHeight: 1.42,
                    marginTop: 28,
                    padding: '16px 22px',
                    transform: 'rotate(1.1deg)',
                  }}
                >
                  প্রধান বিজ্ঞানী দল: ড. রাজা রামান্না, ড. পি.কে. আয়েঙ্গার ও ড. হোমি শেঠনা (BARC)।
                </div>
              </div>
            )}

            {/* Center Folder Spine Crease */}
            <div
              style={{
                background: 'linear-gradient(90deg, rgba(50,30,8,0) 0%, rgba(50,30,8,0.42) 50%, rgba(50,30,8,0) 100%)',
                bottom: 0,
                left: FOLDER_W - 14,
                opacity: openP,
                pointerEvents: 'none',
                position: 'absolute',
                top: 0,
                width: 28,
                zIndex: 14,
              }}
            />
          </div>
        </Layer>

        {/* Screen-Space Lower-Third & CinemaGrade */}
        <ScreenLayer>
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(4,9,18,0) 0%, rgba(4,9,18,0.90) 100%)',
              bottom: 0,
              height: 230,
              left: 0,
              opacity: prog(frame, tLowerThird - 8, 20),
              pointerEvents: 'none',
              position: 'absolute',
              right: 0,
            }}
          />

          <DocumentaryLowerThird
            accent="#F6C94E"
            bottom={54}
            eyebrow={eyebrow}
            eyebrowColor="#FDE68A"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText={lowerHighlight}
            left={84}
            startFrame={tLowerThird}
            title={lowerTitle}
            titleSize={52}
          />

          <CinemaGrade grain={0.046} vignette={0.34} warmBloom={0.12} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
