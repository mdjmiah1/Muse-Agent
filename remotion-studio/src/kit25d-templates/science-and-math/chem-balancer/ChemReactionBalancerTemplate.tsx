/**
 * ChemReactionBalancerTemplate — Remotion composition (1920x1080 @ 30fps)
 *
 * Register it in your Root.tsx:
 *
 *   import { Composition } from "remotion";
 *   import {
 *     ChemReactionBalancerTemplate,
 *     calculateChemReactionMetadata,
 *   } from "./ChemReactionBalancerTemplate";
 *   import { chemReactionBalancerSchema, defaultProps } from "./schema";
 *   import { getTotalDuration } from "./utils";
 *
 *   <Composition
 *     id="ChemReactionBalancerTemplate"
 *     component={ChemReactionBalancerTemplate}
 *     width={1920}
 *     height={1080}
 *     fps={30}
 *     durationInFrames={getTotalDuration(defaultProps.steps)}
 *     schema={chemReactionBalancerSchema}
 *     defaultProps={defaultProps}
 *     calculateMetadata={calculateChemReactionMetadata}
 *   />
 */
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { BalanceMeter } from "./BalanceMeter";
import type { ChemReactionBalancerProps, Molecule, ReactionStep } from "./schema";
import {
  FONTS,
  THEME,
  calculateBalance,
  clamp01,
  estimateEquationFontSize,
  getCoefficient,
  getMaxAtomCount,
  getStepAtFrame,
  getTotalDuration,
  glassCard,
  parseFormula,
  popScale,
  resolveElements,
  springAt,
  toBengaliDigits,
  useChemFonts,
  withAlpha,
} from "./utils";

export {
  chemReactionBalancerSchema,
  defaultProps,
  defaultProps as chemReactionBalancerDefaultProps,
} from "./schema";

/** Makes the composition length follow the sum of `steps[i].durationInFrames`. */
export const calculateChemReactionMetadata: CalculateMetadataFunction<ChemReactionBalancerProps> = ({
  props,
}) => ({
  durationInFrames: getTotalDuration(props.steps),
});

/* ========================================================================== */
/* Layout constants (designed on a 1920x1080 canvas, scaled to fit)           */
/* ========================================================================== */

const CANVAS_W = 1920;
const CANVAS_H = 1080;
const LAYOUT = { padX: 80, padY: 40, gap: 22, header: 104, equation: 280, caption: 168 };
const METER_H =
  CANVAS_H - 2 * LAYOUT.padY - LAYOUT.header - LAYOUT.equation - LAYOUT.caption - 3 * LAYOUT.gap;

/** Frames after a step starts when atoms + seesaws have mostly settled. */
const SETTLE_DELAY = 30;
/** Frames after a step starts when the new coefficient pops in. */
const POP_DELAY = 10;

/* ========================================================================== */
/* Formula with real <sub>/<sup>                                              */
/* ========================================================================== */

const subStyle: React.CSSProperties = {
  fontSize: "0.56em",
  lineHeight: 0,
  verticalAlign: "baseline",
  position: "relative",
  bottom: "-0.3em",
  marginLeft: "0.04em",
};
const supStyle: React.CSSProperties = {
  fontSize: "0.56em",
  lineHeight: 0,
  verticalAlign: "baseline",
  position: "relative",
  bottom: "0.55em",
  marginLeft: "0.04em",
};

/** "Fe_2O_3" -> Fe<sub>2</sub>O<sub>3</sub> */
export const FormulaText: React.FC<{ formula: string }> = ({ formula }) => (
  <>
    {parseFormula(formula).map((seg, i) => {
      if (seg.kind === "sub") {
        return (
          <sub key={i} style={subStyle}>
            {seg.text}
          </sub>
        );
      }
      if (seg.kind === "sup") {
        return (
          <sup key={i} style={supStyle}>
            {seg.text}
          </sup>
        );
      }
      return <span key={i}>{seg.text}</span>;
    })}
  </>
);

/* ========================================================================== */
/* Background                                                                 */
/* ========================================================================== */

