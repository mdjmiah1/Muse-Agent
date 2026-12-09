import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {DeshExamCentreCard, DeshExamFrame, DeshExamQuiz} from "./DeshExamQuiz";
import {DeshExamLaunch, LAUNCH_FRAMES} from "./DeshExamLaunch";
import {SceneHook, SceneOutro} from "./scenes/HookOutro";
import {QUESTIONS} from "./data";
import segments from "./segments.json";
import segmentsV3 from "./segments-v3.json";
import segmentsV4 from "./segments-v4.json";
import {DeshExamResult} from "./DeshExamResult";
import "./style.css";

const FPS = 30;
const f = (sec: number) => Math.round(sec * FPS);
const TOTAL_FRAMES = Math.ceil(segments.total_duration * FPS) + 15; // 0.5s tail hold

// v2 (2026-11-20): launch intro, 240f (8s) of DeshExamLaunch, placed before the
// quiz. `intro` shifts every quiz sequence and SFX by that many frames; the
// voiceover file switches to the combined launch+quiz take
// (public/audio/voiceover-v2.wav: launch voice 0–6.82s, pad to 8.0s, then the
// v1 quiz voiceover unchanged, so all v1 segment boundaries shift by +8.0s).
export const INTRO_FRAMES = 240;

export const DeshExamSample: React.FC<{intro?: number}> = ({intro = 0}) => {
  const seg = (name: string) => segments.segments.find((s) => s.name === name)!;
  const hook = seg("HOOK");
  const outro = seg("OUTRO");
  const audios: React.ReactNode[] = [
    <Audio
      key="vo"
      src={staticFile(intro > 0 ? "audio/voiceover-v2.wav" : "audio/voiceover.wav")}
    />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.12} loop />,
  ];
  const seqs: React.ReactNode[] = [];
  if (intro > 0) {
    seqs.push(
      <Sequence key="launch" from={0} durationInFrames={intro}>
        <DeshExamLaunch />
      </Sequence>,
    );
    audios.push(
      <Audio
        key="wLaunch"
        src={staticFile("audio/whoosh.mp3")}
        startFrom={0}
        volume={0.5}
      />,
    );
  }
  // Hook: intro .. Q1 quest start
  seqs.push(
    <Sequence
      key="hook"
      from={intro}
      durationInFrames={f(seg("Q1-quest").start)}
    >
      <SceneHook />
    </Sequence>,
  );
  audios.push(
    <Audio
      key="w0"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={intro}
      volume={0.5}
    />,
  );

  QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = seg(`Q${n}-quest`);
    const opts = seg(`Q${n}-opts`);
    const ans = seg(`Q${n}-ans`);
    const expl = seg(`Q${n}-expl`);
    const start = f(quest.start) + intro;
    // Next scene starts at the next question's quest (or outro for Q3)
    const nextStart =
      n < QUESTIONS.length ? seg(`Q${n + 1}-quest`).start : outro.start;
    const dur = f(nextStart) - f(quest.start);
    const tOptions = f(opts.start - quest.start) - 4;
    const tAnswer = f(ans.start - quest.start) - 4;
    const tExplain = f(expl.start - quest.start) - 4;
    seqs.push(
      <Sequence key={`q${n}`} from={start} durationInFrames={dur}>
        <DeshExamQuiz
          {...qq}
          tOptions={tOptions}
          tAnswer={tAnswer}
          tExplain={tExplain}
        />
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start}
        volume={0.5}
      />,
    );
    // pop per option as the voice starts reading the options block
    audios.push(
      <Audio
        key={`p${n}`}
        src={staticFile("audio/pop.mp3")}
        startFrom={f(opts.start) - 4 + intro}
        volume={0.6}
      />,
    );
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start) + intro}
        volume={0.7}
      />,
    );
  });

  // Outro
  seqs.push(
    <Sequence
      key="outro"
      from={f(outro.start) + intro}
      durationInFrames={TOTAL_FRAMES - f(outro.start)}
    >
      <SceneOutro />
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wOut"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(outro.start) + intro}
      volume={0.5}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const DeshExamSampleV2: React.FC = () => (
  <DeshExamSample intro={INTRO_FRAMES} />
);

// v3 (2026-11-20): user-ordered fixes.
//  FIX 1 — hook scene DELETED. Launch intro (240f) is the ONLY intro; Q1
//  starts at frame 240, straight from the launch CTA. No hook voice line
//  (voiceover-v3.wav has no HOOK segment).
//  FIX 2 — options appear ONE BY ONE, exactly when spoken. Each option is a
//  separate TTS clip in segments-v3.json (Qn-opt1..opt4); reveal frame for
//  option i = clip start frame minus 4f, passed as tOptionsList. A pop SFX
//  fires at each option's reveal frame. Boundaries are real measured clip
//  boundaries, never guessed or proportional.
const TOTAL_V3_FRAMES = Math.ceil(segmentsV3.total_duration * FPS) + 15;

export const DeshExamSampleV3: React.FC = () => {
  const seg3 = (name: string) =>
    segmentsV3.segments.find((s) => s.name === name)!;
  const outro3 = seg3("OUTRO");
  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-v3.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.12} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.5}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={INTRO_FRAMES}>
      <DeshExamLaunch />
    </Sequence>,
  ];

  QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = seg3(`Q${n}-quest`);
    const ans = seg3(`Q${n}-ans`);
    const expl = seg3(`Q${n}-expl`);
    const start = f(quest.start);
    const nextStart =
      n < QUESTIONS.length ? seg3(`Q${n + 1}-quest`).start : outro3.start;
    const dur = f(nextStart) - f(quest.start);
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(seg3(`Q${n}-opt${k}`).start - quest.start) - 4,
    );
    const tAnswer = f(ans.start - quest.start) - 4;
    const tExplain = f(expl.start - quest.start) - 4;
    seqs.push(
      <Sequence key={`q${n}`} from={start} durationInFrames={dur}>
        <DeshExamQuiz
          {...qq}
          tOptionsList={tOptionsList}
          tAnswer={tAnswer}
          tExplain={tExplain}
        />
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start}
        volume={0.5}
      />,
    );
    // one pop per option, at its reveal frame (clip start - 4f)
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(seg3(`Q${n}-opt${k}`).start) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start)}
        volume={0.7}
      />,
    );
  });

  seqs.push(
    <Sequence
      key="outro"
      from={f(outro3.start)}
      durationInFrames={TOTAL_V3_FRAMES - f(outro3.start)}
    >
      <SceneOutro />
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wOut"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(outro3.start)}
      volume={0.5}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const TOTAL = TOTAL_FRAMES;
export const TOTAL_V2 = TOTAL_FRAMES + INTRO_FRAMES;
export const TOTAL_V3 = TOTAL_V3_FRAMES;

// v4 (2026-11-20): mirrors V3 exactly EXCEPT the outro is replaced by the
// DeshExamResult screen. RESULT segment (voiceover-v4.wav) starts after
// Q3-expl ends; the result scene runs exactly 240f (8s) then a 15f tail
// hold: TOTAL_V4 = f(RESULT.start) + 240 + 15. If the RESULT voice ever
// runs longer than 8.0s, the sequence is extended to ceil(duration*30)+15
// frames instead of 240 (tail folded into the sequence) — voice is never
// clipped. No hook (deleted in v3, stays deleted).
const RESULT_SEG = segmentsV4.segments.find((s) => s.name === "RESULT")!;
const RESULT_DUR = RESULT_SEG.end - RESULT_SEG.start;
const RESULT_SEQ_FRAMES =
  RESULT_DUR <= 8.0 ? 240 : Math.ceil(RESULT_DUR * FPS) + 15;
const TOTAL_V4_FRAMES =
  f(RESULT_SEG.start) + RESULT_SEQ_FRAMES + (RESULT_DUR <= 8.0 ? 15 : 0);

export const DeshExamSampleV4: React.FC = () => {
  const seg4 = (name: string) =>
    segmentsV4.segments.find((s) => s.name === name)!;
  const result4 = seg4("RESULT");
  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-v4.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.12} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.5}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={INTRO_FRAMES}>
      <DeshExamLaunch />
    </Sequence>,
  ];

  QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = seg4(`Q${n}-quest`);
    const ans = seg4(`Q${n}-ans`);
    const expl = seg4(`Q${n}-expl`);
    const start = f(quest.start);
    const nextStart =
      n < QUESTIONS.length ? seg4(`Q${n + 1}-quest`).start : result4.start;
    const dur = f(nextStart) - f(quest.start);
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(seg4(`Q${n}-opt${k}`).start - quest.start) - 4,
    );
    const tAnswer = f(ans.start - quest.start) - 4;
    const tExplain = f(expl.start - quest.start) - 4;
    seqs.push(
      <Sequence key={`q${n}`} from={start} durationInFrames={dur}>
        <DeshExamQuiz
          {...qq}
          tOptionsList={tOptionsList}
          tAnswer={tAnswer}
          tExplain={tExplain}
        />
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start}
        volume={0.5}
      />,
    );
    // one pop per option, at its reveal frame (clip start - 4f)
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(seg4(`Q${n}-opt${k}`).start) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start)}
        volume={0.7}
      />,
    );
  });

  // Result outro (replaces SceneOutro): exactly RESULT_SEQ_FRAMES (240f =
  // 8s normally) starting at f(RESULT.start); the 15f tail hold is the
  // extra frames in TOTAL_V4_FRAMES after the sequence ends.
  seqs.push(
    <Sequence
      key="result"
      from={f(result4.start)}
      durationInFrames={RESULT_SEQ_FRAMES}
    >
      <DeshExamResult />
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wResult"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(result4.start)}
      volume={0.5}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const TOTAL_V4 = TOTAL_V4_FRAMES;

// v5 (2026-11-20): user-ordered changes.
//  CHANGE 1 — brand logo: public/assets/brand-logo.png (user's icon) now
//  replaces the generic "DE" monogram in DeshExamQuiz (top-bar slot),
//  DeshExamLaunch (header slot) and DeshExamResult (header slot). See
//  those files for placement notes. No layout positions changed.
//  CHANGE 2 — smooth transitions: a 15-frame cross-dissolve at every scene
//  boundary (launch->Q1 f240, Q1->Q2 f775, Q2->Q3 f1400, Q3->result
//  f2033). Each incoming scene's Sequence starts 15f EARLY and fades in
//  0->1 over those 15f while the outgoing scene fades out 1->0 over its
//  last 15f — a real overlap blend, no black gap, no inserted frames, so
//  TOTAL_V5 == TOTAL_V4 (2297f) and the voice file is untouched.
//  Because a scene now starts 15f early, its sequence-local clock runs
//  15f ahead of the voice: quiz reveal props are all shifted +15
//  (tOptionsList/tAnswer/tExplain) so reveal = clip start - 4f still
//  holds in GLOBAL frames. Whoosh SFX move to the transition start
//  (boundary - 15f). Frame-driven only: opacity via interpolate on
//  useCurrentFrame — no CSS transitions/keyframes/setTimeout (LESSONS.md
//  rule 4).
const TRANS = 15;

const FadeWrap: React.FC<{
  fadeIn: number;
  fadeOut: number;
  duration: number;
  children: React.ReactNode;
}> = ({fadeIn, fadeOut, duration, children}) => {
  const frame = useCurrentFrame();
  const opIn =
    fadeIn > 0
      ? interpolate(frame, [0, fadeIn], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opOut =
    fadeOut > 0
      ? interpolate(frame, [duration - fadeOut, duration], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  return (
    <div style={{opacity: Math.min(opIn, opOut), width: "100%", height: "100%"}}>
      {children}
    </div>
  );
};

export const DeshExamSampleV5: React.FC = () => {
  const seg5 = (name: string) =>
    segmentsV4.segments.find((s) => s.name === name)!;
  const result5 = seg5("RESULT");
  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-v4.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.12} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.5}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={INTRO_FRAMES}>
      <FadeWrap fadeIn={0} fadeOut={TRANS} duration={INTRO_FRAMES}>
        <DeshExamLaunch />
      </FadeWrap>
    </Sequence>,
  ];

  QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = seg5(`Q${n}-quest`);
    const ans = seg5(`Q${n}-ans`);
    const expl = seg5(`Q${n}-expl`);
    const start = f(quest.start);
    const nextStart =
      n < QUESTIONS.length ? seg5(`Q${n + 1}-quest`).start : result5.start;
    const dur = f(nextStart) - f(quest.start);
    // +TRANS: scene local clock runs TRANS frames ahead of the voice.
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(seg5(`Q${n}-opt${k}`).start - quest.start) - 4 + TRANS,
    );
    const tAnswer = f(ans.start - quest.start) - 4 + TRANS;
    const tExplain = f(expl.start - quest.start) - 4 + TRANS;
    seqs.push(
      <Sequence
        key={`q${n}`}
        from={start - TRANS}
        durationInFrames={dur + TRANS}
      >
        <FadeWrap fadeIn={TRANS} fadeOut={TRANS} duration={dur + TRANS}>
          <DeshExamQuiz
            {...qq}
            tOptionsList={tOptionsList}
            tAnswer={tAnswer}
            tExplain={tExplain}
          />
        </FadeWrap>
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start - TRANS}
        volume={0.5}
      />,
    );
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(seg5(`Q${n}-opt${k}`).start) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start)}
        volume={0.7}
      />,
    );
  });

  // Result outro: starts TRANS early, fades in over the overlap; no fade
  // out (it is the end of the video). Ends exactly at TOTAL_V4.
  seqs.push(
    <Sequence
      key="result"
      from={f(result5.start) - TRANS}
      durationInFrames={RESULT_SEQ_FRAMES + TRANS}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={0}
        duration={RESULT_SEQ_FRAMES + TRANS}
      >
        <DeshExamResult />
      </FadeWrap>
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wResult"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(result5.start) - TRANS}
      volume={0.5}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const TOTAL_V5 = TOTAL_V4_FRAMES;

// v6 (2026-11-20): ONE user-ordered change — side panels load ONCE, only
// data updates.
//  WHAT IS PERSISTENT: a single DeshExamFrame (top bar + left panel + right
//  panel + bottom bar) rendered ONCE as one Sequence from Q1 start (f240,
//  starting 15f early at f225 for the launch cross-dissolve) to the end of
//  Q3 (f2033). It animates in once only and then stays completely static
//  across questions — Top Scorers / Live Chat / clock / Subscribe /
//  Presenter never re-mount or re-animate. Its live motion is frozen
//  (liveMotion off): clock hands fixed at 8:15, LIVE dot / SUBSCRIBE /
//  current palette cell at a constant value, promo ticker static — so the
//  panels are pixel-identical across questions except the data updates.
//  WHAT UPDATES PER QUESTION (data only, driven by the global frame, never
//  by re-mounting): palette current-number highlight 1 -> 2 -> 3 (with the
//  answered-state green dot on completed questions), progress 1/10 ->
//  2/10 -> 3/10, and the centre card. questionNo is derived inside the
//  frame as 1 + (#question boundaries passed), boundaries f775/f1400.
//  TIMER CHANGE: the countdown now runs CONTINUOUSLY across all three
//  questions from 10:00 — one global clock starting at Q1 start (f240):
//  timerSecs = 600 - floor((globalFrame - 240) / 30). It NO LONGER resets
//  to 10:00 at each question (that was the v1-v5 per-scene behaviour).
//  At the Q1->Q2 boundary (f775) it reads ~09:42-09:43 on both sides.
//  CENTRE CARD ONLY per question: DeshExamCentreCard (badge, pills,
//  question card, options, answer, explanation) keeps the v5 15-frame
//  cross-dissolve — incoming centre starts 15f early, reveal props shifted
//  +15 so reveal = clip start - 4f still holds in global frames. The
//  centre re-animates per question (springs are sequence-local); the frame
//  does not. The frame fades out over its last 15f (f2018-2032) as the
//  result fades in, exactly like v5's Q3 fade-out.
//  Everything else is v5 unchanged: launch intro (240f), result outro,
//  voiceover-v4.wav (MAI_01, NOT re-recorded), segments-v4.json boundaries,
//  SFX (whoosh at transition starts, pop per option, ding at answer),
//  TOTAL_V6 == TOTAL_V5 == 2297f.
const FRAME_SEQ_START = f(segmentsV4.segments.find((s) => s.name === "Q1-quest")!.start) - TRANS;
const FRAME_SEQ_END = f(segmentsV4.segments.find((s) => s.name === "RESULT")!.start);

export const DeshExamSampleV6: React.FC = () => {
  const seg6 = (name: string) =>
    segmentsV4.segments.find((s) => s.name === name)!;
  const result6 = seg6("RESULT");
  const q1Start = f(seg6("Q1-quest").start);
  const q0 = QUESTIONS[0];
  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-v4.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.12} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.5}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={INTRO_FRAMES}>
      <FadeWrap fadeIn={0} fadeOut={TRANS} duration={INTRO_FRAMES}>
        <DeshExamLaunch />
      </FadeWrap>
    </Sequence>,
    // Persistent frame: ONE sequence for the whole quiz block.
    <Sequence
      key="frame"
      from={FRAME_SEQ_START}
      durationInFrames={FRAME_SEQ_END - FRAME_SEQ_START}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={TRANS}
        duration={FRAME_SEQ_END - FRAME_SEQ_START}
      >
        <DeshExamFrame
          examTitle={q0.examTitle}
          chapter={q0.chapter}
          totalQuestions={q0.totalQuestions}
          startSeconds={q0.startSeconds}
          promoText={q0.promoText}
          globalClock={{
            frameOffset: FRAME_SEQ_START,
            q1Start,
            boundaries: [
              f(seg6("Q2-quest").start),
              f(seg6("Q3-quest").start),
            ],
          }}
        />
      </FadeWrap>
    </Sequence>,
  ];

  QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = seg6(`Q${n}-quest`);
    const ans = seg6(`Q${n}-ans`);
    const expl = seg6(`Q${n}-expl`);
    const start = f(quest.start);
    const nextStart =
      n < QUESTIONS.length ? seg6(`Q${n + 1}-quest`).start : result6.start;
    const dur = f(nextStart) - f(quest.start);
    // +TRANS: centre local clock runs TRANS frames ahead of the voice.
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(seg6(`Q${n}-opt${k}`).start - quest.start) - 4 + TRANS,
    );
    const tAnswer = f(ans.start - quest.start) - 4 + TRANS;
    const tExplain = f(expl.start - quest.start) - 4 + TRANS;
    seqs.push(
      <Sequence
        key={`q${n}-centre`}
        from={start - TRANS}
        durationInFrames={dur + TRANS}
      >
        <FadeWrap fadeIn={TRANS} fadeOut={TRANS} duration={dur + TRANS}>
          <DeshExamCentreCard
            {...qq}
            tOptionsList={tOptionsList}
            tAnswer={tAnswer}
            tExplain={tExplain}
          />
        </FadeWrap>
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start - TRANS}
        volume={0.5}
      />,
    );
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(seg6(`Q${n}-opt${k}`).start) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start)}
        volume={0.7}
      />,
    );
  });

  // Result outro: starts TRANS early, fades in over the overlap; no fade
  // out (it is the end of the video). Ends exactly at TOTAL_V4.
  seqs.push(
    <Sequence
      key="result"
      from={f(result6.start) - TRANS}
      durationInFrames={RESULT_SEQ_FRAMES + TRANS}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={0}
        duration={RESULT_SEQ_FRAMES + TRANS}
      >
        <DeshExamResult />
      </FadeWrap>
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wResult"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(result6.start) - TRANS}
      volume={0.5}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const TOTAL_V6 = TOTAL_V4_FRAMES;

// v7 (2026-11-20): ONE user-ordered change on top of v6 — the persistent
// frame comes ALIVE again, without re-mounting.
//  CHANGE 1 — CLOCK KEEPS RUNNING: the frame's wall clock is derived from
//  the global elapsed time (quiz starts 8:15 PM at Q1 start, f240):
//  elapsedSecs = (globalFrame - 240)/30; hands from totalMinutes =
//  15 + elapsedSecs/60 (hourDeg/minDeg/secDeg as in DeshExamQuiz.tsx);
//  digital time computed h:MM AM/PM from 20:15 + elapsed. It advances in
//  real time and never jumps/resets at f775/f1400. (Minute resolution, so
//  it reads 08:15 through the 59.8s quiz and would tick to 08:16 at f2040,
//  just past the frame's f2033 end — the moving hands are the visible proof
//  of the running clock inside the quiz block.)
//  CHANGE 2 — LIVE CHAT KEEPS COMING: the static 4-line list is replaced by
//  a scrolling feed of 14 TEMPLATE FILLER entries (first 4 = v6 verbatim,
//  arrivals 0.5/2/3.5/5s, then one every 5s to 55s). Fixed 52px slots in
//  the same box(24,356,196,210); scroll offset = 52 * sum of 12-frame
//  interpolates per arrival (k>=4); each entry fades/slides in on its own
//  spring. Old lines scroll up and out; the window shows the latest ~4.
//  These are template filler, NOT real viewer comments (see build-log.md).
//  TICKER RESTORED: the frame is rendered with liveMotion={true}, so the
//  bottom-bar promo ticker scrolls again and the LIVE dot / SUBSCRIBE /
//  current palette cell pulse (v5 behaviour) — the clock still uses the
//  new global-elapsed derivation, not the old local-frame second hand.
//  Frame still loads ONCE (single Sequence f225-f2033, no re-mount);
//  Top Scorers stay static. Everything else is v6 unchanged: launch
//  intro, result outro, v5 15-frame cross-dissolves, voiceover-v4.wav
//  (MAI_01, NOT re-recorded), segments-v4.json boundaries, per-option
//  reveal = clip start - 4f, continuous countdown timer, TOTAL_V7 == 2297f.
export const DeshExamSampleV7: React.FC = () => {
  const seg7 = (name: string) =>
    segmentsV4.segments.find((s) => s.name === name)!;
  const result7 = seg7("RESULT");
  const q1Start = f(seg7("Q1-quest").start);
  const q0 = QUESTIONS[0];
  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-v4.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.12} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.5}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={INTRO_FRAMES}>
      <FadeWrap fadeIn={0} fadeOut={TRANS} duration={INTRO_FRAMES}>
        <DeshExamLaunch />
      </FadeWrap>
    </Sequence>,
    // Persistent frame: ONE sequence for the whole quiz block, live motion
    // restored (ticker scrolls, LIVE dot / SUBSCRIBE / palette pulse).
    <Sequence
      key="frame"
      from={FRAME_SEQ_START}
      durationInFrames={FRAME_SEQ_END - FRAME_SEQ_START}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={TRANS}
        duration={FRAME_SEQ_END - FRAME_SEQ_START}
      >
        <DeshExamFrame
          examTitle={q0.examTitle}
          chapter={q0.chapter}
          totalQuestions={q0.totalQuestions}
          startSeconds={q0.startSeconds}
          promoText={q0.promoText}
          liveMotion
          globalClock={{
            frameOffset: FRAME_SEQ_START,
            q1Start,
            boundaries: [
              f(seg7("Q2-quest").start),
              f(seg7("Q3-quest").start),
            ],
          }}
        />
      </FadeWrap>
    </Sequence>,
  ];

  QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = seg7(`Q${n}-quest`);
    const ans = seg7(`Q${n}-ans`);
    const expl = seg7(`Q${n}-expl`);
    const start = f(quest.start);
    const nextStart =
      n < QUESTIONS.length ? seg7(`Q${n + 1}-quest`).start : result7.start;
    const dur = f(nextStart) - f(quest.start);
    // +TRANS: centre local clock runs TRANS frames ahead of the voice.
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(seg7(`Q${n}-opt${k}`).start - quest.start) - 4 + TRANS,
    );
    const tAnswer = f(ans.start - quest.start) - 4 + TRANS;
    const tExplain = f(expl.start - quest.start) - 4 + TRANS;
    seqs.push(
      <Sequence
        key={`q${n}-centre`}
        from={start - TRANS}
        durationInFrames={dur + TRANS}
      >
        <FadeWrap fadeIn={TRANS} fadeOut={TRANS} duration={dur + TRANS}>
          <DeshExamCentreCard
            {...qq}
            tOptionsList={tOptionsList}
            tAnswer={tAnswer}
            tExplain={tExplain}
          />
        </FadeWrap>
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start - TRANS}
        volume={0.5}
      />,
    );
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(seg7(`Q${n}-opt${k}`).start) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start)}
        volume={0.7}
      />,
    );
  });

  // Result outro: starts TRANS early, fades in over the overlap; no fade
  // out (it is the end of the video). Ends exactly at TOTAL_V4.
  seqs.push(
    <Sequence
      key="result"
      from={f(result7.start) - TRANS}
      durationInFrames={RESULT_SEQ_FRAMES + TRANS}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={0}
        duration={RESULT_SEQ_FRAMES + TRANS}
      >
        <DeshExamResult />
      </FadeWrap>
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wResult"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(result7.start) - TRANS}
      volume={0.5}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const TOTAL_V7 = TOTAL_V4_FRAMES;

// GK DEMO (2026-11-20): Class 2 GK Mock Test, first 5 of 30 user-supplied
// questions, voice = Gemini 2.5 Pro Preview TTS Charon (male) takes split
// by silence (audio/voiceover-gk.wav, segments in src/segments-gk.json).
// Mirrors V7 exactly: launch intro 240f, persistent DeshExamFrame with
// liveMotion + globalClock (boundaries Q2..Q5), per-question
// DeshExamCentreCard with 15f cross-dissolves, DeshExamResult outro.
// Data comes from src/data-gk.ts (NOT data.ts — the old skin-quiz data
// stays for the v1-v7 compositions). totalQuestions 30: palette renders
// 6x5 = 30 cells (last row ends y=370, legend at y=548 — fits, no shrink).
// Intro voice is padded so Q1-quest starts at exactly 8.00s (launch = 240f).
import {QUESTIONS as GK_QUESTIONS} from "./data-gk";
import segmentsGK from "./segments-gk.json";

const GK_RESULT_SEG = segmentsGK.segments.find((s) => s.name === "RESULT")!;
const GK_RESULT_DUR = GK_RESULT_SEG.end - GK_RESULT_SEG.start;
const GK_RESULT_SEQ_FRAMES =
  GK_RESULT_DUR <= 8.0 ? 240 : Math.ceil(GK_RESULT_DUR * FPS) + 15;
const TOTAL_GK_FRAMES =
  f(GK_RESULT_SEG.start) +
  GK_RESULT_SEQ_FRAMES +
  (GK_RESULT_DUR <= 8.0 ? 15 : 0);
const GK_FRAME_SEQ_START =
  f(segmentsGK.segments.find((s) => s.name === "Q1-quest")!.start) - TRANS;
const GK_FRAME_SEQ_END = f(GK_RESULT_SEG.start);

export const DeshExamSampleGK: React.FC = () => {
  const segG = (name: string) =>
    segmentsGK.segments.find((s) => s.name === name)!;
  const resultG = segG("RESULT");
  const q1Start = f(segG("Q1-quest").start);
  const q0 = GK_QUESTIONS[0];
  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-gk.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.15} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.8}
    />,
  ];
  // GK launch: runs to the real Q1-quest start (292f, not 240f) — the
  // Charon intro line is 9.09s, longer than the 240f launch visual. The
  // scene is extended to match the voice (never speed/clip the voice);
  // the launch component holds its final state past 240f (clamped
  // interpolates, sin pulse keeps going).
  const launchFrames = f(segG("Q1-quest").start);
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={launchFrames}>
      <FadeWrap fadeIn={0} fadeOut={TRANS} duration={launchFrames}>
        <DeshExamLaunch />
      </FadeWrap>
    </Sequence>,
    <Sequence
      key="frame"
      from={GK_FRAME_SEQ_START}
      durationInFrames={GK_FRAME_SEQ_END - GK_FRAME_SEQ_START}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={TRANS}
        duration={GK_FRAME_SEQ_END - GK_FRAME_SEQ_START}
      >
        <DeshExamFrame
          examTitle={q0.examTitle}
          chapter={q0.chapter}
          totalQuestions={q0.totalQuestions}
          startSeconds={q0.startSeconds}
          promoText={q0.promoText}
          liveMotion
          globalClock={{
            frameOffset: GK_FRAME_SEQ_START,
            q1Start,
            boundaries: [2, 3, 4, 5].map((n) =>
              f(segG(`Q${n}-quest`).start),
            ),
          }}
        />
      </FadeWrap>
    </Sequence>,
  ];

  GK_QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const quest = segG(`Q${n}-quest`);
    const ans = segG(`Q${n}-ans`);
    const expl = segG(`Q${n}-expl`);
    const start = f(quest.start);
    const nextStart =
      n < GK_QUESTIONS.length
        ? segG(`Q${n + 1}-quest`).start
        : resultG.start;
    const dur = f(nextStart) - f(quest.start);
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(segG(`Q${n}-opt${k}`).start - quest.start) - 4 + TRANS,
    );
    const tAnswer = f(ans.start - quest.start) - 4 + TRANS;
    const tExplain = f(expl.start - quest.start) - 4 + TRANS;
    seqs.push(
      <Sequence
        key={`q${n}-centre`}
        from={start - TRANS}
        durationInFrames={dur + TRANS}
      >
        <FadeWrap fadeIn={TRANS} fadeOut={TRANS} duration={dur + TRANS}>
          <DeshExamCentreCard
            {...qq}
            tOptionsList={tOptionsList}
            tAnswer={tAnswer}
            tExplain={tExplain}
          />
        </FadeWrap>
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start - TRANS}
        volume={0.8}
      />,
    );
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(segG(`Q${n}-opt${k}`).start) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ans.start)}
        volume={0.7}
      />,
    );
  });

  seqs.push(
    <Sequence
      key="result"
      from={f(resultG.start) - TRANS}
      durationInFrames={GK_RESULT_SEQ_FRAMES + TRANS}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={0}
        duration={GK_RESULT_SEQ_FRAMES + TRANS}
      >
        <DeshExamResult />
      </FadeWrap>
    </Sequence>,
  );
  audios.push(
    <Audio
      key={`wResult`}
      src={staticFile("audio/whoosh.mp3")}
      startFrom={f(resultG.start) - TRANS}
      volume={0.8}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

export const TOTAL_GK = TOTAL_GK_FRAMES;

// GK 30Q FULL (2026-11-20): the full Class 2 GK Mock Test — all 30
// user-supplied questions, voice = Gemini 2.5 Pro Preview TTS Charon
// (male) takes split by silence (audio/voiceover-gk-30q.wav, segments in
// src/segments-gk-30q.json). Mirrors DeshExamSampleGK exactly: launch
// intro running to the real Q1-quest start, ONE persistent DeshExamFrame
// with liveMotion + globalClock (boundaries Q2..Q30), per-question
// DeshExamCentreCard with 15f cross-dissolves, DeshExamResult outro.
// Data from src/data-gk-30q.ts (same COMMON + QuizProps shape as
// src/data-gk.ts; Q3 correctIndex 1 = ময়ূর, per the demo's Q3 fix).
// Mix = GK demo levels: BGM 0.15, whoosh 0.8. NO avatar — the presenter
// slot stays the empty template placeholder, exactly as in the demo.
// TOTAL: Math.round(total_duration * 30) from the segments file — the
// voice worker must set total_duration to cover the RESULT voice + the
// 0.5s tail (cross-check: f(RESULT.start) + RESULT_SEQ_FRAMES + tail
// == TOTAL_GK30Q). While segments-gk-30q.json is still the placeholder
// (total_duration 0), TOTAL_GK30Q falls back to the placeholder constant
// below and every segment lookup falls back to placeholder spacing, so
// the composition still lists and typechecks — it must NOT be rendered
// until the real segments file lands.
import {QUESTIONS as GK30Q_QUESTIONS} from "./data-gk-30q";
import segmentsGK30Q from "./segments-gk-30q.json";

// PLACEHOLDER TOTAL — exact line to fill/replace: when the real
// segments-gk-30q.json lands (total_duration > 0), TOTAL_GK30Q below
// auto-computes from it and this constant is ignored; delete this line
// then. 16200f = 540s @30fps (build-log estimate for the 30Q video is
// ~537s) — PLACEHOLDER, NOT a real duration.
const TOTAL_GK30Q_PLACEHOLDER = 16200;

const GK30Q_READY = segmentsGK30Q.total_duration > 0;
export const TOTAL_GK30Q = GK30Q_READY
  ? Math.round(segmentsGK30Q.total_duration * FPS)
  : TOTAL_GK30Q_PLACEHOLDER;

// Segment lookup with placeholder fallbacks (see header comment). With
// the real segments file every lookup hits and the numbers are identical
// to the DeshExamSampleGK formulas; the fallbacks only keep the module
// evaluable while the voice worker's file is pending.
const segG30 = (name: string) =>
  segmentsGK30Q.segments.find((s) => s.name === name);

export const DeshExamSampleGK30Q: React.FC = () => {
  const resultG30 = segG30("RESULT");
  // Result starts at its real segment start; placeholder fallback puts it
  // 255f (240f result + 15f tail) before the end of the composition.
  const resultStart = resultG30
    ? f(resultG30.start)
    : TOTAL_GK30Q - 255;
  const resultDur = resultG30 ? resultG30.end - resultG30.start : 0;
  const resultSeqFrames =
    resultDur <= 8.0 ? 240 : Math.ceil(resultDur * FPS) + 15;
  // Q1-quest start = launch length (GK demo: 292f, not 240f — the Charon
  // intro line runs past the 240f launch visual; never clip the voice).
  // Placeholder fallback: 8.0s (the 240f launch visual).
  const q1StartSec = segG30("Q1-quest")?.start ?? 8.0;
  const q1Start = f(q1StartSec);
  const launchFrames = q1Start;
  const frameStart = q1Start - TRANS;
  const frameEnd = Math.max(resultStart, frameStart + 30);
  const q0 = GK30Q_QUESTIONS[0];

  // Per-question segment starts in seconds, with placeholder fallbacks
  // (17s/question spacing) used ONLY while the real segments file is
  // pending. With real data these resolve to the measured clip starts.
  const questStartSec = (n: number) =>
    segG30(`Q${n}-quest`)?.start ?? q1StartSec + (n - 1) * 17;
  const optStartSec = (n: number, k: number) =>
    segG30(`Q${n}-opt${k}`)?.start ?? questStartSec(n) + 3 + (k - 1) * 1.3;
  const ansStartSec = (n: number) =>
    segG30(`Q${n}-ans`)?.start ?? questStartSec(n) + 9;
  const explStartSec = (n: number) =>
    segG30(`Q${n}-expl`)?.start ?? questStartSec(n) + 12;
  const nextStartSec = (n: number) =>
    n < GK30Q_QUESTIONS.length
      ? segG30(`Q${n + 1}-quest`)?.start ?? questStartSec(n) + 17
      : resultStart / FPS;

  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-gk-30q.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.15} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.8}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={launchFrames}>
      <FadeWrap fadeIn={0} fadeOut={TRANS} duration={launchFrames}>
        <DeshExamLaunch />
      </FadeWrap>
    </Sequence>,
    // Persistent frame: ONE sequence for the whole quiz block, live motion
    // (ticker scrolls, LIVE dot / SUBSCRIBE / palette pulse, running clock,
    // rising chat feed) — v7 behaviour, boundaries extended Q2..Q30.
    <Sequence
      key="frame"
      from={frameStart}
      durationInFrames={frameEnd - frameStart}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={TRANS}
        duration={frameEnd - frameStart}
      >
        <DeshExamFrame
          examTitle={q0.examTitle}
          chapter={q0.chapter}
          totalQuestions={q0.totalQuestions}
          startSeconds={q0.startSeconds}
          promoText={q0.promoText}
          liveMotion
          globalClock={{
            frameOffset: frameStart,
            q1Start,
            boundaries: Array.from({length: 29}, (_, i) =>
              f(questStartSec(i + 2)),
            ),
          }}
        />
      </FadeWrap>
    </Sequence>,
  ];

  GK30Q_QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const qStart = questStartSec(n);
    const start = f(qStart);
    const dur = Math.max(30, f(nextStartSec(n)) - f(qStart));
    // +TRANS: centre local clock runs TRANS frames ahead of the voice, so
    // reveal = clip start - 4f still holds in GLOBAL frames.
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(optStartSec(n, k) - qStart) - 4 + TRANS,
    );
    const tAnswer = f(ansStartSec(n) - qStart) - 4 + TRANS;
    const tExplain = f(explStartSec(n) - qStart) - 4 + TRANS;
    seqs.push(
      <Sequence
        key={`q${n}-centre`}
        from={start - TRANS}
        durationInFrames={dur + TRANS}
      >
        <FadeWrap fadeIn={TRANS} fadeOut={TRANS} duration={dur + TRANS}>
          <DeshExamCentreCard
            {...qq}
            tOptionsList={tOptionsList}
            tAnswer={tAnswer}
            tExplain={tExplain}
          />
        </FadeWrap>
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start - TRANS}
        volume={0.8}
      />,
    );
    // one pop per option, at its reveal frame (clip start - 4f)
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(optStartSec(n, k)) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ansStartSec(n))}
        volume={0.7}
      />,
    );
  });

  // Result outro: starts TRANS early, fades in over the overlap; no fade
  // out (it is the end of the video).
  seqs.push(
    <Sequence
      key="result"
      from={resultStart - TRANS}
      durationInFrames={resultSeqFrames + TRANS}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={0}
        duration={resultSeqFrames + TRANS}
      >
        <DeshExamResult />
      </FadeWrap>
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wResult"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={resultStart - TRANS}
      volume={0.8}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};

