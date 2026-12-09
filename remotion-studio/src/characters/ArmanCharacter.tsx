import React, { useEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
// @ts-ignore - JS rig module
import { ArmanActor, ARMAN_EXPR, ARMAN_POSES } from "./rigs/arman";

export type ArmanExpression = "neutral" | "smile" | "confident" | "surprised" | "doubt" | "speaking";
export type ArmanPose = "rest" | "point" | "wave" | "pockets" | "think" | "confident";

export type ArmanCharacterProps = {
  width?: number;
  height?: number;
  scale?: number;
  expression?: ArmanExpression;
  pose?: ArmanPose;
  talking?: boolean;
  walking?: boolean;
  style?: React.CSSProperties;
};

export const ArmanCharacter: React.FC<ArmanCharacterProps> = ({
  width = 520,
  height = 760,
  scale = 0.88,
  expression = "speaking",
  pose = "wave",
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
      actorRef.current = new ArmanActor({ x: width / 2, y: height * 0.9, scale });
    }
    const actor = actorRef.current;
    actor.x = width / 2;
    actor.y = height * 0.9;
    actor.scale = scale;

    // Deterministic expression, pose, speech & blink
    const t = frame / fps;
    const nowMs = t * 1000;
    const baseExpr = ARMAN_EXPR[expression] ?? ARMAN_EXPR.neutral;
    const basePose = ARMAN_POSES[pose] ?? ARMAN_POSES.rest;

    actor.expr = { ...baseExpr };
    actor.exprT = { ...baseExpr };
    actor.pose = { L: [...basePose.L], R: [...basePose.R] };
    actor.poseT = { L: [...basePose.L], R: [...basePose.R] };
    actor.poseName = pose;

    const phraseGate = Math.sin(t * 1.6) > -0.6 ? 1 : 0.05;
    actor.audioLevel = talking
      ? Math.max(0, Math.sin(t * 11.5) * 0.55 + Math.sin(t * 17.2) * 0.35 + 0.1) * phraseGate
      : 0;

    // Deterministic blink every 3.4s
    const blinkCycle = t % 3.4;
    actor.blinkEnd = blinkCycle > 3.24 ? nowMs + 100 : 0;
    actor.nextBlink = nowMs + 5000;

    actor.walking = walking;
    actor.stepPhase = walking ? t * 7.5 : 0;
    actor.bob = walking ? Math.abs(Math.sin(actor.stepPhase)) * 6 : Math.sin(t * 2.2) * 1.5;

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