const Background: React.FC<{ frame: number; celebrate: number }> = ({ frame, celebrate }) => (
  <AbsoluteFill>
    <AbsoluteFill
      style={{
        background: [
          "radial-gradient(1200px 700px at 12% 0%, rgba(99,102,241,0.22), transparent 60%)",
          "radial-gradient(1000px 700px at 100% 100%, rgba(34,211,238,0.14), transparent 60%)",
          `radial-gradient(900px 600px at 50% 42%, rgba(16,185,129,${0.2 * celebrate}), transparent 65%)`,
        ].join(","),
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(148,163,184,0.2) 1.6px, transparent 1.7px)",
        backgroundSize: "40px 40px",
        backgroundPosition: `${(frame * 0.25) % 40}px ${(frame * 0.12) % 40}px`,
        WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 95%)",
        maskImage: "radial-gradient(ellipse at center, black 35%, transparent 95%)",
      }}
    />
    <AbsoluteFill
      style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(2,6,23,0.55) 100%)" }}
    />
  </AbsoluteFill>
);

/* ========================================================================== */
/* Status pill (top-right)                                                    */
/* ========================================================================== */

const StatusPill: React.FC<{
  isBalanced: boolean;
  wasBalanced: boolean;
  changed: boolean;
  localFrame: number;
  frame: number;
}> = ({ isBalanced, wasBalanced, changed, localFrame, frame }) => {
  const { fps } = useVideoConfig();

  let shownBalanced = isBalanced;
  let rotX = 0;
  if (changed) {
    // flip: old face rotates edge-on, then the new face springs in
    const flipStart = SETTLE_DELAY - 8;
    if (localFrame < flipStart) {
      shownBalanced = wasBalanced;
    } else if (localFrame < flipStart + 6) {
      shownBalanced = wasBalanced;
      rotX = interpolate(localFrame, [flipStart, flipStart + 6], [0, 90]);
    } else {
      rotX = interpolate(
        springAt(localFrame, fps, flipStart + 6, { damping: 11, stiffness: 170, mass: 0.7 }),
        [0, 1],
        [-90, 0],
      );
    }
  }

  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.2);
  const palette = shownBalanced
    ? { fg: "#6EE7B7", bg: "rgba(16,185,129,0.16)", border: THEME.emerald, dot: THEME.emerald }
    : {
        fg: THEME.amberLight,
        bg: "rgba(245,158,11,0.14)",
        border: THEME.amber,
        dot: "linear-gradient(135deg, #F59E0B, #EF4444)",
      };

  return (
    <div style={{ perspective: 900 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 34px",
          borderRadius: 999,
          background: palette.bg,
          border: `2px solid ${palette.border}`,
          boxShadow: `0 0 ${shownBalanced ? 46 : 22 * pulse}px ${withAlpha(palette.border, shownBalanced ? 0.55 : 0.35)}`,
          transform: `rotateX(${rotX}deg)`,
          fontFamily: FONTS.bengali,
        }}
      >
        <span
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: palette.dot,
            opacity: shownBalanced ? 1 : pulse,
            boxShadow: `0 0 16px ${withAlpha(palette.border, 0.9)}`,
          }}
        />
        <span style={{ fontSize: 32, fontWeight: 800, color: palette.fg }}>
          {shownBalanced ? "সমতাকৃত" : "অসমতাকৃত"}
        </span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: palette.fg, opacity: 0.8 }}>
          / {shownBalanced ? "BALANCED" : "UNBALANCED"}
        </span>
        {shownBalanced && <span style={{ fontSize: 34, fontWeight: 800, color: palette.fg }}>✓</span>}
      </div>
    </div>
  );
};

/* ========================================================================== */
/* Equation stage                                                             */
/* ========================================================================== */

