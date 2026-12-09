import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinemaGrade, makeCues, prog, StepProgressBar, TitleBadge, useBanglaFont} from '../../kit25d';

/**
 * Starter Template: Side-by-Side Comparison (`A vs B`, 1920×1080, 30 fps, 10s).
 * Ideal for Plant vs Animal Cell, AC vs DC, Speed vs Velocity, Acid vs Base.
 */
const CUES = {headers: 0.5, row1: 1.8, row2: 3.6, row3: 5.4, row4: 7.2, end: 9.8};

export const ComparisonSplitTemplate: React.FC<{
  kicker?: string;
  title?: string;
  leftTitle?: string;
  rightTitle?: string;
  rows?: Array<{topic: string; left: string; right: string}>;
}> = ({
  kicker = 'MUSE COMPARISON TEMPLATE · পার্থক্য ও তুলনা',
  title = 'উদ্ভিদ কোষ বনাম প্রাণী কোষ',
  leftTitle = 'উদ্ভিদ কোষ (Plant Cell)',
  rightTitle = 'প্রাণী কোষ (Animal Cell)',
  rows = [
    {topic: 'কোষ প্রাচীর', left: 'সেলুলোজ নির্মিত শক্ত প্রাচীর থাকে', right: 'কোষ প্রাচীর থাকে না'},
    {topic: 'ক্লোরোপ্লাস্ট', left: 'থাকে (সালোকসংশ্লেষণ করে)', right: 'থাকে না'},
    {topic: 'কোষ গহ্বর', left: 'কেন্দ্রে একটি বড় গহ্বর থাকে', right: 'ছোট বা অনুপস্থিত'},
    {topic: 'সঞ্চিত খাদ্য', left: 'শ্বেতসার (Starch)', right: 'গ্লাইকোজেন (Glycogen)'},
  ],
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const {cue} = makeCues(CUES, fps);

  const headP = prog(frame, cue('headers'), 18);
  const activeRow = frame < cue('row2') ? 0 : frame < cue('row3') ? 1 : frame < cue('row4') ? 2 : 3;

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #102B46 0%, #071424 72%)', fontFamily: font}}>
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      <div style={{left: 88, position: 'absolute', right: 88, top: 168}}>
        {/* Dual Column Headers with Center VS Badge */}
        <div style={{alignItems: 'center', display: 'grid', gap: 20, gridTemplateColumns: '240px 1fr 76px 1fr', opacity: headP}}>
          <div style={{color: '#9EC5E0', fontSize: 24, textAlign: 'center'}}>বিষয়</div>
          <div style={{background: 'rgba(59, 227, 154, 0.2)', border: '2px solid #3BE39A', borderRadius: 18, color: '#FFFFFF', fontSize: 32, padding: '16px 24px', textAlign: 'center'}}>
            {leftTitle}
          </div>
          <div style={{alignItems: 'center', background: '#F6C94E', borderRadius: '50%', color: '#0B1E30', display: 'flex', fontFamily: 'Arial, sans-serif', fontSize: 24, fontWeight: 700, height: 64, justifyContent: 'center', margin: '0 auto', width: 64}}>
            VS
          </div>
          <div style={{background: 'rgba(76, 217, 255, 0.2)', border: '2px solid #4CD9FF', borderRadius: 18, color: '#FFFFFF', fontSize: 32, padding: '16px 24px', textAlign: 'center'}}>
            {rightTitle}
          </div>
        </div>

        {/* Staggered Comparison Rows */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 22}}>
          {rows.map((r, i) => {
            const p = prog(frame, cue('row1') + i * 50, 18);
            const highlight = i === activeRow;
            return (
              <div
                key={r.topic}
                style={{
                  alignItems: 'center',
                  background: highlight ? 'rgba(255, 255, 255, 0.09)' : 'rgba(10, 26, 44, 0.72)',
                  border: `1.5px solid ${highlight ? '#F6C94E' : 'rgba(255,255,255,0.16)'}`,
                  borderRadius: 18,
                  display: 'grid',
                  gap: 20,
                  gridTemplateColumns: '240px 1fr 76px 1fr',
                  opacity: p,
                  padding: '20px 22px',
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                <div style={{color: '#F6C94E', fontSize: 26, textAlign: 'center'}}>{r.topic}</div>
                <div style={{color: '#E6FFF2', fontSize: 26, textAlign: 'center'}}>{r.left}</div>
                <div style={{color: 'rgba(255,255,255,0.35)', fontSize: 24, textAlign: 'center'}}>|</div>
                <div style={{color: '#E6F7FF', fontSize: 26, textAlign: 'center'}}>{r.right}</div>
              </div>
            );
          })}
        </div>
      </div>

      <StepProgressBar activeIndex={activeRow} fontFamily={font} frame={frame} steps={rows.map((r, i) => `${i + 1}. ${r.topic}`)} />
      <CinemaGrade grain={0.03} vignette={0.3} warmBloom={0.08} />
    </AbsoluteFill>
  );
};
