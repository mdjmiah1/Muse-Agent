import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {BANGLA_FONT} from '../font';
import {enterStyle} from '../motion';
import {prog} from '../easing';

/**
 * Frosted glass top-left Bangla title badge — stays legible over bright skies.
 * Pass `hideAfterFrames` (e.g. 105 = 3.5s @ 30fps) on cinematic 2.5D/Map scenes
 * so the badge smoothly fades out after establishing context, keeping the canvas clean.
 */
export const TitleBadge: React.FC<{
  kicker: string;
  title: string;
  frame: number;
  accent?: string;
  fontFamily?: string;
  /** Optional frame after which the badge smoothly slides up and fades out (e.g. 105 for 3.5s). */
  hideAfterFrames?: number;
  /** Set true to completely hide the title badge in continuation scenes. */
  hidden?: boolean;
}> = ({accent = '#F6C94E', fontFamily = BANGLA_FONT, frame, hidden = false, hideAfterFrames, kicker, title}) => {
  if (hidden) return null;
  const enter = enterStyle(frame, 4);
  const exitP = hideAfterFrames !== undefined ? prog(frame, hideAfterFrames, 18) : 0;
  const finalOpacity = Number(enter.opacity ?? 1) * (1 - exitP);
  if (finalOpacity <= 0.005) return null;

  return (
    <div
      style={{
        backdropFilter: 'blur(10px)',
        background: 'rgba(10, 30, 50, 0.76)',
        border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: 18,
        boxShadow: '0 14px 36px rgba(4, 16, 28, 0.3)',
        left: 48,
        padding: '12px 24px',
        position: 'absolute',
        top: 32,
        ...enter,
        opacity: finalOpacity,
        transform: `${enter.transform ?? ''} translateY(${-exitP * 18}px)`.trim(),
      }}
    >
      <div style={{color: accent, fontFamily, fontSize: 20, letterSpacing: 0.8}}>{kicker}</div>
      <div style={{color: '#FFFFFF', fontFamily, fontSize: 42, lineHeight: 1.2, marginTop: 2}}>{title}</div>
    </div>
  );
};

/**
 * Single-line frosted glass bottom stage progress bar.
 * Built-in `whiteSpace: 'nowrap'` ensures step labels never wrap onto 2 lines.
 */