const CoefficientBadge: React.FC<{
  coeff: number;
  prevCoeff: number;
  changed: boolean;
  focus: number;
  size: number;
  localFrame: number;
  fps: number;
  celebrate: number;
}> = ({ coeff, prevCoeff, changed, focus, size, localFrame, fps, celebrate }) => {
  const t = localFrame - POP_DELAY;
  const shown = changed && t < 0 ? prevCoeff : coeff;
  const isOne = shown === 1;

  const pop = changed ? popScale({ frame: localFrame, fps, delay: POP_DELAY, intensity: 0.55 }) : 1;
  const pulse = 0.5 + 0.5 * Math.sin(localFrame * 0.22);
  const changedGlow =
    changed && t >= 0
      ? interpolate(t, [0, 10, 90], [0, 1, 0.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;
  const glow = Math.max(changedGlow, focus * (0.55 + 0.45 * pulse));

  const glowColor = interpolateColors(celebrate, [0, 1], ["rgb(129,140,248)", "rgb(52,211,153)"]);
  const borderColor = isOne
    ? "rgba(148,163,184,0.35)"
    : interpolateColors(celebrate, [0, 1], ["rgb(165,180,252)", "rgb(110,231,183)"]);

  return (
    <div
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: size * 0.28,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONTS.mono,
        fontWeight: 800,
        fontSize: size * (String(shown).length > 1 ? 0.46 : 0.6),
        color: isOne ? THEME.textDim : "#FFFFFF",
        background: isOne
          ? "rgba(255,255,255,0.04)"
          : "linear-gradient(145deg, rgba(99,102,241,0.65), rgba(34,211,238,0.38))",
        border: `${isOne ? 2 : 3}px ${isOne ? "dashed" : "solid"} ${borderColor}`,
        opacity: isOne ? 0.5 : 1,
        boxShadow:
          glow > 0.01
            ? `0 0 ${12 + 44 * glow}px ${withAlpha(glowColor, 0.2 + 0.6 * glow)}, inset 0 0 ${10 + 14 * glow}px ${withAlpha(
                glowColor,
                0.25 * glow,
              )}`
            : "none",
        transform: `scale(${pop})`,
      }}
    >
      {shown}
    </div>
  );
};

const ReactionArrow: React.FC<{
  width: number;
  height: number;
  frame: number;
  celebrate: number;
  opacity: number;
}> = ({ width, height, frame, celebrate, opacity }) => {
  const c1 = interpolateColors(celebrate, [0, 1], ["#818CF8", "#34D399"]);
  const c2 = interpolateColors(celebrate, [0, 1], ["#22D3EE", "#6EE7B7"]);
  const mid = height / 2;
  const travel = ((frame % 45) / 45) * (width - 28) + 4;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible", opacity }}>
      <defs>
        <linearGradient id="eq-arrow-grad" gradientUnits="userSpaceOnUse" x1={4} y1={mid} x2={width - 6} y2={mid}>
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <line x1={4} y1={mid} x2={width - 16} y2={mid} stroke="url(#eq-arrow-grad)" strokeWidth={8} strokeLinecap="round" />
      <path
        d={`M${width - 34} ${mid - 20} L${width - 6} ${mid} L${width - 34} ${mid + 20}`}
        fill="none"
        stroke="url(#eq-arrow-grad)"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={travel} cy={mid} r={5} fill="#FFFFFF" opacity={0.85} />
    </svg>
  );
};

const GroupLabel: React.FC<{ bn: string; en: string }> = ({ bn, en }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 12, height: 34 }}>
    <span style={{ fontFamily: FONTS.bengali, fontWeight: 700, fontSize: 24, color: THEME.textMuted }}>{bn}</span>
    <span style={{ fontFamily: FONTS.mono, fontSize: 16, letterSpacing: 3, color: THEME.textDim }}>{en}</span>
  </div>
);

