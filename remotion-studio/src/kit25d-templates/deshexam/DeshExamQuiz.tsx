import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ThreeCharacter} from '../../characters';

// NOTE (sample build 2026-11-20): the template originally loaded Hind Siliguri /
// Poppins via @remotion/google-fonts, but fonts.gstatic.com is blocked by the
// egress proxy in headless Chrome (ERR_SSL_PROTOCOL_ERROR) so the render timed
// out on delayRender font handles. Fallback to system-installed font names:
// Noto Sans Bengali (verified via fc-list) for Bengali, Liberation Sans for
// Latin/numbers. Layout, sizes and branding are unchanged.
const hind = "'Noto Sans Bengali', sans-serif";
const poppins = "'Liberation Sans', 'DejaVu Sans', sans-serif";

// ---------- Props (swap these per question) ----------
export type QuizProps = {
  examTitle: string;
  chapter: string;
  questionNo: number;
  totalQuestions: number;
  question: string;
  options: string[]; // 4 options: ক খ গ ঘ
  correctIndex: number;
  explanation: string;
  startSeconds: number; // timer start
  marks: string;
  negative: string;
  level: string;
  presenterImage?: string; // put file in /public and pass filename, e.g. "presenter.png"
  emblemImage?: string; // optional emblem image in /public
  bookImage?: string; // optional constitution-book image in /public
  promoText?: string; // channel promotion ticker text in the bottom bar
  // Timing overrides (frames, local to this question scene). Defaults are the
  // template's original values (24/150/190). The sample drives these from the
  // real voiceover boundaries so options/answer/explanation land just before
  // the voice reads them; layout and branding are unchanged.
  tOptions?: number;
  tAnswer?: number;
  tExplain?: number;
  // v3 (2026-11-20): per-option reveal frames, local to this question scene.
  // When set, option i enters on tOptionsList[i] instead of the old
  // T_OPTIONS + i*7 stagger — each option appears exactly when the voice
  // starts speaking THAT option (clip start frame minus 4f). Falls back to
  // the old stagger when absent, so v1/v2 renders are unaffected.
  tOptionsList?: number[];
  /** Optional multi-question list: when provided, DeshExamQuiz plays each question sequentially on one persistent frame. */
  questions?: QuizProps[];
};

export const defaultQuiz: QuizProps = {
  examTitle: 'ভারতীয় সংবিধান : গুরুত্বপূর্ণ প্রশ্নমালা',
  chapter: 'অধ্যায় : ভারতীয় সংবিধানের মূল বৈশিষ্ট্য',
  questionNo: 1,
  totalQuestions: 51,
  question: 'ভারতের সংবিধান কবে কার্যকর হয়?',
  options: ['১৫ আগস্ট ১৯৪৭', '২৬ জানুয়ারি ১৯৫০', '২৬ নভেম্বর ১৯৪৯', '২ অক্টোবর ১৯৫০'],
  correctIndex: 1,
  explanation:
    'ভারতীয় সংবিধান ২৬ নভেম্বর ১৯৪৯ তারিখে গৃহীত হয় এবং ২৬ জানুয়ারি ১৯৫০ থেকে কার্যকর হয়।',
  startSeconds: 705,
  marks: '+১ নম্বর',
  negative: '-০.২৫ নেগেটিভ',
  level: 'সহজ',
  promoText: 'আমাদের চ্যানেলে সাবস্ক্রাইব করুন 🔔 নতুন প্রশ্নোত্তর ও মক টেস্টের জন্য দেখতে থাকুন',
};

export const defaultQuiz2: QuizProps = {
  ...defaultQuiz,
  questionNo: 2,
  question: 'ভারতীয় সংবিধানের খসড়া কমিটির সভাপতি কে ছিলেন?',
  options: ['ড. রাজেন্দ্র প্রসাদ', 'জওহরলাল নেহরু', 'ড. বি. আর. আম্বেদকর', 'সর্দার বল্লভভাই প্যাটেল'],
  correctIndex: 2,
  explanation:
    '২৯ আগস্ট ১৯৪৭ গঠিত খসড়া কমিটির সভাপতি ছিলেন ড. বি. আর. আম্বেদকর; তাঁকে ভারতীয় সংবিধানের জনক বলা হয়।',
  level: 'সহজ',
};

export const defaultQuizMulti: QuizProps = {
  ...defaultQuiz,
  questions: [defaultQuiz, defaultQuiz2],
};

// ---------- Helpers ----------
const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = (n: number | string) =>
  String(n).replace(/\d/g, (d) => BN[Number(d)]);
const LETTERS = ['ক', 'খ', 'গ', 'ঘ'];
const pad = (n: number) => String(n).padStart(2, '0');

const C = {
  navy: '#0a1f4d',
  navyDeep: '#06122e',
  navyMid: '#12306f',
  gold: '#f6c026',
  goldSoft: '#fde68a',
  green: '#16a34a',
  greenSoft: '#dcfce7',
  red: '#dc2626',
  ink: '#0b1b3b',
  paper: '#f3f6fb',
};

const useSpring = (delay: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness: 120 } });
};

const box = (x: number, y: number, w: number, h: number): React.CSSProperties => ({
  position: 'absolute',
  left: x,
  top: y,
  width: w,
  height: h,
});

// ---------- Small pieces ----------
const AshokaChakra: React.FC<{ size: number; color?: string }> = ({ size, color = '#7a5c2e' }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <circle r="46" fill="none" stroke={color} strokeWidth="4" />
    <circle r="7" fill={color} />
    {Array.from({ length: 24 }).map((_, i) => (
      <line
        key={i}
        x1="0"
        y1="-9"
        x2="0"
        y2="-44"
        stroke={color}
        strokeWidth="2.2"
        transform={`rotate(${(360 / 24) * i})`}
      />
    ))}
  </svg>
);

const Tricolor: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      position: 'absolute',
      ...style,
    }}
  >
    <div style={{ height: '33%', background: '#ff9933' }} />
    <div style={{ height: '34%', background: '#ffffff' }} />
    <div style={{ height: '33%', background: '#138808' }} />
  </div>
);

