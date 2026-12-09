/**
 * StockCrashSpikeChartTemplate
 * অর্থনীতি / সংকট লাইন চার্ট ও ইভেন্ট কলআউট (Remotion)
 *
 * দৈর্ঘ্য: 390 frames @ 30fps (১৩ সেকেন্ড), 1920×1080
 * শুধু `remotion` লাগে। GlassCard, TargetReticle, toBanglaNum — সব এই ফাইলের ভেতরেই
 * আছে; চাইলে নিজের kit-এর সংস্করণ দিয়ে বদলে নিন।
 *
 * টাইমলাইন
 *   0–25f    গ্রিড, অক্ষ ও শিরোনাম এন্টার
 *   30–240f  কার্ভ আঁকা (strokeDashoffset) + এরিয়া গ্র্যাডিয়েন্ট + গ্লোয়িং ডট + লাইভ কাউন্টার
 *            প্রতিটি ইভেন্টে ১২f পজ → TargetReticle + কলআউট পিন
 *   250–390f পূর্ণ গ্রাফ হোল্ড + কী-ইনসাইট বার + সোর্স নোট
 *
 * ── Root.tsx ───────────────────────────────────────────────────
 * <Composition
 *   id="StockCrashSpikeChart"
 *   component={StockCrashSpikeChartTemplate}
 *   width={1920} height={1080} fps={30}
 *   durationInFrames={STOCK_CRASH_SPIKE_DURATION}
 *   defaultProps={stockCrashSpikeChartDefaultProps}
 * />
 *
 * SFX (enableSfx={true}): public/sfx/console_beep.wav ও public/sfx/wrong_buzz.wav লাগবে।
 * ডিফল্ট ডেটা কাল্পনিক।
 */
import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Audio,
	Sequence,
	interpolate,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {useBanglaFont} from '../../kit25d';

/* ───────────────────────────── Types ───────────────────────────── */

export type Sentiment = 'crash' | 'boom' | 'neutral';

export interface StockCrashEvent {
	pointIndex: number;
	tagBn: string;
	descBn: string;
	sentiment: Sentiment;
}

export type StockCrashSpikeChartProps = {
	titleBn: string;
	subtitleBn: string;
	/** যেমন '%' বা 'বিলিয়ন ডলার' */
	unitSuffixBn: string;
	/** ৮–১২টি পয়েন্ট সবচেয়ে ভালো দেখায় */
	points: Array<{labelBn: string; value: number}>;
	/** ২–৩টি কী-ইভেন্ট */
	events: StockCrashEvent[];
	sourceTextBn: string;
	enableSfx?: boolean;
	/** staticFile-এর পাথ (ঐচ্ছিক) */
	sfxBeepSrc?: string;
	sfxBuzzSrc?: string;
};

export const STOCK_CRASH_SPIKE_DURATION = 390;

export const stockCrashSpikeChartDefaultProps: StockCrashSpikeChartProps = {
	titleBn: 'বাজার সূচকের দশ বছর',
	subtitleBn: 'উত্থান, ধস, আবার উত্থান — কাল্পনিক সূচক (শুরু = ১০০)',
	unitSuffixBn: 'পয়েন্ট',
	points: [
		{labelBn: '২০১৫', value: 100},
		{labelBn: '২০১৬', value: 112},
		{labelBn: '২০১৭', value: 131},
		{labelBn: '২০১৮', value: 126},
		{labelBn: '২০১৯', value: 84},
		{labelBn: '২০২০', value: 97},
		{labelBn: '২০২১', value: 141},
		{labelBn: '২০২২', value: 176},
		{labelBn: '২০২৩', value: 152},
		{labelBn: '২০২৪', value: 203},
	],
	events: [
		{pointIndex: 1, tagBn: 'সুদের হার ঘোষণা', descBn: 'কেন্দ্রীয় ব্যাংকের সিদ্ধান্তে বাজার সতর্ক হয়', sentiment: 'neutral'},
		{pointIndex: 4, tagBn: 'বাজার ধস', descBn: 'এক বছরেই সূচক প্রায় ৩৩% নেমে যায়', sentiment: 'crash'},
		{pointIndex: 7, tagBn: 'রেকর্ড উত্থান', descBn: 'সস্তা ঋণের প্রবাহে সূচক সর্বকালের শীর্ষে', sentiment: 'boom'},
	],
	sourceTextBn: 'সূত্র: কাল্পনিক ডেটা — প্রকাশের আগে প্রকৃত সূত্র বসান',
	enableSfx: false,
};

