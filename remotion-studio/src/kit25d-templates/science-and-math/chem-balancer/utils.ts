import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { continueRender, delayRender, Easing, interpolate, spring, staticFile } from "remotion";
import type { ChemElement, Molecule, ReactionStep } from "./schema";

/* ========================================================================== */
/* Theme                                                                      */
/* ========================================================================== */

export const THEME = {
  bg: "#0B1120",
  text: "#F8FAFC",
  textSoft: "#E2E8F0",
  textMuted: "#94A3B8",
  textDim: "#64748B",
  amber: "#F59E0B",
  amberLight: "#FCD34D",
  red: "#F87171",
  emerald: "#10B981",
  emeraldLight: "#34D399",
  indigo: "#818CF8",
  cyan: "#22D3EE",
} as const;

export const FONTS = {
  bengali: '"Tiro Bangla", "Noto Sans Bengali", "Nirmala UI", "Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", "Consolas", "Inter", ui-monospace, monospace',
  ui: '"Inter", "Tiro Bangla", "Noto Sans Bengali", system-ui, sans-serif',
} as const;

/** Shared glassmorphic card style */
export const glassCard: CSSProperties = {
  background: "linear-gradient(145deg, rgba(255,255,255,0.075), rgba(255,255,255,0.03))",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 36,
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  boxShadow: "0 30px 80px rgba(2,6,23,0.55), inset 0 1px 0 rgba(255,255,255,0.10)",
};

/* ========================================================================== */
/* Small math + color helpers                                                 */
/* ========================================================================== */

export const clamp = (v: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, v));

export const clamp01 = (v: number): number => clamp(v, 0, 1);

type RGBA = [number, number, number, number];

/** Parses "#abc", "#aabbcc", "rgb(...)" and "rgba(...)" (what interpolateColors returns). */
export const parseColor = (color: string): RGBA | null => {
  const c = color.trim();
  if (c.startsWith("#")) {
    let h = c.slice(1);
    if (h.length === 3) {
      h = h
        .split("")
        .map((x) => x + x)
        .join("");
    }
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
      1,
    ];
  }
  const m = c.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i,
  );
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
};

/** amount > 0 lightens toward white, amount < 0 darkens toward black (range -1..1). */
export const shade = (color: string, amount: number): string => {
  const rgba = parseColor(color);
  if (!rgba) return color;
  const target = amount >= 0 ? 255 : 0;
  const t = Math.min(1, Math.abs(amount));
  const mix = (v: number) => Math.round(v + (target - v) * t);
  return `rgba(${mix(rgba[0])}, ${mix(rgba[1])}, ${mix(rgba[2])}, ${rgba[3]})`;
};

export const withAlpha = (color: string, alpha: number): string => {
  const rgba = parseColor(color);
  if (!rgba) return color;
  return `rgba(${Math.round(rgba[0])}, ${Math.round(rgba[1])}, ${Math.round(rgba[2])}, ${clamp01(
    rgba[3] * alpha,
  )})`;
};

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export const toBengaliDigits = (value: number | string): string =>
  String(value).replace(/[0-9]/g, (d) => BENGALI_DIGITS[Number(d)]);

/* ========================================================================== */
/* Animation helpers                                                          */
/* ========================================================================== */

type SpringTuning = {
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
};

/** spring() that stays at 0 until `delay` frames have passed. */
export const springAt = (
  frame: number,
  fps: number,
  delay = 0,
  config: SpringTuning = {},
): number => {
  const t = frame - delay;
  if (t <= 0) return 0;
  return spring({ frame: t, fps, config });
};

/**
 * "Pop" multiplier: quickly swells to 1 + intensity, then settles back to 1
 * with a bouncy spring. Returns 1 before `delay`.
 */