// v5 (2026-11-20): the user's real DeshExam brand logo replaces the
// generic "DE" monogram. It sits in the top-bar logo slot (40,8,92,92 on
// the 1672x941 canvas -> ~106px on the 1920x1080 frame) and fades in over
// the first 15 local frames. No other UI sits in that corner, so it never
// overlaps text, timer, palette or buttons.
const BrandLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <Img
      src={staticFile('deshexam/brand-logo.png')}
      style={{ width: 92, height: 92, objectFit: 'contain', opacity: fade }}
    />
  );
};

// ---------- Main ----------
// v6 (2026-11-20): split of the old monolithic DeshExamQuiz.
//  DeshExamFrame (this component) = TOP BAR + LEFT PANEL + RIGHT PANEL +
//  BOTTOM BAR. In v6 it is rendered ONCE as a single Sequence from Q1 start
//  to the end of Q3: it animates in once (entrance springs below) and then
//  stays static. Only DATA updates per question: palette highlight,
//  progress, question counter (all from `questionNo`) and the timer digits
//  (from `timerSecs`). Top Scorers / Live Chat / clock / Subscribe /
//  Presenter never re-animate.
//  `globalClock` (v6 persistent mode): derive questionNo + timerSecs from
//  the GLOBAL frame — questionNo = 1 + (#boundaries passed), timer =
//  startSeconds - (globalFrame - q1Start)/fps, i.e. ONE continuous
//  countdown from 10:00 starting at Q1, never reset per question.
//  Without globalClock (legacy v1-v5 mode) questionNo comes from props and
//  the timer counts down from the sequence-local frame, exactly as before.
//  `liveMotion`: true = v5 behaviour (live clock second hand, pulsing LIVE
//  dot / SUBSCRIBE / current palette cell, scrolling promo ticker). False
//  (v6) = all of those frozen at a constant value so the panels are
//  pixel-identical across questions except the four data-driven updates.
//  v7 (2026-11-20): liveMotion is back ON in the persistent frame, so the
//  ticker scrolls and the LIVE dot / SUBSCRIBE / palette cell pulse again
//  (v5 behaviour) — but the CLOCK no longer uses the old local-frame second
//  hand: it derives a running wall clock from the global elapsed time
//  (quiz starts 8:15 PM at Q1 start; hands + digital from elapsedSecs).
//  The Live Chat is now a scrolling feed of 14 template-filler entries
//  (first 4 = v6 verbatim) arriving over the quiz; see CHAT_ARRIVALS.
export type FrameProps = {
  examTitle: string;
  chapter: string;
  totalQuestions: number;
  startSeconds: number; // timer start (600 = 10:00)
  presenterImage?: string;
  promoText?: string;
  liveMotion?: boolean;
  // Legacy mode: fixed question number for this scene.
  questionNo?: number;
  // v6 persistent mode: derive questionNo + timer from the global frame.
  globalClock?: { frameOffset: number; q1Start: number; boundaries: number[] };
};

