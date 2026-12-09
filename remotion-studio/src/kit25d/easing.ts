import {Easing, interpolate, spring} from 'remotion';

/**
 * MUSE 2.5D motion language. Use these presets instead of ad-hoc numbers so
 * every video shares one consistent "feel".
 */
export const EASE = {
  /** Entrances: fast start, long soft landing. */
  out: Easing.bezier(0.16, 1, 0.3, 1),
  /** Camera moves and large repositioning: symmetric, no snap. */
  camera: Easing.bezier(0.65, 0, 0.35, 1),
  /** Exits: slow start, quick finish. */
  in: Easing.bezier(0.7, 0, 0.84, 0),
  /** Gentle UI/label motion. */
  soft: Easing.bezier(0.33, 1, 0.68, 1),
  linear: Easing.linear,
};

/** Durations in frames at 30 fps. Scale with fps via `dur()`. */
export const DUR = {
  micro: 8,
  emphasis: 12,
  exit: 12,
  enter: 18,
  label: 20,
  sceneTransition: 24,
  camera: 45,
  cameraLong: 75,
};

export const dur = (frames30: number, fps: number) => Math.round((frames30 * fps) / 30);

/** 0→1 progress between `start` and `start + length`, clamped and eased. */
export const prog = (frame: number, start: number, length: number, easing: (t: number) => number = EASE.out) =>
  interpolate(frame, [start, start + Math.max(1, length)], [0, 1], {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** In-hold-out envelope: 0→1 from `start`, 1→0 ending at `end`. */
export const window01 = (frame: number, start: number, end: number, fadeIn = DUR.enter, fadeOut = DUR.exit) =>
  Math.min(prog(frame, start, fadeIn), 1 - prog(frame, end - fadeOut, fadeOut, EASE.in));

/** Controlled-overshoot pop for emphasis (≈4% overshoot, settles in ~20 frames). */
export const pop = (frame: number, start: number, fps: number) =>
  spring({frame: frame - start, fps, config: {damping: 14, mass: 0.8, stiffness: 160}});

/**
 * Crash-proof wrapper around Remotion's `interpolate`.
 * - Automatically flips descending `inputRange` arrays (e.g. `[0, -1000, -2000]`)
 *   instead of throwing "inputRange must be strictly monotonically increasing".
 * - Nudges duplicate adjacent keys by `1e-6` so zero-length holds never throw.
 * - Clamps both ends by default.
 */
export const safeInterpolate = (
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  options?: Parameters<typeof interpolate>[3]
): number => {
  if (inputRange.length < 2 || inputRange.length !== outputRange.length) {
    return outputRange[0] ?? 0;
  }
  const inArr = [...inputRange];
  const outArr = [...outputRange];
  if (inArr[0] > inArr[inArr.length - 1]) {
    inArr.reverse();
    outArr.reverse();
  }
  for (let i = 1; i < inArr.length; i++) {
    if (inArr[i] <= inArr[i - 1]) inArr[i] = inArr[i - 1] + 1e-6;
  }
  return interpolate(input, inArr, outArr, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    ...options,
  });
};
