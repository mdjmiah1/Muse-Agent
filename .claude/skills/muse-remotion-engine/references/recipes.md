# MUSE Remotion 4.x Code Recipes

## 1. Composition & Folder Registration (`src/Root.tsx`)

```tsx
import {Composition, Folder} from 'remotion';
import {MyLesson} from './projects/my-lesson/MyLesson';

// ✅ Folder name: only a-z, A-Z, 0-9, and - (NO dots or spaces!)
export const RemotionRoot: React.FC = () => (
  <Folder name="Projects">
    <Composition
      id="MyLessonV01"
      component={MyLesson}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{title: 'গতির সমীকরণ'}}
    />
  </Folder>
);
```

## 2. Studio-Grade Backdrop + GlassCard Pattern

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinemaGrade, GlassCard, prog, StepProgressBar, StudioBackdrop, TitleBadge, useBanglaFont} from '../kit25d';

export const LessonCardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();
  const p = prog(frame, 0.5 * fps, 20);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <StudioBackdrop frame={frame} gridStyle="blueprint" theme="physics" />
      <TitleBadge fontFamily={font} frame={frame} kicker="অধ্যায় ২" title="নিউটনের গতিসূত্র" />
      <GlassCard
        accent="#38BDF8"
        focused
        sheenProgress={p}
        style={{left: 220, opacity: p, position: 'absolute', right: 220, top: 240}}
      >
        <div style={{color: '#FFFFFF', fontSize: 36}}>বলের সূত্র: F = ma</div>
      </GlassCard>
      <StepProgressBar activeIndex={0} fontFamily={font} frame={frame} steps={['প্রথম সূত্র', 'দ্বিতীয় সূত্র', 'তৃতীয় সূত্র']} />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
```

## 3. Safe Clamped Interpolation & Studio-Editable Transforms

```tsx
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const frame = useCurrentFrame();
const {fps} = useVideoConfig();

// Always strictly ascending inputRange + clamped extrapolation
const opacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

## 4. Embedding Manim MP4 + Voiceover Audio with BGM Ducking

```tsx
import {Audio, OffthreadVideo, staticFile, useVideoConfig} from 'remotion';

const {fps} = useVideoConfig();

<>
  <OffthreadVideo
    src={staticFile('manim/CalculusRiemannDemo.mp4')}
    style={{height: '100%', objectFit: 'contain', transform: 'translateY(-24px)', width: '100%'}}
  />
  <Audio src={staticFile('audio/voiceover.mp3')} volume={1} />
  <Audio
    src={staticFile('audio/bgm.mp3')}
    volume={(f) => (f < 1 * fps ? 0.25 : 0.12)} // Duck BGM under narration
  />
</>
```

## 5. Passing Props to CLI Render (`npx.cmd`)

```powershell
# Inline or file-based props override defaultProps cleanly
npx.cmd remotion render QuizMcqTemplate out/quiz.mp4 --props=./quiz-props.json --codec=h264 --crf=18
```