const EquationStage: React.FC<{
  reactants: Molecule[];
  products: Molecule[];
  step: ReactionStep;
  prevStep: ReactionStep | null;
  frame: number;
  localFrame: number;
  celebrate: number;
}> = ({ reactants, products, step, prevStep, frame, localFrame, celebrate }) => {
  const { fps } = useVideoConfig();
  const fontSize = useMemo(() => estimateEquationFontSize(reactants, products), [reactants, products]);
  const rowH = Math.round(fontSize * 1.25);
  const badgeSize = Math.round(fontSize * 0.92);

  // spotlight easing between the previous step's focus and this one
  const ease = clamp01(springAt(localFrame, fps, 2, { damping: 22, stiffness: 100 }));
  const anyPrev = Boolean(prevStep?.highlightId);
  const anyCur = Boolean(step.highlightId);
  const pulse = 0.5 + 0.5 * Math.sin(localFrame * 0.22);

  let token = 0;
  const enterOf = (k: number) => springAt(frame, fps, 6 + k * 5, { damping: 15, stiffness: 120 });

  const formulaColor = interpolateColors(celebrate, [0, 1], ["#F8FAFC", "#D1FAE5"]);

  const renderMolecules = (molecules: Molecule[]) =>
    molecules.map((m, i) => {
      const plusEnter = i > 0 ? enterOf(token++) : 1;
      const enter = enterOf(token++);

      const coeff = getCoefficient(step.coefficients, m.id);
      const prevCoeff = prevStep ? getCoefficient(prevStep.coefficients, m.id) : coeff;
      const changed = prevStep !== null && coeff !== prevCoeff;

      const focusPrev = prevStep?.highlightId === m.id ? 1 : 0;
      const focusCur = step.highlightId === m.id ? 1 : 0;
      const focus = focusPrev + (focusCur - focusPrev) * ease;
      const dimPrev = anyPrev && !focusPrev ? 1 : 0;
      const dimCur = anyCur && !focusCur ? 1 : 0;
      const dim = dimPrev + (dimCur - dimPrev) * ease;

      const haloColor = interpolateColors(celebrate, [0, 1], ["rgb(129,140,248)", "rgb(52,211,153)"]);

      return (
        <React.Fragment key={m.id}>
          {i > 0 && (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontWeight: 700,
                fontSize: fontSize * 0.62,
                color: THEME.textMuted,
                opacity: Math.min(1, plusEnter * 1.4) * (1 - 0.55 * Math.max(dim, 0)),
                transform: `translateY(${(1 - plusEnter) * 60}px)`,
              }}
            >
              +
            </div>
          )}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: fontSize * 0.18,
              opacity: Math.min(1, enter * 1.5) * (1 - 0.62 * dim),
              transform: `translateY(${(1 - enter) * 60}px) scale(${1 + 0.05 * focus + 0.012 * focus * pulse})`,
            }}
          >
            {/* spotlight halo */}
            <div
              style={{
                position: "absolute",
                inset: `-${fontSize * 0.3}px -${fontSize * 0.32}px`,
                borderRadius: fontSize * 0.4,
                background: `radial-gradient(closest-side, ${withAlpha(haloColor, 0.38)}, transparent)`,
                opacity: focus,
                pointerEvents: "none",
              }}
            />
            <CoefficientBadge
              coeff={coeff}
              prevCoeff={prevCoeff}
              changed={changed}
              focus={focus}
              size={badgeSize}
              localFrame={localFrame}
              fps={fps}
              celebrate={celebrate}
            />
            <div
              style={{
                fontFamily: FONTS.mono,
                fontWeight: 700,
                fontSize,
                letterSpacing: "-0.02em",
                color: formulaColor,
                textShadow: `0 0 ${30 * celebrate}px rgba(52,211,153,${0.5 * celebrate})`,
                whiteSpace: "nowrap",
              }}
            >
              <FormulaText formula={m.formula} />
            </div>
          </div>
        </React.Fragment>
      );
    });

  const reactantNodes = renderMolecules(reactants);
  const arrowEnter = enterOf(token++);
  const productNodes = renderMolecules(products);

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: fontSize * 0.36,
    height: rowH,
  };

  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: fontSize * 0.4 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <GroupLabel bn="বিক্রিয়ক" en="REACTANTS" />
        <div style={rowStyle}>{reactantNodes}</div>
      </div>
      <div style={{ height: rowH, display: "flex", alignItems: "center" }}>
        <ReactionArrow
          width={Math.round(fontSize * 1.5)}
          height={Math.round(fontSize * 0.6)}
          frame={frame}
          celebrate={celebrate}
          opacity={Math.min(1, arrowEnter * 1.4) * (anyCur ? 0.6 : 1)}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <GroupLabel bn="বিক্রিয়াজাত পদার্থ" en="PRODUCTS" />
        <div style={rowStyle}>{productNodes}</div>
      </div>
    </div>
  );
};

/* ========================================================================== */
/* Celebration burst                                                          */
/* ========================================================================== */

const BURST_COLORS = ["#34D399", "#6EE7B7", "#FFFFFF", "#22D3EE"];

const CelebrationBurst: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0 || t > 50) return null;
  const p = clamp01(t / 44);
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0, pointerEvents: "none" }}>
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2 + (i % 2) * 0.12;
        const dist = 300 + (i % 4) * 90;
        const size = 9 + (i % 3) * 5;
        const x = Math.cos(a) * dist * e * 1.6;
        const y = Math.sin(a) * dist * e * 0.45;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: i % 3 === 0 ? 2 : "50%",
              background: BURST_COLORS[i % BURST_COLORS.length],
              opacity: 1 - p,
              transform: `rotate(${i * 40 + e * 180}deg) scale(${1 - p * 0.6})`,
              boxShadow: `0 0 14px ${withAlpha(THEME.emeraldLight, 0.7)}`,
            }}
          />
        );
      })}
    </div>
  );
};