export const DeshExamFrame: React.FC<FrameProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const live = p.liveMotion ?? false;
  const globalFrame = p.globalClock ? frame + p.globalClock.frameOffset : frame;
  const questionNo = p.globalClock
    ? 1 + p.globalClock.boundaries.filter((b) => globalFrame >= b).length
    : p.questionNo ?? 1;
  // Timer: v6 = one continuous countdown from Q1 start (global frame);
  // legacy = per-scene countdown from the local frame (unchanged).
  const timerSecs = p.globalClock
    ? Math.max(
      0,
      p.startSeconds - Math.floor((globalFrame - p.globalClock.q1Start) / fps),
    )
    : Math.max(0, p.startSeconds - Math.floor(frame / fps));
  const timer = `${pad(Math.floor(timerSecs / 3600))}:${pad(Math.floor((timerSecs % 3600) / 60))}:${pad(timerSecs % 60)}`;

  // v7 CLOCK — wall clock derived from the GLOBAL frame (persistent mode).
  // Quiz starts at 8:15 PM (20:15) at Q1 start (globalFrame == q1Start):
  // elapsedSecs = (globalFrame - q1Start)/fps, never negative. Hands:
  // totalMinutes = 15 + elapsedSecs/60; hourDeg = (8 + totalMinutes/60)*30;
  // minDeg = totalMinutes*6; secDeg = (elapsedSecs % 60)*6. The second
  // hand uses the GLOBAL elapsed, not the local frame (the frame Sequence
  // starts 15f early at f225, so the local frame is 15f ahead of the quiz).
  // Digital time is computed the same way (h:MM AM/PM) and ticks 08:15 ->
  // 08:16 at elapsed 60s (global f2040, just past the frame's f2033 end),
  // so it reads 08:15 through the quiz but never jumps or resets at the
  // f775/f1400 boundaries. Legacy mode (no globalClock) keeps the old
  // behaviour: second hand from the local frame, fixed 08:15 digital.
  const elapsedSecs = p.globalClock
    ? Math.max(0, (globalFrame - p.globalClock.q1Start) / fps)
    : 0;
  // Quiz-elapsed frames: global in persistent mode, local frame in legacy.
  // Also drives the v7 chat-feed arrivals (below).
  const elapsedFrames = p.globalClock
    ? globalFrame - p.globalClock.q1Start
    : frame;
  const totalMinutes = 15 + elapsedSecs / 60;
  const secLegacy = live ? (frame / fps) % 60 : 0;
  const secDeg = p.globalClock ? (elapsedSecs % 60) * 6 : secLegacy * 6;
  const minDeg = p.globalClock ? totalMinutes * 6 : 15 * 6 + secLegacy * 0.1;
  const hourDeg = p.globalClock
    ? (8 + totalMinutes / 60) * 30
    : 8 * 30 + 15 * 0.5;
  const clockTotalMin = 20 * 60 + 15 + elapsedSecs / 60;
  const clockHour24 = Math.floor(clockTotalMin / 60) % 24;
  const clockMin = Math.floor(clockTotalMin % 60);
  const clockHour12 = clockHour24 % 12 === 0 ? 12 : clockHour24 % 12;
  const clockDigital = p.globalClock
    ? `${pad(clockHour12)}:${pad(clockMin)} ${clockHour24 >= 12 ? 'PM' : 'AM'}`
    : '08:15 PM';

  const intro = useSpring(0, 18);
  // v6: frozen mid-pulse so the LIVE dot, SUBSCRIBE button and current
  // palette cell sit at one constant value instead of oscillating.
  const pulse = live ? 0.5 + 0.5 * Math.sin(frame / 6) : 0.75;

  // v7 LIVE CHAT — scrolling feed of 110 TEMPLATE FILLER entries (not real
  // viewer comments — see build-log.md). First 4 are the v6 lines verbatim.
  // Extended 2026-11-20 for the full 30Q (~540s) video: arrivals every ~5s
  // from 0.5s to 535s; entries 23-110 are template filler only, reusing the
  // existing template names with generic quiz praise/questions.
  // Arrivals in quiz-elapsed seconds (elapsedFrames/fps). The feed slides
  // up one fixed 52px slot over 12 frames per arrival (k>=4), so the
  // window always shows the latest ~4 entries and old lines scroll out.
  const CHAT_ARRIVALS = [0.5, 2, 3.5, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200, 205, 210, 215, 220, 225, 230, 235, 240, 245, 250, 255, 260, 265, 270, 275, 280, 285, 290, 295, 300, 305, 310, 315, 320, 325, 330, 335, 340, 345, 350, 355, 360, 365, 370, 375, 380, 385, 390, 395, 400, 405, 410, 415, 420, 425, 430, 435, 440, 445, 450, 455, 460, 465, 470, 475, 480, 485, 490, 495, 500, 505, 510, 515, 520, 525, 530, 535];
  const chats = [
    { n: 'Sumon Roy', t: 'দারুণ হচ্ছে!' },
    { n: 'Priya Sarkar', t: 'খুব ভালো লাগছে স্যার ❤️' },
    { n: 'Debashis Paul', t: 'Next question please!' },
    { n: 'Mousumi Dutta', t: 'Best platform for exam 🙏' },
    { n: 'Riya Mondal', t: 'Q1 ta easy chilo!' },
    { n: 'Rahul Das', t: 'আমি ১০-এ ১০ পাবো!' },
    { n: 'Akash Roy', t: 'খুব সুন্দর ব্যাখ্যা!' },
    { n: 'Sumon Roy', t: 'আরো quiz চাই!' },
    { n: 'Priya Sarkar', t: 'DeshExam best 🙏' },
    { n: 'Debashis Paul', t: 'আমারও সঠিক হয়েছে!' },
    { n: 'Mousumi Dutta', t: 'Next question!' },
    { n: 'Riya Mondal', t: 'All the best everyone!' },
    { n: 'Rahul Das', t: 'খুব ভালো লাগছে!' },
    { n: 'Akash Roy', t: 'দারুণ প্রশ্ন!' },
    { n: 'Sumon Roy', t: 'আমিও পারছি!' },
    { n: 'Priya Sarkar', t: 'খুব মজা হচ্ছে!' },
    { n: 'Debashis Paul', t: 'GK ta দারুণ!' },
    { n: 'Mousumi Dutta', t: 'সবাই ভালো করছে!' },
    { n: 'Riya Mondal', t: 'আরো প্রশ্ন চাই!' },
    { n: 'Rahul Das', t: 'DeshExam rocks!' },
    { n: 'Akash Roy', t: 'শেষ প্রশ্ন আসছে!' },
    { n: 'Sumon Roy', t: 'সব ঠিক হচ্ছে!' },
    { n: 'Priya Sarkar', t: 'দারুণ প্রশ্ন!' },
    { n: 'Debashis Paul', t: 'আমি এটা পারলাম' },
    { n: 'Mousumi Dutta', t: 'পরের প্রশ্নটা কঠিন হবে?' },
    { n: 'Riya Mondal', t: 'খুব ভালো লাগছে!' },
    { n: 'Rahul Das', t: 'আরো quiz চাই!' },
    { n: 'Akash Roy', t: 'সবাই ভালো করছে!' },
    { n: 'Sumon Roy', t: 'দারুণ ব্যাখ্যা!' },
    { n: 'Priya Sarkar', t: 'আমারও সঠিক হয়েছে!' },
    { n: 'Debashis Paul', t: 'Next question please!' },
    { n: 'Mousumi Dutta', t: 'খুব মজা হচ্ছে!' },
    { n: 'Riya Mondal', t: 'GK টা দারুণ!' },
    { n: 'Rahul Das', t: 'আমিও পারছি!' },
    { n: 'Akash Roy', t: 'Best platform 🙏' },
    { n: 'Sumon Roy', t: 'দারুণ হচ্ছে!' },
    { n: 'Priya Sarkar', t: 'পরের প্রশ্নটা কী?' },
    { n: 'Debashis Paul', t: 'আমি ১০-এ ১০ পাবো!' },
    { n: 'Mousumi Dutta', t: 'খুব সুন্দর!' },
    { n: 'Riya Mondal', t: 'DeshExam best 🙏' },
    { n: 'Rahul Das', t: 'All the best everyone!' },
    { n: 'Akash Roy', t: 'আরো প্রশ্ন চাই!' },
    { n: 'Sumon Roy', t: 'দারুণ প্রশ্ন, স্যার!' },
    { n: 'Priya Sarkar', t: 'আমি এটা জানতাম!' },
    { n: 'Debashis Paul', t: 'খুব ভালো প্রশ্ন!' },
    { n: 'Mousumi Dutta', t: 'Next question!' },
    { n: 'Riya Mondal', t: 'সব ঠিক হচ্ছে!' },
    { n: 'Rahul Das', t: 'আমার উত্তর সঠিক!' },
    { n: 'Akash Roy', t: 'দারুণ লাগছে!' },
    { n: 'Sumon Roy', t: 'আরো কঠিন প্রশ্ন চাই!' },
    { n: 'Priya Sarkar', t: 'খুব সহজ ছিল!' },
    { n: 'Debashis Paul', t: 'আমি শিখছি অনেক কিছু!' },
    { n: 'Mousumi Dutta', t: 'দারুণ প্রশ্ন!' },
    { n: 'Riya Mondal', t: 'আমি এটা পারলাম' },
    { n: 'Rahul Das', t: 'পরের প্রশ্নটা কঠিন হবে?' },
    { n: 'Akash Roy', t: 'খুব ভালো লাগছে!' },
    { n: 'Sumon Roy', t: 'আরো quiz চাই!' },
    { n: 'Priya Sarkar', t: 'সবাই ভালো করছে!' },
    { n: 'Debashis Paul', t: 'দারুণ ব্যাখ্যা!' },
    { n: 'Mousumi Dutta', t: 'আমারও সঠিক হয়েছে!' },
    { n: 'Riya Mondal', t: 'Next question please!' },
    { n: 'Rahul Das', t: 'খুব মজা হচ্ছে!' },
    { n: 'Akash Roy', t: 'GK টা দারুণ!' },
    { n: 'Sumon Roy', t: 'আমিও পারছি!' },
    { n: 'Priya Sarkar', t: 'Best platform 🙏' },
    { n: 'Debashis Paul', t: 'দারুণ হচ্ছে!' },
    { n: 'Mousumi Dutta', t: 'পরের প্রশ্নটা কী?' },
    { n: 'Riya Mondal', t: 'আমি ১০-এ ১০ পাবো!' },
    { n: 'Rahul Das', t: 'খুব সুন্দর!' },
    { n: 'Akash Roy', t: 'DeshExam best 🙏' },
    { n: 'Sumon Roy', t: 'All the best everyone!' },
    { n: 'Priya Sarkar', t: 'আরো প্রশ্ন চাই!' },
    { n: 'Debashis Paul', t: 'দারুণ প্রশ্ন, স্যার!' },
    { n: 'Mousumi Dutta', t: 'আমি এটা জানতাম!' },
    { n: 'Riya Mondal', t: 'খুব ভালো প্রশ্ন!' },
    { n: 'Rahul Das', t: 'Next question!' },
    { n: 'Akash Roy', t: 'সব ঠিক হচ্ছে!' },
    { n: 'Sumon Roy', t: 'আমার উত্তর সঠিক!' },
    { n: 'Priya Sarkar', t: 'দারুণ লাগছে!' },
    { n: 'Debashis Paul', t: 'আরো কঠিন প্রশ্ন চাই!' },
    { n: 'Mousumi Dutta', t: 'খুব সহজ ছিল!' },
    { n: 'Riya Mondal', t: 'আমি শিখছি অনেক কিছু!' },
    { n: 'Rahul Das', t: 'দারুণ প্রশ্ন!' },
    { n: 'Akash Roy', t: 'আমি এটা পারলাম' },
    { n: 'Sumon Roy', t: 'পরের প্রশ্নটা কঠিন হবে?' },
    { n: 'Priya Sarkar', t: 'খুব ভালো লাগছে!' },
    { n: 'Debashis Paul', t: 'আরো quiz চাই!' },
    { n: 'Mousumi Dutta', t: 'সবাই ভালো করছে!' },
    { n: 'Riya Mondal', t: 'দারুণ ব্যাখ্যা!' },
    { n: 'Rahul Das', t: 'আমারও সঠিক হয়েছে!' },
    { n: 'Akash Roy', t: 'Next question please!' },
    { n: 'Sumon Roy', t: 'খুব মজা হচ্ছে!' },
    { n: 'Priya Sarkar', t: 'GK টা দারুণ!' },
    { n: 'Debashis Paul', t: 'আমিও পারছি!' },
    { n: 'Mousumi Dutta', t: 'Best platform 🙏' },
    { n: 'Riya Mondal', t: 'দারুণ হচ্ছে!' },
    { n: 'Rahul Das', t: 'পরের প্রশ্নটা কী?' },
    { n: 'Akash Roy', t: 'আমি ১০-এ ১০ পাবো!' },
    { n: 'Sumon Roy', t: 'খুব সুন্দর!' },
    { n: 'Priya Sarkar', t: 'DeshExam best 🙏' },
    { n: 'Debashis Paul', t: 'All the best everyone!' },
    { n: 'Mousumi Dutta', t: 'আরো প্রশ্ন চাই!' },
    { n: 'Riya Mondal', t: 'দারুণ প্রশ্ন, স্যার!' },
    { n: 'Rahul Das', t: 'আমি এটা জানতাম!' },
    { n: 'Akash Roy', t: 'খুব ভালো প্রশ্ন!' },
    { n: 'Sumon Roy', t: 'Next question!' },
    { n: 'Priya Sarkar', t: 'সব ঠিক হচ্ছে!' },
    { n: 'Debashis Paul', t: 'আমার উত্তর সঠিক!' },
    { n: 'Mousumi Dutta', t: 'দারুণ লাগছে!' },
    { n: 'Riya Mondal', t: 'আরো কঠিন প্রশ্ন চাই!' },
  ];
  const chatScroll =
    52 *
    chats.reduce((sum, _c, k) => {
      if (k < 4) {
        return sum;
      }
      return (
        sum +
        interpolate(
          elapsedFrames,
          [CHAT_ARRIVALS[k] * fps, CHAT_ARRIVALS[k] * fps + 12],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        )
      );
    }, 0);

  const presenterSrc = p.presenterImage ? staticFile(p.presenterImage) : null;

  return (
    <AbsoluteFill style={{ background: '#000', fontFamily: hind }}>
      {/* Everything is authored on a 1672x941 canvas (matches the reference) and scaled to 1920x1080 */}
      <div
        style={{
          width: 1672,
          height: 941,
          transform: 'scale(1.14833)',
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
          background: `radial-gradient(circle at 50% 0%, ${C.navyMid}, ${C.navyDeep} 70%)`,
          opacity: interpolate(intro, [0, 1], [0, 1]),
        }}
      >
        {/* ================= TOP BAR ================= */}
        <div
          style={{
            ...box(0, 0, 1672, 106),
            background: 'linear-gradient(90deg,#071640,#0d2a66 55%,#071640)',
            borderBottom: `3px solid ${C.gold}`,
          }}
        />
        <div style={{ ...box(28, 7, 92, 92) }}>
          <BrandLogo />
        </div>
        <div style={{ ...box(138, 8, 330, 62), color: '#fff', fontFamily: poppins, fontWeight: 700, fontSize: 54, lineHeight: '62px', whiteSpace: 'nowrap' }}>
          Desh<span style={{ color: C.gold }}>Exam</span>
        </div>
        <div style={{ ...box(138, 69, 330, 28), color: '#e2e8f0', fontFamily: poppins, fontWeight: 600, fontSize: 18.5, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
          LEARN • PRACTICE • SUCCEED
        </div>
        <div style={{ ...box(484, 20, 3, 66), background: C.gold }} />
        <div style={{ ...box(504, 10, 830, 52), color: '#fff', fontWeight: 700, fontSize: 40, lineHeight: '52px', textAlign: 'center', whiteSpace: 'nowrap' }}>
          {p.examTitle}
        </div>
        <div style={{ ...box(504, 61, 830, 38), color: '#e2e8f0', fontWeight: 500, fontSize: 26, lineHeight: '36px', textAlign: 'center', whiteSpace: 'nowrap' }}>
          {p.chapter}
        </div>
        {/* Timer */}
        <div
          style={{
            ...box(1352, 12, 310, 88),
            background: `linear-gradient(90deg,#f6c026,#ffd84d)`,
            clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%)',
            borderRadius: '0 0 0 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            paddingLeft: 32,
            boxSizing: 'border-box',
          }}
        >
          <svg width="52" height="52" viewBox="-26 -26 52 52">
            <circle r="23" fill="none" stroke={C.ink} strokeWidth="3.5" />
            <line x1="0" y1="0" x2="0" y2="-14" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="10" y2="4" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.ink, lineHeight: '26px' }}>সময় বাকি</div>
            <div style={{ fontFamily: poppins, fontWeight: 700, fontSize: 44, color: C.ink, lineHeight: '48px', fontVariantNumeric: 'tabular-nums' }}>
              {timer}
            </div>
          </div>
        </div>

        {/* ================= LEFT PANEL ================= */}
        {/* Top scorers */}
        <div style={{ ...box(12, 116, 216, 182), background: 'rgba(10,31,77,.85)', border: '1px solid #2a4a8f', borderRadius: 14 }} />
        <div style={{ ...box(22, 124, 200, 30), color: '#fff', fontFamily: poppins, fontWeight: 700, fontSize: 19, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 26 }}>🏆</span> TOP SCORERS <span style={{ marginLeft: 'auto', color: '#6c8ad6' }}>»</span>
        </div>
        {[
          { n: 'Riya Mondal', s: '98%', c: '#f6c026' },
          { n: 'Rahul Das', s: '96%', c: '#cbd5e1' },
          { n: 'Akash Roy', s: '95%', c: '#f97316' },
        ].map((r, i) => {
          const s = spring({ frame: frame - 14 - i * 6, fps, config: { damping: 15 } });
          return (
            <div
              key={r.n}
              style={{
                ...box(22, 172 + i * 43, 200, 34),
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: '#fff',
                fontFamily: poppins,
                fontWeight: 600,
                fontSize: 18,
                whiteSpace: 'nowrap',
                opacity: s,
                transform: `translateX(${(1 - s) * -30}px)`,
              }}
            >
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: r.c, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                {i + 1}
              </div>
              {r.n}
              <span style={{ marginLeft: 'auto' }}>{r.s}</span>
            </div>
          );
        })}

        {/* Live chat */}
        <div style={{ ...box(12, 312, 216, 258), background: 'rgba(10,31,77,.85)', border: '1px solid #2a4a8f', borderRadius: 14 }} />
        <div style={{ ...box(24, 318, 200, 28), color: '#fff', fontFamily: poppins, fontWeight: 700, fontSize: 21, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: C.red, opacity: 0.5 + pulse * 0.5 }} />
          LIVE CHAT <span style={{ marginLeft: 'auto', color: '#6c8ad6' }}>»</span>
        </div>
        <div style={{ ...box(24, 356, 196, 210), overflow: 'hidden' }}>
          <div style={{ transform: `translateY(${-chatScroll}px)` }}>
            {chats.map((c, k) => {
              const s = spring({
                frame: elapsedFrames - CHAT_ARRIVALS[k] * fps,
                fps,
                config: { damping: 16 },
              });
              return (
                <div
                  key={`${c.n}-${k}`}
                  style={{ height: 52, overflow: 'hidden' }}
                >
                  <div
                    style={{
                      color: '#fff',
                      fontSize: 19,
                      lineHeight: '24px',
                      opacity: s,
                      transform: `translateY(${(1 - s) * 14}px)`,
                    }}
                  >
                    <span style={{ color: '#8fb4ff', fontWeight: 600 }}>{c.n}:</span> {c.t}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clock */}
        <svg style={{ ...box(36, 576, 172, 172) }} viewBox="-100 -100 200 200">
          <circle r="96" fill="#fff8e1" stroke={C.gold} strokeWidth="8" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = ((i + 1) * 30 * Math.PI) / 180;
            return (
              <text key={i} x={Math.sin(a) * 74} y={-Math.cos(a) * 74 + 6} fontSize="24" fontWeight="700" textAnchor="middle" fill={C.ink} fontFamily={poppins}>
                {i + 1}
              </text>
            );
          })}
          <line x1="0" y1="0" x2="0" y2="-42" stroke={C.ink} strokeWidth="6" strokeLinecap="round" transform={`rotate(${hourDeg})`} />
          <line x1="0" y1="0" x2="0" y2="-64" stroke={C.ink} strokeWidth="4" strokeLinecap="round" transform={`rotate(${minDeg})`} />
          <line x1="0" y1="14" x2="0" y2="-70" stroke={C.red} strokeWidth="2" transform={`rotate(${secDeg})`} />
          <circle r="5" fill={C.red} />
        </svg>
        <div style={{ ...box(36, 752, 172, 26), color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 18, textAlign: 'center' }}>
          <span style={{ color: C.gold }}>▣</span> {clockDigital}
        </div>

        {/* Subscribe */}
        <div
          style={{
            ...box(12, 782, 214, 52),
            background: 'linear-gradient(90deg,#ff1a1a,#d90000)',
            border: '2px solid #ff6b6b',
            borderRadius: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            color: '#fff',
            fontFamily: poppins,
            fontWeight: 700,
            fontSize: 23,
            transform: `scale(${1 + pulse * 0.025})`,
          }}
        >
          <span style={{ fontSize: 22 }}>▶</span> SUBSCRIBE <span>🔔</span>
        </div>

        {/* ================= RIGHT PANEL ================= */}
        <div style={{ ...box(1408, 116, 252, 462), background: 'rgba(10,31,77,.85)', border: '1px solid #2a4a8f', borderRadius: 14 }} />
        <div style={{ ...box(1420, 124, 232, 30), color: '#fff', fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: C.gold, fontSize: 26 }}>▦</span> প্রশ্ন প্যালেট
        </div>
        {Array.from({ length: p.totalQuestions }).map((_, i) => {
          const n = i + 1;
          const col = i % 6;
          const row = Math.floor(i / 6);
          const done = n < questionNo;
          const current = n === questionNo;
          const delay = 6 + Math.min(i, 30) * 0.8;
          const s = spring({ frame: frame - delay, fps, config: { damping: 14 } });
          return (
            <div
              key={n}
              style={{
                ...box(1419 + col * 39, 168 + row * 42, 34, 34),
                borderRadius: 7,
                background: done ? C.green : current ? C.gold : '#1d3a80',
                color: current ? C.ink : '#fff',
                fontFamily: poppins,
                fontWeight: 600,
                fontSize: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${s * (current ? 1 + pulse * 0.08 : 1)})`,
                boxShadow: current ? '0 0 14px rgba(246,192,38,.8)' : 'none',
              }}
            >
              {n}
            </div>
          );
        })}
        <div style={{ ...box(1419, 548, 252, 24), display: 'flex', gap: 6, color: '#fff', fontSize: 15, alignItems: 'center', whiteSpace: 'nowrap' }}>
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: C.green }} /> উত্তর হয়েছে
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: C.gold }} /> বর্তমান
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#cbd5e1' }} /> বাকি
        </div>

        {/* Progress */}
        <div style={{ ...box(1408, 588, 252, 68), background: 'rgba(10,31,77,.85)', border: '1px solid #2a4a8f', borderRadius: 14 }} />
        <div style={{ ...box(1420, 592, 232, 32), display: 'flex', alignItems: 'center', gap: 8, color: '#fff', fontWeight: 600, fontSize: 19, whiteSpace: 'nowrap' }}>
          <svg width="20" height="18" viewBox="0 0 26 24" style={{ flexShrink: 0 }}>
            <rect x="0" y="14" width="6" height="10" rx="1.5" fill={C.gold} />
            <rect x="10" y="7" width="6" height="17" rx="1.5" fill={C.gold} />
            <rect x="20" y="0" width="6" height="24" rx="1.5" fill={C.gold} />
          </svg>
          <span>মোট প্রশ্ন : {toBn(p.totalQuestions)}</span>
          <span style={{ marginLeft: 'auto', color: C.gold, fontFamily: poppins, fontWeight: 700, fontSize: 20 }}>
            {questionNo} / {p.totalQuestions}
          </span>
        </div>
        <div style={{ ...box(1420, 630, 230, 14), background: '#27407f', borderRadius: 7, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${interpolate(spring({ frame: frame - 20, fps, config: { damping: 20 } }), [0, 1], [0, (questionNo / p.totalQuestions) * 100])}%`,
              background: C.gold,
              borderRadius: 7,
            }}
          />
        </div>

        {/* Presenter webcam slot */}
        <div style={{ ...box(1408, 665, 252, 177), borderRadius: 14, border: `3px solid ${C.gold}`, overflow: 'hidden', background: 'linear-gradient(160deg,#3b82f6,#1e3a8a)' }}>
          {presenterSrc ? (
            <Img src={presenterSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 35%, #193e8a 0%, #071840 100%)', overflow: 'hidden' }}>
              <ThreeCharacter src="characters/new-presenter.glb" width={248} height={175} framing="bust" />
            </div>
          )}
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div style={{ ...box(0, 855, 1672, 86), background: 'linear-gradient(90deg,#071640,#0d2a66 55%,#071640)', borderTop: '2px solid #2a4a8f' }} />
        <div style={{ ...box(22, 868, 60, 58), fontSize: 50, color: C.gold }}>🎓</div>
        <div style={{ ...box(100, 866, 220, 40), color: '#fff', fontFamily: poppins, fontWeight: 700, fontSize: 28, lineHeight: '40px', whiteSpace: 'nowrap' }}>Desh<span style={{ color: C.gold }}>Exam</span></div>
        <div style={{ ...box(100, 904, 220, 28), color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 19, whiteSpace: 'nowrap' }}>Mock Test Studio</div>
        <div style={{ ...box(277, 872, 2, 52), background: C.gold }} />
        {/* Channel promo ticker (replaces the old decorative buttons) */}
        <div
          style={{
            ...box(298, 866, 1110, 62),
            overflow: 'hidden',
            border: '2px solid #3b5bb0',
            borderRadius: 14,
            background: 'rgba(15,40,100,.7)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              transform: `translateX(${live ? -((frame * 3) % 1200) : 0}px)`,
            }}
          >
            {[0, 1].map((k) => (
              <span
                key={k}
                style={{
                  display: 'inline-block',
                  width: 1200,
                  flexShrink: 0,
                  paddingLeft: 24,
                  boxSizing: 'border-box',
                  color: '#fff',
                  fontFamily: poppins,
                  fontWeight: 600,
                  fontSize: 26,
                }}
              >
                {p.promoText}
              </span>
            ))}
          </div>
        </div>
        <div style={{ ...box(1410, 872, 2, 52), background: C.gold }} />
        <div style={{ ...box(1420, 872, 250, 52), color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 18, display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 20 }}>🌐</span>deshexam.app
        </div>
      </div>
    </AbsoluteFill>
  );
};

// DeshExamCentreCard (v6): CENTRE PANEL ONLY — question badge, pills,
// question card, options, answer reveal, explanation. Rendered per
// question, so its springs (qIn / answerPop / explainIn) re-animate on every
// question exactly as the old monolithic component did. Timing props
// (tOptionsList / tAnswer / tExplain) are sequence-local, shifted +15 in
// v6 exactly as in v5 so reveal = clip start - 4f still holds globally.
export const DeshExamCentreCard: React.FC<QuizProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (defaults = template originals; overridden from voice boundaries)
  const T_OPTIONS = p.tOptions ?? 24; // options start entering
  const T_ANSWER = p.tAnswer ?? 150; // correct answer revealed
  const T_EXPLAIN = p.tExplain ?? 190; // explanation slides in

  const intro = useSpring(0, 18);
  const qIn = useSpring(8, 16);
  const answerPop = useSpring(T_ANSWER, 9);
  const explainIn = useSpring(T_EXPLAIN, 18);

  return (
    <AbsoluteFill style={{ background: 'transparent', fontFamily: hind }}>
      {/* Centre card only, on the same 1672x941 canvas geometry as the frame,
          so it overlays pixel-exact. Transparent background: the persistent
          frame behind it stays visible during the cross-dissolve. */}
      <div
        style={{
          width: 1672,
          height: 941,
          transform: 'scale(1.14833)',
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
          background: 'transparent',
          opacity: interpolate(intro, [0, 1], [0, 1]),
        }}
      >
        {/* ================= CENTER PANEL ================= */}
        <div style={{ ...box(237, 108, 1163, 735), background: C.paper, borderRadius: 18, boxShadow: '0 0 30px rgba(0,0,0,.35)' }} />

        {/* Question badge */}
        <div
          style={{
            ...box(258, 124, 382, 68),
            background: 'linear-gradient(90deg,#0a2a78,#1546b8)',
            clipPath: 'polygon(0 0, 88% 0, 100% 100%, 0 100%)',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 22,
            gap: 18,
            color: '#fff',
            fontWeight: 700,
            fontSize: 44,
            transform: `translateX(${(1 - qIn) * -60}px)`,
            opacity: qIn,
          }}
        >
          <div style={{ width: 46, height: 46, background: '#fff', borderRadius: 10, color: C.navy, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>☰</div>
          <span>
            প্রশ্ন <span style={{ color: C.gold }}>{toBn(p.questionNo)} / {toBn(p.totalQuestions)}</span>
          </span>
        </div>

        {/* Pills */}
        {[
          { x: 715, w: 185, t: `★ ${p.marks}`, bg: 'linear-gradient(#22c55e,#15803d)', icon: null as React.ReactNode },
          { x: 910, w: 285, t: `▬ ${p.negative}`, bg: 'linear-gradient(#ef4444,#b91c1c)', icon: null as React.ReactNode },
          {
            x: 1205, w: 155, t: `${p.level}`, bg: 'linear-gradient(#64748b,#475569)', icon: (
              <svg width="24" height="22" viewBox="0 0 26 24" style={{ marginRight: 8, flexShrink: 0 }}>
                <rect x="0" y="14" width="6" height="10" rx="1.5" fill="#fff" />
                <rect x="10" y="7" width="6" height="17" rx="1.5" fill="#fff" />
                <rect x="20" y="0" width="6" height="24" rx="1.5" fill="#fff" />
              </svg>
            )
          },
        ].map((pl, i) => {
          const s = spring({ frame: frame - 10 - i * 5, fps, config: { damping: 13 } });
          return (
            <div
              key={pl.x}
              style={{
                ...box(pl.x, 131, pl.w, 54),
                background: pl.bg,
                borderRadius: 27,
                color: '#fff',
                fontWeight: 700,
                fontSize: 26,
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${s})`,
              }}
            >
              {pl.icon}
              {pl.t}
            </div>
          );
        })}

        {/* Question card */}
        <div
          style={{
            ...box(248, 208, 1142, 190),
            background: 'linear-gradient(90deg,#fff3e0 0%,#ffffff 25%,#ffffff 70%,#e8f5e9 100%)',
            borderRadius: 18,
            boxShadow: '0 6px 16px rgba(0,0,0,.14)',
            overflow: 'hidden',
            opacity: qIn,
            transform: `translateY(${(1 - qIn) * 30}px)`,
          }}
        >
          {/* emblem */}
          <div style={{ position: 'absolute', left: 28, top: 20, width: 80, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {p.emblemImage ? (
              <Img src={staticFile(p.emblemImage)} style={{ width: 90, height: 150, objectFit: 'contain' }} />
            ) : (
              <AshokaChakra size={86} />
            )}
          </div>
          {/* flag swoosh + building silhouette (stand-ins) */}
          <Tricolor style={{ left: 0, bottom: 0, width: 130, height: 34, opacity: 0.55, transform: 'skewY(-8deg)' }} />
          <div style={{ position: 'absolute', right: 0, bottom: 0, width: 260, height: 80, background: 'linear-gradient(180deg,rgba(180,160,130,.0),rgba(170,150,120,.55))', borderRadius: '120px 0 0 0' }} />
          {/* FIX (stills review 2026-11-20): question was 60px — a 3-line
              question (Q3, 62 chars) needs 3 x ~65px = ~196px but the card's
              text zone is only 170px, so line 1 was clipped by the card's
              overflow:hidden and the divider/diamond struck through line 3.
              46px fits 3 lines (3 x ~50px = ~151px) with margin, and Q1/Q2
              stay 1-2 lines. Default line-height kept (Noto Sans Bengali
              normal ~1.09); an explicit 1.25+ would overflow again. */}
          <div
            style={{
              position: 'absolute',
              left: 138,
              right: 64,
              top: 10,
              bottom: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: p.question.length > 55 ? 40 : 48,
              lineHeight: 1.32,
              color: C.ink,
              textAlign: 'center',
            }}
          >
            {p.question}
          </div>
          {/* divider with diamond — moved down 10px (160->170 / 152->162) so
              it clears a 3-line question's last line */}
          <div style={{ position: 'absolute', left: 150, right: 160, top: 170, height: 2, background: 'linear-gradient(90deg,transparent,#e8b923,transparent)' }} />
          <div style={{ position: 'absolute', left: '50%', top: 162, width: 18, height: 18, background: C.gold, transform: 'translateX(-50%) rotate(45deg)' }} />
        </div>

        {/* Options */}
        {p.options.map((opt, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = col === 0 ? 260 : 838;
          const y = row === 0 ? 410 : 517;
          const tOpt =
            p.tOptionsList && p.tOptionsList[i] !== undefined
              ? p.tOptionsList[i]
              : T_OPTIONS + i * 7;
          const s = spring({ frame: frame - tOpt, fps, config: { damping: 15 } });
          const isCorrect = i === p.correctIndex && frame >= T_ANSWER;
          const dim = frame >= T_ANSWER && i !== p.correctIndex;
          return (
            <div
              key={i}
              style={{
                ...box(x, y, col === 0 ? 557 : 539, 94),
                background: isCorrect ? C.greenSoft : '#fff',
                border: isCorrect ? `3px solid ${C.green}` : '2px solid #e5e7eb',
                borderRadius: 18,
                boxShadow: isCorrect
                  ? '0 0 24px rgba(22,163,74,.45)'
                  : '0 4px 10px rgba(0,0,0,.1)',
                display: 'flex',
                alignItems: 'center',
                boxSizing: 'border-box',
                paddingLeft: 30,
                // FIX (stills review 2026-11-20): reserve the check badge's
                // zone (badge left edge is 78px from the card's right edge)
                // so long option text never runs under it — in Q3 the badge
                // covered the final "ষি" of "ঘষাঘষি". 86px leaves an 8px gap.
                paddingRight: 86,
                gap: 24,
                opacity: s * (dim ? 0.55 : 1),
                transform: `translateY(${(1 - s) * 40}px) scale(${isCorrect ? 1 + 0.03 * Math.sin(Math.min(1, (frame - T_ANSWER) / 12) * Math.PI) : 1})`,
              }}
            >
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: C.navy, color: '#fff', fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {LETTERS[i]}
              </div>
              <div style={{ fontWeight: 700, fontSize: opt.length > 26 ? 28 : 34, lineHeight: 1.32, color: C.ink }}>{opt}</div>
              {isCorrect && (
                <div
                  style={{
                    position: 'absolute',
                    right: 20,
                    top: 18,
                    width: 58,
                    height: 58,
                    borderRadius: '50%',
                    background: C.green,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${answerPop})`,
                  }}
                >
                  <svg width="34" height="34" viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}

        {/* Explanation */}
        <div
          style={{
            ...box(260, 632, 1118, 173),
            background: 'linear-gradient(90deg,#fff7d6,#fff3c4)',
            border: '2px solid #f6c026',
            borderRadius: 16,
            overflow: 'hidden',
            opacity: explainIn,
            transform: `translateY(${(1 - explainIn) * 50}px)`,
          }}
        >
          <div style={{ position: 'absolute', left: 0, top: 0, height: 46, padding: '0 34px 0 30px', background: C.gold, borderRadius: '0 0 28px 0', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 34, color: C.ink }}>
            <span style={{ fontSize: 28 }}>💡</span> ব্যাখ্যা
          </div>
          <div
            style={{
              position: 'absolute',
              left: 30,
              top: 62,
              width: 825,
              fontWeight: 600,
              fontSize: p.explanation.length > 100 ? 28 : 32,
              lineHeight: 1.42,
              color: C.ink,
            }}
          >
            {p.explanation}
          </div>
          {/* book */}
          <div style={{ position: 'absolute', right: 18, top: 6, width: 220, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {p.bookImage ? (
              <Img src={staticFile(p.bookImage)} style={{ width: 220, height: 160, objectFit: 'contain' }} />
            ) : (
              <div style={{ width: 130, height: 168, transform: 'rotate(-8deg) translateY(10px)', background: 'linear-gradient(135deg,#3b2a1a,#1b120a)', border: '3px solid #a37a00', borderRadius: 6, color: C.gold, fontFamily: 'serif', fontWeight: 700, fontSize: 15, textAlign: 'center', paddingTop: 44, boxSizing: 'border-box', boxShadow: '0 8px 16px rgba(0,0,0,.4)' }}>
                CONSTITUTION
                <br />
                of
                <br />
                INDIA
              </div>
            )}
          </div>
        </div>

      </div>
    </AbsoluteFill>
  );
};

// Legacy wrapper (v1-v5): the old DeshExamQuiz, now composed from the two
// pieces. Frame runs with liveMotion + the per-scene timer, centre card
// with the question's own timings — pixel-identical to the pre-split
// component (verified: V5 still f560 before/after the split).
const FRAMES_PER_QUESTION = 450;

export const DeshExamQuiz: React.FC<QuizProps> = (p) => {
  const list = p.questions && p.questions.length > 0 ? p.questions : [p];
  if (list.length === 1) {
    return (
      <AbsoluteFill style={{ background: '#000', fontFamily: hind }}>
        <DeshExamFrame
          examTitle={p.examTitle}
          chapter={p.chapter}
          totalQuestions={p.totalQuestions}
          startSeconds={p.startSeconds}
          presenterImage={p.presenterImage}
          promoText={p.promoText}
          questionNo={p.questionNo}
          liveMotion
        />
        <DeshExamCentreCard {...p} />
      </AbsoluteFill>
    );
  }

  const boundaries = list.slice(1).map((_, idx) => (idx + 1) * FRAMES_PER_QUESTION);
  return (
    <AbsoluteFill style={{ background: '#000', fontFamily: hind }}>
      <DeshExamFrame
        examTitle={p.examTitle}
        chapter={p.chapter}
        totalQuestions={p.totalQuestions}
        startSeconds={p.startSeconds}
        presenterImage={p.presenterImage}
        promoText={p.promoText}
        globalClock={{ frameOffset: 0, q1Start: 0, boundaries }}
        liveMotion
      />
      {list.map((q, idx) => (
        <Sequence key={q.questionNo} from={idx * FRAMES_PER_QUESTION} durationInFrames={FRAMES_PER_QUESTION}>
          <DeshExamCentreCard {...q} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
