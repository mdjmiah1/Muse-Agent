import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  cameraAt,
  CinemaGrade,
  GlassCard,
  Layer,
  prog,
  ScreenLayer,
  Stage,
  StepProgressBar,
  StudioBackdrop,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';
import type {BackdropTheme} from '../../kit25d';

export type MindMapLeaf = {
  label: string;
  /** ঐচ্ছিক ৩য় স্তরের উপ-শাখা (২টি সংক্ষিপ্ত ট্যাগ সবচেয়ে পরিষ্কার দেখায়) */
  children?: string[];
};

export type MindMapBranch = {
  title: string;
  subtitle: string;
  detail: string;
  accent: string;
  /** এই শাখার ২–৩টি উপ-শাখা / পাতা (string অথবা {label, children}) */
  leaves: Array<string | MindMapLeaf>;
};

export type MindMapTreeProps = {
  kicker?: string;
  title?: string;
  rootTitle?: string;
  rootSubtitle?: string;
  /** ২ থেকে ৪টি প্রধান শাখা সবচেয়ে ভালো দেখায় */
  branches?: MindMapBranch[];
  theme?: BackdropTheme;
  /** ফ্রেম-সিঙ্কড UI সাউন্ড ইফেক্ট (পপ, ক্যামেরা হুশ, কার্ড চাইম) চালু রাখবে কি না */
  enableSfx?: boolean;
  /** মাল্টি-সিন কম্পোজিশনে Sequence-এর নিজস্ব ফ্রেম দৈর্ঘ্য */
  sceneDurationInFrames?: number;
};

const DEFAULT_BRANCHES: MindMapBranch[] = [
  {
    accent: '#38BDF8',
    detail: 'কঠিন পদার্থের নির্দিষ্ট আকার ও আয়তন থাকে এবং কণাগুলো খুব কাছাকাছি দৃঢ়ভাবে আবদ্ধ থাকে।',
    leaves: [
      {children: ['ধাতব', 'চৌম্বক'], label: 'লোহা'},
      {children: ['স্ফটিক', '০°C'], label: 'বরফ'},
      {children: ['কার্বন', 'কঠিনতম'], label: 'হীরা'},
    ],
    subtitle: 'নির্দিষ্ট আকার ও আয়তন',
    title: 'কঠিন পদার্থ',
  },
  {
    accent: '#F6C94E',
    detail: 'তরল পদার্থের নির্দিষ্ট আয়তন আছে কিন্তু আকার নেই — যে পাত্রে রাখা হয় তার আকার ধারণ করে।',
    leaves: [
      {children: ['H₂O', 'দ্রাবক'], label: 'পানি'},
      {children: ['তরল ধাতু', 'থার্মো.'], label: 'পারদ'},
      {children: ['জৈব', 'অদ্রবণীয়'], label: 'তেল'},
    ],
    subtitle: 'নির্দিষ্ট আয়তন, প্রবাহী',
    title: 'তরল পদার্থ',
  },
  {
    accent: '#34D399',
    detail: 'গ্যাসীয় পদার্থের নির্দিষ্ট আকার বা আয়তন নেই; কণাগুলো দ্রুত চারদিকে ছড়িয়ে পড়ে।',
    leaves: [
      {children: ['O₂', 'শ্বসন'], label: 'অক্সিজেন'},
      {children: ['N₂', '৭৮% বায়ু'], label: 'নাইট্রোজেন'},
      {children: ['মেঘ', 'বাষ্পীভবন'], label: 'জলীয় বাষ্প'},
    ],
    subtitle: 'আকার ও আয়তন অনির্দিষ্ট',
    title: 'গ্যাসীয় পদার্থ',
  },
];

/**
 * Draws a sequential orthogonal connector from a parent down to a single child:
 * parent bottom → midY trunk → horizontal bus to childX → vertical drop to childTopY.
 * Calling this per child with staggered progress makes EVERY line animate and join one-by-one!
 */