// GYAANCHAKSHU 50Q FULL (2026-11-30): Class 10 Bengali "জ্ঞানচক্ষু"
// (Aashapurna Devi) mock test — all 50 user-supplied questions in
// shuffled video order, voice = user-recorded takes
// (audio/voiceover-gyaan-50q.wav, segments in
// src/segments-gyaanchakshu-50q.json). Mirrors DeshExamSampleGK30Q
// exactly: launch intro running to the real Q1-quest start, ONE
// persistent DeshExamFrame with liveMotion + globalClock (boundaries
// Q2..Q50), per-question DeshExamCentreCard with 15f cross-dissolves,
// DeshExamResult outro. Data from src/data-gyaanchakshu-50q.ts (same
// COMMON + QuizProps shape as src/data-gk-30q.ts; startSeconds 3000 =
// 50-min countdown; totalQuestions 50). Mix = GK30Q levels: BGM 0.15,
// whoosh 0.8. NO avatar — the presenter slot stays the empty template
// placeholder, exactly as in the GK videos.
// TOTAL: Math.round(total_duration * 30) from the segments file — the
// voice worker must set total_duration to cover the RESULT voice + the
// 0.5s tail (cross-check: f(RESULT.start) + RESULT_SEQ_FRAMES + tail
// == TOTAL_GYAAN50Q). While segments-gyaanchakshu-50q.json is still the
// placeholder (total_duration 0), TOTAL_GYAAN50Q falls back to the
// placeholder constant below and every segment lookup falls back to
// placeholder spacing, so the composition still lists and typechecks —
// it must NOT be rendered until the real segments file lands.
// RESULT SCORES: DeshExamResult.tsx resultData is currently placeholder
// ZEROS (correct/wrong/skipped/total 0, rank "—") — the old template
// defaults (40/10/1/51, Top 10) were removed and must never ship as a
// real score. The coordinator MUST fill in the real numbers for this
// video before rendering; rendering with the zeros would show "0 / 0"
// and 0% accuracy on screen.
import {QUESTIONS as GYAAN50Q_QUESTIONS} from "./data-gyaanchakshu-50q";
import segmentsGyaan50Q from "./segments-gyaanchakshu-50q.json";

