/**
 * KenBurnsGridMontageTemplate
 * ২/৩-ছবির সিনেম্যাটিক B-Roll কোলাজ + Ken Burns প্যান-জুম (Remotion)
 *
 * দৈর্ঘ্য: 330 frames @ 30fps (১১ সেকেন্ড), 1920×1080
 * শুধু `remotion` লাগে।
 *
 * লেআউট
 *   'triptych-3'    তিনটি সমান উল্লম্ব ফ্রেম
 *   'split-asym-3'  বাঁয়ে বড় ১টি + ডানে উপর-নিচে ২টি
 *   'dual-wide'     পাশাপাশি দুটি চওড়া ফ্রেম (slots-এর প্রথম ২টি)
 *
 * টাইমলাইন
 *   0–25f   ফিল্ম-ফ্রেমগুলো rotateY/স্লাইড-ইনে আসে (whoosh_cam.wav)
 *   0–330f  প্রতিটি ছবিতে ভিন্ন দিকে ধীর Ken Burns (zoomDir) — কখনো স্থির থাকে না
 *   প্রতি ৯০f এক-একটি স্লটে `focused` গ্লো সরে যায়; ওই স্লটের ক্যাপশন ব্যাজ উজ্জ্বল হয়
 *
 * ── Root.tsx ───────────────────────────────────────────────────
 * <Composition
 *   id="KenBurnsGridMontage"
 *   component={KenBurnsGridMontageTemplate}
 *   width={1920} height={1080} fps={30}
 *   durationInFrames={KEN_BURNS_GRID_MONTAGE_DURATION}
 *   defaultProps={kenBurnsGridMontageDefaultProps}
 * />
 *
 * ছবি: `imagePath` 'http…' হলে সরাসরি URL, নইলে public/ ফোল্ডারের পাথ (staticFile)।
 * ছবি না থাকলে গ্র্যাডিয়েন্ট + ফ্রেম-নম্বর প্লেসহোল্ডার দেখায়।
 * pan-left / pan-right-এ প্যানের জন্য স্কেল 1.10 → 1.18 (কিনারা দেখা যাওয়া ঠেকাতে),
 * zoom in/out-এ 1.0 ↔ 1.12।
 * আর্কাইভ ছবি ব্যবহারে অধিকার/ক্রেডিট নিজে যাচাই করুন — `creditBn`-এ ক্রেডিট দিন।
 */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useBanglaFont} from '../../kit25d';

/* ───────────────────────────── Types ───────────────────────────── */

export type MontageLayout = 'triptych-3' | 'split-asym-3' | 'dual-wide';
export type ZoomDir = 'in' | 'out' | 'pan-left' | 'pan-right';

export interface MontageSlot {
	imagePath?: string;
	captionBn: string;
	zoomDir: ZoomDir;
	/** ঐচ্ছিক ক্রেডিট লাইন, যেমন "ছবি: জাতীয় আর্কাইভ" */
	creditBn?: string;
}

export type KenBurnsGridMontageProps = {
	layout: MontageLayout;
	chapterKickerBn?: string;
	headlineBn: string;
	slots: MontageSlot[];
	enableSfx?: boolean;
	accentColor?: string;
	sfxWhooshSrc?: string;
	sfxTickSrc?: string;
};

export const KEN_BURNS_GRID_MONTAGE_DURATION = 330;

export const kenBurnsGridMontageDefaultProps: KenBurnsGridMontageProps = {
	layout: 'split-asym-3',
	chapterKickerBn: 'অধ্যায় ০২',
	headlineBn: 'শহরটা যেভাবে বদলে গেল',
	slots: [
		{captionBn: 'পুরোনো বন্দর, ভোরের কুয়াশা', zoomDir: 'in', creditBn: 'ছবি: আর্কাইভ (উদাহরণ)'},
		{captionBn: 'কারখানার প্রথম শিফট', zoomDir: 'pan-left'},
		{captionBn: 'নদীর ধারে নতুন বসতি', zoomDir: 'pan-right'},
	],
	enableSfx: false,
	accentColor: '#F2B544',
};

/* ───────────────────────────── Helpers ───────────────────────────── */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = (v: number | string) => String(v).replace(/\d/g, (d) => BN[Number(d)]);
const FONT = '"Hind Siliguri", "Noto Sans Bengali", "Kalpurush", "Segoe UI", system-ui, sans-serif';
const FOCUS_PERIOD = 90;

const AREA = {x: 80, y: 236, w: 1760, h: 712};
const GAP = 24;

interface Rect {
	x: number;
	y: number;
	w: number;
	h: number;
}

const getRects = (layout: MontageLayout): Rect[] => {
	const {x, y, w, h} = AREA;
	if (layout === 'triptych-3') {
		const cw = (w - GAP * 2) / 3;
		return [0, 1, 2].map((i) => ({x: x + i * (cw + GAP), y, w: cw, h}));
	}
	if (layout === 'dual-wide') {
		const cw = (w - GAP) / 2;
		return [0, 1].map((i) => ({x: x + i * (cw + GAP), y, w: cw, h}));
	}
	const lw = 1060;
	const rw = w - lw - GAP;
	const rh = (h - GAP) / 2;
	return [
		{x, y, w: lw, h},
		{x: x + lw + GAP, y, w: rw, h: rh},
		{x: x + lw + GAP, y: y + rh + GAP, w: rw, h: rh},
	];
};