const OrthogonalPathToChild: React.FC<{
  parentX: number;
  parentBottomY: number;
  midY: number;
  childX: number;
  childTopY: number;
  color: string;
  progress: number;
  strokeWidth?: number;
  glow?: boolean;
}> = ({childTopY, childX, color, glow = false, midY, parentBottomY, parentX, progress, strokeWidth = 3}) => {
  if (progress <= 0.005) return null;

  const seg1 = Math.abs(midY - parentBottomY);
  const seg2 = Math.abs(childX - parentX);
  const seg3 = Math.abs(childTopY - midY);
  const total = Math.max(1, seg1 + seg2 + seg3);
  const drawn = total * Math.min(1, Math.max(0, progress));
  const filterStyle = glow ? {filter: `drop-shadow(0 0 8px ${color}AA)`} : undefined;

  const points =
    seg2 < 1
      ? `${parentX},${parentBottomY} ${childX},${childTopY}`
      : `${parentX},${parentBottomY} ${parentX},${midY} ${childX},${midY} ${childX},${childTopY}`;

  return (
    <g style={filterStyle}>
      <polyline
        fill="none"
        points={points}
        stroke={color}
        strokeDasharray={`${drawn} ${total + 12}`}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
      {drawn >= seg1 + seg2 - 2 && seg2 >= 1 ? (
        <circle cx={childX} cy={midY} fill={color} r={strokeWidth * 0.9} />
      ) : null}
      {progress >= 0.92 ? <circle cx={childX} cy={childTopY} fill={color} r={strokeWidth * 1.05} /> : null}
    </g>
  );
};

/**
 * Starter Template: 2.5D Sequential One-by-One Orthogonal Category Tree & Mind Map (1920×1080, 30 fps, 22s = 660f).
 * Animates strictly one branch, one leaf, and one sub-leaf at a time:
 * every 90° line draws and joins into its node right before that node pops in!
 */