/* ───────────────────────────── Constants ───────────────────────────── */

const X0 = 160;
const X1 = 1760;
const Y0 = 210;
const Y1 = 860;
const DRAW_START = 30;
const DRAW_END = 240;
const PAUSE = 12;
const SAMPLES = 24;
const CARD_W = 400;
const CARD_H = 134;

const C = {
	bgA: '#1B2243',
	bgB: '#0C101E',
	text: '#EDEFF7',
	muted: '#8E96B3',
	line: '#5ED0E8',
	grid: '#FFFFFF',
	crash: '#FF4D5E',
	boom: '#3DDC97',
	neutral: '#F2B544',
};
const FONT =
	'"Hind Siliguri", "Noto Sans Bengali", "Kalpurush", "Segoe UI", system-ui, sans-serif';

const sentimentColor = (s: Sentiment) => C[s];

/* ───────────────────────────── Helpers ───────────────────────────── */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const clamp01 = (v: number) => clamp(v, 0, 1);

const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const toBanglaNum = (v: number | string): string =>
	String(v).replace(/\d/g, (d) => BN[Number(d)]).replace(/-/g, '−');

const fmtNum = (v: number): string =>
	toBanglaNum(v.toLocaleString('en-IN', {maximumFractionDigits: 1}));

const niceTicks = (min: number, max: number, count = 5) => {
	const pad = (max - min || 1) * 0.08;
	const lo0 = min - pad;
	const hi0 = max + pad;
	const raw = (hi0 - lo0) / (count - 1);
	const pow = Math.pow(10, Math.floor(Math.log10(raw)));
	const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((st) => st >= raw) ?? raw;
	const lo = Math.floor(lo0 / step) * step;
	const hi = Math.ceil(hi0 / step) * step;
	const ticks: number[] = [];
	for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Number(v.toFixed(6)));
	return {lo, hi, ticks};
};

/** মনোটোন কিউবিক — ওভারশুট ছাড়া মসৃণ কার্ভ */
const makeMonotone = (ys: number[]) => {
	const n = ys.length;
	const d: number[] = [];
	for (let i = 0; i < n - 1; i++) d.push(ys[i + 1] - ys[i]);
	const m: number[] = new Array(n).fill(0);
	m[0] = d[0];
	m[n - 1] = d[n - 2];
	for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
	for (let i = 0; i < n - 1; i++) {
		if (d[i] === 0) {
			m[i] = 0;
			m[i + 1] = 0;
		} else {
			const a = m[i] / d[i];
			const b = m[i + 1] / d[i];
			const s2 = a * a + b * b;
			if (s2 > 9) {
				const tau = 3 / Math.sqrt(s2);
				m[i] = tau * a * d[i];
				m[i + 1] = tau * b * d[i];
			}
		}
	}
	return (t: number) => {
		const i = Math.min(n - 2, Math.max(0, Math.floor(t)));
		const u = clamp(t - i, 0, 1);
		const u2 = u * u;
		const u3 = u2 * u;
		return (
			(2 * u3 - 3 * u2 + 1) * ys[i] +
			(u3 - 2 * u2 + u) * m[i] +
			(-2 * u3 + 3 * u2) * ys[i + 1] +
			(u3 - u2) * m[i + 1]
		);
	};
};

/* ───────────────────────────── Small parts ───────────────────────────── */

const GlassCard: React.FC<{style?: React.CSSProperties; border?: string; children: React.ReactNode}> = ({
	style,
	border = 'rgba(255,255,255,0.16)',
	children,
}) => (
	<div
		style={{
			background: 'linear-gradient(145deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
			border: `2px solid ${border}`,
			borderRadius: 18,
			backdropFilter: 'blur(14px)',
			boxShadow: '0 10px 40px rgba(0,0,0,0.35)',
			boxSizing: 'border-box',
			...style,
		}}
	>
		{children}
	</div>
);

