import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  ChalkboardFrameMockup,
  CinemaGrade,
  makeCues,
  MathFormula,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export type FormulaCardItem = {
  label: string;
  tex: string;
  note: string;
  accent: string;
};

/**
 * Starter Template: Formula Sheet & Exam Revision Summary (1920×1080, 30 fps, 11s).
 * Built with KaTeX <MathFormula /> for crisp Class 8–12 Physics, Chemistry, and Math recaps.
 */
const CUES = {f1: 0.5, f2: 2.6, f3: 4.7, f4: 6.8, legend: 8.6, end: 10.8};

const DEFAULT_FORMULAS: FormulaCardItem[] = [
  {
    accent: '#38BDF8',
    label: 'শেষ বেগ ও ত্বরণ',
    note: 'সমত্বরণে t সময় পর বস্তুর বেগ',
    tex: 'v = u + at',
  },
  {
    accent: '#F59E0B',
    label: 'সরণ নির্ণয় (সময় সহ)',
    note: 'আদিবেগ ও ত্বরণ জানা থাকলে অতিক্রান্ত দূরত্ব',
    tex: 's = ut + \\frac{1}{2}at^2',
  },
  {
    accent: '#34D399',
    label: 'সময়বিহীন সমীকরণ',
    note: 'সময় t অজানা থাকলে বেগ ও সরণের সম্পর্ক',
    tex: 'v^2 = u^2 + 2as',
  },
  {
    accent: '#A78BFA',
    label: 'গড় বেগ থেকে সরণ',
    note: 'সমত্বরণে আদি ও শেষ বেগের গড় থেকে দূরত্ব',
    tex: 's = \\frac{u + v}{2} \\cdot t',
  },
];

const DEFAULT_LEGEND = [
  'u = আদিবেগ',
  'v = শেষবেগ',
  'a = ত্বরণ',
  't = সময়',
  's = সরণ',
];

export const FormulaSheetSummaryTemplate: React.FC<{
  kicker?: string;
  title?: string;
  formulas?: FormulaCardItem[];
  legend?: string[];
}> = ({
  kicker = 'MUSE REVISION SHEET · একনজরে গুরুত্বপূর্ণ সূত্র',
  title = 'গতির চারটি সমীকরণ (Equations of Motion)',
  formulas = DEFAULT_FORMULAS,
  legend = DEFAULT_LEGEND,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const cardFrames = [cue('f1'), cue('f2'), cue('f3'), cue('f4')];
  const activeIdx =
    frame < cardFrames[1] ? 0 : frame < cardFrames[2] ? 1 : frame < cardFrames[3] ? 2 : 3;
  const legendP = prog(frame, cue('legend'), 18);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="physics" />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Realistic Wooden-Frame Classroom Chalkboard hosting 2×2 KaTeX Formulas + Symbol Legend */}
      <ChalkboardFrameMockup
        padding="28px 38px 24px"
        style={{
          bottom: 112,
          left: 110,
          position: 'absolute',
          right: 110,
          top: 162,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between'}}>
          {/* 2×2 Chalkboard Formula Grid */}
          <div style={{display: 'grid', flex: 1, gap: 24, gridTemplateColumns: '1fr 1fr'}}>
            {formulas.slice(0, 4).map((item, idx) => {
              const p = prog(frame, cardFrames[idx], 20);
              const isFocused = idx === activeIdx && frame < cue('legend');
              return (
                <div
                  key={item.label}
                  style={{
                    background: isFocused ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.14)',
                    border: `2px dashed ${isFocused ? item.accent : 'rgba(255, 255, 255, 0.22)'}`,
                    borderRadius: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: p,
                    padding: '18px 26px',
                    transform: `translateY(${(1 - p) * 20}px) scale(${isFocused ? 1.02 : 1})`,
                  }}
                >
                  <div>
                    <span
                      style={{
                        color: item.accent,
                        fontSize: 22,
                        letterSpacing: 0.4,
                      }}
                    >
                      সূত্র {toBanglaNum(idx + 1)} · {item.label}
                    </span>
                  </div>

                  <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', margin: '6px 0'}}>
                    <MathFormula color="#F8FAFC" displayMode fontSize={44} tex={item.tex} />
                  </div>

                  <div style={{color: '#D1FAE5', fontSize: 22, textAlign: 'center'}}>{item.note}</div>
                </div>
              );
            })}
          </div>

          {/* Chalkboard Bottom Symbol Legend Strip */}
          <div
            style={{
              alignItems: 'center',
              borderTop: '1.5px dashed rgba(255, 255, 255, 0.22)',
              display: 'flex',
              gap: 18,
              justifyContent: 'center',
              marginTop: 20,
              opacity: legendP,
              paddingTop: 14,
              transform: `translateY(${(1 - legendP) * 12}px)`,
            }}
          >
            <span style={{color: '#FDE047', fontSize: 22}}>প্রতীক পরিচিতি:</span>
            {legend.map((entry) => (
              <span
                key={entry}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 10,
                  color: '#FFFFFF',
                  fontSize: 21,
                  padding: '5px 15px',
                }}
              >
                {entry}
              </span>
            ))}
          </div>
        </div>
      </ChalkboardFrameMockup>

      <StepProgressBar activeIndex={activeIdx} fontFamily={font} frame={frame} steps={formulas.slice(0, 4).map((f) => f.label)} />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
