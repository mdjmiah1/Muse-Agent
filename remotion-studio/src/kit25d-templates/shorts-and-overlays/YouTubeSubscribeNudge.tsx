import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CinemaGrade, StudioBackdrop, useBanglaFont } from '../../kit25d';

export type YouTubeSubscribeNudgeProps = {
  channelName?: string;
  channelHandle?: string;
  subscribeText?: string;
  subscribedText?: string;
  /** চ্যানেল অ্যাভাটার অক্ষর বা সংক্ষিপ্ত লোগো টেক্সট */
  logoMark?: string;
  /** সরাসরি ভিডিওর ওপর ওভারলে হিসেবে ব্যবহার করলে false (ডিফল্ট); স্টুডিও প্রিভিউয়ে true */
  showPreviewBackdrop?: boolean;
  /** স্ক্রিনে অবস্থান (ডিফল্ট: 'bottom-right' — ডকুমেন্টারি ক্যাপশনের সাথে না লাগার জন্য) */
  position?: 'bottom-right' | 'bottom-center' | 'bottom-left';
  /** নিচের প্রান্ত থেকে পিক্সেল দূরত্ব (ডিফল্ট: 56) */
  bottomOffset?: number;
  /** সাইজ স্কেল (ডিফল্ট: 0.86 — ডান কোণে সুন্দর ফিট হওয়ার জন্য) */
  cardScale?: number;
  enableSfx?: boolean;
  /** মাল্টি-সিন কম্পোজিশনে Sequence-এর নিজস্ব ফ্রেম দৈর্ঘ্য */
  sceneDurationInFrames?: number;
};

/**
 * Reusable YouTube Subscribe + Bell Nudge Lower-Third Overlay (1920×1080, 30 fps, 4.5s = 135f).
 * Drop into any MUSE video inside a `<Sequence from={...}>` — defaults to transparent overlay (`showPreviewBackdrop={false}`).
 * Features smooth entrance, animated cursor click → red Subscribe flips to ✓ Subscribed
 * (key_click.wav) → cursor clicks Bell → bell wiggles with sound waves (console_beep.wav) → smooth exit.
 */
