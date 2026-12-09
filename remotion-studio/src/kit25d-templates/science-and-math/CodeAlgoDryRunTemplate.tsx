import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CinemaGrade,
  GlassCard,
  LaptopDeviceMockup,
  prog,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type DryRunStep = {
  /** যে কোড লাইনটি এখন চলছে (0-indexed) */
  lineIndex: number;
  /** মেমরিতে ভ্যারিয়েবলগুলোর বর্তমান মান */
  vars: Record<string, string>;
  /** এই ধাপে কী ঘটছে তার বাংলা ব্যাখ্যা */
  note: string;
  /** কনসোলে কোনো আউটপুট এলে তা লিখো */
  output?: string;
};

export type CodeAlgoDryRunProps = {
  kicker?: string;
  title?: string;
  language?: string;
  codeLines?: string[];
  steps?: DryRunStep[];
  theme?: BackdropTheme;
  enableSfx?: boolean;
};

const DEFAULT_CODE = [
  'total = 0',
  'for i in range(1, 4):',
  '    total = total + i',
  'print("মোট যোগফল =", total)',
];

const DEFAULT_STEPS: DryRunStep[] = [
  {lineIndex: 0, note: 'শুরুতে total ভ্যারিয়েবলের মান ০ সেট করা হলো।', vars: {i: '—', total: '0'}},
  {lineIndex: 1, note: 'লুপের ১ম ধাপ: i-এর মান হলো ১।', vars: {i: '1', total: '0'}},
  {lineIndex: 2, note: 'total = 0 + 1 → নতুন মান হলো ১।', vars: {i: '1', total: '1'}},
  {lineIndex: 1, note: 'লুপের ২য় ধাপ: i-এর মান বেড়ে হলো ২।', vars: {i: '2', total: '1'}},
  {lineIndex: 2, note: 'total = 1 + 2 → নতুন মান হলো ৩।', vars: {i: '2', total: '3'}},
  {lineIndex: 1, note: 'লুপের ৩য় ধাপ: i-এর মান বেড়ে হলো ৩।', vars: {i: '3', total: '3'}},
  {lineIndex: 2, note: 'total = 3 + 3 → চূড়ান্ত মান হলো ৬।', vars: {i: '3', total: '6'}},
  {lineIndex: 3, note: 'লুপ শেষ! কনসোলে চূড়ান্ত ফলাফল প্রিন্ট হলো।', output: 'মোট যোগফল = 6', vars: {i: '3', total: '6'}},
];

/**
 * Starter Template: ICT / Programming Code Dry-Run Visualizer (1920×1080, 30 fps, 14s = 420f).
 * Highlights the executing line on the left, live-updates variable memory boxes on top-right,
 * reveals console output on bottom-right, and plays synced pop/chime SFX automatically.
 */