// PLACEHOLDER TOTAL — exact line to fill/replace: when the real
// segments-gyaanchakshu-50q.json lands (total_duration > 0),
// TOTAL_GYAAN50Q below auto-computes from it and this constant is
// ignored; delete this line then. 25200f = 840s @30fps (~14 min
// estimate for the 50Q video) — PLACEHOLDER, NOT a real duration.
const TOTAL_GYAAN50Q_PLACEHOLDER = 25200;

const GYAAN50Q_READY = segmentsGyaan50Q.total_duration > 0;
export const TOTAL_GYAAN50Q = GYAAN50Q_READY
  ? Math.round(segmentsGyaan50Q.total_duration * FPS)
  : TOTAL_GYAAN50Q_PLACEHOLDER;

// Segment lookup with placeholder fallbacks (see header comment). With
// the real segments file every lookup hits and the numbers are identical
// to the DeshExamSampleGK30Q formulas; the fallbacks only keep the
// module evaluable while the voice worker's file is pending.
// Spacing note: GK30Q uses 17s/question, but 50 questions at 17s do NOT
// fit inside the 25200f placeholder (3s launch + 50×17s + 8s result =
// 861s > 840s — Q50 would land after the result fallback). The
// placeholder spacing here is 16.5s/question instead, so the placeholder
// stays ordered (3 + 50×16.5 + 8 = 836s < 840s). Real segments make
// this moot; delete with the placeholder constant.
const segG50 = (name: string) =>
  (segmentsGyaan50Q.segments as Array<{ name: string; start: number; end: number }>).find((s) => s.name === name);

