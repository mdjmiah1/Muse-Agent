import React, { useEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
// @ts-ignore - JS rig module
import { PriyaActor, PRIYA_EXPR, PRIYA_POSES } from "./rigs/priya";

export type PriyaExpression = "neutral" | "smile" | "confident" | "surprised" | "doubt" | "speaking";
export type PriyaPose = "rest" | "point" | "wave" | "pockets" | "think" | "confident";

export type PriyaCharacterProps = {
  width?: number;
  height?: number;
  scale?: number;
  expression?: PriyaExpression;
  pose?: PriyaPose;
  talking?: boolean;
  walking?: boolean;
  style?: React.CSSProperties;
};

export const PriyaCharacter: React.FC<PriyaCharacterProps> = ({
  width = 520,
  height = 760,
  scale = 0.88,
  expression = "speaking",
  pose = "confident",
  talking = true,
  walking = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const actorRef = useRef<any>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!actorRef.current) {
      actorRef.current = new PriyaActor({ x: width / 2, y: height * 0.9, scale });
    }
    const actor = actorRef.current;
    actor.x = width / 2;
    actor.y = height * 0.9;
    actor.scale = scale;

    const t = frame / fps;
    const nowMs = t * 1000;
    const baseExpr = PRIYA_EXPR[expression] ?? PRIYA_EXPR.neutral;
    const basePose = PRIYA_POSES[pose] ?? PRIYA_POSES.rest;

    actor.expr = { ...baseExpr };
    actor.exprT = { ...baseExpr };
    actor.pose = { L: [...basePose.L], R: [...basePose.R] };
    actor.poseT = { L: [...basePose.L], R: [...basePose.R] };
    actor.poseName = pose;

    const phraseGate = Math.sin(t * 1.5 + 0.8) > -0.6 ? 1 : 0.05;
    actor.audioLevel = talking
      ? Math.max(0, Math.sin(t * 12.2) * 0.55 + Math.sin(t * 16.4) * 0.35 + 0.1) * phraseGate
      : 0;

    const blinkCycle = (t + 1.2) % 3.6;
    actor.blinkEnd = blinkCycle > 3.44 ? nowMs + 100 : 0;
    actor.nextBlink = nowMs + 5000;

    actor.walking = walking;
    actor.stepPhase = walking ? t * 7.2 : 0;
    actor.bob = walking ? Math.abs(Math.sin(actor.stepPhase)) * 6 : Math.sin(t * 2.1 + 0.5) * 1.5;

    ctx.clearRect(0, 0, width, height);
    actor.draw(ctx, nowMs);
  }, [frame, fps, width, height, scale, expression, pose, talking, walking]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ display: "block", width: "100%", height: "100%", ...style }}
    />
  );
};