export const CodeAlgoDryRunTemplate: React.FC<CodeAlgoDryRunProps> = ({
  codeLines = DEFAULT_CODE,
  enableSfx = true,
  kicker = 'MUSE ICT & CODING · অ্যালগরিদম ড্রাই-রান',
  language = 'Python 3',
  steps = DEFAULT_STEPS,
  theme = 'physics',
  title = 'লুপ কীভাবে কাজ করে? (ধাপে ধাপে ড্রাই-রান)',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const font = useBanglaFont();

  const safeSteps = steps.length > 0 ? steps : DEFAULT_STEPS;
  const startF = 18;
  const span = Math.max(60, durationInFrames - 48);
  const perStep = span / safeSteps.length;

  const activeIdx = Math.min(
    safeSteps.length - 1,
    Math.max(0, Math.floor((frame - startF) / perStep)),
  );
  const current = safeSteps[activeIdx] ?? safeSteps[0];
  const prev = activeIdx > 0 ? safeSteps[activeIdx - 1] : null;
  const stepLocalP = prog(frame, startF + activeIdx * perStep, 12);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {enableSfx ? (
        <>
          {safeSteps.map((st, idx) => {
            const f = Math.round(startF + idx * perStep);
            const isOutput = Boolean(st.output);
            return (
              <Sequence durationInFrames={isOutput ? 12 : 5} from={f} key={`sfx-step-${idx}`}>
                <Audio
                  src={staticFile(isOutput ? 'sfx/console_beep.wav' : 'sfx/key_click.wav')}
                  volume={isOutput ? 0.36 : 0.42}
                />
              </Sequence>
            );
          })}
        </>
      ) : null}

      <StudioBackdrop frame={frame} gridStyle="blueprint" theme={theme} />
      <TitleBadge fontFamily={font} frame={frame} kicker={kicker} title={title} />

      {/* Realistic Aluminum Laptop Mockup hosting Code Editor + Live RAM + Console */}
      <LaptopDeviceMockup
        style={{
          height: 550,
          left: 140,
          position: 'absolute',
          right: 140,
          top: 158,
        }}
      >
        <div style={{display: 'grid', gap: 22, gridTemplateColumns: '1.35fr 1fr', height: '100%', padding: '32px 28px 22px'}}>
          {/* Left Inside Laptop: Code Editor with Active-Line Spotlight */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              borderRadius: 18,
              padding: '20px 26px',
            }}
          >
            <div
              style={{
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 18,
                paddingBottom: 12,
              }}
            >
              <div style={{display: 'flex', gap: 9}}>
                <span style={{background: '#FB7185', borderRadius: '50%', height: 12, width: 12}} />
                <span style={{background: '#F6C94E', borderRadius: '50%', height: 12, width: 12}} />
                <span style={{background: '#34D399', borderRadius: '50%', height: 12, width: 12}} />
              </div>
              <span style={{color: '#7DD3FC', fontFamily: 'Consolas, monospace', fontSize: 18}}>{language}</span>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
              {codeLines.map((line, li) => {
                const isExec = li === current.lineIndex;
                return (
                  <div
                    key={li}
                    style={{
                      alignItems: 'center',
                      background: isExec ? 'rgba(56, 189, 248, 0.22)' : 'transparent',
                      border: `1.5px solid ${isExec ? '#38BDF8' : 'transparent'}`,
                      borderRadius: 12,
                      display: 'flex',
                      gap: 16,
                      padding: '12px 16px',
                    }}
                  >
                    <span style={{color: isExec ? '#F6C94E' : '#64748B', fontFamily: 'Consolas, monospace', fontSize: 22, width: 26}}>
                      {isExec ? '▶' : li + 1}
                    </span>
                    <pre
                      style={{
                        color: isExec ? '#FFFFFF' : '#CBD5E1',
                        fontFamily: 'Consolas, "Courier New", monospace',
                        fontSize: 26,
                        margin: 0,
                      }}
                    >
                      {line}
                    </pre>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Inside Laptop: Live RAM Watch + Output Terminal */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(246, 201, 78, 0.35)',
                borderRadius: 18,
                flex: 1.2,
                padding: '18px 22px',
              }}
            >
              <div style={{color: '#F6C94E', fontSize: 21, marginBottom: 14}}>মেমরি / ভ্যারিয়েবলের মান (RAM)</div>
              <div style={{display: 'grid', gap: 16, gridTemplateColumns: `repeat(${Object.keys(current.vars).length}, 1fr)`}}>
                {Object.entries(current.vars).map(([k, v]) => {
                  const changed = prev && prev.vars[k] !== v;
                  return (
                    <div
                      key={k}
                      style={{
                        background: changed ? 'rgba(246, 201, 78, 0.22)' : 'rgba(255,255,255,0.05)',
                        border: `2px solid ${changed ? '#F6C94E' : 'rgba(255,255,255,0.14)'}`,
                        borderRadius: 14,
                        padding: '14px 12px',
                        textAlign: 'center',
                        transform: `scale(${changed ? 1 + (1 - stepLocalP) * 0.06 : 1})`,
                      }}
                    >
                      <div style={{color: '#93C5FD', fontFamily: 'Consolas, monospace', fontSize: 22}}>{k}</div>
                      <div style={{color: '#FFFFFF', fontFamily: 'Consolas, monospace', fontSize: 44, marginTop: 4}}>{v}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                background: 'rgba(6, 12, 24, 0.95)',
                border: '1px solid rgba(52, 211, 153, 0.38)',
                borderRadius: 18,
                flex: 0.9,
                padding: '16px 22px',
              }}
            >
              <div style={{color: '#34D399', fontSize: 20, marginBottom: 10}}>কনসোল আউটপুট (Terminal)</div>
              <div style={{color: current.output ? '#6EE7B7' : '#64748B', fontFamily: 'Consolas, monospace', fontSize: 26}}>
                {current.output ? `> ${current.output}` : '> অপেক্ষা করছে...'}
              </div>
            </div>
          </div>
        </div>
      </LaptopDeviceMockup>

      {/* Bottom Floating-Notch Step Explanation Card */}
      <div
        style={{
          bottom: 108,
          left: 110,
          opacity: Math.max(0.35, stepLocalP),
          position: 'absolute',
          right: 110,
          top: 734,
          transform: `translateY(${(1 - stepLocalP) * 14}px)`,
        }}
      >
        <div
          style={{
            background: '#38BDF8',
            border: '3px solid #091B33',
            borderRadius: 99,
            boxShadow: '0 0 24px rgba(56, 189, 248, 0.45)',
            color: '#071424',
            fontSize: 22,
            left: 34,
            padding: '6px 24px',
            position: 'absolute',
            top: -21,
            zIndex: 6,
          }}
        >
          ধাপ {toBanglaNum(activeIdx + 1)} / {toBanglaNum(safeSteps.length)} · লাইন {toBanglaNum(current.lineIndex + 1)}
        </div>
        <GlassCard
          accent="#38BDF8"
          borderRadius={22}
          focused
          padding="34px 38px 24px"
          style={{alignItems: 'center', border: '1.5px solid rgba(56, 189, 248, 0.65)', display: 'flex', height: '100%'}}
        >
          <div style={{color: '#F3F8FF', fontSize: 32, lineHeight: 1.4}}>{current.note}</div>
        </GlassCard>
      </div>

      <StepProgressBar
        activeIndex={activeIdx === 0 ? 0 : activeIdx === safeSteps.length - 1 ? 2 : 1}
        fontFamily={font}
        frame={frame}
        steps={['শুরু (Init)', 'লুপ এক্সিকিউশন', 'চূড়ান্ত আউটপুট']}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
