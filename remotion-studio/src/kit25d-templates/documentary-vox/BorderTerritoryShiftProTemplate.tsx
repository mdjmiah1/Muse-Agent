/**
 * BorderTerritoryShiftTemplate (Pro Enhanced)
 * সীমান্ত পরিবর্তন ও ভূখণ্ড দখল/বিভাজন ম্যাপ (Remotion)
 *
 * দৈর্ঘ্য: 420 frames @ 30fps (১৪ সেকেন্ড), 1920×1080
 * ম্যাপ: 0..1000 × 0..600 SVG viewBox। ১০০% অফলাইন — কোনো ট্যাইল/ইমেজ লাগে না।
 *
 * ── Pro আপগ্রেডসমূহ ──
 *  • ডায়নামিক ক্যামেরা জুম ও প্যান (enableCameraZoom): ধাপ পরিবর্তনের সময় পরিবর্তনশীল
 *    সীমান্তের দিকে স্মুথলি জুম-ইন করে এবং শেষে "মূল প্রভাব" কার্ড আসার আগে জুম-আউট হয়।
 *  • অটো-সেন্ট্রয়েড ও স্মার্ট লেবেল প্লেসমেন্ট: labelX/labelY না দিলে পলিগনের জ্যামিতিক
 *    সেন্ট্রয়েড থেকে স্বয়ংক্রিয়ভাবে লেবেল বসায়।
 *  • হ্যাচড ডিস্পিউটেড জোন ওভারলে: নতুন দখলকৃত/পরিবর্তনশীল সীমান্ত অংশে ডায়াগোনাল স্ট্রাইপ।
 *  • নির্ভুল বেজিয়ার কার্ভ এরিয়া: C, S, Q কার্ভগুলোকে সাব-সেগমেন্টে ভেঙে নিখুঁত শতাংশ হিসাব।
 *  • কাস্টম ম্যাপ বাগ-ফিক্স: rawProps.phases দিলে ডিফল্ট কাল্পনিক নদী/উপকূল আর ওভারল্যাপ করবে না।
 *
 * SFX (enableSfx): public/sfx/tick_light.wav, public/sfx/whoosh_cam.wav
 */
import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Audio,
	Easing,
	Sequence,
	interpolateColors,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {useBanglaFont} from '../../kit25d';

/* ───────────────────────────── Types ───────────────────────────── */

export interface TerritoryRegion {
	nameBn: string;
	pathD: string;
	fill: string;
	/** ঐচ্ছিক — না দিলে পলিগনের জ্যামিতিক সেন্ট্রয়েড থেকে অটো-ক্যালকুলেট হবে */
	labelX?: number;
	labelY?: number;
}

export interface TerritoryArrow {
	from: [number, number];
	to: [number, number];
	labelBn?: string;
	color: string;
}

export interface TerritoryPhase {
	yearBn: string;
	headlineBn: string;
	summaryBn: string;
	regions: TerritoryRegion[];
	arrows?: TerritoryArrow[];
}

export type BorderTerritoryShiftProProps = {
	titleBn: string;
	subtitleBn: string;
	phases: [TerritoryPhase, TerritoryPhase, TerritoryPhase?];
	enableSfx?: boolean;
	sfxTickSrc?: string;
	sfxWhooshSrc?: string;
	/** মর্ফিংয়ের সময় পরিবর্তনশীল সীমান্তে ডায়নামিক ক্যামেরা জুম (ডিফল্ট: true) */
	enableCameraZoom?: boolean;
	/** নতুন দখলকৃত/পরিবর্তিত অঞ্চলে ডায়াগোনাল হ্যাচ ওভারলে (ডিফল্ট: true) */
	enableHatchOverlay?: boolean;
	/** উপকূল রেখা (খোলা/বন্ধ যেকোনো path) — ডিফল্টে কাল্পনিক উপকূল */
	coastPathD?: string;
	/** নদীর রেখা */
	riverPathsD?: string[];
	seaColor?: string;
	impactTitleBn?: string;
	noteBn?: string;
};

export const BORDER_TERRITORY_SHIFT_PRO_DURATION = 420;

/* ───────────────────────────── Default map (কাল্পনিক) ───────────────────────────── */

type Pt = [number, number];
const poly = (pts: Pt[]) => `M ${pts.map(([x, y]) => `${x} ${y}`).join(' L ')} Z`;

const A: Pt = [70, 70];
const B: Pt = [330, 45];
const Cc: Pt = [620, 60];
const D: Pt = [900, 85];
const E: Pt = [945, 230];
const F: Pt = [905, 360];
const G: Pt = [930, 470];
const H: Pt = [840, 545];
const I: Pt = [720, 500];
const J: Pt = [650, 555];
const K: Pt = [520, 535];
const L: Pt = [400, 560];
const M: Pt = [250, 525];
const N: Pt = [120, 480];
const O: Pt = [60, 340];

const DEFAULT_COAST_D = poly([A, B, Cc, D, E, F, G, H, I, J, K, L, M, N, O]);
const DEFAULT_RIVERS_D = [
	'M 470 62 C 440 130 560 170 520 250 S 600 360 640 420 S 690 490 705 505',
	'M 800 90 C 760 150 700 190 650 300',
];

const buildPhase = (
	q2: Pt,
	e2: Pt,
	north: Pt[],
	f2: Pt,
	s2: Pt,
	south: Pt[],
) => {
	const [P4, P3, P2, P1] = north;
	const [R1, R2, R3, R4, R5] = south;
	return {
		north: poly([A, B, Cc, D, e2, P1, P2, P3, P4, q2]),
		middle: poly([q2, P4, P3, P2, P1, e2, E, F, f2, R1, R2, R3, R4, R5, s2, O]),
		southR: poly([s2, R5, R4, R3, R2, R1, f2, G, H, I, J, K, L, M, N]),
	};
};