const TargetReticle: React.FC<{x: number; y: number; color: string; scale: number; opacity: number; frame: number}> = ({
	x,
	y,
	color,
	scale,
	opacity,
	frame,
}) => (
	<g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
		<circle r={30} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray="10 8" transform={`rotate(${frame * 3})`} />
		<circle r={16} fill="none" stroke={color} strokeWidth={2} opacity={0.8} />
		{[0, 90, 180, 270].map((a) => (
			<line key={a} x1={0} x2={0} y1={-44} y2={-32} stroke={color} strokeWidth={3} strokeLinecap="round" transform={`rotate(${a})`} />
		))}
	</g>
);

/* ───────────────────────────── Component ───────────────────────────── */

export const StockCrashSpikeChartTemplate: React.FC<Partial<StockCrashSpikeChartProps>> = (rawProps) => {
	const banglaFont = useBanglaFont();
	const props = {...stockCrashSpikeChartDefaultProps, ...rawProps};
	const {
		titleBn,
		subtitleBn,
		unitSuffixBn,
		points,
		sourceTextBn,
		enableSfx = false,
		sfxBeepSrc = 'sfx/console_beep.wav',
		sfxBuzzSrc = 'sfx/wrong_buzz.wav',
	} = props;

	const frame = useCurrentFrame();
	const {width, fps} = useVideoConfig();
	const n = points.length;

	const withUnit = (v: number) => `${fmtNum(v)}${unitSuffixBn.length > 1 ? ' ' : ''}${unitSuffixBn}`;

	/* ── জ্যামিতি (একবার হিসাব) ── */
	const geo = useMemo(() => {
		const values = points.map((p) => p.value);
		const {lo, hi, ticks} = niceTicks(Math.min(...values), Math.max(...values));
		const xOf = (t: number) => X0 + (t / Math.max(1, n - 1)) * (X1 - X0);
		const yOf = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
		const f = makeMonotone(values);

		const total = (n - 1) * SAMPLES;
		const sx: number[] = [];
		const sy: number[] = [];
		const cum: number[] = [0];
		for (let k = 0; k <= total; k++) {
			const t = k / SAMPLES;
			sx.push(xOf(t));
			sy.push(yOf(f(t)));
			if (k > 0) cum.push(cum[k - 1] + Math.hypot(sx[k] - sx[k - 1], sy[k] - sy[k - 1]));
		}
		const d = sx.map((x, k) => `${k === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${sy[k].toFixed(2)}`).join(' ');
		const length = cum[cum.length - 1];
		const lenAt = (pos: number) => {
			const k = clamp(pos * SAMPLES, 0, total);
			const i = Math.min(total - 1, Math.floor(k));
			return cum[i] + (cum[i + 1] - cum[i]) * (k - i);
		};

		// ইভেন্ট: সাজানো + পৌঁছানোর ফ্রেম
		const events = [...props.events]
			.map((e) => ({...e, pointIndex: clamp(Math.round(e.pointIndex), 0, n - 1)}))
			.sort((a, b) => a.pointIndex - b.pointIndex);
		const M = DRAW_END - DRAW_START - PAUSE * events.length;
		const withReach = events.map((e, k) => ({
			...e,
			reach: Math.round(DRAW_START + (e.pointIndex / Math.max(1, n - 1)) * M + PAUSE * k),
		}));

		// কী-ইনসাইট
		let peak = 0;
		let trough = 0;
		let worstDrop = 0;
		let worstAt = -1;
		values.forEach((v, i) => {
			if (v > values[peak]) peak = i;
			if (v < values[trough]) trough = i;
			if (i > 0) {
				const ch = ((v - values[i - 1]) / values[i - 1]) * 100;
				if (ch < worstDrop) {
					worstDrop = ch;
					worstAt = i;
				}
			}
		});

		return {lo, hi, ticks, xOf, yOf, f, d, length, lenAt, events: withReach, M, peak, trough, worstDrop, worstAt, values};
	}, [points, props.events, n]);

	/* ── সময়-বিকৃতি: ইভেন্টে পজ ── */
	let paused = 0;
	let pauseEvent: (typeof geo.events)[number] | undefined;
	for (const e of geo.events) {
		if (frame >= e.reach + PAUSE) paused += PAUSE;
		else if (frame > e.reach) {
			paused += frame - e.reach;
			pauseEvent = e;
		}
	}
	const moved = clamp(frame - DRAW_START - paused, 0, geo.M);
	const pos = (moved / geo.M) * (n - 1);
	const curVal = geo.f(pos);
	const dotX = geo.xOf(pos);
	const dotY = geo.yOf(curVal);
	const drawnLen = geo.lenAt(pos);
	const drawing = frame >= DRAW_START;
	const dotColor = pauseEvent ? sentimentColor(pauseEvent.sentiment) : C.line;

	/* ── এন্ট্রি অ্যানিমেশন ── */
	const enter = spring({frame, fps, config: {damping: 200}, durationInFrames: 25});
	const gridIn = clamp01(frame / 25);
	const counterIn = clamp01((frame - 24) / 14);
	const holdIn = clamp01((frame - 250) / 18);

	const startVal = geo.values[0];
	const change = ((curVal - startVal) / startVal) * 100;
	const changeText = `${change >= 0 ? '+' : '−'}${toBanglaNum(Math.abs(change).toFixed(1))}%`;
	const curLabel = points[clamp(Math.round(pos), 0, n - 1)].labelBn;

	const crashFlash = geo.events.reduce(
		(acc, e) =>
			e.sentiment === 'crash'
				? Math.max(acc, interpolate(frame, [e.reach, e.reach + 3, e.reach + 16], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
				: acc,
		0,
	);

	const insights = [
		{k: 'সর্বোচ্চ', t: `${points[geo.peak].labelBn} · ${withUnit(geo.values[geo.peak])}`, c: C.boom},
		{k: 'সর্বনিম্ন', t: `${points[geo.trough].labelBn} · ${withUnit(geo.values[geo.trough])}`, c: C.crash},
		...(geo.worstAt > 0
			? [
					{
						k: 'বড় পতন',
						t: `${points[geo.worstAt - 1].labelBn} → ${points[geo.worstAt].labelBn} · −${toBanglaNum(Math.abs(geo.worstDrop).toFixed(1))}%`,
						c: C.neutral,
					},
			  ]
			: []),
	];

	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(ellipse at 50% 45%, ${C.bgA} 0%, ${C.bgB} 72%)`,
				fontFamily: `${banglaFont}, ${FONT}`,
				color: C.text,
				overflow: 'hidden',
			}}
		>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${width / 1920})`, transformOrigin: '0 0'}}>
				<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, fontFamily: `${banglaFont}, ${FONT}`}}>
					<defs>
						<linearGradient id="sc-area" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor={C.line} stopOpacity={0.38} />
							<stop offset="100%" stopColor={C.line} stopOpacity={0} />
						</linearGradient>
						<clipPath id="sc-clip">
							<rect x={X0} y={Y0 - 40} width={Math.max(0, dotX - X0)} height={Y1 - Y0 + 80} />
						</clipPath>
						<filter id="sc-glow" x="-100%" y="-100%" width="300%" height="300%">
							<feGaussianBlur stdDeviation="6" result="b" />
							<feMerge>
								<feMergeNode in="b" />
								<feMergeNode in="b" />
								<feMergeNode in="SourceGraphic" />
							</feMerge>
						</filter>
					</defs>

					{/* গ্রিড + Y-অক্ষ */}
					{geo.ticks.map((tv, i) => {
						const y = geo.yOf(tv);
						const p = clamp01(gridIn * 1.4 - i * 0.07);
						return (
							<g key={tv} opacity={p}>
								<line x1={X0} x2={X0 + (X1 - X0) * p} y1={y} y2={y} stroke={C.grid} strokeOpacity={0.1} strokeWidth={1.5} />
								<text x={X0 - 20} y={y + 7} textAnchor="end" fontSize={22} fill={C.muted}>
									{fmtNum(tv)}
								</text>
							</g>
						);
					})}
					<text x={X0} y={Y0 - 22} fontSize={20} fill={C.muted} opacity={gridIn}>
						একক: {unitSuffixBn}
					</text>

					{/* X-অক্ষ */}
					{points.map((p, i) => {
						const x = geo.xOf(i);
						const reached = frame >= DRAW_START && i <= Math.floor(pos + 0.001);
						return (
							<g key={i} opacity={gridIn}>
								<line x1={x} x2={x} y1={Y0} y2={Y1} stroke={C.grid} strokeOpacity={0.05} />
								<text x={x} y={Y1 + 40} textAnchor="middle" fontSize={23} fill={reached ? C.text : C.muted} fillOpacity={reached ? 1 : 0.65}>
									{p.labelBn}
								</text>
							</g>
						);
					})}

					{/* এরিয়া + কার্ভ */}
					{drawing && (
						<>
							<path d={`${geo.d} L ${X1} ${Y1} L ${X0} ${Y1} Z`} fill="url(#sc-area)" clipPath="url(#sc-clip)" />
							<path d={geo.d} fill="none" stroke={C.line} strokeWidth={9} strokeOpacity={0.25} strokeLinecap="round" strokeLinejoin="round"
								strokeDasharray={geo.length} strokeDashoffset={geo.length - drawnLen} filter="url(#sc-glow)" />
							<path d={geo.d} fill="none" stroke={C.line} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round"
								strokeDasharray={geo.length} strokeDashoffset={geo.length - drawnLen} />
						</>
					)}

					{/* ইভেন্ট রেটিকল */}
					{geo.events.map((e, k) => {
						if (frame < e.reach) return null;
						const col = sentimentColor(e.sentiment);
						const sp = spring({frame: frame - e.reach, fps, config: {damping: 12, stiffness: 160, mass: 0.6}});
						const settled = frame > e.reach + PAUSE + 20;
						return (
							<g key={k}>
								<circle cx={geo.xOf(e.pointIndex)} cy={geo.yOf(geo.values[e.pointIndex])} r={7} fill={col} />
								<TargetReticle
									x={geo.xOf(e.pointIndex)}
									y={geo.yOf(geo.values[e.pointIndex])}
									color={col}
									scale={sp}
									opacity={settled ? 0.5 : 1}
									frame={frame}
								/>
							</g>
						);
					})}

					{/* লিডিং ডট */}
					{drawing && frame < DRAW_END + 6 && (
						<g opacity={interpolate(frame, [DRAW_END - 4, DRAW_END + 6], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>
							<circle cx={dotX} cy={dotY} r={24 + 4 * Math.sin(frame / 4)} fill={dotColor} opacity={0.3} />
							<circle cx={dotX} cy={dotY} r={10} fill="#fff" filter="url(#sc-glow)" />
						</g>
					)}
				</svg>

				{/* কলআউট পিন + কার্ড */}
				{geo.events.map((e, k) => {
					if (frame < e.reach) return null;
					const col = sentimentColor(e.sentiment);
					const px = geo.xOf(e.pointIndex);
					const py = geo.yOf(geo.values[e.pointIndex]);
					const flip = py < Y0 + 0.2 * (Y1 - Y0); // উপরের ২০% → কার্ড নিচে
					const left = clamp(px - CARD_W / 2, X0, X1 - CARD_W);
					const top = flip ? py + 38 : py - 38 - CARD_H;
					const sp = spring({frame: frame - e.reach - 2, fps, config: {damping: 13, stiffness: 150, mass: 0.7}});
					const lineTo = flip ? top : top + CARD_H;
					return (
						<React.Fragment key={k}>
							<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
								<line
									x1={px}
									x2={px}
									y1={flip ? py + 32 : py - 32}
									y2={py + (lineTo - py) * clamp01(sp)}
									stroke={col}
									strokeWidth={2.5}
									strokeDasharray="6 6"
									opacity={0.85}
								/>
							</svg>
							<div
								style={{
									position: 'absolute',
									left,
									top,
									width: CARD_W,
									height: CARD_H,
									opacity: clamp01(sp * 1.5),
									transform: `scale(${0.8 + 0.2 * sp})`,
									transformOrigin: `${px - left}px ${flip ? 0 : CARD_H}px`,
								}}
							>
								<GlassCard border={col} style={{width: '100%', height: '100%', padding: '16px 22px', boxShadow: `0 0 36px ${col}44`}}>
									<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12}}>
										<span style={{background: col, color: '#0C101E', fontWeight: 700, fontSize: 21, padding: '2px 14px', borderRadius: 999, whiteSpace: 'nowrap', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis'}}>
											{e.tagBn}
										</span>
										<span style={{fontSize: 22, fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0}}>{withUnit(geo.values[e.pointIndex])}</span>
									</div>
									<div style={{fontSize: 22, lineHeight: 1.45, marginTop: 10, color: C.text}}>{e.descBn}</div>
								</GlassCard>
							</div>
						</React.Fragment>
					);
				})}

				{/* শিরোনাম */}
				<div style={{position: 'absolute', left: X0, top: 48, opacity: enter, transform: `translateY(${(1 - enter) * 16}px)`, maxWidth: 1000}}>
					<div style={{fontSize: 54, fontWeight: 700, lineHeight: 1.25}}>{titleBn}</div>
					<div style={{fontSize: 24, color: C.muted, marginTop: 6, lineHeight: 1.5}}>{subtitleBn}</div>
				</div>

				{/* লাইভ কাউন্টার */}
				<div style={{position: 'absolute', left: X1 - 340, top: 44, width: 340, opacity: counterIn, transform: `translateY(${(1 - counterIn) * 12}px)`}}>
					<GlassCard border={pauseEvent ? dotColor : undefined} style={{padding: '14px 24px 16px'}}>
						<div style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, color: C.muted}}>
							<span>{curLabel}</span>
							<span style={{color: change >= 0 ? C.boom : C.crash, fontWeight: 700}}>{changeText}</span>
						</div>
						<div style={{fontSize: 58, fontWeight: 700, lineHeight: 1.15}}>
							{fmtNum(Math.round(curVal * 10) / 10)}
							<span style={{fontSize: 24, color: C.muted, marginLeft: 8, fontWeight: 500}}>{unitSuffixBn}</span>
						</div>
					</GlassCard>
				</div>

				{/* কী-ইনসাইট বার */}
				<div
					style={{
						position: 'absolute',
						left: X0,
						width: X1 - X0,
						top: 930,
						display: 'flex',
						gap: 20,
						opacity: holdIn,
						transform: `translateY(${(1 - holdIn) * 20}px)`,
					}}
				>
					{insights.map((it) => (
						<GlassCard key={it.k} style={{flex: 1, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 16}}>
							<span style={{width: 6, alignSelf: 'stretch', background: it.c, borderRadius: 3}} />
							<span style={{fontSize: 21, color: C.muted}}>{it.k}</span>
							<span style={{fontSize: 25, fontWeight: 700}}>{it.t}</span>
						</GlassCard>
					))}
				</div>

				{/* সোর্স নোট */}
				<div style={{position: 'absolute', left: X0, top: 1020, fontSize: 20, color: C.muted, opacity: holdIn}}>{sourceTextBn}</div>
			</div>

			{/* ক্র্যাশ ফ্ল্যাশ */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse at center, transparent 40%, ${C.crash} 130%)`,
					opacity: crashFlash * 0.45,
					pointerEvents: 'none',
				}}
			/>

			{/* SFX */}
			{enableSfx &&
				geo.events.map((e, k) => (
					<Sequence key={`sfx${k}`} from={e.reach} durationInFrames={45}>
						<Audio src={staticFile(e.sentiment === 'crash' ? sfxBuzzSrc : sfxBeepSrc)} />
					</Sequence>
				))}
		</AbsoluteFill>
	);
};

export default StockCrashSpikeChartTemplate;