/* ========================================================================== */
/* Caption banner                                                             */
/* ========================================================================== */

const captionTextStyle: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  fontFamily: FONTS.bengali,
  fontWeight: 600,
  fontSize: 38,
  lineHeight: 1.5,
  color: THEME.text,
};

const CaptionBanner: React.FC<{
  step: ReactionStep;
  prevStep: ReactionStep | null;
  index: number;
  total: number;
  localFrame: number;
  progress: number;
  celebrate: number;
}> = ({ step, prevStep, index, total, localFrame, progress, celebrate }) => {
  const { fps } = useVideoConfig();
  const delay = index === 0 ? 30 : 2;
  const enter = springAt(localFrame, fps, delay, { damping: 18, stiffness: 120 });
  const enterOpacity = interpolate(localFrame, [delay, delay + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitT = prevStep ? clamp01(localFrame / 9) : 1;
  const accent = interpolateColors(celebrate, [0, 1], ["#818CF8", "#34D399"]);

  return (
    <div
      style={{
        ...glassCard,
        position: "relative",
        height: LAYOUT.caption,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        gap: 36,
        padding: "0 44px",
      }}
    >
      <div
        style={{
          width: 150,
          flexShrink: 0,
          textAlign: "center",
          paddingRight: 36,
          borderRight: "1px solid rgba(255,255,255,0.14)",
          fontFamily: FONTS.bengali,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: THEME.textMuted, letterSpacing: 1 }}>ধাপ</div>
        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, color: accent }}>
          {toBengaliDigits(index + 1)}
          <span style={{ fontSize: 30, color: THEME.textDim }}>/{toBengaliDigits(total)}</span>
        </div>
      </div>

      <div style={{ position: "relative", flex: 1, height: "100%" }}>
        {prevStep && exitT < 1 && (
          <div
            style={{
              ...captionTextStyle,
              opacity: 1 - exitT,
              transform: `translateY(${-26 * exitT}px)`,
            }}
          >
            {prevStep.caption}
          </div>
        )}
        <div
          style={{
            ...captionTextStyle,
            opacity: enterOpacity,
            transform: `translateY(${(1 - enter) * 38}px)`,
          }}
        >
          {step.caption}
        </div>
      </div>

      {/* step progress */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 5,
          width: `${progress * 100}%`,
          background: `linear-gradient(90deg, ${accent}, ${THEME.cyan})`,
        }}
      />
    </div>
  );
};

/* ========================================================================== */
/* Main composition                                                           */
/* ========================================================================== */