export const popScale = ({
  frame,
  fps,
  delay = 0,
  intensity = 0.5,
}: {
  frame: number;
  fps: number;
  delay?: number;
  intensity?: number;
}): number => {
  const t = frame - delay;
  if (t <= 0) return 1;
  const grow = interpolate(t, [0, 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const settle = springAt(frame, fps, delay + 4, { damping: 7, stiffness: 170, mass: 0.6 });
  return 1 + intensity * grow * (1 - settle);
};

/* ========================================================================== */
/* Formula parsing                                                            */
/* ========================================================================== */

export type FormulaSegmentKind = "text" | "sub" | "sup";
export type FormulaSegment = { text: string; kind: FormulaSegmentKind };

/**
 * Splits a formula into text / subscript / superscript segments.
 *   "Fe_2O_3"      -> Fe | ₂ | O | ₃
 *   "Ca(OH)_2"     -> Ca(OH) | ₂
 *   "SO_4^{2-}"    -> SO | ₄ | ²⁻
 *   "C_{12}H_{22}O_{11}" (braces for multi-char groups)
 */
export const parseFormula = (formula: string): FormulaSegment[] => {
  const segments: FormulaSegment[] = [];
  const push = (text: string, kind: FormulaSegmentKind) => {
    if (!text) return;
    const last = segments[segments.length - 1];
    if (last && last.kind === kind) last.text += text;
    else segments.push({ text, kind });
  };

  let i = 0;
  while (i < formula.length) {
    const ch = formula[i];
    if (ch === "_" || ch === "^") {
      const kind: FormulaSegmentKind = ch === "_" ? "sub" : "sup";
      if (formula[i + 1] === "{") {
        const close = formula.indexOf("}", i + 2);
        if (close !== -1) {
          push(formula.slice(i + 2, close), kind);
          i = close + 1;
          continue;
        }
      }
      let j = i + 1;
      const allowed = kind === "sub" ? /[0-9]/ : /[0-9+\-−]/;
      while (j < formula.length && allowed.test(formula[j])) j++;
      push(formula.slice(i + 1, j), kind);
      i = j;
      continue;
    }
    push(ch, "text");
    i++;
  }
  return segments;
};

/** Visual length of a formula in "characters" (subscripts count less). */
export const formulaLength = (formula: string): number =>
  parseFormula(formula).reduce(
    (sum, seg) => sum + seg.text.length * (seg.kind === "text" ? 1 : 0.65),
    0,
  );

/** Picks a font size so the whole equation fits the equation card. */
export const estimateEquationFontSize = (
  reactants: Molecule[],
  products: Molecule[],
  availableWidth = 1640,
  maxSize = 96,
  minSize = 44,
): number => {
  const all = [...reactants, ...products];
  const moleculesEm = all.reduce((sum, m) => sum + 1 + 0.25 + formulaLength(m.formula) * 0.62 + 0.3, 0);
  const plusEm = (Math.max(0, reactants.length - 1) + Math.max(0, products.length - 1)) * 1.1;
  const arrowEm = 2.2;
  return clamp(Math.floor(availableWidth / (moleculesEm + plusEm + arrowEm)), minSize, maxSize);
};

/* ========================================================================== */
/* Atom counting                                                              */
/* ========================================================================== */

export type Coefficients = Record<string, number>;

/** Coefficient of a molecule id in a step; defaults to 1. */
export const getCoefficient = (coefficients: Coefficients, id: string): number => {
  const v = coefficients[id];
  return typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 1;
};

/** Total atoms per element on one side of the equation. */
export const countSideAtoms = (
  molecules: Molecule[],
  coefficients: Coefficients,
): Record<string, number> => {
  const totals: Record<string, number> = {};
  for (const molecule of molecules) {
    const c = getCoefficient(coefficients, molecule.id);
    for (const [symbol, n] of Object.entries(molecule.atoms)) {
      totals[symbol] = (totals[symbol] ?? 0) + n * c;
    }
  }
  return totals;
};

/** LHS and RHS atom totals for the given coefficients. */
export const calculateAtomCounts = (
  reactants: Molecule[],
  products: Molecule[],
  coefficients: Coefficients,
): { lhs: Record<string, number>; rhs: Record<string, number> } => ({
  lhs: countSideAtoms(reactants, coefficients),
  rhs: countSideAtoms(products, coefficients),
});

const FALLBACK_COLORS = ["#A78BFA", "#34D399", "#F472B6", "#FACC15", "#60A5FA", "#FB7185"];

/**
 * Declared elements first (in the order given), then any element symbol that
 * appears in a molecule but was not declared (so a missing entry never breaks a render).
 */
export const resolveElements = (
  reactants: Molecule[],
  products: Molecule[],
  elements: ChemElement[],
): ChemElement[] => {
  const result = [...elements];
  const seen = new Set(elements.map((e) => e.symbol));
  for (const molecule of [...reactants, ...products]) {
    for (const symbol of Object.keys(molecule.atoms)) {
      if (!seen.has(symbol)) {
        seen.add(symbol);
        result.push({
          symbol,
          name: symbol,
          color: FALLBACK_COLORS[(result.length - elements.length) % FALLBACK_COLORS.length],
        });
      }
    }
  }
  return result;
};

/**
 * Seesaw angle in degrees. Negative = left (LHS) end down, positive = right (RHS) end down,
 * 0 when balanced. Magnitude grows with how lopsided the counts are.
 */
export const getTiltAngle = (lhs: number, rhs: number, maxDeg = 20, minDeg = 7): number => {
  const diff = lhs - rhs;
  if (diff === 0) return 0;
  const ratio = Math.abs(diff) / Math.max(lhs, rhs, 1);
  const magnitude = Math.min(maxDeg, minDeg + (maxDeg - minDeg) * ratio);
  return -Math.sign(diff) * magnitude;
};

export type BalanceRow = {
  symbol: string;
  name: string;
  color: string;
  lhs: number;
  rhs: number;
  /** lhs - rhs */
  diff: number;
  balanced: boolean;
  /** seesaw angle in degrees, see getTiltAngle */
  tilt: number;
};

export type BalanceResult = { rows: BalanceRow[]; isBalanced: boolean };

export const calculateBalance = (
  reactants: Molecule[],
  products: Molecule[],
  coefficients: Coefficients,
  elements: ChemElement[],
): BalanceResult => {
  const { lhs, rhs } = calculateAtomCounts(reactants, products, coefficients);
  const rows: BalanceRow[] = elements.map((el) => {
    const l = lhs[el.symbol] ?? 0;
    const r = rhs[el.symbol] ?? 0;
    return {
      symbol: el.symbol,
      name: el.name,
      color: el.color,
      lhs: l,
      rhs: r,
      diff: l - r,
      balanced: l === r,
      tilt: getTiltAngle(l, r),
    };
  });
  return { rows, isBalanced: rows.length > 0 && rows.every((row) => row.balanced) };
};

/** Largest atom count across every step, so meter bars keep one stable scale. */
export const getMaxAtomCount = (
  reactants: Molecule[],
  products: Molecule[],
  steps: ReactionStep[],
  elements: ChemElement[],
): number => {
  let max = 1;
  for (const step of steps) {
    const { rows } = calculateBalance(reactants, products, step.coefficients, elements);
    for (const row of rows) max = Math.max(max, row.lhs, row.rhs);
  }
  return max;
};

/* ========================================================================== */
/* Step timeline                                                              */
/* ========================================================================== */

export type StepLookup = {
  index: number;
  step: ReactionStep;
  /** frames since this step started */
  localFrame: number;
  startFrame: number;
  /** 0..1 progress through this step */
  progress: number;
};

export const getTotalDuration = (steps: ReactionStep[]): number =>
  steps.reduce((sum, s) => sum + s.durationInFrames, 0);

/** Finds the active step from cumulative durations; holds on the last step afterwards. */
export const getStepAtFrame = (steps: ReactionStep[], frame: number): StepLookup => {
  let start = 0;
  for (let i = 0; i < steps.length; i++) {
    const end = start + steps[i].durationInFrames;
    if (frame < end || i === steps.length - 1) {
      const localFrame = Math.max(0, frame - start);
      return {
        index: i,
        step: steps[i],
        localFrame,
        startFrame: start,
        progress: clamp01(localFrame / steps[i].durationInFrames),
      };
    }
    start = end;
  }
  throw new Error("ChemReactionBalancerTemplate: `steps` must contain at least one step.");
};

/* ========================================================================== */
/* Offline + local font loading (MUSE offline-safe)                           */
/* ========================================================================== */

/**
 * Loads the bundled offline Bengali font (`public/fonts/TiroBangla-Regular.ttf`)
 * via Remotion `staticFile` and holds rendering until it is registered.
 * Avoids external Google Fonts requests that stall or fail in offline renders.
 */
export const useChemFonts = (): void => {
  const [handle] = useState(() => delayRender("Loading offline Bengali font (ChemReactionBalancer)"));

  useEffect(() => {
    let active = true;
    const finish = () => {
      if (!active) return;
      active = false;
      continueRender(handle);
    };

    const face = new FontFace("Tiro Bangla", `url(${staticFile("fonts/TiroBangla-Regular.ttf")})`);
    face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        return document.fonts.ready;
      })
      .catch(() => undefined)
      .then(finish);

    return () => {
      finish();
    };
  }, [handle]);
};