export const YouTubeSubscribeNudge: React.FC<YouTubeSubscribeNudgeProps> = ({
  bottomOffset = 56,
  cardScale = 0.86,
  channelHandle = '@DeshExamAcademy',
  channelName = 'DeshExam Academy',
  enableSfx = true,
  logoMark = 'DE',
  position = 'bottom-right',
  sceneDurationInFrames,
  showPreviewBackdrop = false,
  subscribedText = 'Subscribed',
  subscribeText = 'Subscribe',
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames: compDuration, fps } = useVideoConfig();
  const durationInFrames = sceneDurationInFrames ?? compDuration;
  const font = useBanglaFont();

  const total = Math.max(durationInFrames, 120);

  // Card entrance & exit
  const enterOpacity = interpolate(frame, [0, 20, total - 18, total - 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterY = interpolate(frame, [0, 22, total - 18, total - 1], [28, 0, 0, 24], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterScale = interpolate(frame, [0, 22, total - 18, total - 1], [0.95, 1, 1, 0.96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subscribe button press + spring bounce at frame 56..66
  const subPress = frame < 60
    ? interpolate(frame, [56, 60], [1, 0.92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0.92 + 0.08 * spring({ config: { damping: 9, mass: 0.45, stiffness: 180 }, fps, frame: frame - 60 });

  const isSubscribed = frame >= 62;

  // Bell press + wiggle at frame 78..100
  const bellPress = frame < 80
    ? interpolate(frame, [76, 80], [1, 0.88], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0.88 + 0.12 * spring({ config: { damping: 7, mass: 0.55, stiffness: 170 }, fps, frame: frame - 80 });

  const isBellRung = frame >= 82;
  const bellRotate = interpolate(
    frame,
    [80, 84, 88, 92, 96, 100],
    [0, -18, 16, -11, 7, 0],
    { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Cursor path: enters bottom-right → clicks Subscribe (58) → glides to Bell (78) → fades out (86..94)
  const cursorOpacity = interpolate(frame, [34, 40, 84, 92], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = interpolate(frame, [36, 56, 64, 78], [720, 565, 565, 692], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [36, 56, 64, 78], [210, 128, 128, 124], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ fontFamily: font, backgroundColor: 'transparent', pointerEvents: 'none' }}>
      {showPreviewBackdrop ? (
        <>
          <StudioBackdrop frame={frame} gridStyle="dots" theme="cosmos" />
          <CinemaGrade vignette={0.28} />
        </>
      ) : null}

      {/* Frame-Synced Click & Bell Ding SFX */}
      {enableSfx ? (
        <>
          <Sequence durationInFrames={6} from={59}>
            <Audio src={staticFile('sfx/key_click.wav')} volume={0.55} />
          </Sequence>
          <Sequence durationInFrames={14} from={80}>
            <Audio playbackRate={1.15} src={staticFile('sfx/console_beep.wav')} volume={0.34} />
          </Sequence>
        </>
      ) : null}

      {/* Positioned Lower Nudge (defaults to bottom-right so it clears bottom-center captions) */}
      <div
        style={{
          bottom: bottomOffset,
          opacity: enterOpacity,
          position: 'absolute',
          ...(position === 'bottom-right'
            ? {
                right: 56,
                transform: `translateY(${enterY}px) scale(${enterScale * cardScale})`,
                transformOrigin: 'bottom right',
              }
            : position === 'bottom-left'
              ? {
                  left: 56,
                  transform: `translateY(${enterY}px) scale(${enterScale * cardScale})`,
                  transformOrigin: 'bottom left',
                }
              : {
                  left: '50%',
                  transform: `translateX(-50%) translateY(${enterY}px) scale(${enterScale * cardScale})`,
                  transformOrigin: 'bottom center',
                }),
        }}
      >
        <div style={{ height: 220, position: 'relative', width: 780 }}>
          {/* Sleek Dark YouTube Nudge Pill Card */}
          <div
            style={{
              alignItems: 'center',
              backdropFilter: 'blur(16px)',
              background: 'linear-gradient(155deg, rgba(24, 26, 32, 0.96) 0%, rgba(16, 17, 22, 0.98) 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 28,
              boxShadow: '0 24px 54px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.16)',
              display: 'flex',
              height: 146,
              left: 0,
              padding: '0 26px',
              position: 'absolute',
              top: 38,
              width: 780,
            }}
          >
            {/* Channel Avatar Badge */}
            <div
              style={{
                alignItems: 'center',
                background: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
                border: '2px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '50%',
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.45)',
                color: '#FFFFFF',
                display: 'flex',
                flexShrink: 0,
                fontSize: 42,
                height: 86,
                justifyContent: 'center',
                marginRight: 20,
                width: 86,
              }}
            >
              {logoMark}
            </div>

            {/* Channel Name & Handle */}
            <div style={{ flex: 1, marginRight: 24, minWidth: 0 }}>
              <div
                style={{
                  color: '#FFFFFF',
                  fontSize: 32,
                  lineHeight: 1.15,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {channelName}
              </div>
              <div
                style={{
                  color: '#A1A1AA',
                  fontFamily: `${font}, system-ui, sans-serif`,
                  fontSize: 21,
                  marginTop: 6,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {channelHandle}
              </div>
            </div>

            {/* Subscribe / Subscribed Button */}
            <div
              style={{
                alignItems: 'center',
                background: isSubscribed ? '#2A2B31' : '#FF1744',
                border: isSubscribed ? '1.5px solid rgba(255, 255, 255, 0.14)' : 'none',
                borderRadius: 16,
                boxShadow: isSubscribed ? 'none' : '0 8px 24px rgba(255, 23, 68, 0.45)',
                color: '#FFFFFF',
                display: 'flex',
                flexShrink: 0,
                fontFamily: `${font}, system-ui, sans-serif`,
                fontSize: 25,
                gap: 9,
                height: 64,
                justifyContent: 'center',
                marginRight: 16,
                transform: `scale(${subPress})`,
                width: 206,
              }}
            >
              {isSubscribed ? (
                <svg height={24} viewBox="0 0 24 24" width={24}>
                  <path
                    d="m4 12.5 5 4.8L20 7"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                  />
                </svg>
              ) : null}
              <span>{isSubscribed ? subscribedText : subscribeText}</span>
            </div>

            {/* Notification Bell Circle */}
            <div
              style={{
                alignItems: 'center',
                background: isBellRung ? '#353740' : '#24252B',
                border: `1.5px solid ${isBellRung ? 'rgba(246, 201, 78, 0.55)' : 'rgba(255, 255, 255, 0.14)'}`,
                borderRadius: '50%',
                display: 'flex',
                flexShrink: 0,
                height: 64,
                justifyContent: 'center',
                transform: `scale(${bellPress})`,
                width: 64,
              }}
            >
              <svg
                height={34}
                style={{
                  color: isBellRung ? '#F6C94E' : '#F4F4F5',
                  overflow: 'visible',
                  transform: `rotate(${bellRotate}deg)`,
                  transformOrigin: '50% 20%',
                }}
                viewBox="0 0 24 24"
                width={34}
              >
                {!isBellRung ? (
                  <>
                    <path
                      d="M5.5 17h13c-1.7-1.9-2.2-3.9-2.2-7 0-2.8-1.7-5-4.3-5s-4.3 2.2-4.3 5c0 3.1-.5 5.1-2.2 7Z"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                    />
                    <path
                      d="M9.8 20c.5 1 1.2 1.5 2.2 1.5s1.7-.5 2.2-1.5"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth={1.8}
                    />
                  </>
                ) : (
                  <path
                    d="M19.395 1.196a1 1 0 0 0-.199 1.4A9 9 0 0 1 21 8a1 1 0 0 0 2 0 11 11 0 0 0-2.205-6.605 1 1 0 0 0-1.4-.199Zm-16.192.2A11 11 0 0 0 1 8a1 1 0 0 0 2 0 9 9 0 0 1 1.803-5.404 1 1 0 0 0-1.6-1.2ZM12 1a7 7 0 0 0-7 7v4.446a1 1 0 0 1-.144.515L3.05 15.972C2.25 17.305 3.21 19 4.766 19H8a4 4 0 1 0 8 0h3.233c1.555 0 2.515-1.695 1.715-3.029l-1.805-3.01a1 1 0 0 1-.143-.515V8a7 7 0 0 0-7-7Zm0 2a5 5 0 0 1 5 5v4.445a3 3 0 0 0 .428 1.545L19.233 17H4.766l1.806-3.01c.28-.466.428-1 .428-1.544V8a5 5 0 0 1 5-5Zm-2 16h4a2 2 0 0 1-4 0Z"
                    fill="currentColor"
                  />
                )}
              </svg>
            </div>
          </div>

          {/* Animated Mouse Pointer Cursor */}
          <svg
            height={52}
            style={{
              filter: 'drop-shadow(0 5px 8px rgba(0, 0, 0, 0.45))',
              left: cursorX,
              opacity: cursorOpacity,
              pointerEvents: 'none',
              position: 'absolute',
              top: cursorY,
              zIndex: 10,
            }}
            viewBox="0 0 32 32"
            width={52}
          >
            <path
              d="M6 3 L6 25 L12 19.5 L16.2 28.5 L19.6 26.8 L15.4 18 L24 18 Z"
              fill="#FFFFFF"
              stroke="#111827"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
