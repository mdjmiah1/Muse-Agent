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
  cameraAt,
  CinemaGrade,
  DocumentaryLowerThird,
  GlassCard,
  HighlighterSweep,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StudioBackdrop,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export interface ResearchTableRow {
  region: string;
  sunnyDays: number;
  sharePct: number;
  accent: string;
}

export interface BrowserResearchScrollZoomProps {
  portalUrl?: string;
  portalBadge?: string;
  articleTitle?: string;
  articleMeta?: string;
  leadParagraph?: string;
  keyFindingBefore?: string;
  keyFindingHighlight?: string;
  keyFindingAfter?: string;
  tableRows?: ResearchTableRow[];
  popoutKicker?: string;
  popoutMetric?: string;
  popoutSummary?: string;
  eyebrow?: string;
  lowerTitle?: string;
  lowerHighlight?: string;
  accentColor?: string;
  enableSfx?: boolean;
}

const DEFAULT_ROWS: ResearchTableRow[] = [
  {accent: '#F59E0B', region: 'রাজস্থান ও গুজরাট (মরু ও শুষ্ক অঞ্চল)', sharePct: 92, sunnyDays: 325},
  {accent: '#38BDF8', region: 'দাক্ষিণাত্য মালভূমি (কর্ণাটক, তেলঙ্গানা)', sharePct: 84, sunnyDays: 300},
  {accent: '#34D399', region: 'গাঙ্গেয় সমভূমি ও পূর্ব ভারত', sharePct: 74, sunnyDays: 275},
];

/**
 * Modern Vox / Johnny Harris Research Portal Smooth Scroll, 2.5D Tilt-Zoom & 3D Floating Data Pop-Out Template (13s).
 * - Beat 1 (0–2.2s): Sleek dark-glass scientific portal browser window opens on report masthead
 * - Beat 2 (2.2–5.8s): Smooth vertical page scroll (`scrollY`) + 2.5D camera tilt-zoom onto embedded data chart & highlighted finding
 * - Beat 3 (5.8–9.4s): Browser dims while the key data insight extrudes outward as a 3D floating `<GlassCard>`
 * - Beat 4 (9.4–13.0s): Broadcast `<DocumentaryLowerThird>` source citation & clean hold
 */