const before = buildPhase(
	[62, 300],
	[945, 230],
	[[190, 280], [330, 225], [520, 260], [700, 215]],
	[905, 360],
	[94, 420],
	[[760, 380], [600, 350], [430, 400], [280, 370], [150, 410]],
);
const after = buildPhase(
	[64, 235],
	[926, 170],
	[[190, 215], [330, 150], [520, 190], [700, 145]],
	[919, 420],
	[109, 455],
	[[765, 420], [605, 390], [435, 440], [285, 410], [155, 450]],
);

export const borderTerritoryShiftProDefaultProps: BorderTerritoryShiftProProps = {
	titleBn: 'সীমান্তের পুনর্বিন্যাস',
	subtitleBn: 'যুদ্ধের আগে ও পরে নিয়ন্ত্রণ-এলাকা — কাল্পনিক মানচিত্র',
	phases: [
		{
			yearBn: '১৯১৪',
			headlineBn: 'তিন ভূখণ্ড, তিন ক্ষমতা',
			summaryBn: 'নদী-উপত্যকা মধ্য রাজ্যের হাতে, উত্তরে পাহাড়ি খণ্ড, দক্ষিণে বন্দর-উপকূল।',
			regions: [
				{nameBn: 'উত্তর খণ্ড', pathD: before.north, fill: '#5B8DEF', labelX: 440, labelY: 150},
				{nameBn: 'মধ্য রাজ্য', pathD: before.middle, fill: '#E8A33D', labelX: 520, labelY: 322},
				{nameBn: 'দক্ষিণ উপকূল', pathD: before.southR, fill: '#4FBF9F', labelX: 560, labelY: 485},
			],
			arrows: [
				{from: [440, 300], to: [400, 150], labelBn: 'সৈন্য-সমাবেশ', color: '#FF6B6B'},
				{from: [560, 520], to: [610, 345], labelBn: 'বাণিজ্য-পথ', color: '#7BDC9B'},
			],
		},
		{
			yearBn: '১৯২০',
			headlineBn: 'সীমান্ত সরে গেল',
			summaryBn: 'মধ্য রাজ্য উত্তর ও দক্ষিণ — দুই দিকেই এগিয়ে নদী ও বন্দরের নিয়ন্ত্রণ নিয়েছে।',
			regions: [
				{nameBn: 'উত্তর খণ্ড', pathD: after.north, fill: '#6F7FA8', labelX: 440, labelY: 105},
				{nameBn: 'মধ্য রাজ্য', pathD: after.middle, fill: '#E8704D', labelX: 520, labelY: 300},
				{nameBn: 'দক্ষিণ উপকূল', pathD: after.southR, fill: '#3F8F7A', labelX: 560, labelY: 500},
			],
			arrows: [
				{from: [640, 220], to: [780, 130], labelBn: 'নদী-নিয়ন্ত্রণ', color: '#6EC9FF'},
				{from: [480, 360], to: [540, 470], labelBn: 'বন্দর-দখল', color: '#FF6B6B'},
			],
		},
	],
	enableSfx: false,
	enableCameraZoom: true,
	enableHatchOverlay: true,
	coastPathD: DEFAULT_COAST_D,
	riverPathsD: DEFAULT_RIVERS_D,
	seaColor: '#0E2236',
	impactTitleBn: 'মূল প্রভাব',
	noteBn: 'কাল্পনিক মানচিত্র — প্রকৃত সীমান্ত নয়। প্রকাশের আগে প্রকৃত ডেটা বসান।',
};

/* ───────────────────────────── Geometry & Path Utilities ───────────────────────────── */

const TOKEN = /([MmLlHhVvCcSsQqTtAaZz])|(-?\d*\.?\d+(?:[eE][-+]?\d+)?)/g;
const isNum = (s: string) => !/^[A-Za-z]$/.test(s);
const tokenize = (d: string): string[] => Array.from(d.matchAll(TOKEN), (m) => m[0]);

/** একই কাঠামোর দুই path হলে সংখ্যা ইন্টারপোলেট করে; নইলে null */
const lerpPath = (a: string, b: string, t: number): string | null => {
	const ta = tokenize(a);
	const tb = tokenize(b);
	if (ta.length !== tb.length) return null;
	const out: string[] = [];
	for (let i = 0; i < ta.length; i++) {
		const na = isNum(ta[i]);
		if (na !== isNum(tb[i])) return null;
		if (!na) {
			if (ta[i] !== tb[i]) return null;
			out.push(ta[i]);
		} else {
			out.push((parseFloat(ta[i]) + (parseFloat(tb[i]) - parseFloat(ta[i])) * t).toFixed(2));
		}
	}
	return out.join(' ');
};

const ARGC: Record<string, number> = {M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0};

const cubicPt = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
	const u = 1 - t;
	const tt = t * t;
	const uu = u * u;
	const uuu = uu * u;
	const ttt = tt * t;
	return [
		uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
		uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
	];
};

const quadPt = (a: Pt, c: Pt, b: Pt, t: number): Pt => {
	const u = 1 - t;
	return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};