export const StepProgressBar: React.FC<{
  steps: string[];
  activeIndex: number;
  frame: number;
  accent?: string;
  highlightAll?: boolean;
  fontFamily?: string;
}> = ({steps, activeIndex, frame, accent = '#3BE39A', highlightAll = false, fontFamily = BANGLA_FONT}) => (
  <div
    style={{
      alignItems: 'center',
      backdropFilter: 'blur(10px)',
      background: 'rgba(10, 30, 50, 0.86)',
      border: `1.5px solid ${highlightAll ? accent : 'rgba(255,255,255,0.22)'}`,
      borderRadius: 999,
      bottom: 28,
      boxShadow: '0 12px 32px rgba(4, 16, 28, 0.34)',
      display: 'flex',
      gap: 12,
      left: '50%',
      opacity: prog(frame, 8, 18),
      padding: '8px 24px',
      position: 'absolute',
      transform: 'translateX(-50%)',
    }}
  >
    {steps.map((step, idx) => {
      const isActive = highlightAll || idx === activeIndex;
      return (
        <React.Fragment key={step}>
          <span
            style={{
              background: isActive ? `${accent}3A` : 'transparent',
              borderRadius: 999,
              color: isActive ? '#FFFFFF' : 'rgba(218, 238, 248, 0.56)',
              fontFamily,
              fontSize: 23,
              padding: '4px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            {step}
          </span>
          {idx < steps.length - 1 ? <span style={{color: '#F6C94E', fontSize: 20, opacity: 0.78}}>→</span> : null}
        </React.Fragment>
      );
    })}
  </div>
);

/**
 * Broadcast-grade National Geographic / Vox animated Documentary Lower-Third.
 * Zero heavy card boxes — animates:
 * 1) Vertical glowing accent bar shooting down (`scaleY: 0 -> 1`)
 * 2) Eyebrow kicker sliding cleanly out of a left clip mask
 * 3) Word-by-word spring-up headline reveal + optional glowing accent suffix
 */
export const DocumentaryLowerThird: React.FC<{
  eyebrow: string;
  title: string;
  /** Optional glowing accent highlight appended after `title` (e.g. "দেবপ্রয়াগ → গঙ্গা") */
  highlightText?: string;
  frame: number;
  startFrame: number;
  fps?: number;
  accent?: string;
  eyebrowColor?: string;
  titleSize?: number;
  fontFamily?: string;
  bottom?: number;
  left?: number;
  opacity?: number;
}> = ({
  accent = '#38BDF8',
  bottom = 78,
  eyebrow,
  eyebrowColor,
  fontFamily = BANGLA_FONT,
  fps = 30,
  frame,
  highlightText,
  left = 84,
  opacity = 1,
  startFrame,
  title,
  titleSize = 60,
}) => {
  const local = frame - startFrame;
  if (local < 0 || opacity <= 0.005) return null;

  const barSp = spring({config: {damping: 18, stiffness: 145}, fps, frame: local});
  const barScaleY = interpolate(barSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Silky TextReveal left-to-right clipPath wipe (matching TextRevealMotion)
  const eyebrowRevealPct = interpolate(local, [4, 24], [0, 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleRevealPct = interpolate(local, [9, 38], [0, 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        alignItems: 'stretch',
        bottom,
        display: 'flex',
        fontFamily,
        gap: 24,
        left,
        opacity,
        position: 'absolute',
      }}
    >
      {/* Animated Vertical Glowing Accent Bar */}
      <div
        style={{
          background: accent,
          borderRadius: 99,
          boxShadow: `0 0 18px ${accent}AA`,
          flexShrink: 0,
          transform: `scaleY(${barScaleY})`,
          transformOrigin: 'top center',
          width: 7,
        }}
      />

      <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4px 0 8px'}}>
        {/* TextReveal Left-to-Right Clip-Mask Wipe for Eyebrow (negative top/bottom inset prevents Bangla matra/descender clipping) */}
        <div
          style={{
            clipPath: `inset(-8px ${100 - eyebrowRevealPct}% -10px 0)`,
            color: eyebrowColor ?? accent,
            fontSize: 26,
            letterSpacing: 0.6,
            lineHeight: 1.38,
            textShadow: '0 4px 16px rgba(0,0,0,0.85)',
          }}
        >
          {eyebrow}
        </div>

        {/* TextReveal Left-to-Right Clip-Mask Wipe for Main Headline + Highlight */}
        <div
          style={{
            clipPath: `inset(-10px ${100 - titleRevealPct}% -16px 0)`,
            color: '#FFFFFF',
            fontSize: titleSize,
            lineHeight: 1.34,
            marginTop: 6,
            paddingBottom: 6,
            textShadow: '0 8px 28px rgba(0,0,0,0.88)',
          }}
        >
          <span>{title}</span>
          {highlightText ? (
            <span
              style={{
                color: accent,
                marginLeft: 12,
                textShadow: `0 0 22px ${accent}66, 0 8px 28px rgba(0,0,0,0.9)`,
              }}
            >
              {highlightText}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

/**
 * Vox / Documentary-style animated marker highlighter sweep for inline Bengali/English text.
 * Supports full translucent marker highlight (`variant="marker"`) or bold underline (`variant="underline"`).
 */
export const HighlighterSweep: React.FC<{
  children: React.ReactNode;
  frame: number;
  startFrame: number;
  durationInFrames?: number;
  color?: string;
  variant?: 'marker' | 'underline';
}> = ({
  children,
  color = 'rgba(253, 224, 71, 0.58)',
  durationInFrames = 28,
  frame,
  startFrame,
  variant = 'marker',
}) => {
  const sweepPct = interpolate(frame, [startFrame, startFrame + Math.max(1, durationInFrames)], [0, 102], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <span style={{display: 'inline-block', position: 'relative'}}>
      <span
        style={{
          background: color,
          borderRadius: variant === 'marker' ? 6 : 99,
          bottom: variant === 'marker' ? 2 : 0,
          height: variant === 'marker' ? '68%' : 7,
          left: -6,
          pointerEvents: 'none',
          position: 'absolute',
          transform: variant === 'marker' ? 'skewX(-6deg)' : undefined,
          width: `${sweepPct}%`,
          zIndex: 0,
        }}
      />
      <span style={{position: 'relative', zIndex: 1}}>{children}</span>
    </span>
  );
};
