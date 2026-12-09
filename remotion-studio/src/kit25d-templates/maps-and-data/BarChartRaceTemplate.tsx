import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CinemaGrade, GlassCard, StepProgressBar, TitleBadge, toBanglaNum, useBanglaFont} from '../../kit25d';
import {AuroraBg} from '../../remotion-ui/AuroraBg';
import {BarChartRace, type RaceSeries} from '../../remotion-ui/BarChartRace';

export type BarChartRaceTemplateProps = {
  kicker?: string;
  title?: string;
  unitLabel?: string;
  steps?: string[];
  series?: RaceSeries[];
  enableSfx?: boolean;
};

const DEFAULT_STEPS = ['১৯৯১', '২০০১', '২০১১', '২০২৪'];

const DEFAULT_SERIES: RaceSeries[] = [
  {color: '#38BDF8', label: 'উত্তর প্রদেশ', values: [13.2, 16.6, 19.9, 23.8]},
  {color: '#F6C94E', label: 'বিহার', values: [6.4, 8.3, 10.4, 13.1]},
  {color: '#34D399', label: 'মহারাষ্ট্র', values: [7.9, 9.7, 11.2, 12.7]},
  {color: '#A78BFA', label: 'পশ্চিমবঙ্গ', values: [6.8, 8.0, 9.1, 10.0]},
  {color: '#FB7185', label: 'মধ্যপ্রদেশ', values: [4.9, 6.0, 7.3, 8.8]},
];

/**
 * Starter Template: Bar Chart Race over Aurora Background (1920×1080, 30 fps, 12s = 360f).
 * Powered by MIT-licensed `AuroraBg` and `BarChartRace` from RemotionUI (riaz37/remotion-ui),
 * enhanced with crisp Bangla typography (no fake-bold), matched SFX, and synced <StepProgressBar />.
 */
export const BarChartRaceTemplate: React.FC<BarChartRaceTemplateProps> = ({
  enableSfx = true,
  kicker = 'MUSE BAR CHART RACE · পরিসংখ্যান রেস',
  series = DEFAULT_SERIES,
  steps = DEFAULT_STEPS,
  title = 'ভারতের শীর্ষ ৫ রাজ্যের জনসংখ্যা পরিবর্তন (কোটি)',
  unitLabel = 'কোটি',
}) => {
  const frame = useCurrentFrame();
  const font = useBanglaFont();

  const delayInFrames = 16;
  const framesPerStep = 92;
  const stepIdx = Math.min(
    steps.length - 1,
    Math.max(0, Math.round((frame - delayInFrames) / framesPerStep)),
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#050B16', fontFamily: font}}>
      {/* Synced Milestone Audio (bar_rise on each year transition + success_chime at finale) */}
      {enableSfx ? (
        <>
          {steps.slice(0, -1).map((yr, idx) => (
            <Sequence durationInFrames={12} from={delayInFrames + idx * framesPerStep} key={`sfx-yr-${yr}`}>
              <Audio playbackRate={0.95 + idx * 0.1} src={staticFile('sfx/bar_rise.wav')} volume={0.3} />
            </Sequence>
          ))}
          <Sequence durationInFrames={24} from={delayInFrames + (steps.length - 1) * framesPerStep}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.34} />
          </Sequence>
        </>
      ) : null}

      {/* MIT RemotionUI Aurora Animated Backdrop */}
      <AuroraBg />

      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Centered Frosted Glass Stage hosting the Racing Bar Chart */}
      <GlassCard
        accent="#38BDF8"
        borderRadius={30}
        focused
        padding="42px 54px"
        style={{
          alignItems: 'center',
          border: '1.5px solid rgba(56, 189, 248, 0.55)',
          bottom: 108,
          display: 'flex',
          justifyContent: 'center',
          left: 115,
          position: 'absolute',
          right: 115,
          top: 174,
        }}
      >
        <BarChartRace
          delayInFrames={delayInFrames}
          fontFamily={font}
          framesPerStep={framesPerStep}
          gap={24}
          inkColor="#FFFFFF"
          labelColor="#E2E8F0"
          labelWidth={270}
          rowHeight={82}
          series={series}
          showStepLabel
          steps={steps}
          valueFormatter={(v) => `${toBanglaNum(Math.round(v * 10) / 10)} ${unitLabel}`}
          visibleRows={5}
          width={1560}
        />
      </GlassCard>

      <StepProgressBar activeIndex={stepIdx} fontFamily={font} frame={frame} steps={steps} />
      <CinemaGrade vignette={0.26} />
    </AbsoluteFill>
  );
};
