# Take 7 — segmentation notes (for the Whisper verification worker)

File: `audio/ai-studio-take7.wav` (header patched byte_rate 96000 -> 48000; PCM untouched).
Segments: `src/segments-take7.json` — 35 segments, Q31–Q35, boundaries = silencedetect
(-35 dB, d=0.3) speech-chunk edges; segment start = first chunk start, end = last chunk end.

## Method / evidence
- Q31–Q33 map cleanly onto the GK template: quest = "প্রশ্ন N:" chunk + text chunk;
  opt = letter chunk (~0.28–0.44 s) + text chunk; ans = "সঠিক উত্তর" (~0.70 s) +
  letter (~0.30–0.38 s) + text chunk. All speech rates 5.1–8.6 syll/s.
- Q35 fits the SAME template perfectly with boundaries at 85.078 (quest),
  91.520 / 94.288 / 96.908 / 99.353 (opts, letter chunks 0.278/0.335/0.391/0.397 s),
  101.986 (ans: opener 0.665 s + letter 0.312 s + text 1.349 s), 105.694 (expl).
  Longest gap in the tail (0.795 s, 101.191–101.986) sits exactly at opt4→ans,
  as in Q31–Q33 (0.805 / 0.767 / 0.703 s). All Q35 rates 5.1–6.9 syll/s.
- Q34: quest 66.279–69.682, opt1 70.259–72.774, opt2 73.237–75.894,
  opt3 76.366–78.696, ans 79.431–84.597 (opener 0.684 s + letter 0.257 s +
  text 3.368 s = textbook ans pattern; text "মেসো আগাগোড়াই..." 19 syll at 5.6/s).

## ⚠️ TWO LINES ARE MISSING FROM THE AUDIO (TTS skip) — expect Whisper to return nothing
- **Q34-opt4 "ঘ, তার নিজের লেখাই ছাপা হয়েছে"** — placeholder 78.696–79.431.
  This span is pure digital silence (50 ms RMS min −73.8 dB, 78.70–79.40).
  No chunk exists for it between opt3 end (78.696) and ans start (79.431).
- **Q34-expl "তপন দেখল, মেসো আগাগোড়াই কারেকশান করে গল্পটি নতুন করে লিখেছেন।"**
  — placeholder 84.597–85.078. Also pure silence (min −73.6 dB, 84.65–85.05).
  No chunk exists between ans end (84.597) and Q35-quest start (85.078).
- Why this reading and not another split: any assignment that keeps all 35 lines
  spoken forces impossible rates somewhere (Q35-quest at ~19 syll/s, Q35-opt2 at
  ~15 syll/s, Q34-opt4 at ~2.6 syll/s, or a 3-line merge at ~11.5 syll/s), while
  the missing-lines reading makes every present line fit the template at
  5–8 syll/s. Q34 speech totals 13.73 s vs ~21 s expected for 122 syllables —
  short by ~7 s, i.e. exactly opt4 (~1.9 s) + expl (~4.5 s). Likely cause: the
  long phrase "মেসো আগাগোড়াই কারেকশান করে নতুন করে লিখেছেন" repeats 3×
  (opt1, ans, expl) and the model lost its place.
- **Action needed (not mine): re-generate Q34-opt4 + Q34-expl** (or re-generate
  Take 7) — do NOT stretch/mislabel neighbouring audio to cover them.
- Minor note (not missing): Q34-opt1 text is fast (~7.9 syll/s on the −50 dB span)
  but present; verify by ear/Whisper, don't move its boundary.

## Gaps
- No silence gap >3 s anywhere (longest 0.805 s, 13.434–14.239). No trailing
  speech after 110.211; file starts with speech at 0.0.

## Scratch
- `src/verify-take7/silencedetect-35db-full.log` (−35 dB d=0.3, 67 silences)
- `src/verify-take7/silencedetect-50db.log` (−50 dB d=0.1), `silencedetect-40db.log`
  (−40 dB d=0.05 micro-pauses; inconclusive, TTS words run together)
