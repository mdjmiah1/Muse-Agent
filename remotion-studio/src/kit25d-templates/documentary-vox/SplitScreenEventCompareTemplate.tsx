import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CinemaGrade, prog, useBanglaFont} from '../../kit25d';

export interface SplitEventSide {
  regionBadge: string;
  milestoneTag: string;
  headline: string;
  description: string;
  imagePath: string;
  imageFilter?: string;
  accent: string;
}

export interface SplitScreenEventCompareProps {
  syncEraLabel?: string;
  leftEvent?: SplitEventSide;
  rightEvent?: SplitEventSide;
  bridgeTakeaway?: string;
  enableSfx?: boolean;
}

const DEFAULT_LEFT_EVENT: SplitEventSide = {
  accent: '#38BDF8',
  description: 'বাষ্পীয় ইঞ্জিন ও যান্ত্রিক কারখানার প্রসারে ইউরোপে দ্রুত শিল্পোৎপাদনের সূচনা।',
  headline: 'ইউরোপে শিল্পবিপ্লবের উত্থান',
  imageFilter: 'brightness(0.76) contrast(1.08)',
  imagePath: 'templates/documentary-vox/industrial_revolution_1769.jpg',
  milestoneTag: '১৭৬৯ · বাষ্পীয় ইঞ্জিন ও যান্ত্রিক কারখানা',
  regionBadge: 'পশ্চিম প্রান্ত · ইউরোপ ও ব্রিটেন',
};

const DEFAULT_RIGHT_EVENT: SplitEventSide = {
  accent: '#FB7185',
  description: 'অসম শুল্কনীতি ও কাঁচামাল রপ্তানির চাপে বাংলার ঐতিহ্যবাহী মসলিন ও তাঁতশিল্পের পতন।',
  headline: 'বাংলার কুটিরশিল্পে গভীর সংকট',
  imageFilter: 'brightness(0.74) contrast(1.08)',
  imagePath: 'templates/documentary-vox/bengal_handloom_muslin_1793.jpg',
  milestoneTag: '১৭৯৩ · চিরস্থায়ী বন্দোবস্ত ও শুল্কনীতি',
  regionBadge: 'পূর্ব প্রান্ত · বাংলা ও ভারতবর্ষ',
};

/**
 * Vox / History Documentary Simultaneous Dual-Event ("একই সময়ে দুই প্রান্তে") Split-Screen Template.
 * - Center synchronized Era Clock badge & glowing vertical timeline spine
 * - Left & Right photographic Ken Burns viewports wipe open sequentially to show parallel world events
 * - Bottom causal bridge banner connects how the two simultaneous events influenced each other!
 */