export const BrowserResearchScrollZoomTemplate: React.FC<BrowserResearchScrollZoomProps> = ({
  accentColor = '#38BDF8',
  articleMeta = 'জাতীয় শক্তি ও পরিবেশ সমীক্ষা · অধ্যায় ৬ · প্রাকৃতিক সম্পদ',
  articleTitle = 'ভারতে সৌরশক্তির বিপুল সম্ভাবনা ও আঞ্চলিক রৌদ্রোজ্জ্বল দিনের সমীক্ষা',
  enableSfx = true,
  eyebrow = 'গবেষণা প্রতিবেদন · ভূগোল ও নবায়নযোগ্য শক্তি',
  keyFindingAfter = ' পাওয়া যায়, যা কয়লা-নির্ভর বিদ্যুতের সবচেয়ে পরিবেশবান্ধব বিকল্প।',
  keyFindingBefore = 'সমীক্ষা অনুযায়ী ভারতের অধিকাংশ অঞ্চলে ',
  keyFindingHighlight = 'বছরে গড়ে ৩০০টিরও বেশি রৌদ্রোজ্জ্বল দিন',
  leadParagraph = 'কর্কটক্রান্তি রেখা ভারতের মাঝখান দিয়ে অতিক্রম করায় দেশটির ভূপৃষ্ঠে প্রতি বর্গকিমি এলাকায় বিপুল পরিমাণ সৌরবিকিরণ আপতিত হয়।',
  lowerHighlight = 'সৌরশক্তি সমীক্ষা',
  lowerTitle = 'নবায়নযোগ্য শক্তি বিপ্লব ·',
  popoutKicker = 'মূল গবেষণা উপসংহার · KEY FINDING',
  popoutMetric = '৩০০+ রৌদ্রোজ্জ্বল দিন / বছর',
  popoutSummary = 'কর্কটক্রান্তীয় অবস্থানের কারণে ভারতে প্রতি বছর প্রায় ৫,০০০ ট্রিলিয়ন কিলোওয়াট-ঘণ্টা সৌরশক্তি আপতিত হয়!',
  portalBadge = 'গবেষণা আর্কাইভ পোর্টাল',
  portalUrl = 'https://energy-research.archive.edu.in/solar-potential-report',
  tableRows = DEFAULT_ROWS,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tEnter = f(0.15);
  const tScrollStart = f(2.1);
  const tScrollEnd = f(4.5);
  const tHighlight = f(4.4);
  const tPopout = f(6.3);
  const tLowerThird = f(9.2);
  const tEnd = f(13.0);

  // 2.5D camera: starts straight-on -> tilts & dollies into the scrolled report -> pulls back slightly as 3D popout lifts
  const cam = cameraAt(frame, [
    {cam: {dolly: -14, roll: 0, x: 0, y: 12, zoom: 0.96}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: f(1.2)},
    {cam: {dolly: 0, roll: 0, x: 0, y: 0, zoom: 1.0}, frame: tScrollStart},
    {cam: {dolly: 44, roll: -0.9, x: -35, y: 42, zoom: 1.16}, frame: tScrollEnd},
    {cam: {dolly: 44, roll: -0.9, x: -35, y: 42, zoom: 1.16}, frame: tPopout - 6},
    {cam: {dolly: 16, roll: 0, x: 0, y: 10, zoom: 1.03}, frame: tPopout + f(0.9)},
    {cam: {dolly: 22, roll: 0, x: 0, y: 10, zoom: 1.05}, frame: tEnd},
  ]);

  const enterSp = spring({config: {damping: 17, stiffness: 115}, fps, frame: frame - tEnter});
  const enterC = interpolate(enterSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Smooth webpage vertical scroll inside browser viewport
  const scrollY = interpolate(frame, [tScrollStart, tScrollEnd], [0, 295], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scrimOp = interpolate(frame, [tPopout - 4, tPopout + 18], [0, 0.72], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const popSp = spring({config: {damping: 15, stiffness: 140}, fps, frame: frame - tPopout});
  const popC = interpolate(popSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const WIN_W = 1440;
  const WIN_H = 820;

  return (
    <AbsoluteFill style={{fontFamily: font, overflow: 'hidden'}}>
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="physics" />

      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={18} from={tEnter}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.18} />
          </Sequence>
          <Sequence durationInFrames={18} from={tScrollStart}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={22} from={tHighlight}>
            <Audio src={staticFile('sfx/chalk_write.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={18} from={tPopout}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.24} />
          </Sequence>
          <Sequence durationInFrames={24} from={tLowerThird}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.22} />
          </Sequence>
        </>
      ) : null}

      <Stage camera={cam}>
        {/* Hero Browser Window Layer (z=0) */}
        <Layer z={0}>
          <div
            style={{
              background: '#0B1324',
              border: '2px solid rgba(148, 163, 184, 0.32)',
              borderRadius: 20,
              boxShadow: '0 44px 110px rgba(0, 0, 0, 0.82), 0 12px 28px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              height: WIN_H,
              left: -WIN_W / 2,
              opacity: enterC,
              overflow: 'hidden',
              position: 'absolute',
              top: -WIN_H / 2,
              transform: `translateY(${(1 - enterC) * 44}px)`,
              width: WIN_W,
            }}
          >
            {/* Top Browser Chrome Bar */}
            <div
              style={{
                alignItems: 'center',
                background: '#0F1B33',
                borderBottom: '1.5px solid rgba(148, 163, 184, 0.2)',
                display: 'flex',
                flexShrink: 0,
                gap: 18,
                height: 64,
                padding: '0 26px',
              }}
            >
              {/* Window Control Dots */}
              <div style={{display: 'flex', gap: 9}}>
                <span style={{background: '#EF4444', borderRadius: '50%', height: 13, width: 13}} />
                <span style={{background: '#F59E0B', borderRadius: '50%', height: 13, width: 13}} />
                <span style={{background: '#10B981', borderRadius: '50%', height: 13, width: 13}} />
              </div>

              {/* Address Bar */}
              <div
                style={{
                  alignItems: 'center',
                  background: 'rgba(4, 10, 22, 0.78)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  borderRadius: 999,
                  color: '#94A3B8',
                  display: 'flex',
                  flex: 1,
                  fontSize: 19,
                  gap: 10,
                  padding: '6px 20px',
                }}
              >
                <span style={{color: '#34D399'}}>🔒</span>
                <span>{portalUrl}</span>
              </div>

              <div
                style={{
                  background: `${accentColor}22`,
                  border: `1px solid ${accentColor}77`,
                  borderRadius: 999,
                  color: '#BAE6FD',
                  fontSize: 18,
                  padding: '4px 16px',
                }}
              >
                {portalBadge}
              </div>
            </div>

            {/* Clipped Scrollable Article Viewport */}
            <div style={{flex: 1, background: '#F8FAFC', overflow: 'hidden', position: 'relative'}}>
              {/* Live Right Scrollbar Thumb */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.12)',
                  bottom: 12,
                  borderRadius: 99,
                  position: 'absolute',
                  right: 10,
                  top: 12,
                  width: 8,
                  zIndex: 10,
                }}
              >
                <div
                  style={{
                    background: '#64748B',
                    borderRadius: 99,
                    height: 160,
                    transform: `translateY(${(scrollY / 295) * 420}px)`,
                    width: '100%',
                  }}
                />
              </div>

              {/* Scrolling Research Paper Content */}
              <div
                style={{
                  color: '#0F172A',
                  padding: '44px 86px 120px',
                  transform: `translateY(${-scrollY}px)`,
                }}
              >
                <div
                  style={{
                    borderBottom: '2px solid #E2E8F0',
                    marginBottom: 24,
                    paddingBottom: 18,
                  }}
                >
                  <div style={{color: '#0284C7', fontSize: 22}}>{articleMeta}</div>
                  <div style={{color: '#0F172A', fontSize: 44, lineHeight: 1.25, marginTop: 8}}>{articleTitle}</div>
                </div>

                <p style={{color: '#334155', fontSize: 27, lineHeight: 1.56, margin: '0 0 26px'}}>{leadParagraph}</p>

                {/* Highlighted Key Research Paragraph */}
                <div
                  style={{
                    background: '#EFF6FF',
                    borderLeft: '6px solid #0284C7',
                    borderRadius: 12,
                    color: '#0F172A',
                    fontSize: 30,
                    lineHeight: 1.52,
                    marginBottom: 32,
                    padding: '22px 28px',
                  }}
                >
                  <span>{keyFindingBefore}</span>
                  <HighlighterSweep
                    color="rgba(253, 224, 71, 0.85)"
                    durationInFrames={f(1.1)}
                    frame={frame}
                    startFrame={tHighlight}
                    variant="marker"
                  >
                    {keyFindingHighlight}
                  </HighlighterSweep>
                  <span>{keyFindingAfter}</span>
                </div>

                {/* Embedded Regional Data Table / Bar Breakdown */}
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '1.5px solid #CBD5E1',
                    borderRadius: 14,
                    boxShadow: '0 10px 26px rgba(15, 23, 42, 0.06)',
                    padding: '24px 30px',
                  }}
                >
                  <div
                    style={{
                      alignItems: 'center',
                      borderBottom: '1.5px solid #E2E8F0',
                      color: '#334155',
                      display: 'flex',
                      fontSize: 22,
                      justifyContent: 'space-between',
                      marginBottom: 18,
                      paddingBottom: 10,
                    }}
                  >
                    <span>সারণি ১.২ · অঞ্চলভিত্তিক গড় রৌদ্রোজ্জ্বল দিন ও সৌর সক্ষমতা সূচক</span>
                    <span style={{color: '#0284C7'}}>বার্ষিক গড়</span>
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
                    {tableRows.slice(0, 3).map((row, idx) => {
                      const barP = prog(frame, tScrollStart + f(0.8) + idx * 8, f(0.9));
                      return (
                        <div key={idx}>
                          <div
                            style={{
                              display: 'flex',
                              fontSize: 24,
                              justifyContent: 'space-between',
                              marginBottom: 6,
                            }}
                          >
                            <span style={{color: '#1E293B'}}>{row.region}</span>
                            <span style={{color: '#0F172A'}}>
                              {toBanglaNum(row.sunnyDays)} দিন / বছর ({toBanglaNum(row.sharePct)}%)
                            </span>
                          </div>
                          <div
                            style={{
                              background: '#E2E8F0',
                              borderRadius: 99,
                              height: 16,
                              overflow: 'hidden',
                              width: '100%',
                            }}
                          >
                            <div
                              style={{
                                background: row.accent,
                                borderRadius: 99,
                                height: '100%',
                                width: `${row.sharePct * barP}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layer>

        {/* Screen-Space Scrim + Floating 3D Extruded Finding Card + Lower-Third */}
        <ScreenLayer>
          {scrimOp > 0.005 ? (
            <AbsoluteFill
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(4, 10, 22, 0.55) 0%, rgba(3, 8, 18, 0.90) 100%)',
                opacity: scrimOp,
                pointerEvents: 'none',
              }}
            />
          ) : null}

          {popC > 0.005 ? (
            <div
              style={{
                left: '50%',
                opacity: popC,
                position: 'absolute',
                top: 205,
                transform: `translateX(-50%) translateY(${(1 - popC) * 44}px) scale(${0.86 + popC * 0.14})`,
                width: 1180,
              }}
            >
              <GlassCard
                accent="#F6C94E"
                focused
                sheenProgress={popC}
                style={{
                  boxShadow: '0 40px 95px rgba(0, 0, 0, 0.85)',
                  padding: '38px 52px',
                }}
              >
                <div style={{color: '#F6C94E', fontSize: 22, letterSpacing: 1}}>{popoutKicker}</div>
                <div
                  style={{
                    color: '#38BDF8',
                    fontSize: 64,
                    lineHeight: 1.18,
                    marginTop: 10,
                    textShadow: '0 0 34px rgba(56, 189, 248, 0.45)',
                  }}
                >
                  {popoutMetric}
                </div>
                <div style={{color: '#F1F5F9', fontSize: 32, lineHeight: 1.44, marginTop: 14}}>
                  {popoutSummary}
                </div>
              </GlassCard>
            </div>
          ) : null}

          <DocumentaryLowerThird
            accent={accentColor}
            bottom={58}
            eyebrow={eyebrow}
            eyebrowColor="#BAE6FD"
            fontFamily={font}
            fps={fps}
            frame={frame}
            highlightText={lowerHighlight}
            left={84}
            startFrame={tLowerThird}
            title={lowerTitle}
            titleSize={52}
          />

          <CinemaGrade grain={0.04} vignette={0.32} warmBloom={0.1} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
