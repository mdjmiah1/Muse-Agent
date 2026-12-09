import {DUR, EASE, prog} from './easing';

/**
 * Secondary "alive" motion for held objects (leaves sway, cards breathe).
 * Keep amp ≤ 1: the viewer should feel it, not watch it.
 */
export const idle = (frame: number, seed = 0, amp = 1, periodFrames = 96) => {
  const t = ((frame + seed * 37) / periodFrames) * Math.PI * 2;
  return {
    rot: Math.sin(t * 0.8 + seed) * 1.6 * amp,
    scale: 1 + Math.sin(t) * 0.006 * amp,
    y: Math.sin(t) * 4 * amp,
  };
};

/** Standard entrance style: rise 24 px + 4% scale + fade. */
export const enterStyle = (frame: number, start: number, length = DUR.enter) => {
  const p = prog(frame, start, length, EASE.out);
  return {opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.96 + 0.04 * p})`};
};

/** Standard exit style: fade + slight drop. */
export const exitStyle = (frame: number, start: number, length = DUR.exit) => {
  const p = prog(frame, start, length, EASE.in);
  return {opacity: 1 - p, transform: `translateY(${p * 12}px)`};
};

/** Stagger helper: start frame of item i. */
export const stagger = (start: number, i: number, gap = 5) => start + i * gap;