export const ChemReactionBalancerTemplate: React.FC<ChemReactionBalancerProps> = ({
  title,
  subtitle,
  reactants,
  products,
  elements,
  steps,
}) => {
  useChemFonts();

  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const { index, step, localFrame, progress } = getStepAtFrame(steps, frame);
  const prevStep = index > 0 ? steps[index - 1] : null;

  const resolvedElements = useMemo(
    () => resolveElements(reactants, products, elements),
    [reactants, products, elements],
  );
  const maxCount = useMemo(
    () => getMaxAtomCount(reactants, products, steps, resolvedElements),
    [reactants, products, steps, resolvedElements],
  );

  const current = calculateBalance(reactants, products, step.coefficients, resolvedElements);
  const previous = prevStep
    ? calculateBalance(reactants, products, prevStep.coefficients, resolvedElements)
    : null;
  const isBalanced = current.isBalanced;
  const wasBalanced = previous?.isBalanced ?? false;
  const statusChanged = index > 0 && isBalanced !== wasBalanced;

  // 0 -> 1 celebratory glow, timed to land once the seesaws have settled
  const celebrateFrom = wasBalanced ? 1 : 0;
  const celebrateTo = isBalanced ? 1 : 0;
  const celebrateEase =
    celebrateFrom === celebrateTo
      ? 1
      : clamp01(springAt(localFrame, fps, SETTLE_DELAY, { damping: 20, stiffness: 90 }));
  const celebrate = celebrateFrom + (celebrateTo - celebrateFrom) * celebrateEase;
  const breathing = celebrate > 0.99 ? 0.85 + 0.15 * Math.sin(frame * 0.12) : 1;
  const glow = celebrate * breathing;

  const burstT = isBalanced && !wasBalanced ? localFrame - SETTLE_DELAY : -1;
  const sweepT = isBalanced && !wasBalanced ? (localFrame - SETTLE_DELAY - 4) / 40 : -1;

  const headerEnter = springAt(frame, fps, 0, { damping: 18, stiffness: 110 });

  // fit the 1920x1080 design into whatever canvas we were given
  const scale = Math.min(width / CANVAS_W, height / CANVAS_H);
  const offsetX = (width - CANVAS_W * scale) / 2;
  const offsetY = (height - CANVAS_H * scale) / 2;

  const eqBorder = interpolateColors(celebrate, [0, 1], ["rgba(255,255,255,0.12)", "rgba(52,211,153,0.95)"]);
  const meterBorder = interpolateColors(celebrate, [0, 1], ["rgba(255,255,255,0.12)", "rgba(52,211,153,0.45)"]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, fontFamily: FONTS.ui, overflow: "hidden" }}>
      <style>{"*{box-sizing:border-box;}"}</style>
      <Background frame={frame} celebrate={glow} />

      <div
        style={{
          position: "absolute",
          left: offsetX,
          top: offsetY,
          width: CANVAS_W,
          height: CANVAS_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          padding: `${LAYOUT.padY}px ${LAYOUT.padX}px`,
          display: "flex",
          flexDirection: "column",
          gap: LAYOUT.gap,
        }}
      >
        {/* ---------------- header ---------------- */}
        <div
          style={{
            height: LAYOUT.header,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: headerEnter,
            transform: `translateY(${(1 - headerEnter) * -50}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                width: 8,
                height: 82,
                borderRadius: 8,
                background: `linear-gradient(180deg, ${THEME.indigo}, ${THEME.cyan})`,
                boxShadow: `0 0 24px ${withAlpha(THEME.indigo, 0.6)}`,
              }}
            />
            <div style={{ fontFamily: FONTS.bengali }}>
              <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.25, color: THEME.text, letterSpacing: -0.5 }}>
                {title}
              </div>
              <div style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.4, color: THEME.textMuted }}>{subtitle}</div>
            </div>
          </div>
          <StatusPill
            isBalanced={isBalanced}
            wasBalanced={wasBalanced}
            changed={statusChanged}
            localFrame={localFrame}
            frame={frame}
          />
        </div>

        {/* ---------------- equation stage ---------------- */}
        <div
          style={{
            ...glassCard,
            position: "relative",
            height: LAYOUT.equation,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `1.5px solid ${eqBorder}`,
            boxShadow: `0 30px 80px rgba(2,6,23,0.55), 0 0 ${90 * glow}px rgba(16,185,129,${0.45 * glow}), inset 0 0 ${
              120 * glow
            }px rgba(16,185,129,${0.1 * glow})`,
          }}
        >
          {/* shine sweep on success */}
          <div
            style={{ position: "absolute", inset: 0, borderRadius: 36, overflow: "hidden", pointerEvents: "none" }}
          >
            {sweepT >= 0 && sweepT <= 1 && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  width: "26%",
                  left: `${interpolate(sweepT, [0, 1], [-30, 110])}%`,
                  background: "linear-gradient(100deg, transparent, rgba(255,255,255,0.2), transparent)",
                  transform: "skewX(-18deg)",
                }}
              />
            )}
          </div>

          <EquationStage
            reactants={reactants}
            products={products}
            step={step}
            prevStep={prevStep}
            frame={frame}
            localFrame={localFrame}
            celebrate={celebrate}
          />
          <CelebrationBurst t={burstT} />
        </div>

        {/* ---------------- live atom balance meter ---------------- */}
        <div
          style={{
            ...glassCard,
            height: METER_H,
            padding: "18px 36px",
            border: `1.5px solid ${meterBorder}`,
          }}
        >
          <BalanceMeter
            reactants={reactants}
            products={products}
            elements={resolvedElements}
            coefficients={step.coefficients}
            prevCoefficients={prevStep ? prevStep.coefficients : null}
            frame={frame}
            localFrame={localFrame}
            maxCount={maxCount}
            height={METER_H - 36}
          />
        </div>

        {/* ---------------- step narration ---------------- */}
        <CaptionBanner
          step={step}
          prevStep={prevStep}
          index={index}
          total={steps.length}
          localFrame={localFrame}
          progress={progress}
          celebrate={celebrate}
        />
      </div>
    </AbsoluteFill>
  );
};

export default ChemReactionBalancerTemplate;