/** বেজিয়ার কার্ভ (C, S, Q, T) সাব-সেগমেন্টসহ সাবপাথ পয়েন্ট বের করে (নির্ভুল এরিয়া ও সেন্ট্রয়েডের জন্য) */
const pathSubpaths = (d: string, curveSteps = 8): Pt[][] => {
	const tk = tokenize(d);
	const subs: Pt[][] = [];
	let cur: Pt[] = [];
	let x = 0;
	let y = 0;
	let sx = 0;
	let sy = 0;
	let lastCtrl: Pt | null = null;
	let i = 0;
	let cmd = '';

	while (i < tk.length) {
		if (!isNum(tk[i])) {
			cmd = tk[i++];
			if (cmd === 'Z' || cmd === 'z') {
				x = sx;
				y = sy;
				lastCtrl = null;
				if (cur.length) subs.push(cur);
				cur = [];
				continue;
			}
		}
		const up = cmd.toUpperCase();
		const rel = cmd !== up;
		const n = ARGC[up];
		if (n === undefined || n === 0) {
			i++;
			continue;
		}
		const a = tk.slice(i, i + n).map(parseFloat);
		i += n;

		if (up === 'M') {
			if (cur.length) subs.push(cur);
			cur = [];
			x = rel ? x + a[0] : a[0];
			y = rel ? y + a[1] : a[1];
			sx = x;
			sy = y;
			lastCtrl = null;
			cmd = rel ? 'l' : 'L';
			cur.push([x, y]);
		} else if (up === 'L' || up === 'H' || up === 'V') {
			if (up === 'H') x = rel ? x + a[0] : a[0];
			else if (up === 'V') y = rel ? y + a[0] : a[0];
			else {
				x = rel ? x + a[0] : a[0];
				y = rel ? y + a[1] : a[1];
			}
			lastCtrl = null;
			cur.push([x, y]);
		} else if (up === 'C') {
			const p0: Pt = [x, y];
			const p1: Pt = rel ? [x + a[0], y + a[1]] : [a[0], a[1]];
			const p2: Pt = rel ? [x + a[2], y + a[3]] : [a[2], a[3]];
			const p3: Pt = rel ? [x + a[4], y + a[5]] : [a[4], a[5]];
			for (let s = 1; s <= curveSteps; s++) cur.push(cubicPt(p0, p1, p2, p3, s / curveSteps));
			[x, y] = p3;
			lastCtrl = p2;
		} else if (up === 'S') {
			const p0: Pt = [x, y];
			const p1: Pt = lastCtrl ? [2 * x - lastCtrl[0], 2 * y - lastCtrl[1]] : p0;
			const p2: Pt = rel ? [x + a[0], y + a[1]] : [a[0], a[1]];
			const p3: Pt = rel ? [x + a[2], y + a[3]] : [a[2], a[3]];
			for (let s = 1; s <= curveSteps; s++) cur.push(cubicPt(p0, p1, p2, p3, s / curveSteps));
			[x, y] = p3;
			lastCtrl = p2;
		} else if (up === 'Q') {
			const p0: Pt = [x, y];
			const p1: Pt = rel ? [x + a[0], y + a[1]] : [a[0], a[1]];
			const p2: Pt = rel ? [x + a[2], y + a[3]] : [a[2], a[3]];
			for (let s = 1; s <= curveSteps; s++) cur.push(quadPt(p0, p1, p2, s / curveSteps));
			[x, y] = p2;
			lastCtrl = p1;
		} else if (up === 'T') {
			const p0: Pt = [x, y];
			const p1: Pt = lastCtrl ? [2 * x - lastCtrl[0], 2 * y - lastCtrl[1]] : p0;
			const p2: Pt = rel ? [x + a[0], y + a[1]] : [a[0], a[1]];
			for (let s = 1; s <= curveSteps; s++) cur.push(quadPt(p0, p1, p2, s / curveSteps));
			[x, y] = p2;
			lastCtrl = p1;
		} else {
			const ex = a[n - 2];
			const ey = a[n - 1];
			x = rel ? x + ex : ex;
			y = rel ? y + ey : ey;
			lastCtrl = null;
			cur.push([x, y]);
		}
	}
	if (cur.length) subs.push(cur);
	return subs;
};

const polySignedArea = (pts: Pt[]) => {
	let s = 0;
	for (let i = 0; i < pts.length; i++) {
		const [x1, y1] = pts[i];
		const [x2, y2] = pts[(i + 1) % pts.length];
		s += x1 * y2 - x2 * y1;
	}
	return s / 2;
};

const pathArea = (d: string) => pathSubpaths(d).reduce((acc, p) => acc + Math.abs(polySignedArea(p)), 0);

/** পলিগনের জ্যামিতিক সেন্ট্রয়েড (অটো-লেবেল প্লেসমেন্টের জন্য) */
const pathCentroid = (d: string): Pt => {
	const subs = pathSubpaths(d);
	if (!subs.length) return [500, 300];
	// সবচেয়ে বড় সাবপাথ বেছে নিই
	let best = subs[0];
	let bestArea = Math.abs(polySignedArea(best));
	for (let i = 1; i < subs.length; i++) {
		const ar = Math.abs(polySignedArea(subs[i]));
		if (ar > bestArea) {
			best = subs[i];
			bestArea = ar;
		}
	}
	const sa = polySignedArea(best);
	if (Math.abs(sa) < 1e-3) {
		const sx = best.reduce((acc, p) => acc + p[0], 0) / best.length;
		const sy = best.reduce((acc, p) => acc + p[1], 0) / best.length;
		return [sx, sy];
	}
	let cx = 0;
	let cy = 0;
	for (let i = 0; i < best.length; i++) {
		const [x1, y1] = best[i];
		const [x2, y2] = best[(i + 1) % best.length];
		const cross = x1 * y2 - x2 * y1;
		cx += (x1 + x2) * cross;
		cy += (y1 + y2) * cross;
	}
	return [cx / (6 * sa), cy / (6 * sa)];
};

