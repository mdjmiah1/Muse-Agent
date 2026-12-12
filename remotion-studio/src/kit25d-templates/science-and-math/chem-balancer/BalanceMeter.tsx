import React from "react";
import { interpolateColors, useVideoConfig } from "remotion";
import type { ChemElement, Molecule } from "./schema";
import type { BalanceRow, Coefficients } from "./utils";
import {
  FONTS,
  THEME,
  calculateBalance,
  clamp01,
  popScale,
  shade,
  springAt,
  withAlpha,
} from "./utils";

/** Width of the center column (element badge + seesaw) — keeps header and rows aligned. */
export const METER_CENTER_WIDTH = 440;
const HEADER_H = 44;
const ROW_GAP = 12;

/** red = badly off, amber = slightly off, emerald = balanced */
const accentFor = (row: BalanceRow): string => {
  if (row.balanced) return THEME.emerald;
  const severity = Math.abs(row.diff) / Math.max(row.lhs, row.rhs, 1);
  return severity >= 0.5 ? THEME.red : THEME.amber;
};

/* ========================================================================== */
/* 2.5D balance seesaw                                                        */
/* ========================================================================== */

export type BalanceSeesawProps = {
  /** degrees; negative = left end down, positive = right end down, 0 = flat */
  angle: number;
  /** element color (tints the pans) */
  color: string;
  /** status color (tints the beam): red / amber / emerald */
  accent: string;
  /** 0..~1.2 scale of the green checkmark */
  check: number;
  height: number;
  /** unique id so SVG gradients don't collide between rows */
  uid: string;
};

export const BalanceSeesaw: React.FC<BalanceSeesawProps> = ({
  angle,
  color,
  accent,
  check,
  height,
  uid,
}) => {
  const W = 240;
  const H = 156;
  const PX = 120; // pivot x
  const PY = 62; // pivot y
  const ARM = 86; // half beam length to the pan hooks
  const gid = (name: string) => `${name}-${uid}`;
  const checkScale = Math.max(0, check);

  // Pans live inside the rotating beam group but counter-rotate so they always hang level.
  const renderPan = (side: -1 | 1) => (
    <g key={side} transform={`translate(${PX + side * ARM} ${PY}) rotate(${-angle})`}>
      <path
        d="M0 0 L-27 33 M0 0 L27 33"
        stroke="rgba(203,213,225,0.75)"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M-33 33 Q0 64 33 33 Z" fill={`url(#${gid("bowl")})`} />
      <ellipse
        cx={0}
        cy={33}
        rx={33}
        ry={8}
        fill={`url(#${gid("panTop")})`}
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={0} cy={0} r={4} fill="#E2E8F0" />
    </g>
  );

  return (
    <svg
      width={(height * W) / H}
      height={height}
      viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: "visible", display: "block" }}
    >
      <defs>
        <linearGradient id={gid("beam")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(accent, 0.55)} />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor={shade(accent, -0.45)} />
        </linearGradient>
        <linearGradient id={gid("bowl")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(color, -0.2)} />
          <stop offset="100%" stopColor={shade(color, -0.65)} />
        </linearGradient>
        <radialGradient id={gid("panTop")} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={shade(color, 0.55)} />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
        <linearGradient id={gid("faceL")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={gid("faceR")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <radialGradient id={gid("hub")} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="60%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </radialGradient>
      </defs>

      {/* ground shadow + base plate */}
      <ellipse cx={PX} cy={150} rx={62} ry={4.5} fill="rgba(0,0,0,0.42)" />
      <rect x={76} y={134} width={88} height={10} rx={5} fill="#1E293B" stroke="rgba(255,255,255,0.12)" />

      {/* fulcrum: two faces give the prism its 2.5D look */}
      <polygon points={`${PX},66 94,136 ${PX},136`} fill={`url(#${gid("faceL")})`} />
      <polygon points={`${PX},66 146,136 ${PX},136`} fill={`url(#${gid("faceR")})`} />

      {/* rotating beam */}
      <g transform={`rotate(${angle} ${PX} ${PY})`}>
        <rect
          x={PX - ARM - 8}
          y={PY - 6}
          width={ARM * 2 + 16}
          height={12}
          rx={6}
          fill={`url(#${gid("beam")})`}
        />
        <rect
          x={PX - ARM - 2}
          y={PY - 4}
          width={ARM * 2 + 4}
          height={3}
          rx={1.5}
          fill="rgba(255,255,255,0.4)"
        />
        {renderPan(-1)}
        {renderPan(1)}
      </g>

      {/* hub */}
      <circle cx={PX} cy={PY} r={11} fill={`url(#${gid("hub")})`} stroke="rgba(15,23,42,0.6)" />
      <circle cx={PX} cy={PY} r={4} fill="#0F172A" />

      {/* balanced checkmark */}
      {checkScale > 0.01 && (
        <g transform={`translate(${PX} 26) scale(${checkScale})`}>
          <circle r={27} fill={THEME.emerald} opacity={0.2} />
          <circle r={17} fill={THEME.emerald} />
          <path
            d="M-7 0.5 L-2.5 5.5 L7.5 -5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
};

/* ========================================================================== */
/* Atom dots                                                                  */
/* ========================================================================== */

type AtomDotsProps = {
  count: number;
  prevCount: number;
  color: string;
  size: number;
  maxDots: number;
  localFrame: number;
  fps: number;
  delay: number;
  /** "flex-end" pushes dots toward the center on the LHS, "flex-start" on the RHS */
  justify: "flex-start" | "flex-end";
};

const AtomDots: React.FC<AtomDotsProps> = ({
  count,
  prevCount,
  color,
  size,
  maxDots,
  localFrame,
  fps,
  delay,
  justify,
}) => {
  const total = Math.min(Math.max(count, prevCount), maxDots);
  const gap = Math.max(6, Math.round(size * 0.28));
  const dots: React.ReactNode[] = [];

  for (let i = 0; i < total; i++) {
    let scale = 1;
    if (i >= prevCount && i < count) {
      // new atom: bouncy staggered pop-in
      scale = springAt(localFrame, fps, delay + (i - prevCount) * 3, {
        damping: 9,
        stiffness: 190,
        mass: 0.6,
      });
    } else if (i >= count && i < prevCount) {
      // removed atom: shrink out
      scale =
        1 - clamp01(springAt(localFrame, fps, delay + (i - count) * 2, { damping: 22, stiffness: 140 }));
    }
    dots.push(
      <div
        key={i}
        style={{
          width: size,
          height: size,
          flexShrink: 0,
          borderRadius: "50%",
          background: `radial-gradient(circle at 32% 28%, ${shade(color, 0.6)}, ${color} 55%, ${shade(
            color,
            -0.5,
          )})`,
          boxShadow: `0 0 ${size * 0.45}px ${withAlpha(color, 0.55)}, inset 0 -${size * 0.1}px ${
            size * 0.18
          }px rgba(0,0,0,0.25)`,
          transform: `scale(${Math.max(0, scale)})`,
        }}
      />,
    );
  }

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: justify,
        gap,
        minHeight: size,
        width: "100%",
      }}
    >
      {dots}
    </div>
  );
};

