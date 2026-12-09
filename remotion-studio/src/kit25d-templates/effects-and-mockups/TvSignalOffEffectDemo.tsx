import React from 'react';
import {AbsoluteFill, Audio, CanvasImage, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';

export type TvSignalOffEffectDemoProps = {
  /** public/ ফোল্ডারের যেকোনো ছবির পাথ (ডিফল্ট: effects-poster.svg) */
  imagePath?: string;
  enableSfx?: boolean;
};

/**
 * Official `@remotion/effects/tv-signal-off` Demo Composition (1920×1080, 30 fps, 6s = 180f).
 * Animates TV Signal Off (`amount: 0 → 1`) cleanly to black, holds briefly, then powers back ON (`1 → 0`).
 */
export const TvSignalOffEffectDemo: React.FC<TvSignalOffEffectDemoProps> = ({
  enableSfx = true,
  imagePath = 'effects-poster.svg',
}) => {
  const frame = useCurrentFrame();

  // 0..45f: clean image | 45..85f: TV turns OFF (0 -> 1) | 85..115f: hold black | 115..155f: TV turns ON (1 -> 0)
  const amount = interpolate(frame, [45, 85, 115, 155], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000000'}}>
      {enableSfx ? (
        <>
          <Sequence durationInFrames={16} from={46}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.38} />
          </Sequence>
          <Sequence durationInFrames={12} from={116}>
            <Audio playbackRate={1.25} src={staticFile('sfx/whoosh_cam.wav')} volume={0.32} />
          </Sequence>
        </>
      ) : null}

      <CanvasImage
        effects={[
          tvSignalOff({
            amount,
          }),
        ]}
        fit="cover"
        height={1080}
        src={staticFile(imagePath)}
        width={1920}
      />
    </AbsoluteFill>
  );
};