/* ───────────────────────────── Misc Helpers ───────────────────────────── */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeIO = Easing.inOut(Easing.cubic);
const easeOut = Easing.out(Easing.cubic);

const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const toBanglaNum = (v: number | string): string =>
	String(v).replace(/\d/g, (d) => BN[Number(d)]).replace(/-/g, '−');

const C = {
	text: '#EDEFF7',
	muted: '#8E96B3',
	gain: '#3DDC97',
	loss: '#FF6B6B',
	ink: '#0C101E',
	newBorder: '#FFD27A',
};
const FONT = '"Hind Siliguri", "Noto Sans Bengali", "Kalpurush", "Segoe UI", system-ui, sans-serif';
const MAP_X = 80;
const MAP_Y = 222;
const MAP_SCALE = 1.2; // 1000×600 → 1200×720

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

/** প্রগ্রেস-সহ রেখা: solid → dashoffset; dashed/dotted → mask দিয়ে ক্রমে প্রকাশ */
const Outline: React.FC<{
	id: string;
	d: string;
	progress: number;
	kind: 'solid' | 'dashed' | 'dotted';
	opacity?: number;
}> = ({id, d, progress, kind, opacity = 1}) => {
	if (progress <= 0 || opacity <= 0) return null;
	if (kind === 'solid') {
		return (
			<path
				d={d}
				pathLength={1}
				strokeDasharray={1}
				strokeDashoffset={1 - progress}
				fill="none"
				stroke={C.text}
				strokeWidth={2.4}
				strokeLinejoin="round"
				opacity={opacity}
			/>
		);
	}
	const dash = kind === 'dashed' ? '12 8' : '2 7';
	const stroke = kind === 'dashed' ? C.newBorder : C.text;
	const width = kind === 'dashed' ? 3.2 : 2;
	return (
		<g opacity={opacity}>
			<mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1000} height={600}>
				<path
					d={d}
					pathLength={1}
					strokeDasharray={1}
					strokeDashoffset={1 - progress}
					fill="none"
					stroke="#fff"
					strokeWidth={14}
				/>
			</mask>
			<path
				d={d}
				fill="none"
				stroke={stroke}
				strokeWidth={width}
				strokeDasharray={dash}
				strokeLinecap="round"
				strokeLinejoin="round"
				mask={`url(#${id})`}
			/>
		</g>
	);
};

/* ───────────────────────────── Component ───────────────────────────── */