export const SplitScreenEventCompareTemplate: React.FC<SplitScreenEventCompareProps> = ({
  bridgeTakeaway = 'ঐতিহাসিক যোগসূত্র: ইউরোপের যান্ত্রিক কারখানার কাঁচামাল জোগানদাতা ও বাজারে পরিণত হয় উপনিবেশ।',
  enableSfx = true,
  leftEvent = DEFAULT_LEFT_EVENT,
  rightEvent = DEFAULT_RIGHT_EVENT,
  syncEraLabel = 'একই সময়কাল · ১৭৬০ – ১৮৩০ খ্রিস্টাব্দ',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const font = useBanglaFont();

  const f = (sec: number) => Math.round(sec * fps);
  const tSpine = f(0.2);
  const tLeftWipe = f(1.1);
  const tLeftText = f(1.9);
  const tRightWipe = f(4.1);
  const tRightText = f(4.9);
  const tBridge = f(7.8);
  const tEnd = f(12.0);

  // Spine & Sync Clock entrance
  const spineH = interpolate(frame, [tSpine, tSpine + f(0.85)], [0, 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const syncSp = spring({config: {damping: 15, stiffness: 150}, fps, frame: frame - tSpine});
  const syncC = interpolate(syncSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Left & Right Viewport Wipes + Ken Burns scales
  const leftWipePct = interpolate(frame, [tLeftWipe, tLeftWipe + f(0.95)], [100, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightWipePct = interpolate(frame, [tRightWipe, tRightWipe + f(0.95)], [100, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const leftScale = interpolate(frame, [tLeftWipe, tEnd], [1.04, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightScale = interpolate(frame, [tRightWipe, tEnd], [1.04, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const leftTextP = prog(frame, tLeftText, f(0.75));
  const rightTextP = prog(frame, tRightText, f(0.75));

  const bridgeSp = spring({config: {damping: 16, stiffness: 135}, fps, frame: frame - tBridge});
  const bridgeC = interpolate(bridgeSp, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#050913', fontFamily: font, overflow: 'hidden'}}>
      {/* Impact-Synced SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={16} from={tSpine}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tLeftWipe}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tLeftText}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={18} from={tRightWipe}>
            <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.22} />
          </Sequence>
          <Sequence durationInFrames={16} from={tRightText}>
            <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.2} />
          </Sequence>
          <Sequence durationInFrames={24} from={tBridge}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.24} />
          </Sequence>
        </>
      ) : null}

      {/* LEFT VIEWPORT (0 .. 957px) */}
      <div
        style={{
          bottom: 0,
          clipPath: `inset(0 ${leftWipePct}% 0 0)`,
          left: 0,
          overflow: 'hidden',
          position: 'absolute',
          top: 0,
          width: 957,
        }}
      >
        <Img
          src={staticFile(leftEvent.imagePath)}
          style={{
            filter: leftEvent.imageFilter,
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${leftScale})`,
            width: '100%',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(4,10,22,0.48) 0%, rgba(4,10,22,0.12) 40%, rgba(4,10,22,0.92) 100%)',
          }}
        />

        {/* Top-Left Region Badge (Positioned below Sync Pill band so zero collision) */}
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(7, 18, 34, 0.82)',
            border: `2px solid ${leftEvent.accent}`,
            borderRadius: 999,
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 24,
            gap: 10,
            left: 52,
            opacity: leftTextP,
            padding: '8px 22px',
            position: 'absolute',
            top: 124,
          }}
        >
          <span style={{background: leftEvent.accent, borderRadius: '50%', height: 10, width: 10}} />
          <span>{leftEvent.regionBadge}</span>
        </div>

        {/* Bottom-Left Narrative Block */}
        <div
          style={{
            bottom: 138,
            left: 56,
            opacity: leftTextP,
            position: 'absolute',
            right: 56,
            transform: `translateY(${(1 - leftTextP) * 24}px)`,
          }}
        >
          <div
            style={{
              background: `${leftEvent.accent}24`,
              border: `1.5px solid ${leftEvent.accent}88`,
              borderRadius: 8,
              color: '#BAE6FD',
              display: 'inline-block',
              fontSize: 22,
              marginBottom: 14,
              padding: '4px 16px',
            }}
          >
            {leftEvent.milestoneTag}
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              lineHeight: 1.24,
              textShadow: '0 8px 26px rgba(0,0,0,0.85)',
            }}
          >
            {leftEvent.headline}
          </div>
          <div
            style={{
              color: '#E2E8F0',
              fontSize: 26,
              lineHeight: 1.44,
              marginTop: 12,
              textShadow: '0 4px 16px rgba(0,0,0,0.85)',
            }}
          >
            {leftEvent.description}
          </div>
        </div>
      </div>

      {/* RIGHT VIEWPORT (963 .. 1920px) */}
      <div
        style={{
          bottom: 0,
          clipPath: `inset(0 0 0 ${rightWipePct}%)`,
          left: 963,
          overflow: 'hidden',
          position: 'absolute',
          top: 0,
          width: 957,
        }}
      >
        <Img
          src={staticFile(rightEvent.imagePath)}
          style={{
            filter: rightEvent.imageFilter,
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${rightScale})`,
            width: '100%',
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(16,8,14,0.48) 0%, rgba(16,8,14,0.12) 40%, rgba(10,8,18,0.92) 100%)',
          }}
        />

        {/* Top-Right Region Badge */}
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
            background: 'rgba(20, 12, 24, 0.82)',
            border: `2px solid ${rightEvent.accent}`,
            borderRadius: 999,
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 24,
            gap: 10,
            opacity: rightTextP,
            padding: '8px 22px',
            position: 'absolute',
            right: 52,
            top: 124,
          }}
        >
          <span style={{background: rightEvent.accent, borderRadius: '50%', height: 10, width: 10}} />
          <span>{rightEvent.regionBadge}</span>
        </div>

        {/* Bottom-Right Narrative Block */}
        <div
          style={{
            bottom: 138,
            left: 56,
            opacity: rightTextP,
            position: 'absolute',
            right: 56,
            transform: `translateY(${(1 - rightTextP) * 24}px)`,
          }}
        >
          <div
            style={{
              background: `${rightEvent.accent}24`,
              border: `1.5px solid ${rightEvent.accent}88`,
              borderRadius: 8,
              color: '#FECDD3',
              display: 'inline-block',
              fontSize: 22,
              marginBottom: 14,
              padding: '4px 16px',
            }}
          >
            {rightEvent.milestoneTag}
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              lineHeight: 1.24,
              textShadow: '0 8px 26px rgba(0,0,0,0.85)',
            }}
          >
            {rightEvent.headline}
          </div>
          <div
            style={{
              color: '#E2E8F0',
              fontSize: 26,
              lineHeight: 1.44,
              marginTop: 12,
              textShadow: '0 4px 16px rgba(0,0,0,0.85)',
            }}
          >
            {rightEvent.description}
          </div>
        </div>
      </div>

      {/* Center Glowing Timeline Spine */}
      <div
        style={{
          background: 'linear-gradient(180deg, #F6C94E 0%, rgba(255,255,255,0.65) 50%, #F6C94E 100%)',
          boxShadow: '0 0 24px rgba(246, 201, 78, 0.72)',
          height: `${spineH}%`,
          left: 957,
          position: 'absolute',
          top: 0,
          width: 6,
          zIndex: 18,
        }}
      />

      {/* Top-Center Synchronized Era Clock Pill */}
      <div
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(14px)',
          background: 'rgba(10, 20, 38, 0.92)',
          border: '2px solid #F6C94E',
          borderRadius: 999,
          boxShadow: '0 14px 36px rgba(0,0,0,0.68), 0 0 24px rgba(246, 201, 78, 0.35)',
          color: '#FEF3C7',
          display: 'flex',
          fontSize: 26,
          gap: 12,
          left: '50%',
          opacity: syncC,
          padding: '10px 32px',
          position: 'absolute',
          top: 34,
          transform: `translateX(-50%) scale(${0.86 + syncC * 0.14})`,
          whiteSpace: 'nowrap',
          zIndex: 25,
        }}
      >
        <span
          style={{
            background: '#F6C94E',
            borderRadius: '50%',
            boxShadow: '0 0 12px #F6C94E',
            display: 'inline-block',
            height: 11,
            width: 11,
          }}
        />
        <span>{syncEraLabel}</span>
      </div>

      {/* Center "VS / সমান্তরাল" Emblem Badge */}
      <div
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(12px)',
          background: 'rgba(8, 16, 30, 0.92)',
          border: '2.5px solid #F6C94E',
          borderRadius: '50%',
          boxShadow: '0 12px 32px rgba(0,0,0,0.72)',
          color: '#F6C94E',
          display: 'flex',
          fontSize: 22,
          height: 76,
          justifyContent: 'center',
          left: '50%',
          opacity: syncC,
          position: 'absolute',
          top: '44%',
          transform: `translate(-50%, -50%) scale(${syncC})`,
          width: 76,
          zIndex: 24,
        }}
      >
        ⇄
      </div>

      {/* Bottom Connecting Causal Bridge Banner */}
      {bridgeC > 0.005 ? (
        <div
          style={{
            alignItems: 'center',
            backdropFilter: 'blur(14px)',
            background: 'rgba(8, 18, 34, 0.94)',
            border: '1.5px solid rgba(246, 201, 78, 0.6)',
            borderRadius: 999,
            bottom: 34,
            boxShadow: '0 18px 46px rgba(0,0,0,0.75)',
            color: '#FFFFFF',
            display: 'flex',
            fontSize: 26,
            gap: 14,
            left: '50%',
            opacity: bridgeC,
            padding: '13px 38px',
            position: 'absolute',
            transform: `translateX(-50%) translateY(${(1 - bridgeC) * 26}px)`,
            whiteSpace: 'nowrap',
            zIndex: 26,
          }}
        >
          <span
            style={{
              background: '#34D399',
              borderRadius: '50%',
              boxShadow: '0 0 12px #34D399',
              display: 'inline-block',
              height: 11,
              width: 11,
            }}
          />
          <span>{bridgeTakeaway}</span>
        </div>
      ) : null}

      <CinemaGrade grain={0.042} vignette={0.3} warmBloom={0.1} />
    </AbsoluteFill>
  );
};
