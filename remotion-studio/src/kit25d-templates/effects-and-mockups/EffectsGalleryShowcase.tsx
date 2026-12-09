import React from 'react';
import {AbsoluteFill, CanvasImage, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {glow} from '@remotion/effects/glow';
import {blur} from '@remotion/effects/blur';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {fisheye} from '@remotion/effects/fisheye';
import {StepProgressBar, TitleBadge, toBanglaNum, useBanglaFont} from '../../kit25d';

export type EffectsGalleryShowcaseProps = {
  /** -1 দিলে সব ৬টি ইফেক্ট একে একে চলবে; ০–৫ দিলে নির্দিষ্ট ১টি ইফেক্ট স্থির করে দেখাবে */
  selectedIndex?: number;
  imagePath?: string;
};

const EFFECTS_META = [
  {code: '@remotion/effects/tv-signal-off', name: '১. টিভি সিগন্যাল অফ (CRT)'},
  {code: '@remotion/effects/chromatic-aberration', name: '২. ক্রোম্যাটিক অ্যাবারেশন (RGB Glitch)'},
  {code: '@remotion/effects/glow', name: '৩. সিনেম্যাটিক গ্লো (Glow)'},
  {code: '@remotion/effects/blur', name: '৪. ডায়নামিক ফোকাস ব্লার (Blur)'},
  {code: '@remotion/effects/barrel-distortion', name: '৫. ব্যারেল লেন্স ডিস্টরশন'},
  {code: '@remotion/effects/fisheye', name: '৬. ফিশ-আই লেন্স ওয়ার্প (Fisheye)'},
];

/**
 * Interactive Showcase: Official `@remotion/effects` GPU Shader Gallery (1920×1080, 30 fps, 18s = 540f).
 * Demonstrates 6 live-animated GPU effects (3s each). Set `selectedIndex` to 0..5 in Studio Props
 * to inspect any single effect, or -1 to play all 6 sequentially.
 */
export const EffectsGalleryShowcase: React.FC<EffectsGalleryShowcaseProps> = ({
  imagePath = 'effects-poster.svg',
  selectedIndex = -1,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const font = useBanglaFont();

  const perItem = durationInFrames / EFFECTS_META.length; // 90f (3s) each
  const activeIdx =
    selectedIndex >= 0 && selectedIndex < EFFECTS_META.length
      ? selectedIndex
      : Math.min(EFFECTS_META.length - 1, Math.floor(frame / perItem));

  const localF = selectedIndex >= 0 ? frame % 90 : frame - activeIdx * perItem;
  // Smooth 0 -> 1 -> 0 wave inside each 3s window so you see clean -> full effect -> clean!
  const wave = interpolate(localF, [10, 42, 54, 84], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const getEffects = (idx: number) => {
    switch (idx) {
      case 0:
        return [tvSignalOff({amount: wave})];
      case 1:
        return [chromaticAberration({amount: wave * 28, angle: localF * 2})];
      case 2:
        return [glow({color: '#7DD3FC', intensity: 0.4 + wave * 2.2, radius: 12 + wave * 28, threshold: 0.25})];
      case 3:
        return [blur({radius: wave * 26})];
      case 4:
        return [barrelDistortion({amount: wave * 0.75})];
      default:
        return [fisheye({fieldOfView: 0.2 + wave * 2.4, radius: 1, zoom: 1 + wave * 0.15})];
    }
  };

  const meta = EFFECTS_META[activeIdx] ?? EFFECTS_META[0];

  return (
    <AbsoluteFill style={{backgroundColor: '#000000', fontFamily: font}}>
      <CanvasImage
        effects={getEffects(activeIdx)}
        fit="cover"
        height={1080}
        src={staticFile(imagePath)}
        width={1920}
      />

      <TitleBadge
        fontFamily={font}
        frame={frame}
        kicker={`@REMOTION/EFFECTS · ${toBanglaNum(activeIdx + 1)} / ৬ (${meta.code})`}
        title={meta.name}
      />

      <StepProgressBar
        activeIndex={activeIdx}
        fontFamily={font}
        frame={frame}
        steps={['TV Off', 'RGB Glitch', 'Glow', 'Blur', 'Barrel', 'Fisheye']}
      />
    </AbsoluteFill>
  );
};