export const MindMapTreeTemplate: React.FC<MindMapTreeProps> = ({
  branches = DEFAULT_BRANCHES,
  enableSfx = true,
  kicker = 'MUSE MIND MAP TREE · শ্রেণিবিভাগ ও কাঠামো',
  rootSubtitle = 'Classification of Matter',
  rootTitle = 'পদার্থের ভৌত অবস্থা',
  sceneDurationInFrames,
  theme = 'cosmos',
  title = 'একনজরে পদার্থের শ্রেণিবিভাগ',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: compDuration, fps} = useVideoConfig();
  const durationInFrames = sceneDurationInFrames ?? compDuration;
  const font = useBanglaFont();

  const safeBranches = branches.slice(0, 4);
  const bCount = Math.max(1, safeBranches.length);

  // 22s (660f) Cinematic Choreography:
  // 1) 0..32f: Root node cleanly centered (no top clipping)
  // 2) 32..108f: Pull back to wide view -> reveal ALL main branches one-by-one (line -> card)
  // 3) 108..588f: For each branch i (160f each):
  //    - Zoom IN onto Branch i (centered cleanly in frame)
  //    - First reveal its 3 leaves one-by-one (line -> pill)
  //    - Then reveal their sub-leaves one-by-one (line -> pill)
  //    - Zoom OUT cleanly so the next branch is visible, then repeat!
  // 4) 588..660f: Hero wide overview of the complete 4-level tree
  const rootCue = 6;
  const mainBranchesStart = 36;
  const mainBranchGap = 22;
  const sequenceStart = mainBranchesStart + bCount * mainBranchGap + 14; // ~116f
  const overviewCue = Math.round(durationInFrames * 0.89); // ~587f
  const perBranch = (overviewCue - sequenceStart) / bCount; // ~157f per branch

  // Vertical layout coordinates (4 clean levels above bottom card)
  const rootX = 960;
  const rootY = 186;
  const branchY = 376;
  const leafY = 532;
  const subLeafY = 668;

  const usableWidth = bCount === 4 ? 1560 : bCount === 3 ? 1320 : 1000;
  const leftStart = 960 - usableWidth / 2;
  const branchXs = safeBranches.map((_, i) =>
    bCount === 1 ? 960 : leftStart + (i / (bCount - 1)) * usableWidth,
  );
  const branchCardW = bCount === 4 ? 330 : 390;

  const isOverview = frame >= overviewCue;
  const inSequence = frame >= sequenceStart && frame < overviewCue;
  const activeIdx = inSequence
    ? Math.min(bCount - 1, Math.floor((frame - sequenceStart) / perBranch))
    : frame < sequenceStart
      ? 0
      : bCount - 1;
  const activeBranch = safeBranches[activeIdx] ?? safeBranches[0];

  // Timing helpers inside each branch's ~157-frame window:
  // +0..20f: Camera zooms IN onto Branch i
  // +20..76f: Level 2 leaves reveal strictly ONE BY ONE (line -> pill)
  // +78..134f: Level 3 sub-leaves reveal strictly ONE BY ONE (line -> pill)
  // +136..157f: Camera smoothly zooms OUT to show the next branch!
  const branchFocusStart = (i: number) => sequenceStart + i * perBranch;
  const leafRevealStart = (i: number, li: number, leafCount: number) =>
    branchFocusStart(i) + 20 + li * (52 / Math.max(1, leafCount));
  const subLeafRevealStart = (i: number, li: number, si: number, leafCount: number) =>
    branchFocusStart(i) + 76 + (li * 2 + si) * (50 / Math.max(1, leafCount * 2));

  // Build breathing Camera Keys: Root -> Wide (main branches) -> [Zoom-IN Branch i -> Hold -> Zoom-OUT] repeat -> Finale Wide
  const camKeys: Array<{frame: number; cam: {x: number; y: number; zoom: number; dolly: number; roll: number}}> = [
    {cam: {dolly: 40, roll: 0, x: 0, y: -120, zoom: 1.15}, frame: 0},
    {cam: {dolly: 0, roll: 0, x: 0, y: -40, zoom: 0.98}, frame: mainBranchesStart + 10},
    {cam: {dolly: 0, roll: 0, x: 0, y: -40, zoom: 0.98}, frame: sequenceStart - 4},
  ];
  safeBranches.forEach((_, i) => {
    const startF = branchFocusStart(i);
    const focusCam = {
      dolly: 35,
      roll: 0,
      x: (branchXs[i] - 960) * 0.48,
      y: 25,
      zoom: 1.2,
    };
    camKeys.push({cam: focusCam, frame: Math.round(startF + 20)});
    camKeys.push({cam: focusCam, frame: Math.round(startF + perBranch - 22)});
    // Pull back to wide view between branches so the next branch is clearly visible before zooming into it
    camKeys.push({
      cam: {dolly: 0, roll: 0, x: 0, y: -25, zoom: 0.97},
      frame: Math.round(startF + perBranch),
    });
  });
  camKeys.push({cam: {dolly: 0, roll: 0, x: 0, y: -20, zoom: 0.97}, frame: durationInFrames - 10});

  const cam = cameraAt(frame, camKeys);

  const rootP = spring({config: {damping: 18, stiffness: 125}, fps, frame: frame - rootCue});
  const cRoot = interpolate(rootP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cardP = prog(frame, branchFocusStart(activeIdx) + 8, 16);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {/* Frame-Synced Crisp Studio UI Sound Effects (spaced cleanly — no overlapping clutter or audio lag) */}
      {enableSfx ? (
        <>
          {/* Root Card Chime */}
          <Sequence durationInFrames={16} from={rootCue + 2}>
            <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.34} />
          </Sequence>
          {/* Main Branches Reveal Chimes (synced to visual pop peak) */}
          {safeBranches.map((b, i) => (
            <Sequence durationInFrames={16} from={Math.round(mainBranchesStart + i * mainBranchGap + 15)} key={`sfx-main-${b.title}`}>
              <Audio src={staticFile('sfx/card_reveal.wav')} volume={0.28} />
            </Sequence>
          ))}
          {/* Per-Branch: 1 Camera Zoom-IN Whoosh + 3 Clean Leaf Pops (no rapid-fire sub-leaf clicks) */}
          {safeBranches.map((b, i) => {
            const normLeaves: MindMapLeaf[] = b.leaves
              .slice(0, 3)
              .map((l) => (typeof l === 'string' ? {label: l} : l));
            const fStart = Math.round(branchFocusStart(i) + 2);
            return (
              <React.Fragment key={`sfx-branch-${b.title}`}>
                <Sequence durationInFrames={16} from={fStart}>
                  <Audio src={staticFile('sfx/whoosh_cam.wav')} volume={0.28} />
                </Sequence>
                {normLeaves.map((lf, li) => {
                  const lPopF = Math.round(leafRevealStart(i, li, normLeaves.length) + 10);
                  const subs = (lf.children ?? []).slice(0, 2);
                  return (
                    <React.Fragment key={`sfx-leaf-${lf.label}`}>
                      <Sequence durationInFrames={8} from={lPopF}>
                        <Audio src={staticFile('sfx/pop_soft.wav')} volume={0.55} />
                      </Sequence>
                      {subs.map((sub, si) => (
                        <Sequence
                          durationInFrames={7}
                          from={Math.round(subLeafRevealStart(i, li, si, normLeaves.length) + 7)}
                          key={`sfx-sub-${sub}`}
                        >
                          <Audio playbackRate={1.25} src={staticFile('sfx/pop_soft.wav')} volume={0.38} />
                        </Sequence>
                      ))}
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            );
          })}
          {/* Finale Full-Tree Overview Sparkle Chime */}
          <Sequence durationInFrames={24} from={overviewCue + 12}>
            <Audio src={staticFile('sfx/success_chime.wav')} volume={0.36} />
          </Sequence>
        </>
      ) : null}

      <StudioBackdrop frame={frame} gridStyle="dots" theme={theme} />

      <Stage camera={cam}>
        <Layer z={320}>
          <svg
            height={1080}
            style={{left: -960, opacity: 0.16, pointerEvents: 'none', position: 'absolute', top: -540}}
            viewBox="0 0 1920 1080"
            width={1920}
          >
            <circle cx={960} cy={460} fill="none" r={440} stroke="#38BDF8" strokeDasharray="8 16" strokeWidth={1.5} />
          </svg>
        </Layer>

        {/* Main 4-Level Sequential Orthogonal Tree Layer */}
        <Layer z={0}>
          <div style={{height: 1080, left: -960, position: 'absolute', top: -540, width: 1920}}>
            {/* One-by-One Animated Orthogonal Connectors SVG */}
            <svg height={1080} style={{inset: 0, pointerEvents: 'none', position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
              {safeBranches.map((b, i) => {
                const bx = branchXs[i];
                const mainLineF = mainBranchesStart + i * mainBranchGap;
                const isFocused = !isOverview && inSequence && i === activeIdx;
                const mainLineP = prog(frame, mainLineF, 18);

                const normLeaves: MindMapLeaf[] = b.leaves
                  .slice(0, 3)
                  .map((l) => (typeof l === 'string' ? {label: l} : l));
                const leafSpread = bCount === 4 ? 255 : 340;
                const leafXs = normLeaves.map((_, li) =>
                  normLeaves.length === 1 ? bx : bx - leafSpread / 2 + (li / (normLeaves.length - 1)) * leafSpread,
                );

                return (
                  <g key={`seq-${b.title}`} opacity={inSequence && !isFocused ? 0.45 : 1}>
                    {/* 1. Root → Main Branch i line reveals during wide view */}
                    <OrthogonalPathToChild
                      childTopY={branchY - 54}
                      childX={bx}
                      color={b.accent}
                      glow={isFocused || isOverview || !inSequence}
                      midY={284}
                      parentBottomY={rootY + 54}
                      parentX={rootX}
                      progress={mainLineP}
                      strokeWidth={isFocused || isOverview ? 3.5 : 2.6}
                    />

                    {/* 2. Branch i → Leaf li (first all leaves one-by-one) → THEN Sub-Leaves one-by-one */}
                    {normLeaves.map((lf, li) => {
                      const lx = leafXs[li];
                      const lStart = leafRevealStart(i, li, normLeaves.length);
                      const leafLineP = prog(frame, lStart, 12);
                      const subs = (lf.children ?? []).slice(0, 2);
                      const subSpread = bCount === 4 ? 66 : 82;

                      return (
                        <React.Fragment key={lf.label}>
                          <OrthogonalPathToChild
                            childTopY={leafY - 24}
                            childX={lx}
                            color={b.accent}
                            glow={isFocused || isOverview}
                            midY={466}
                            parentBottomY={branchY + 52}
                            parentX={bx}
                            progress={leafLineP}
                            strokeWidth={isFocused || isOverview ? 3 : 2.2}
                          />

                          {subs.map((sub, si) => {
                            const sx = subs.length === 1 ? lx : lx + (si === 0 ? -subSpread / 2 : subSpread / 2);
                            const sStart = subLeafRevealStart(i, li, si, normLeaves.length);
                            const subLineP = prog(frame, sStart, 9);
                            return (
                              <OrthogonalPathToChild
                                childTopY={subLeafY - 19}
                                childX={sx}
                                color={b.accent}
                                glow={isFocused}
                                key={sub}
                                midY={604}
                                parentBottomY={leafY + 24}
                                parentX={lx}
                                progress={subLineP}
                                strokeWidth={2}
                              />
                            );
                          })}
                        </React.Fragment>
                      );
                    })}
                  </g>
                );
              })}
            </svg>

            {/* Level 0: Root Hero Card */}
            <div
              style={{
                left: rootX - 245,
                opacity: cRoot,
                position: 'absolute',
                top: rootY - 54,
                transform: `scale(${interpolate(cRoot, [0, 1], [0.85, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
                width: 490,
              }}
            >
              <GlassCard
                accent="#7DD3FC"
                borderRadius={24}
                focused
                padding="18px 30px"
                sheenProgress={prog(frame, rootCue + 10, 34)}
                style={{border: '2px solid rgba(125, 211, 252, 0.72)', textAlign: 'center'}}
              >
                <div style={{color: '#FFFFFF', fontSize: 38, lineHeight: 1.2}}>{rootTitle}</div>
                {rootSubtitle ? <div style={{color: '#93C5FD', fontSize: 20, marginTop: 4}}>{rootSubtitle}</div> : null}
              </GlassCard>
            </div>

            {/* Level 1, 2 & 3 Nodes (Main Branches first -> then Zoom-In per branch -> Leaves -> Sub-Leaves!) */}
            {safeBranches.map((b, i) => {
              const bx = branchXs[i];
              const mainCardF = mainBranchesStart + i * mainBranchGap + 14;
              const bEnter = spring({config: {damping: 18, stiffness: 130}, fps, frame: frame - mainCardF});
              const cb = interpolate(bEnter, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              const isFocused = !isOverview && inSequence && i === activeIdx;

              const normLeaves: MindMapLeaf[] = b.leaves
                .slice(0, 3)
                .map((l) => (typeof l === 'string' ? {label: l} : l));
              const leafSpread = bCount === 4 ? 255 : 340;
              const leafXs = normLeaves.map((_, li) =>
                normLeaves.length === 1 ? bx : bx - leafSpread / 2 + (li / (normLeaves.length - 1)) * leafSpread,
              );

              return (
                <React.Fragment key={b.title}>
                  {/* Level 1: Primary Branch Card */}
                  {cb > 0.01 ? (
                    <div
                      style={{
                        left: bx - branchCardW / 2,
                        opacity: cb * (inSequence && !isFocused ? 0.58 : 1),
                        position: 'absolute',
                        top: branchY - 54,
                        transform: `translateY(${(1 - cb) * 16}px) scale(${isFocused ? 1.04 : 1})`,
                        width: branchCardW,
                      }}
                    >
                      <GlassCard
                        accent={b.accent}
                        borderRadius={20}
                        focused={isFocused || isOverview || !inSequence}
                        padding="16px 22px"
                        sheenProgress={prog(frame, branchFocusStart(i) + 14, 28)}
                        style={{border: `1.5px solid ${b.accent}${isFocused ? 'DD' : '88'}`, textAlign: 'center'}}
                      >
                        <div style={{alignItems: 'center', display: 'flex', gap: 10, justifyContent: 'center'}}>
                          <span
                            style={{
                              alignItems: 'center',
                              background: b.accent,
                              borderRadius: '50%',
                              color: '#071424',
                              display: 'inline-flex',
                              fontSize: 19,
                              height: 32,
                              justifyContent: 'center',
                              width: 32,
                            }}
                          >
                            {toBanglaNum(i + 1)}
                          </span>
                          <span style={{color: '#FFFFFF', fontSize: 28, lineHeight: 1.2}}>{b.title}</span>
                        </div>
                        <div style={{color: b.accent, fontSize: 19, marginTop: 6}}>{b.subtitle}</div>
                      </GlassCard>
                    </div>
                  ) : null}

                  {/* Level 2: Leaf Pills (all 3 leaves reveal one-by-one first!) */}
                  {normLeaves.map((lf, li) => {
                    const lx = leafXs[li];
                    const lStart = leafRevealStart(i, li, normLeaves.length);
                    const lP = spring({
                      config: {damping: 18, stiffness: 140},
                      fps,
                      frame: frame - (lStart + 10),
                    });
                    const cl = interpolate(lP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                    const subs = (lf.children ?? []).slice(0, 2);
                    const subSpread = bCount === 4 ? 66 : 82;

                    return (
                      <React.Fragment key={lf.label}>
                        {cl > 0.01 ? (
                          <div
                            style={{
                              backdropFilter: 'blur(10px)',
                              background: isFocused || isOverview ? 'rgba(9, 25, 45, 0.92)' : 'rgba(9, 25, 45, 0.72)',
                              border: `1.5px solid ${b.accent}${isFocused || isOverview ? 'CC' : '55'}`,
                              borderRadius: 14,
                              boxShadow: isFocused ? `0 0 18px ${b.accent}44` : '0 6px 14px rgba(0,0,0,0.35)',
                              color: '#FFFFFF',
                              fontSize: 21,
                              left: lx,
                              opacity: cl * (inSequence && !isFocused ? 0.5 : 1),
                              padding: '8px 18px',
                              position: 'absolute',
                              top: leafY,
                              transform: `translate(-50%, -50%) scale(${0.82 + cl * 0.18})`,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {lf.label}
                          </div>
                        ) : null}

                        {/* Level 3: Sub-Leaf Micro-Pills (reveal one-by-one AFTER all Level 2 leaves appear!) */}
                        {subs.map((sub, si) => {
                          const sx = subs.length === 1 ? lx : lx + (si === 0 ? -subSpread / 2 : subSpread / 2);
                          const sStart = subLeafRevealStart(i, li, si, normLeaves.length);
                          const sP = spring({
                            config: {damping: 18, stiffness: 145},
                            fps,
                            frame: frame - (sStart + 7),
                          });
                          const cs = interpolate(sP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                          if (cs <= 0.01) return null;

                          return (
                            <div
                              key={sub}
                              style={{
                                background: 'rgba(8, 22, 40, 0.88)',
                                border: `1px solid ${b.accent}88`,
                                borderRadius: 10,
                                color: '#CFE5FA',
                                fontSize: 16,
                                left: sx,
                                opacity: cs * (inSequence && !isFocused ? 0.45 : 0.95),
                                padding: '5px 10px',
                                position: 'absolute',
                                top: subLeafY,
                                transform: `translate(-50%, -50%) scale(${0.82 + cs * 0.18})`,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {sub}
                            </div>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </Layer>

        {/* Fixed Screen HUD Overlay */}
        <ScreenLayer>
          <TitleBadge fontFamily={font} frame={frame} hideAfterFrames={105} kicker={kicker} title={title} />

          {/* Bottom Floating-Notch Explanation GlassCard */}
          <div
            style={{
              bottom: 106,
              left: 165,
              opacity: frame >= sequenceStart + 14 ? cardP : 0,
              position: 'absolute',
              right: 165,
              transform: `translateY(${(1 - cardP) * 16}px)`,
            }}
          >
            <div
              style={{
                background: isOverview ? '#F6C94E' : activeBranch.accent,
                border: '3px solid #091B33',
                borderRadius: 99,
                boxShadow: `0 0 24px ${(isOverview ? '#F6C94E' : activeBranch.accent)}66`,
                color: '#071424',
                fontSize: 22,
                left: 34,
                padding: '6px 24px',
                position: 'absolute',
                top: -21,
                zIndex: 6,
              }}
            >
              {isOverview
                ? `সম্পূর্ণ মাইন্ড ম্যাপ · ${rootTitle}`
                : `শাখা ${toBanglaNum(activeIdx + 1)} · ${activeBranch.title}`}
            </div>
            <GlassCard
              accent={isOverview ? '#F6C94E' : activeBranch.accent}
              borderRadius={22}
              focused
              padding="30px 38px 22px"
              style={{border: `1.5px solid ${(isOverview ? '#F6C94E' : activeBranch.accent)}99`}}
            >
              <div style={{color: '#F3F8FF', fontSize: 28, lineHeight: 1.42}}>
                {isOverview
                  ? `${rootTitle}-কে প্রধানত ${toBanglaNum(bCount)}টি ভাগে ভাগ করা হয়: ${safeBranches.map((b) => b.title).join(', ')}।`
                  : activeBranch.detail}
              </div>
            </GlassCard>
          </div>

          <StepProgressBar
            activeIndex={activeIdx}
            fontFamily={font}
            frame={frame}
            steps={safeBranches.map((b) => b.title)}
          />
          <CinemaGrade vignette={0.28} />
        </ScreenLayer>
      </Stage>
    </AbsoluteFill>
  );
};