/* ========================================================================== */
/* Live Atom Balance Meter                                                    */
/* ========================================================================== */

export type BalanceMeterProps = {
  reactants: Molecule[];
  products: Molecule[];
  /** already resolved elements (see resolveElements) */
  elements: ChemElement[];
  coefficients: Coefficients;
  /** previous step's coefficients, or null on the first step */
  prevCoefficients: Coefficients | null;
  /** global composition frame (drives the intro entrance) */
  frame: number;
  /** frames since the current step started (drives step transitions) */
  localFrame: number;
  /** largest atom count over the whole video — keeps bar scale stable */
  maxCount: number;
  /** pixel height available to the meter */
  height: number;
};

export const BalanceMeter: React.FC<BalanceMeterProps> = ({
  reactants,
  products,
  elements,
  coefficients,
  prevCoefficients,
  frame,
  localFrame,
  maxCount,
  height,
}) => {
  const { fps } = useVideoConfig();

  const current = calculateBalance(reactants, products, coefficients, elements);
  const previous = prevCoefficients
    ? calculateBalance(reactants, products, prevCoefficients, elements)
    : null;

  const rowCount = Math.max(1, current.rows.length);
  const rowsArea = height - HEADER_H;
  const rowH = Math.min(132, Math.floor((rowsArea - ROW_GAP * (rowCount - 1)) / rowCount));

  const dotSize = rowH >= 120 ? 28 : rowH >= 96 ? 24 : rowH >= 72 ? 20 : 16;
  const dotGap = Math.max(6, Math.round(dotSize * 0.28));
  const barH = 8;
  const perLine = Math.max(1, Math.floor(500 / (dotSize + dotGap)));
  const lines = Math.max(1, Math.floor((rowH - 24 - barH - 10) / (dotSize + dotGap)));
  const maxDots = perLine * lines;

  const seesawH = Math.min(rowH - 6, 128);
  const badgeW = Math.min(96, Math.round(rowH * 0.78));
  const badgeH = Math.min(84, rowH - 14);

  const livePulse = 0.55 + 0.45 * Math.sin(frame * 0.18);
  const headerLabel: React.CSSProperties = {
    fontFamily: FONTS.bengali,
    fontWeight: 700,
    fontSize: 22,
    color: THEME.textMuted,
    letterSpacing: 0.5,
    display: "flex",
    alignItems: "baseline",
    gap: 10,
  };
  const enTag: React.CSSProperties = {
    fontFamily: FONTS.mono,
    fontSize: 15,
    letterSpacing: 3,
    color: THEME.textDim,
  };

  return (
    <div style={{ width: "100%", height, display: "flex", flexDirection: "column" }}>
      {/* header */}
      <div style={{ height: HEADER_H, display: "flex", alignItems: "center", padding: "0 28px" }}>
        <div style={{ ...headerLabel, flex: 1 }}>
          <span>বিক্রিয়ক</span>
          <span style={enTag}>LHS</span>
        </div>
        <div
          style={{
            width: METER_CENTER_WIDTH,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: THEME.red,
              opacity: livePulse,
              boxShadow: `0 0 14px ${withAlpha(THEME.red, 0.8 * livePulse)}`,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.bengali,
              fontWeight: 800,
              fontSize: 26,
              color: THEME.textSoft,
            }}
          >
            লাইভ পরমাণু সমতা মিটার
          </span>
        </div>
        <div style={{ ...headerLabel, flex: 1, justifyContent: "flex-end" }}>
          <span style={enTag}>RHS</span>
          <span>বিক্রিয়াজাত</span>
        </div>
      </div>

      {/* rows */}
      <div
        style={{
          height: rowsArea,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: ROW_GAP,
        }}
      >
        {current.rows.map((row, i) => {
          const prevRow = previous ? previous.rows[i] : null;
          const uid = `${row.symbol.replace(/[^a-zA-Z0-9]/g, "")}-${i}`;

          // --- timing -------------------------------------------------------
          const delay = previous ? 6 + i * 4 : 24 + i * 8;
          const raw = springAt(localFrame, fps, delay, { damping: 13, stiffness: 120, mass: 0.9 });
          const pc = clamp01(raw);
          const enter = springAt(frame, fps, 14 + i * 8, { damping: 18, stiffness: 110 });

          // --- animated values ---------------------------------------------
          const fromLhs = prevRow ? prevRow.lhs : 0;
          const fromRhs = prevRow ? prevRow.rhs : 0;
          const fromTilt = prevRow ? prevRow.tilt : 0;
          const lhsAnim = fromLhs + (row.lhs - fromLhs) * pc;
          const rhsAnim = fromRhs + (row.rhs - fromRhs) * pc;
          const tilt = fromTilt + (row.tilt - fromTilt) * raw; // raw => bouncy wobble

          const fromBal = prevRow ? (prevRow.balanced ? 1 : 0) : 0;
          const toBal = row.balanced ? 1 : 0;
          const balAmt = fromBal + (toBal - fromBal) * pc;
          const checkRaw = springAt(localFrame, fps, delay + 14, {
            damping: 8,
            stiffness: 170,
            mass: 0.6,
          });
          const check = fromBal === toBal ? fromBal : Math.max(0, fromBal + (toBal - fromBal) * checkRaw);

          const accent = interpolateColors(
            pc,
            [0, 1],
            [prevRow ? accentFor(prevRow) : accentFor(row), accentFor(row)],
          );

          const lhsPop =
            prevRow && prevRow.lhs !== row.lhs
              ? popScale({ frame: localFrame, fps, delay: delay + 4, intensity: 0.22 })
              : 1;
          const rhsPop =
            prevRow && prevRow.rhs !== row.rhs
              ? popScale({ frame: localFrame, fps, delay: delay + 4, intensity: 0.22 })
              : 1;

          const numberStyle = (pop: number): React.CSSProperties => ({
            minWidth: 96,
            fontFamily: FONTS.mono,
            fontWeight: 800,
            fontSize: Math.min(60, Math.round(rowH * 0.46)),
            color: accent,
            textShadow: `0 0 24px ${withAlpha(accent, 0.45)}`,
            transform: `scale(${pop})`,
            lineHeight: 1,
          });

          const bar = (value: number, align: "flex-start" | "flex-end") => (
            <div
              style={{
                height: barH,
                borderRadius: barH,
                background: "rgba(255,255,255,0.08)",
                display: "flex",
                justifyContent: align,
                overflow: "hidden",
                marginTop: 8,
              }}
            >
              <div
                style={{
                  width: `${clamp01(value / Math.max(1, maxCount)) * 100}%`,
                  height: "100%",
                  borderRadius: barH,
                  background:
                    align === "flex-end"
                      ? `linear-gradient(270deg, ${row.color}, ${shade(row.color, -0.35)})`
                      : `linear-gradient(90deg, ${row.color}, ${shade(row.color, -0.35)})`,
                  boxShadow: `0 0 12px ${withAlpha(row.color, 0.6)}`,
                }}
              />
            </div>
          );

          return (
            <div
              key={row.symbol}
              style={{
                height: rowH,
                display: "flex",
                alignItems: "center",
                padding: "0 28px",
                borderRadius: 26,
                background: `linear-gradient(90deg, ${withAlpha(accent, 0.1)}, ${withAlpha(
                  accent,
                  0.03,
                )} 50%, ${withAlpha(accent, 0.1)})`,
                border: `1.5px solid ${withAlpha(accent, 0.4)}`,
                boxShadow: balAmt > 0.01 ? `0 0 ${26 * balAmt}px ${withAlpha(THEME.emerald, 0.3 * balAmt)}` : "none",
                opacity: Math.min(1, enter * 1.4),
                transform: `translateY(${(1 - enter) * 34}px)`,
              }}
            >
              {/* LHS: count at the outer edge, dots + bar flush toward the center */}
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 20, minWidth: 0 }}>
                <div style={numberStyle(lhsPop)}>{Math.round(lhsAnim)}</div>
                <div style={{ flex: 1, height: rowH - 16, display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
                  <AtomDots
                    count={row.lhs}
                    prevCount={fromLhs}
                    color={row.color}
                    size={dotSize}
                    maxDots={maxDots}
                    localFrame={localFrame}
                    fps={fps}
                    delay={delay}
                    justify="flex-end"
                  />
                  {bar(lhsAnim, "flex-end")}
                </div>
              </div>

              {/* center: element badge + seesaw (+ spacer so the seesaw is truly centered) */}
              <div
                style={{
                  width: METER_CENTER_WIDTH,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: badgeW,
                    height: badgeH,
                    borderRadius: 22,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `linear-gradient(145deg, ${withAlpha(row.color, 0.34)}, ${withAlpha(row.color, 0.1)})`,
                    border: `2px solid ${row.color}`,
                    boxShadow: `0 0 28px ${withAlpha(row.color, 0.35)}, inset 0 1px 0 rgba(255,255,255,0.25)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontWeight: 800,
                      fontSize: Math.round(badgeH * 0.42),
                      lineHeight: 1,
                      color: "#FFFFFF",
                      textShadow: `0 0 18px ${withAlpha(row.color, 0.9)}`,
                    }}
                  >
                    {row.symbol}
                  </div>
                  {row.name && row.name !== row.symbol ? (
                    <div
                      style={{
                        marginTop: 4,
                        fontFamily: FONTS.bengali,
                        fontWeight: 600,
                        fontSize: Math.max(11, Math.round(badgeH * 0.17)),
                        color: THEME.textSoft,
                        opacity: 0.85,
                      }}
                    >
                      {row.name}
                    </div>
                  ) : null}
                </div>

                <BalanceSeesaw
                  angle={tilt}
                  color={row.color}
                  accent={accent}
                  check={check}
                  height={seesawH}
                  uid={uid}
                />

                <div style={{ width: badgeW, flexShrink: 0 }} />
              </div>

              {/* RHS: dots + bar flush toward the center, count at the outer edge */}
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 20, minWidth: 0 }}>
                <div style={{ flex: 1, height: rowH - 16, display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
                  <AtomDots
                    count={row.rhs}
                    prevCount={fromRhs}
                    color={row.color}
                    size={dotSize}
                    maxDots={maxDots}
                    localFrame={localFrame}
                    fps={fps}
                    delay={delay}
                    justify="flex-start"
                  />
                  {bar(rhsAnim, "flex-start")}
                </div>
                <div style={{ ...numberStyle(rhsPop), textAlign: "right" }}>{Math.round(rhsAnim)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