const kenBurns = (dir: ZoomDir, frame: number, total: number) => {
	const e = Easing.inOut(Easing.sin);
	const t = e(clamp01(frame / total));
	switch (dir) {
		case 'in':
			return {scale: 1 + 0.12 * t, tx: -1.2 * t, ty: -0.8 * t};
		case 'out':
			return {scale: 1.12 - 0.12 * t, tx: 1.2 * t - 1.2, ty: 0.8 * t - 0.8};
		case 'pan-left':
			return {scale: 1.1 + 0.08 * t, tx: 4 - 8 * t, ty: -0.6 * t};
		default:
			return {scale: 1.1 + 0.08 * t, tx: -4 + 8 * t, ty: 0.6 * t - 0.6};
	}
};

const PLACEHOLDER_HUES = [212, 28, 160];

/* ───────────────────────────── Component ───────────────────────────── */

export const KenBurnsGridMontageTemplate: React.FC<Partial<KenBurnsGridMontageProps>> = (rawProps) => {
	const banglaFont = useBanglaFont();
	const props = {...kenBurnsGridMontageDefaultProps, ...rawProps};
	const {
		layout,
		chapterKickerBn,
		headlineBn,
		enableSfx = false,
		accentColor: accent = '#F2B544',
		sfxWhooshSrc = 'sfx/whoosh_cam.wav',
		sfxTickSrc = 'sfx/tick_light.wav',
	} = props;
	const rects = getRects(layout);
	const slots = props.slots.slice(0, rects.length);
	const n = slots.length;

	const frame = useCurrentFrame();
	const {width, fps} = useVideoConfig();

	const titleIn = spring({frame: frame - 6, fps, config: {damping: 200}, durationInFrames: 26});

	/* ফোকাস: প্রতি ৯০ ফ্রেমে পরের স্লট */
	const cyc = Math.floor(frame / FOCUS_PERIOD) % n;
	const prev = (cyc - 1 + n) % n;
	const local = frame % FOCUS_PERIOD;
	const ramp = clamp01(local / 12);
	const focusOf = (i: number) => {
		if (i === cyc) return ramp;
		if (i === prev && frame >= FOCUS_PERIOD) return 1 - ramp;
		return 0;
	};

	const srcOf = (p: string) => (/^(https?:|data:)/.test(p) ? p : staticFile(p));

	return (
		<AbsoluteFill style={{background: '#0A0D18', fontFamily: `${banglaFont}, ${FONT}`, color: '#fff', overflow: 'hidden'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 25%, #1B2243 0%, #0A0D18 70%)'}} />

			<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${width / 1920})`, transformOrigin: '0 0'}}>
				{/* শিরোনাম */}
				<div style={{position: 'absolute', left: AREA.x, top: 46, opacity: titleIn, transform: `translateY(${(1 - titleIn) * 16}px)`}}>
					{chapterKickerBn && (
						<div style={{display: 'inline-block', fontSize: 22, fontWeight: 700, color: '#0A0D18', background: accent, padding: '2px 16px', borderRadius: 999, marginBottom: 8}}>
							{chapterKickerBn}
						</div>
					)}
					<div style={{fontSize: 66, fontWeight: 700, lineHeight: 1.25}}>{headlineBn}</div>
				</div>

				{/* ফ্রেমগুলো */}
				<div style={{position: 'absolute', inset: 0, perspective: 1800}}>
					{slots.map((slot, i) => {
						const r = rects[i];
						const dir = Math.sign(r.x + r.w / 2 - 960);
						const e = spring({frame: frame - i * 4, fps, config: {damping: 16, stiffness: 110, mass: 0.8}, durationInFrames: 25});
						const op = clamp01((frame - i * 4) / 10);
						const fo = focusOf(i);
						const kb = kenBurns(slot.zoomDir, frame, 330);
						const hue = PLACEHOLDER_HUES[i % 3];
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: r.x,
									top: r.y,
									width: r.w,
									height: r.h,
									opacity: op,
									transform: `rotateY(${dir * 38 * (1 - e)}deg) translateX(${dir * 140 * (1 - e)}px) translateY(${dir === 0 ? (1 - e) * 60 : 0}px)`,
									transformOrigin: dir >= 0 ? '0% 50%' : '100% 50%',
								}}
							>
								<div
									style={{
										position: 'absolute',
										inset: 0,
										borderRadius: 12,
										overflow: 'hidden',
										border: `3px solid ${fo > 0.01 ? accent : 'rgba(255,255,255,0.2)'}`,
										boxShadow: `0 14px 50px rgba(0,0,0,0.55), 0 0 ${46 * fo}px ${accent}${Math.round(fo * 120).toString(16).padStart(2, '0')}`,
										background: '#10142A',
									}}
								>
									{/* ছবি / প্লেসহোল্ডার */}
									<div style={{position: 'absolute', inset: 0, transform: `translate(${kb.tx}%, ${kb.ty}%) scale(${kb.scale})`, transformOrigin: '50% 50%'}}>
										{slot.imagePath ? (
											<Img src={srcOf(slot.imagePath)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
										) : (
											<div style={{width: '100%', height: '100%', background: `radial-gradient(ellipse at 30% 30%, hsl(${hue + 30},55%,34%) 0%, transparent 60%), linear-gradient(135deg, hsl(${hue},45%,24%), hsl(${hue + 40},50%,10%))`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
												<div style={{fontSize: 150, fontWeight: 700, opacity: 0.22, lineHeight: 1}}>{toBn(String(i + 1).padStart(2, '0'))}</div>
												<div style={{fontSize: 24, opacity: 0.4, marginTop: 8}}>ছবি যোগ করুন</div>
											</div>
										)}
									</div>

									{/* গ্রেড + ভিনিয়েট */}
									<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
									<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '38%', background: 'linear-gradient(0deg, rgba(5,7,16,0.82) 0%, transparent 100%)'}} />
									<div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${0.1 * fo})`, mixBlendMode: 'overlay'}} />

									{/* কর্নার মার্ক (ফোকাসে) */}
									{[
										{l: 14, t: 14, bx: 'Left', by: 'Top'},
										{l: r.w - 50, t: 14, bx: 'Right', by: 'Top'},
										{l: 14, t: r.h - 50, bx: 'Left', by: 'Bottom'},
										{l: r.w - 50, t: r.h - 50, bx: 'Right', by: 'Bottom'},
									].map((c, k) => (
										<div
											key={k}
											style={{
												position: 'absolute',
												left: c.l,
												top: c.t,
												width: 36,
												height: 36,
												opacity: fo,
												[`border${c.bx}`]: `3px solid ${accent}`,
												[`border${c.by}`]: `3px solid ${accent}`,
											}}
										/>
									))}

									{/* ক্যাপশন ব্যাজ */}
									<div style={{position: 'absolute', left: 22, bottom: 20, right: 22}}>
										<div
											style={{
												display: 'inline-flex',
												alignItems: 'center',
												gap: 14,
												padding: '8px 20px 8px 8px',
												borderRadius: 999,
												background: fo > 0.5 ? accent : 'rgba(10,13,24,0.72)',
												color: fo > 0.5 ? '#0A0D18' : '#fff',
												opacity: 0.55 + 0.45 * fo,
												transform: `translateY(${(1 - fo) * 4}px)`,
												backdropFilter: 'blur(10px)',
												border: `2px solid ${fo > 0.5 ? accent : 'rgba(255,255,255,0.18)'}`,
												maxWidth: '100%',
												boxSizing: 'border-box',
											}}
										>
											<span style={{width: 40, height: 40, borderRadius: '50%', background: fo > 0.5 ? '#0A0D18' : accent, color: fo > 0.5 ? accent : '#0A0D18', fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
												{toBn(i + 1)}
											</span>
											<span style={{fontSize: layout === 'triptych-3' ? 24 : 27, fontWeight: 600, lineHeight: 1.3}}>{slot.captionBn}</span>
										</div>
										{slot.creditBn && (
											<div style={{fontSize: 18, color: 'rgba(255,255,255,0.7)', marginTop: 6, marginLeft: 12, opacity: 0.6 + 0.4 * fo}}>{slot.creditBn}</div>
										)}
									</div>
								</div>
							</div>
						);
					})}
				</div>

				{/* ফোকাস-ট্র্যাক */}
				<div style={{position: 'absolute', left: AREA.x, top: 984, width: AREA.w, display: 'flex', gap: 12, opacity: clamp01((frame - 20) / 14)}}>
					{slots.map((s, i) => {
						const fo = focusOf(i);
						const fill = i === cyc ? clamp01(local / FOCUS_PERIOD) : i === prev && frame >= FOCUS_PERIOD ? 1 : 0;
						return (
							<div key={i} style={{flex: 1}}>
								<div style={{height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.14)', overflow: 'hidden'}}>
									<div style={{height: 5, width: `${(i === cyc ? fill : 0) * 100}%`, background: accent}} />
								</div>
								<div style={{fontSize: 20, marginTop: 8, color: fo > 0.5 ? '#fff' : '#8E96B3', fontWeight: fo > 0.5 ? 700 : 500}}>
									{toBn(i + 1)} · {s.captionBn}
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* SFX */}
			{enableSfx && (
				<>
					<Sequence from={0} durationInFrames={40}>
						<Audio src={staticFile(sfxWhooshSrc)} />
					</Sequence>
					{[90, 180, 270].map((f) => (
						<Sequence key={f} from={f} durationInFrames={20}>
							<Audio src={staticFile(sfxTickSrc)} volume={0.5} />
						</Sequence>
					))}
				</>
			)}
		</AbsoluteFill>
	);
};

export default KenBurnsGridMontageTemplate;
