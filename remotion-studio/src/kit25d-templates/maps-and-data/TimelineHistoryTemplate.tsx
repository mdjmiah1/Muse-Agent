import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {
  At,
  cameraAt,
  CinemaGrade,
  Layer,
  makeCues,
  prog,
  ScreenLayer,
  Stage,
  StepProgressBar,
  TitleBadge,
  useBanglaFont,
} from '../../kit25d';

/**
 * Starter Template: 2.5D Horizontal Camera-Panning Timeline (1920×1080, 30 fps, 12s).
 * Ideal for History events, Scientific Discoveries, or Biological Life Cycles.
 */
const CUES = {m1: 0.6, m2: 3.4, m3: 6.4, m4: 9.2, end: 11.8};

const MILESTONES = [
  {x: -720, year: 'ধাপ ১', title: 'প্রথম ঘটনা / সূচনা', desc: 'এখানে প্রথম মাইলফলকের মূল ব্যাখ্যা লিখুন', color: '#4CD9FF'},
  {x: -240, year: 'ধাপ ২', title: 'গুরুত্বপূর্ণ পরিবর্তন', desc: 'দ্বিতীয় ধাপের কারণ ও ফলাফল এখানে', color: '#F6C94E'},
  {x: 240, year: 'ধাপ ৩', title: 'মূল বাঁক / আবিষ্কার', desc: 'তৃতীয় ধাপের মূল তথ্য এখানে লিখুন', color: '#FF8A5B'},
  {x: 720, year: 'ধাপ ৪', title: 'চূড়ান্ত পরিণতি', desc: 'শেষ ধাপের সারসংক্ষেপ এখানে থাকবে', color: '#3BE39A'},
];

export const TimelineHistoryTemplate: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  // Smooth 2.5D camera glides horizontally from milestone 1 → 2 → 3 → 4, then pulls back wide
  const camera = cameraAt(frame, [
    {frame: 0, cam: {x: -720, y: 10, zoom: 1.0, dolly: 260, roll: -0.6, focusZ: 0}},
    {frame: cue('m2') - 18, cam: {x: -720, y: 10, dolly: 260, roll: -0.4}},
    {frame: cue('m2') + 20, cam: {x: -240, y: 10, dolly: 270, roll: 0.5}},
    {frame: cue('m3') - 18, cam: {x: -240, y: 10, dolly: 270, roll: 0.3}},
    {frame: cue('m3') + 20, cam: {x: 240, y: 10, dolly: 270, roll: -0.5}},
    {frame: cue('m4') - 18, cam: {x: 240, y: 10, dolly: 270, roll: -0.3}},
    {frame: cue('m4') + 20, cam: {x: 720, y: 10, dolly: 260, roll: 0.4}},
    {frame: cue('end'), cam: {x: 0, y: 15, dolly: -80, roll: 0}},
  ]);

  const activeIndex = frame < cue('m2') ? 0 : frame < cue('m3') ? 1 : frame < cue('m4') ? 2 : 3;

  return (
    <Stage background="radial-gradient(ellipse at 50% 42%, #112A48 0%, #071424 72%)" camera={camera}>
      {/* Far parallax drafting grid */}
      <Layer z={1400}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          {Array.from({length: 29}, (_, i) => {
            const x = -2800 + i * 200;
            return <line key={i} stroke="#4EA8DE" strokeOpacity="0.08" strokeWidth="2" x1={x} x2={x} y1={-1200} y2={1200} />;
          })}
        </svg>
      </Layer>

      {/* Hero 2.5D Timeline Rail & Milestone Cards */}
      <Layer blur z={0}>
        <svg height={1} style={{left: 0, overflow: 'visible', position: 'absolute', top: 0}} width={1}>
          <line stroke="rgba(160, 215, 255, 0.25)" strokeWidth="8" x1="-980" x2="980" y1="60" y2="60" />
          <line
            stroke="#5CE1FF"
            strokeLinecap="round"
            strokeWidth="8"
            x1="-720"
            x2={-720 + prog(frame, cue('m1'), 280) * 1440}
            y1="60"
            y2="60"
          />
        </svg>

        {MILESTONES.map((m, idx) => {
          const p = prog(frame, cue(`m${idx + 1}`), 20);
          const isUp = idx % 2 === 0;
          return (
            <React.Fragment key={m.year}>
              <At x={m.x} y={60}>
                <div style={{background: m.color, border: '5px solid #081626', borderRadius: '50%', boxShadow: `0 0 24px ${m.color}`, height: 34, opacity: p, width: 34}} />
              </At>
              <At x={m.x} y={isUp ? -115 : 225}>
                <div
                  style={{
                    backdropFilter: 'blur(12px)',
                    background: 'rgba(10, 26, 46, 0.88)',
                    border: `2px solid ${m.color}`,
                    borderRadius: 20,
                    boxShadow: '0 18px 42px rgba(2, 10, 22, 0.45)',
                    opacity: p,
                    padding: '18px 24px',
                    textAlign: 'center',
                    transform: `translateY(${(1 - p) * (isUp ? 22 : -22)}px)`,
                    width: 390,
                  }}
                >
                  <div style={{color: m.color, fontFamily: font, fontSize: 22}}>{m.year}</div>
                  <div style={{color: '#FFFFFF', fontFamily: font, fontSize: 30, marginTop: 4}}>{m.title}</div>
                  <div style={{color: '#CFE6F7', fontFamily: font, fontSize: 20, marginTop: 6}}>{m.desc}</div>
                </div>
              </At>
            </React.Fragment>
          );
        })}
      </Layer>

      <ScreenLayer>
        <CinemaGrade grain={0.03} vignette={0.3} warmBloom={0.08} />
        <TitleBadge fontFamily={font} frame={frame} kicker="MUSE TIMELINE TEMPLATE · ইতিহাস ও ক্রম" title="২.৫ডি ধারাবাহিক টাইমলাইন টেমপ্লেট" />
        <StepProgressBar activeIndex={activeIndex} fontFamily={font} frame={frame} steps={MILESTONES.map((m) => m.year)} />
      </ScreenLayer>
    </Stage>
  );
};