export const DeshExamSampleGyaanchakshu50Q: React.FC = () => {
  const resultG50 = segG50("RESULT");
  // Result starts at its real segment start; placeholder fallback puts it
  // 255f (240f result + 15f tail) before the end of the composition.
  const resultStart = resultG50
    ? f(resultG50.start)
    : TOTAL_GYAAN50Q - 255;
  const resultDur = resultG50 ? resultG50.end - resultG50.start : 0;
  const resultSeqFrames =
    resultDur <= 8.0 ? 240 : Math.ceil(resultDur * FPS) + 15;
  // Q1-quest start = launch length. The short Gyaanchakshu launch is
  // LAUNCH_FRAMES = 90f (~3s) — NEVER clip the launch voice: the launch
  // sequence runs to the real Q1-quest start, not to a fixed frame.
  // Placeholder fallback: LAUNCH_FRAMES / FPS (3.0s).
  const q1StartSec = segG50("Q1-quest")?.start ?? LAUNCH_FRAMES / FPS;
  const q1Start = f(q1StartSec);
  const launchFrames = q1Start;
  const frameStart = q1Start - TRANS;
  const frameEnd = Math.max(resultStart, frameStart + 30);
  const q0 = GYAAN50Q_QUESTIONS[0];

  // Per-question segment starts in seconds, with placeholder fallbacks
  // (16.5s/question spacing — see spacing note above) used ONLY while
  // the real segments file is pending. With real data these resolve to
  // the measured clip starts.
  const questStartSec = (n: number) =>
    segG50(`Q${n}-quest`)?.start ?? q1StartSec + (n - 1) * 16.5;
  const optStartSec = (n: number, k: number) =>
    segG50(`Q${n}-opt${k}`)?.start ?? questStartSec(n) + 3 + (k - 1) * 1.3;
  const ansStartSec = (n: number) =>
    segG50(`Q${n}-ans`)?.start ?? questStartSec(n) + 9;
  const explStartSec = (n: number) =>
    segG50(`Q${n}-expl`)?.start ?? questStartSec(n) + 12;
  const nextStartSec = (n: number) =>
    n < GYAAN50Q_QUESTIONS.length
      ? segG50(`Q${n + 1}-quest`)?.start ?? questStartSec(n) + 16.5
      : resultStart / FPS;

  const audios: React.ReactNode[] = [
    <Audio key="vo" src={staticFile("audio/voiceover-gyaan-50q.wav")} />,
    <Audio key="bgm" src={staticFile("audio/music.mp3")} volume={0.15} loop />,
    <Audio
      key="wLaunch"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={0}
      volume={0.8}
    />,
  ];
  const seqs: React.ReactNode[] = [
    <Sequence key="launch" from={0} durationInFrames={launchFrames}>
      <FadeWrap fadeIn={0} fadeOut={TRANS} duration={launchFrames}>
        <DeshExamLaunch />
      </FadeWrap>
    </Sequence>,
    // Persistent frame: ONE sequence for the whole quiz block, live motion
    // (ticker scrolls, LIVE dot / SUBSCRIBE / palette pulse, running clock,
    // rising chat feed) — v7 behaviour, boundaries extended Q2..Q50.
    <Sequence
      key="frame"
      from={frameStart}
      durationInFrames={frameEnd - frameStart}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={TRANS}
        duration={frameEnd - frameStart}
      >
        <DeshExamFrame
          examTitle={q0.examTitle}
          chapter={q0.chapter}
          totalQuestions={q0.totalQuestions}
          startSeconds={q0.startSeconds}
          promoText={q0.promoText}
          liveMotion
          globalClock={{
            frameOffset: frameStart,
            q1Start,
            boundaries: Array.from({length: 49}, (_, i) =>
              f(questStartSec(i + 2)),
            ),
          }}
        />
      </FadeWrap>
    </Sequence>,
  ];

  GYAAN50Q_QUESTIONS.forEach((qq, i) => {
    const n = i + 1;
    const qStart = questStartSec(n);
    const start = f(qStart);
    const dur = Math.max(30, f(nextStartSec(n)) - f(qStart));
    // +TRANS: centre local clock runs TRANS frames ahead of the voice, so
    // reveal = clip start - 4f still holds in GLOBAL frames.
    const tOptionsList = [1, 2, 3, 4].map(
      (k) => f(optStartSec(n, k) - qStart) - 4 + TRANS,
    );
    const tAnswer = f(ansStartSec(n) - qStart) - 4 + TRANS;
    const tExplain = f(explStartSec(n) - qStart) - 4 + TRANS;
    seqs.push(
      <Sequence
        key={`q${n}-centre`}
        from={start - TRANS}
        durationInFrames={dur + TRANS}
      >
        <FadeWrap fadeIn={TRANS} fadeOut={TRANS} duration={dur + TRANS}>
          <DeshExamCentreCard
            {...qq}
            tOptionsList={tOptionsList}
            tAnswer={tAnswer}
            tExplain={tExplain}
          />
        </FadeWrap>
      </Sequence>,
    );
    audios.push(
      <Audio
        key={`w${n}`}
        src={staticFile("audio/whoosh.mp3")}
        startFrom={start - TRANS}
        volume={0.8}
      />,
    );
    // one pop per option, at its reveal frame (clip start - 4f)
    [1, 2, 3, 4].forEach((k) => {
      audios.push(
        <Audio
          key={`p${n}-${k}`}
          src={staticFile("audio/pop.mp3")}
          startFrom={f(optStartSec(n, k)) - 4}
          volume={0.6}
        />,
      );
    });
    audios.push(
      <Audio
        key={`d${n}`}
        src={staticFile("audio/ding.mp3")}
        startFrom={f(ansStartSec(n))}
        volume={0.7}
      />,
    );
  });

  // Result outro: starts TRANS early, fades in over the overlap; no fade
  // out (it is the end of the video).
  seqs.push(
    <Sequence
      key="result"
      from={resultStart - TRANS}
      durationInFrames={resultSeqFrames + TRANS}
    >
      <FadeWrap
        fadeIn={TRANS}
        fadeOut={0}
        duration={resultSeqFrames + TRANS}
      >
        <DeshExamResult />
      </FadeWrap>
    </Sequence>,
  );
  audios.push(
    <Audio
      key="wResult"
      src={staticFile("audio/whoosh.mp3")}
      startFrom={resultStart - TRANS}
      volume={0.8}
    />,
  );

  return (
    <AbsoluteFill style={{backgroundColor: "#06122e"}}>
      {audios}
      {seqs}
    </AbsoluteFill>
  );
};