export const BorderTerritoryShiftProTemplate: React.FC<Partial<BorderTerritoryShiftProProps>> = (rawProps) => {
	const banglaFont = useBanglaFont();
	// কাস্টম phases পাস করলে ডিফল্ট কাল্পনিক নদী/উপকূল যেন ম্যাপের ওপর না আসে সেজন্য বাগ-ফিক্স
	const hasCustomPhases = Boolean(rawProps.phases);
	const props: BorderTerritoryShiftProProps = {
		...borderTerritoryShiftProDefaultProps,
		...(hasCustomPhases
			? {
					coastPathD: rawProps.coastPathD ?? undefined,
					riverPathsD: rawProps.riverPathsD ?? [],
			  }
			: {}),
		...rawProps,
	};

	const {
		titleBn,
		subtitleBn,
		enableSfx = false,
		sfxTickSrc = 'sfx/tick_light.wav',
		sfxWhooshSrc = 'sfx/whoosh_cam.wav',
		enableCameraZoom = true,
		enableHatchOverlay = true,
		coastPathD,
		riverPathsD = [],
		seaColor = '#0E2236',
		impactTitleBn = 'মূল প্রভাব',
		noteBn,
	} = props;
	const phases = props.phases.filter(Boolean) as TerritoryPhase[];
	const count = phases.length;

	const frame = useCurrentFrame();
	const {width, fps} = useVideoConfig();

	/* ── সময়সূচি ── */
	const T = count === 3 ? [{s: 140, e: 225}, {s: 232, e: 320}] : [{s: 180, e: 320}];

	/* ── আকার, শতাংশ ও অটো-সেন্ট্রয়েড (একবার ক্যালকুলেট) ── */
	const geo = useMemo(() => {
		const centroids = phases.map((ph) =>
			ph.regions.map((r) => {
				if (typeof r.labelX === 'number' && typeof r.labelY === 'number') {
					return [r.labelX, r.labelY] as Pt;
				}
				return pathCentroid(r.pathD);
			}),
		);

		const shares = phases.map((ph) => {
			const areas = ph.regions.map((r) => pathArea(r.pathD));
			const total = areas.reduce((a, b) => a + b, 0) || 1;
			const map: Record<string, number> = {};
			ph.regions.forEach((r, i) => {
				map[r.nameBn] = (areas[i] / total) * 100;
			});
			return map;
		});

		const names = Array.from(new Set(phases.flatMap((p) => p.regions.map((r) => r.nameBn))));
		const last = count - 1;
		const rows = names
			.map((nm) => {
				const b = shares[0][nm] ?? 0;
				const a = shares[last][nm] ?? 0;
				const reg = [...phases[last].regions, ...phases[0].regions].find((r) => r.nameBn === nm);
				return {nm, b, a, d: a - b, color: reg?.fill ?? '#888'};
			})
			.sort((x, y) => Math.abs(y.d) - Math.abs(x.d))
			.slice(0, 4);
		const gain = [...rows].sort((x, y) => y.d - x.d)[0];
		const loss = [...rows].sort((x, y) => x.d - y.d)[0];

		// ক্যামেরা জুমের ফোকাস পয়েন্ট (যে অঞ্চলের এলাকা সবচেয়ে বেশি বদলেছে তার সেন্ট্রয়েড)
		let focusPt: Pt = [500, 300];
		if (gain) {
			const targetIdx = phases[last].regions.findIndex((r) => r.nameBn === gain.nm);
			if (targetIdx >= 0) focusPt = centroids[last][targetIdx];
		}

		return {centroids, shares, rows, gain, loss, focusPt};
	}, [phases, count]);

	/* ── বর্তমান ধাপ / মর্ফ অবস্থা ── */
	let cur = 0;
	let a = 0;
	let b = 0;
	let local = 0;
	let inTr = false;
	T.forEach((tr, i) => {
		if (frame >= tr.e) {
			cur = i + 1;
		} else if (frame >= tr.s && !inTr) {
			inTr = true;
			cur = i;
			local = (frame - tr.s) / (tr.e - tr.s);
		}
	});
	if (inTr) {
		a = cur;
		b = cur + 1;
	} else {
		a = cur;
		b = cur;
	}
	const mp = inTr ? easeIO(clamp01(local / 0.55)) : 0;
	const ghostG = inTr ? easeOut(clamp01(local / 0.4)) : 1;
	const newReveal = inTr ? easeOut(clamp01((local - 0.12) / 0.6)) : 1;
	const stagePos = a + (b - a) * mp;

	/* ── ডায়নামিক ক্যামেরা জুম ক্যালকুলেশন ── */
	const camTransform = useMemo(() => {
		if (!enableCameraZoom) return 'translate(0 0) scale(1)';
		const firstStart = T[0].s;
		const zoomInP = easeIO(clamp01((frame - (firstStart - 10)) / 36));
		const zoomOutP = easeIO(clamp01((frame - 310) / 28));
		const zAmt = Math.max(0, zoomInP - zoomOutP);
		const scale = 1 + 0.13 * zAmt;
		const [fx, fy] = geo.focusPt;
		const tx = (500 - fx) * (scale - 1) * 0.65;
		const ty = (300 - fy) * (scale - 1) * 0.65;
		return `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})`;
	}, [enableCameraZoom, frame, T, geo.focusPt]);

	/* ── এন্ট্রি অ্যানিমেশন ── */
	const gridIn = clamp01(frame / 30);
	const titleIn = spring({frame, fps, config: {damping: 200}, durationInFrames: 25});
	const coastP = easeOut(clamp01((frame - 4) / 40));
	const riverP = easeOut(clamp01((frame - 14) / 45));
	const fillIntro = (k: number) => (cur === 0 ? easeOut(clamp01((frame - 52 - k * 9) / 40)) : 1);
	const outlineIntro = (k: number) => (cur === 0 ? easeOut(clamp01((frame - 40 - k * 12) / 80)) : 1);

	/* ── ধাপ-অনুযায়ী টেক্সট উইন্ডো ── */
	const enterAt = (i: number) => (i === 0 ? 12 : T[i - 1].s + 8);
	const winOp = (i: number) => {
		const s = enterAt(i);
		const e = i + 1 < count ? enterAt(i + 1) : 9999;
		return clamp01((frame - s) / 12) * (1 - clamp01((frame - (e - 10)) / 10));
	};
	const winSlide = (i: number) => (1 - clamp01((frame - enterAt(i)) / 14)) * 22;

	/* ── অঞ্চল ফিল + হ্যাচড ওভারলে ── */
	const fromPh = phases[a];
	const toPh = phases[b];

	const renderFills = () => {
		const out: React.ReactNode[] = [];
		toPh.regions.forEach((r, k) => {
			const match = a !== b ? fromPh.regions.find((x) => x.nameBn === r.nameBn) : undefined;
			const base = a === b ? fillIntro(k) : 1;
			const isGainingRegion = geo.gain && r.nameBn === geo.gain.nm && (inTr || cur >= 1);

			if (!match) {
				out.push(<path key={`t${k}`} d={r.pathD} fill={r.fill} fillOpacity={0.62 * (a === b ? base : mp)} />);
				return;
			}
			const morphed = lerpPath(match.pathD, r.pathD, mp);
			const col = interpolateColors(mp, [0, 1], [match.fill, r.fill]);
			if (morphed) {
				out.push(<path key={`t${k}`} d={morphed} fill={col} fillOpacity={0.62} />);
				// নতুন দখলকৃত/বর্ধিত অংশে ডায়াগোনাল হ্যাচ ওভারলে
				if (enableHatchOverlay && isGainingRegion) {
					const hatchOp = inTr ? mp * 0.65 : 0.45;
					out.push(
						<path
							key={`hatch-${k}`}
							d={morphed}
							fill="url(#disputed-hatch)"
							opacity={hatchOp}
						/>,
					);
				}
			} else {
				out.push(<path key={`f${k}`} d={match.pathD} fill={match.fill} fillOpacity={0.62 * (1 - mp)} />);
				out.push(<path key={`t${k}`} d={r.pathD} fill={r.fill} fillOpacity={0.62 * mp} />);
			}
		});
		if (a !== b) {
			fromPh.regions.forEach((r, k) => {
				if (!toPh.regions.some((x) => x.nameBn === r.nameBn)) {
					out.push(<path key={`o${k}`} d={r.pathD} fill={r.fill} fillOpacity={0.62 * (1 - mp)} />);
				}
			});
		}
		return out;
	};

	/* ── সীমান্ত রেখা ── */
	const renderOutlines = () => {
		const out: React.ReactNode[] = [];
		const kindOf = (p: number) => (p === 0 ? 'solid' : 'dashed');
		if (!inTr) {
			phases[cur].regions.forEach((r, k) =>
				out.push(<Outline key={`c${k}`} id={`ol-c${cur}-${k}`} d={r.pathD} progress={outlineIntro(k)} kind={kindOf(cur)} />),
			);
			if (cur >= 1) {
				phases[cur - 1].regions.forEach((r, k) =>
					out.push(<Outline key={`g${k}`} id={`ol-g${cur}-${k}`} d={r.pathD} progress={1} kind="dotted" opacity={0.35} />),
				);
			}
			return out;
		}
		phases[a].regions.forEach((r, k) => {
			out.push(<Outline key={`old${k}`} id={`ol-o${a}-${k}`} d={r.pathD} progress={1} kind={kindOf(a)} opacity={1 - ghostG} />);
			out.push(<Outline key={`gh${k}`} id={`ol-h${a}-${k}`} d={r.pathD} progress={1} kind="dotted" opacity={0.35 * ghostG} />);
		});
		if (a >= 1) {
			phases[a - 1].regions.forEach((r, k) =>
				out.push(<Outline key={`gg${k}`} id={`ol-p${a}-${k}`} d={r.pathD} progress={1} kind="dotted" opacity={0.35 * (1 - ghostG)} />),
			);
		}
		phases[b].regions.forEach((r, k) =>
			out.push(<Outline key={`new${k}`} id={`ol-n${b}-${k}`} d={r.pathD} progress={newReveal} kind="dashed" />),
		);
		return out;
	};

	/* ── লেবেল (অটো-সেন্ট্রয়েড + স্মুথ রোলিং শতাংশ) ── */
	const shareOf = (ph: number, nm: string) => geo.shares[ph][nm] ?? 0;
	const renderLabels = () =>
		toPh.regions.map((r, k) => {
			const matchIdx = a !== b ? fromPh.regions.findIndex((x) => x.nameBn === r.nameBn) : -1;
			const toPt = geo.centroids[b][k];
			const fromPt = matchIdx >= 0 ? geo.centroids[a][matchIdx] : toPt;

			const lx = fromPt[0] + (toPt[0] - fromPt[0]) * mp;
			const ly = fromPt[1] + (toPt[1] - fromPt[1]) * mp;
			const sh =
				matchIdx >= 0
					? shareOf(a, r.nameBn) + (shareOf(b, r.nameBn) - shareOf(a, r.nameBn)) * mp
					: shareOf(b, r.nameBn);
			const op = a === b ? (cur === 0 ? easeOut(clamp01((frame - 86 - k * 9) / 20)) : 1) : matchIdx >= 0 ? 1 : mp;

			return (
				<g key={`lb${k}`} opacity={op}>
					<text x={lx} y={ly} textAnchor="middle" fontSize={27} fontWeight={700} fill={C.text} stroke={C.ink} strokeWidth={6} paintOrder="stroke">
						{r.nameBn}
					</text>
					<text x={lx} y={ly + 25} textAnchor="middle" fontSize={20} fill={C.text} stroke={C.ink} strokeWidth={5} paintOrder="stroke">
						{toBanglaNum(sh.toFixed(0))}%
					</text>
				</g>
			);
		});

	/* ── অ্যারো + রাডার পালস ইফেক্ট ── */
	const arrowWindow = (p: number) => {
		const s = p === 0 ? 86 : T[p - 1].s + 0.6 * (T[p - 1].e - T[p - 1].s);
		const e = p + 1 < count ? T[p].s + 6 : 334;
		return {s, e};
	};
	const renderArrows = () =>
		phases.flatMap((ph, p) => {
			const {s, e} = arrowWindow(p);
			const fade = clamp01((frame - s) / 6) * (1 - clamp01((frame - (e - 14)) / 14));
			if (fade <= 0) return [];
			return (ph.arrows ?? []).map((ar, k) => {
				const prog = easeOut(clamp01((frame - s - k * 14) / 46));
				if (prog <= 0) return null;
				const from = ar.from;
				const to = ar.to;
				const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
				const nx = -(to[1] - from[1]) / len;
				const ny = (to[0] - from[0]) / len;
				const ctrl: Pt = [(from[0] + to[0]) / 2 + nx * len * 0.18, (from[1] + to[1]) / 2 + ny * len * 0.18];
				const d = `M ${from[0]} ${from[1]} Q ${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`;
				const tip = quadPt(from, ctrl, to, prog);
				const prev = quadPt(from, ctrl, to, Math.max(0, prog - 0.04));
				const ang = (Math.atan2(tip[1] - prev[1], tip[0] - prev[0]) * 180) / Math.PI;
				const mid = quadPt(from, ctrl, to, 0.5);
				const run = ((frame - s - k * 14 - 46) / 55) % 1;
				const dot = prog >= 1 && run > 0 ? quadPt(from, ctrl, to, run) : null;
				const pulsePhase = ((frame - s - k * 14 - 40) % 36) / 36;

				return (
					<g key={`ar${p}-${k}`} opacity={fade}>
						<path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} fill="none" stroke={ar.color} strokeWidth={9} strokeOpacity={0.22} strokeLinecap="round" />
						<path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} fill="none" stroke={ar.color} strokeWidth={4} strokeLinecap="round" />
						{prog >= 0.95 && pulsePhase >= 0 && (
							<circle
								cx={to[0]}
								cy={to[1]}
								r={6 + pulsePhase * 22}
								fill="none"
								stroke={ar.color}
								strokeWidth={2}
								opacity={(1 - pulsePhase) * 0.75}
							/>
						)}
						{prog > 0.12 && (
							<polygon points="0,0 -16,-8 -16,8" fill={ar.color} transform={`translate(${tip[0]} ${tip[1]}) rotate(${ang})`} />
						)}
						{dot && <circle cx={dot[0]} cy={dot[1]} r={5} fill="#fff" />}
						{ar.labelBn && prog > 0.6 && (
							<text
								x={mid[0]}
								y={mid[1] - 12}
								textAnchor="middle"
								fontSize={21}
								fontWeight={700}
								fill={ar.color}
								stroke={C.ink}
								strokeWidth={6}
								paintOrder="stroke"
								opacity={clamp01((prog - 0.6) / 0.3)}
							>
								{ar.labelBn}
							</text>
						)}
					</g>
				);
			});
		});

	/* ── ইমপ্যাক্ট কার্ড ── */
	const impactIn = clamp01((frame - 325) / 16);

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse at 40% 45%, #1B2243 0%, #0C101E 74%)',
				fontFamily: `${banglaFont}, ${FONT}`,
				color: C.text,
				overflow: 'hidden',
			}}
		>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${width / 1920})`, transformOrigin: '0 0'}}>
				{/* শিরোনাম */}
				<div style={{position: 'absolute', left: MAP_X, top: 44, opacity: titleIn, transform: `translateY(${(1 - titleIn) * 16}px)`, maxWidth: 1300}}>
					<div style={{fontSize: 54, fontWeight: 700, lineHeight: 1.25}}>{titleBn}</div>
					<div style={{fontSize: 24, color: C.muted, marginTop: 4, lineHeight: 1.5}}>{subtitleBn}</div>
				</div>

				{/* ম্যাপ কন্টেইনার */}
				<div
					style={{
						position: 'absolute',
						left: MAP_X,
						top: MAP_Y,
						width: 1000 * MAP_SCALE,
						height: 600 * MAP_SCALE,
						borderRadius: 14,
						overflow: 'hidden',
						border: '2px solid rgba(255,255,255,0.14)',
						boxShadow: '0 14px 50px rgba(0,0,0,0.45)',
						opacity: gridIn,
					}}
				>
					<svg width={1000 * MAP_SCALE} height={600 * MAP_SCALE} viewBox="0 0 1000 600" style={{fontFamily: `${banglaFont}, ${FONT}`}}>
						<defs>
							<pattern id="sea-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
								<line x1="0" y1="0" x2="0" y2="14" stroke="#fff" strokeOpacity="0.045" strokeWidth="2" />
							</pattern>
							<pattern id="disputed-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
								<line x1="0" y1="0" x2="0" y2="10" stroke="#FFD27A" strokeOpacity="0.32" strokeWidth="2.5" />
							</pattern>
						</defs>
						<rect width={1000} height={600} fill={seaColor} />
						<rect width={1000} height={600} fill="url(#sea-hatch)" />

						{/* ডায়নামিক ক্যামেরা জুম ও প্যান গ্রুপ */}
						<g transform={camTransform}>
							{/* গ্রিড */}
							{Array.from({length: 19}, (_, i) => (i + 1) * 50).map((x) => (
								<line key={`gx${x}`} x1={x} x2={x} y1={0} y2={600} stroke="#fff" strokeOpacity={x % 250 === 0 ? 0.1 : 0.045} strokeWidth={1} />
							))}
							{Array.from({length: 11}, (_, i) => (i + 1) * 50).map((y) => (
								<line key={`gy${y}`} x1={0} x2={1000} y1={y} y2={y} stroke="#fff" strokeOpacity={y % 250 === 0 ? 0.1 : 0.045} strokeWidth={1} />
							))}

							{/* ভূমি + উপকূল আভা */}
							{coastPathD && (
								<>
									<path d={coastPathD} fill="#1A2240" opacity={coastP} />
									<path d={coastPathD} fill="none" stroke="#7FB4D8" strokeWidth={16} strokeOpacity={0.07} strokeLinejoin="round" />
								</>
							)}

							{/* অঞ্চল ফিল ও হ্যাচ */}
							<g>{renderFills()}</g>

							{/* নদী */}
							{riverPathsD.map((d, i) => (
								<g key={`rv${i}`}>
									<path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - riverP} fill="none" stroke="#6EC9FF" strokeWidth={9} strokeOpacity={0.18} strokeLinecap="round" />
									<path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - riverP} fill="none" stroke="#8ED8FF" strokeWidth={3.2} strokeLinecap="round" />
								</g>
							))}

							{/* উপকূল রেখা */}
							{coastPathD && (
								<path d={coastPathD} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - coastP} fill="none" stroke="#B9D8EE" strokeWidth={3.4} strokeLinejoin="round" />
							)}

							{/* সীমান্ত */}
							<g>{renderOutlines()}</g>

							{/* অ্যারো */}
							<g>{renderArrows()}</g>

							{/* লেবেল */}
							<g>{renderLabels()}</g>
						</g>

						{/* কম্পাস (স্থির HUD) */}
						<g transform="translate(950 540)" opacity={gridIn * 0.9}>
							<circle r={22} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={1.5} />
							<polygon points="0,-20 6,0 -6,0" fill="#fff" fillOpacity={0.85} />
							<polygon points="0,20 6,0 -6,0" fill="#fff" fillOpacity={0.25} />
							<text y={-28} textAnchor="middle" fontSize={15} fill="#fff" fillOpacity={0.8}>উ</text>
						</g>
					</svg>

					{/* সাল ব্যাজ */}
					{phases.map((ph, i) => {
						const o = winOp(i);
						if (o <= 0) return null;
						return (
							<div
								key={`yr${i}`}
								style={{
									position: 'absolute',
									left: 26,
									top: 22,
									opacity: o,
									transform: `translateY(${winSlide(i)}px)`,
								}}
							>
								<GlassCard style={{padding: '2px 26px 6px'}}>
									<span style={{fontSize: 78, fontWeight: 700, lineHeight: 1.2, letterSpacing: 1}}>{ph.yearBn}</span>
								</GlassCard>
							</div>
						);
					})}
				</div>

				{/* ধাপ-ট্র্যাক */}
				<div style={{position: 'absolute', left: MAP_X, top: 978, width: 1000 * MAP_SCALE, opacity: gridIn}}>
					<div style={{position: 'relative', height: 4, background: 'rgba(255,255,255,0.12)', borderRadius: 2, margin: '0 40px'}}>
						<div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${(stagePos / Math.max(1, count - 1)) * 100}%`, background: C.newBorder, borderRadius: 2}} />
						{phases.map((ph, i) => {
							const on = stagePos >= i - 0.001;
							return (
								<div key={`st${i}`} style={{position: 'absolute', left: `${(i / Math.max(1, count - 1)) * 100}%`, top: -9, transform: 'translateX(-50%)', textAlign: 'center'}}>
									<div style={{width: 22, height: 22, borderRadius: '50%', background: on ? C.newBorder : C.ink, border: `3px solid ${on ? C.newBorder : C.muted}`, margin: '0 auto'}} />
									<div style={{marginTop: 8, fontSize: 24, fontWeight: on ? 700 : 500, color: on ? C.text : C.muted}}>{ph.yearBn}</div>
								</div>
							);
						})}
					</div>
				</div>
				{noteBn && (
					<div style={{position: 'absolute', left: MAP_X, top: 1040, fontSize: 19, color: C.muted, opacity: gridIn}}>{noteBn}</div>
				)}

				{/* ডান কলাম: ধাপ-কার্ড */}
				<div style={{position: 'absolute', left: 1340, top: MAP_Y, width: 500, height: 300}}>
					{phases.map((ph, i) => {
						const o = winOp(i) * clamp01((frame - 30) / 14);
						if (o <= 0) return null;
						return (
							<div key={`pc${i}`} style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${winSlide(i)}px)`}}>
								<GlassCard style={{height: '100%', padding: '24px 30px'}} border={C.newBorder + '88'}>
									<div style={{fontSize: 22, color: C.newBorder, fontWeight: 700}}>{ph.yearBn}</div>
									<div style={{fontSize: 36, fontWeight: 700, lineHeight: 1.3, marginTop: 4}}>{ph.headlineBn}</div>
									<div style={{fontSize: 23, lineHeight: 1.6, color: C.text, opacity: 0.9, marginTop: 12}}>{ph.summaryBn}</div>
								</GlassCard>
							</div>
						);
					})}
				</div>

				{/* ডান কলাম: মূল প্রভাব */}
				{impactIn > 0 && (
					<div
						style={{
							position: 'absolute',
							left: 1340,
							top: MAP_Y + 330,
							width: 500,
							opacity: impactIn,
							transform: `translateY(${(1 - impactIn) * 24}px)`,
						}}
					>
						<GlassCard style={{padding: '22px 30px 26px'}}>
							<div style={{fontSize: 30, fontWeight: 700, marginBottom: 14}}>{impactTitleBn}</div>
							{geo.rows.map((row, k) => {
								const p = easeOut(clamp01((frame - 332 - k * 8) / 34));
								const dv = row.d * p;
								const col = row.d >= 0 ? C.gain : C.loss;
								return (
									<div key={row.nm} style={{marginBottom: 14}}>
										<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 23}}>
											<span style={{fontWeight: 600}}>{row.nm}</span>
											<span>
												<span style={{color: C.muted}}>
													{toBanglaNum(row.b.toFixed(0))}% → {toBanglaNum((row.b + dv).toFixed(0))}%
												</span>
												<span style={{color: col, fontWeight: 700, marginLeft: 12}}>
													{dv >= 0 ? '+' : '−'}
													{toBanglaNum(Math.abs(dv).toFixed(1))}
												</span>
											</span>
										</div>
										<div style={{position: 'relative', height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.1)', marginTop: 6}}>
											<div style={{position: 'absolute', left: 0, top: 0, height: 10, borderRadius: 5, width: `${row.b + dv}%`, background: row.color}} />
											<div style={{position: 'absolute', left: `${row.b}%`, top: -4, width: 3, height: 18, background: '#fff', opacity: 0.8}} />
										</div>
									</div>
								);
							})}
							{geo.gain && geo.loss && (
								<div style={{fontSize: 21, color: C.muted, lineHeight: 1.6, marginTop: 6, opacity: clamp01((frame - 360) / 16)}}>
									সবচেয়ে বেশি বেড়েছে: <b style={{color: C.gain}}>{geo.gain.nm}</b>, কমেছে: <b style={{color: C.loss}}>{geo.loss.nm}</b>
								</div>
							)}
						</GlassCard>
					</div>
				)}
			</div>

			{/* SFX */}
			{enableSfx && (
				<>
					<Sequence from={12} durationInFrames={30}>
						<Audio src={staticFile(sfxTickSrc)} />
					</Sequence>
					{T.map((tr, i) => (
						<Sequence key={`sw${i}`} from={tr.s} durationInFrames={40}>
							<Audio src={staticFile(sfxWhooshSrc)} />
						</Sequence>
					))}
					<Sequence from={325} durationInFrames={25}>
						<Audio src={staticFile(sfxTickSrc)} volume={0.75} />
					</Sequence>
				</>
			)}
		</AbsoluteFill>
	);
};

export default BorderTerritoryShiftProTemplate;