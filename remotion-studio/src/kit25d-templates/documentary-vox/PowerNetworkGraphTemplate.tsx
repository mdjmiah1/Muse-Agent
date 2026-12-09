/**
 * PowerNetworkGraphTemplate
 * ক্ষমতা, সিন্ডিকেট ও সংযোগের ডেটা-চালিত নেটওয়ার্ক গ্রাফ (Remotion)
 *
 * শুধু `remotion` লাগে — অতিরিক্ত কোনো প্যাকেজ নয়।
 *
 * ── Root.tsx-এ রেজিস্টার ─────────────────────────────────────────
 * import {Composition} from 'remotion';
 * import {
 *   PowerNetworkGraphTemplate,
 *   powerNetworkGraphDefaultProps,
 *   getPowerNetworkDuration,
 * } from './PowerNetworkGraphTemplate';
 *
 * <Composition
 *   id="PowerNetworkGraph"
 *   component={PowerNetworkGraphTemplate}
 *   width={1920}
 *   height={1080}
 *   fps={30}
 *   durationInFrames={getPowerNetworkDuration(powerNetworkGraphDefaultProps)}
 *   defaultProps={powerNetworkGraphDefaultProps}
 *   calculateMetadata={({props}) => ({
 *     durationInFrames: getPowerNetworkDuration(props),
 *   })}
 * />
 *
 * নোট: ডিফল্ট ডেটার সব নাম কাল্পনিক। বাস্তব ব্যক্তি/প্রতিষ্ঠানের
 * সংযোগ দেখানোর আগে সূত্র যাচাই করে নিন।
 */
import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	type CalculateMetadataFunction,
} from 'remotion';
import {useBanglaFont} from '../../kit25d';

/* ───────────────────────────── Types ───────────────────────────── */

export type NodeKind = 'person' | 'company' | 'country' | 'fund' | 'org';
export type EdgeKind = 'ownership' | 'funding' | 'alliance' | 'syndicate' | 'trade';

export interface PowerNode {
	id: string;
	label: string;
	sublabel?: string;
	kind: NodeKind;
	/** গ্রুপ আইডি — একই গ্রুপের নোড পাশাপাশি সেক্টরে বসে ও একই রং পায় */
	group?: string;
	/** 1 = কেন্দ্রের কাছে, 2 = মাঝের বলয়, 3 = বাইরের বলয় (ডিফল্ট 1) */
	ring?: 1 | 2 | 3;
	/** 0–1: নোডের আকার/গুরুত্ব (ডিফল্ট 0.5) */
	weight?: number;
	/** নোডের ভেতরে ছোট চিহ্ন/ইমোজি/অক্ষর (ডিফল্ট: label-এর প্রথম অক্ষর) */
	icon?: string;
	/** ঐচ্ছিক: ম্যানুয়াল অবস্থান, ক্যানভাসের 0–1 অনুপাতে */
	x?: number;
	y?: number;
}

export interface PowerEdge {
	from: string;
	to: string;
	kind: EdgeKind;
	/** কানেকশনের গায়ে লেখা (যেমন "$২.৪ বিলিয়ন") */
	label?: string;
	/** 0–1: রেখার পুরুত্ব */
	weight?: number;
	/** true হলে from → to দিকে আলোর কণা চলে (funding-এর জন্য ডিফল্ট true) */
	flow?: boolean;
}

export interface GroupStyle {
	label: string;
	color: string;
}

export interface Spotlight {
	nodeId: string;
	/** ফ্রেম রেঞ্জ — এই সময়ে নোড ও তার সংযোগ উজ্জ্বল, বাকি সব ম্লান */
	from: number;
	to: number;
	caption?: string;
	/** ক্যামেরা জুম (ডিফল্ট 1.5; 1 দিলে জুম হবে না) */
	zoom?: number;
	/** দিলে ডানদিকে ইনফো কার্ড আসে, নোড বাঁয়ে সরে যায় */
	card?: {lines: string[]; image?: string};
}

/** পাথ ট্রেস: nodes-এর ক্রমে একের পর এক সংযোগ সাদা আলোয় জ্বলে ওঠে */
export interface PowerPath {
	nodes: string[];
	from: number;
	label?: string;
}

export interface PowerNetworkTheme {
	background: string;
	backgroundGlow: string;
	nodeFill: string;
	text: string;
	muted: string;
	edgeColors: Record<EdgeKind, string>;
	fontFamily: string;
}

export type PowerNetworkGraphProps = {
	title: string;
	subtitle?: string;
	centerId: string;
	nodes: PowerNode[];
	edges: PowerEdge[];
	groups?: Record<string, GroupStyle>;
	spotlights?: Spotlight[];
	paths?: PowerPath[];
	edgeKindLabels?: Partial<Record<EdgeKind, string>>;
	theme?: Partial<PowerNetworkTheme>;
	showLegend?: boolean;
	showEdgeLabels?: boolean;
	showRingGuides?: boolean;
	/** প্রথম নোড আসার আগের ফ্রেম (কেন্দ্র জ্বলে ওঠে) */
	introFrames?: number;
	/** দুটি নোডের মাঝে ফ্রেম-ব্যবধান */
	staggerFrames?: number;
	/** সব দেখানো শেষ হওয়ার পর শেষ-হোল্ড */
	holdFrames?: number;
};

/* ───────────────────────────── Defaults ───────────────────────────── */

const defaultTheme: PowerNetworkTheme = {
	background: '#0F1322',
	backgroundGlow: '#1D2548',
	nodeFill: '#151A30',
	text: '#EDEFF7',
	muted: '#8E96B3',
	edgeColors: {
		ownership: '#5ED0E8',
		funding: '#F2B544',
		alliance: '#A78BFA',
		syndicate: '#FB7185',
		trade: '#7BDC9B',
	},
	fontFamily:
		'"Hind Siliguri", "Noto Sans Bengali", "Kalpurush", "Segoe UI", system-ui, sans-serif',
};

const defaultEdgeLabels: Record<EdgeKind, string> = {
	ownership: 'মালিকানা',
	funding: 'ফান্ডিং',
	alliance: 'জোট',
	syndicate: 'সিন্ডিকেট',
	trade: 'বাণিজ্য',
};

const fallbackGroupColors = ['#5ED0E8', '#F2B544', '#FB7185', '#A78BFA', '#7BDC9B', '#F59E6C'];

export const powerNetworkGraphDefaultProps: PowerNetworkGraphProps = {
	title: 'সংযোগের মানচিত্র',
	subtitle: 'কাল্পনিক উদাহরণ — কে কার সাথে যুক্ত',
	centerId: 'core',
	groups: {
		fin: {label: 'অর্থলগ্নি', color: '#F2B544'},
		gov: {label: 'রাষ্ট্র', color: '#5ED0E8'},
		ind: {label: 'শিল্প', color: '#FB7185'},
		med: {label: 'প্রভাব', color: '#A78BFA'},
	},
	nodes: [
		{id: 'core', label: 'অরণ্য হোল্ডিংস', sublabel: 'কেন্দ্র', kind: 'company', weight: 1, icon: 'অ'},
		{id: 'bank', label: 'নীলগিরি ব্যাংক', kind: 'fund', group: 'fin', ring: 1, weight: 0.8, icon: '৳'},
		{id: 'vc', label: 'সূর্যোদয় ক্যাপিটাল', kind: 'fund', group: 'fin', ring: 2, weight: 0.6, icon: 'স'},
		{id: 'sov', label: 'মরু সার্বভৌম তহবিল', kind: 'fund', group: 'fin', ring: 3, weight: 0.7, icon: '◆'},
		{id: 'c1', label: 'পূর্বাচল প্রজাতন্ত্র', kind: 'country', group: 'gov', ring: 2, weight: 0.7, icon: 'প'},
		{id: 'c2', label: 'দক্ষিণ সংঘ', kind: 'country', group: 'gov', ring: 3, weight: 0.5, icon: 'দ'},
		{id: 'p1', label: 'রণজিৎ সেন', sublabel: 'চেয়ারম্যান', kind: 'person', group: 'gov', ring: 1, weight: 0.7, icon: 'র'},
		{id: 'i1', label: 'ধ্রুব ইস্পাত', kind: 'company', group: 'ind', ring: 1, weight: 0.6, icon: 'ধ'},
		{id: 'i2', label: 'মেঘনা শিপিং', kind: 'company', group: 'ind', ring: 2, weight: 0.5, icon: 'ম'},
		{id: 'i3', label: 'তারা এনার্জি', kind: 'company', group: 'ind', ring: 3, weight: 0.6, icon: 'ত'},
		{id: 'm1', label: 'দৃষ্টি মিডিয়া', kind: 'org', group: 'med', ring: 2, weight: 0.5, icon: 'দৃ'},
		{id: 'p2', label: 'মালবিকা রায়', sublabel: 'লবিস্ট', kind: 'person', group: 'med', ring: 3, weight: 0.4, icon: 'মা'},
	],
	edges: [
		{from: 'bank', to: 'core', kind: 'funding', label: '$২.৪ বিলিয়ন', weight: 1},
		{from: 'vc', to: 'core', kind: 'funding', label: '$৮০০ মি.', weight: 0.6},
		{from: 'sov', to: 'vc', kind: 'funding', label: '$১.২ বিলিয়ন', weight: 0.8},
		{from: 'core', to: 'i1', kind: 'ownership', label: '৫১%', weight: 0.7},
		{from: 'core', to: 'i2', kind: 'ownership', label: '৩৩%', weight: 0.4},
		{from: 'i2', to: 'i3', kind: 'trade', label: 'জ্বালানি চুক্তি', weight: 0.4},
		{from: 'p1', to: 'core', kind: 'ownership', label: 'বোর্ড', weight: 0.5, flow: false},
		{from: 'p1', to: 'c1', kind: 'alliance', weight: 0.5},
		{from: 'c1', to: 'c2', kind: 'alliance', weight: 0.4},
		{from: 'c1', to: 'sov', kind: 'syndicate', label: 'গোপন জোট', weight: 0.6},
		{from: 'core', to: 'm1', kind: 'syndicate', weight: 0.5},
		{from: 'm1', to: 'p2', kind: 'alliance', weight: 0.3},
		{from: 'p2', to: 'p1', kind: 'syndicate', weight: 0.4},
		{from: 'bank', to: 'i1', kind: 'funding', label: '$৩০০ মি.', weight: 0.4},
	],
	spotlights: [
		{
			nodeId: 'bank',
			from: 190,
			to: 270,
			card: {lines: ['কেন্দ্রের বড় ঋণদাতা', 'মোট ঋণ: $২.৪ বিলিয়ন', 'ইস্পাত শাখায় আলাদা লগ্নি']},
		},
		{
			nodeId: 'c1',
			from: 280,
			to: 360,
			card: {lines: ['চেয়ারম্যানের সাথে সরাসরি জোট', 'তহবিলের সাথে গোপন সিন্ডিকেট']},
		},
		{
			nodeId: 'core',
			from: 370,
			to: 440,
			zoom: 1.25,
			card: {lines: ['দুটি শিল্প শাখার মালিক', 'দুটি ফান্ড থেকে অর্থ পায়', 'গণমাধ্যমে প্রভাব']},
		},
	],
	paths: [{nodes: ['sov', 'vc', 'core', 'i1'], from: 460, label: 'অর্থের পথ: তহবিল থেকে ইস্পাত শিল্পে'}],
	showLegend: true,
	showEdgeLabels: true,
	showRingGuides: true,
	introFrames: 24,
	staggerFrames: 9,
	holdFrames: 150,
};

/* ───────────────────────────── Helpers ───────────────────────────── */

const DRAW_FRAMES = 26;
const FLOW_PERIOD = 78;
const PATH_HOP = 24;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type Pt = {x: number; y: number};

const quad = (a: Pt, c: Pt, b: Pt, t: number): Pt => {
	const u = 1 - t;
	return {
		x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
		y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
	};
};

const hexPoints = (r: number) =>
	Array.from({length: 6}, (_, k) => {
		const ang = (Math.PI / 180) * (60 * k + 30);
		return `${Math.cos(ang) * r},${Math.sin(ang) * r}`;
	}).join(' ');

export const getPowerNetworkDuration = (raw: Partial<PowerNetworkGraphProps>): number => {
	const p = {...powerNetworkGraphDefaultProps, ...raw};
	const intro = p.introFrames ?? 24;
	const stagger = p.staggerFrames ?? 9;
	const hold = p.holdFrames ?? 150;
	const spotEnd = Math.max(
		0,
		...(p.spotlights ?? []).map((s) => s.to),
		...(p.paths ?? []).map((pt) => pt.from + (pt.nodes.length - 1) * PATH_HOP + 45),
	);
	const build = intro + (p.nodes.length - 1) * stagger + DRAW_FRAMES + 20;
	return Math.max(build + hold, spotEnd + 30);
};

export const calculatePowerNetworkMetadata: CalculateMetadataFunction<
	Partial<PowerNetworkGraphProps>
> = ({props}) => ({
	durationInFrames: getPowerNetworkDuration(props),
});

/* ───────────────────────────── Component ───────────────────────────── */

export const PowerNetworkGraphTemplate: React.FC<Partial<PowerNetworkGraphProps>> = (rawProps) => {
	const props = {...powerNetworkGraphDefaultProps, ...rawProps};
	const banglaFont = useBanglaFont();
	const {
		title,
		subtitle,
		centerId,
		nodes,
		edges,
		groups = {},
		spotlights = [],
		paths = [],
		showLegend = true,
		showEdgeLabels = true,
		showRingGuides = true,
		introFrames = 24,
		staggerFrames = 9,
	} = props;

	const theme: PowerNetworkTheme = {
		...defaultTheme,
		...props.theme,
		fontFamily: props.theme?.fontFamily ?? `${banglaFont}, ${defaultTheme.fontFamily}`,
		edgeColors: {...defaultTheme.edgeColors, ...props.theme?.edgeColors},
	};
	const kindLabels = {...defaultEdgeLabels, ...props.edgeKindLabels};

	const frame = useCurrentFrame();
	const {width, height, fps, durationInFrames} = useVideoConfig();
	const s = height / 1080; // স্কেল ফ্যাক্টর

	/* ── লেআউট ── */
	const layout = useMemo(() => {
		const cx = width / 2;
		const cy = height / 2 + 14 * s;
		const ringFrac = [0, 0.44, 0.66, 0.83];
		const halfH = (height / 2) * 0.9;
		const aspect = (width / height) * 0.88;

		const groupOrder = Object.keys(groups);
		const others = nodes.filter((n) => n.id !== centerId);
		const sorted = [...others].sort((a, b) => {
			const ga = groupOrder.indexOf(a.group ?? '');
			const gb = groupOrder.indexOf(b.group ?? '');
			return (ga < 0 ? 99 : ga) - (gb < 0 ? 99 : gb);
		});

		const pos: Record<string, Pt & {angle: number}> = {};
		const centerNode = nodes.find((n) => n.id === centerId);
		if (centerNode) pos[centerNode.id] = {x: cx, y: cy, angle: 0};

		sorted.forEach((n, i) => {
			if (n.x !== undefined && n.y !== undefined) {
				pos[n.id] = {x: n.x * width, y: n.y * height, angle: 0};
				return;
			}
			const ring = n.ring ?? 1;
			const ry = halfH * ringFrac[ring];
			const rx = ry * aspect;
			const angle = -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / sorted.length;
			pos[n.id] = {x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry, angle};
		});

		// দেখানোর ক্রম: রিং → কোণ
		const order = [...sorted].sort((a, b) => (a.ring ?? 1) - (b.ring ?? 1));
		const appear: Record<string, number> = {};
		if (centerNode) appear[centerNode.id] = 0;
		order.forEach((n, i) => {
			appear[n.id] = introFrames + i * staggerFrames;
		});

		return {cx, cy, pos, appear, ringFrac, halfH, aspect};
	}, [nodes, groups, centerId, width, height, s, introFrames, staggerFrames]);

	const colorOf = (n: PowerNode): string => {
		if (n.id === centerId) return theme.text;
		if (n.group && groups[n.group]) return groups[n.group].color;
		const idx = Math.abs(
			[...(n.group ?? n.id)].reduce((acc, ch) => acc + ch.charCodeAt(0), 0),
		);
		return fallbackGroupColors[idx % fallbackGroupColors.length];
	};

	/* ── স্পটলাইট + পাথ ── */
	const clampOpts = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
	const activeSpot = spotlights.find((sp) => frame >= sp.from && frame <= sp.to);
	const spotFade = activeSpot
		? interpolate(frame, [activeSpot.from, activeSpot.from + 10, activeSpot.to - 10, activeSpot.to], [0, 1, 1, 0], clampOpts)
		: 0;
	const litNodes = new Set<string>();
	const litEdges = new Set<number>();
	if (activeSpot) {
		litNodes.add(activeSpot.nodeId);
		edges.forEach((e, i) => {
			if (e.from === activeSpot.nodeId || e.to === activeSpot.nodeId) {
				litEdges.add(i);
				litNodes.add(e.from);
				litNodes.add(e.to);
			}
		});
	}

	const pathInfo: Record<number, {prog: number; rev: boolean}> = {};
	let activePath: PowerPath | undefined;
	let pathFade = 0;
	for (const pt of paths) {
		const end = pt.from + (pt.nodes.length - 1) * PATH_HOP;
		const pf = interpolate(frame, [pt.from - 10, pt.from, end + 20, end + 45], [0, 1, 1, 0], clampOpts);
		if (pf <= 0) continue;
		if (pf > pathFade) {
			pathFade = pf;
			activePath = pt;
		}
		litNodes.add(pt.nodes[0]);
		for (let k = 0; k < pt.nodes.length - 1; k++) {
			const [na, nb] = [pt.nodes[k], pt.nodes[k + 1]];
			const idx = edges.findIndex((e) => (e.from === na && e.to === nb) || (e.from === nb && e.to === na));
			const prog = clamp01((frame - (pt.from + k * PATH_HOP)) / PATH_HOP);
			if (idx >= 0 && prog > 0) {
				pathInfo[idx] = {prog, rev: edges[idx].from !== na};
				litEdges.add(idx);
			}
			if (prog >= 0.85) litNodes.add(nb);
		}
	}
	const emph = Math.max(spotFade, pathFade);
	const dimmed = (lit: boolean) => 1 - (1 - 0.16) * emph * (lit ? 0 : 1);

	/* ── ক্যামেরা: ধীর ড্রিফট + স্পটলাইটে ফোকাস ── */
	const baseScale = interpolate(frame, [0, durationInFrames], [1, 1.035], {
		easing: Easing.inOut(Easing.quad),
	});
	const zoom = activeSpot ? activeSpot.zoom ?? 1.5 : 1;
	const focus = activeSpot ? layout.pos[activeSpot.nodeId] : undefined;
	const camScale = baseScale * (1 + (zoom - 1) * spotFade);
	const fx = layout.cx + ((focus?.x ?? layout.cx) - layout.cx) * spotFade;
	const fy = layout.cy + ((focus?.y ?? layout.cy) - layout.cy) * spotFade;
	const camX =
		interpolate(frame, [0, durationInFrames], [0, -14 * s]) +
		(activeSpot?.card ? -width * 0.12 : 0) * spotFade;

	const titleIn = spring({frame, fps, config: {damping: 200}});

	const usedKinds = Array.from(new Set(edges.map((e) => e.kind)));

	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(ellipse at 50% 52%, ${theme.backgroundGlow} 0%, ${theme.background} 68%)`,
				fontFamily: theme.fontFamily,
				color: theme.text,
				overflow: 'hidden',
			}}
		>
			<svg
				width={width}
				height={height}
				viewBox={`0 0 ${width} ${height}`}
				style={{position: 'absolute', inset: 0, fontFamily: theme.fontFamily}}
			>
				<defs>
					<filter id="png-glow" x="-50%" y="-50%" width="200%" height="200%">
						<feGaussianBlur stdDeviation={5 * s} result="b" />
						<feMerge>
							<feMergeNode in="b" />
							<feMergeNode in="b" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
					<filter id="png-soft" x="-50%" y="-50%" width="200%" height="200%">
						<feGaussianBlur stdDeviation={2.2 * s} />
					</filter>
				</defs>

				<g transform={`translate(${camX} 0) translate(${layout.cx} ${layout.cy}) scale(${camScale}) translate(${-fx} ${-fy})`}>
					{/* রিং গাইড */}
					{showRingGuides &&
						[1, 2, 3].map((r) => {
							const ry = layout.halfH * layout.ringFrac[r];
							const rx = ry * layout.aspect;
							const o = interpolate(frame, [0, 30], [0, 0.22], {extrapolateRight: 'clamp'});
							return (
								<ellipse
									key={r}
									cx={layout.cx}
									cy={layout.cy}
									rx={rx}
									ry={ry}
									fill="none"
									stroke={theme.muted}
									strokeOpacity={o}
									strokeWidth={1.2 * s}
									strokeDasharray={`${4 * s} ${12 * s}`}
								/>
							);
						})}

					{/* এজ */}
					{edges.map((e, i) => {
						const a = layout.pos[e.from];
						const b = layout.pos[e.to];
						if (!a || !b) return null;
						const start = Math.max(layout.appear[e.from] ?? 0, layout.appear[e.to] ?? 0) + 6;
						const prog = Easing.out(Easing.cubic)(clamp01((frame - start) / DRAW_FRAMES));
						if (prog <= 0) return null;

						const touchesCenter = e.from === centerId || e.to === centerId;
						const mid = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
						const pull = touchesCenter ? 0 : 0.42;
						const ctrl = {
							x: mid.x + (layout.cx - mid.x) * pull,
							y: mid.y + (layout.cy - mid.y) * pull,
						};
						const d = `M ${a.x} ${a.y} Q ${ctrl.x} ${ctrl.y} ${b.x} ${b.y}`;
						const color = theme.edgeColors[e.kind];
						const w = (1.6 + (e.weight ?? 0.5) * 3.6) * s;
						const op = dimmed(litEdges.has(i));
						const boost = litEdges.has(i) ? 1 + 0.5 * emph : 1;

						const flow = e.flow ?? (e.kind === 'funding');
						const flowStart = start + DRAW_FRAMES;
						const showFlow = flow && frame > flowStart;
						const labelPt = quad(a, ctrl, b, 0.5);
						const labelOp = clamp01((frame - start - DRAW_FRAMES * 0.7) / 12);

						return (
							<g key={`e${i}`} opacity={op}>
								{/* আভা */}
								<path
									d={d}
									pathLength={1}
									strokeDasharray={1}
									strokeDashoffset={1 - prog}
									fill="none"
									stroke={color}
									strokeWidth={w * 2.6 * boost}
									strokeOpacity={0.28}
									strokeLinecap="round"
									filter="url(#png-soft)"
								/>
								{/* মূল রেখা */}
								<path
									d={d}
									pathLength={1}
									strokeDasharray={1}
									strokeDashoffset={1 - prog}
									fill="none"
									stroke={color}
									strokeWidth={w * boost}
									strokeOpacity={e.kind === 'syndicate' ? 0.35 : 0.9}
									strokeLinecap="round"
								/>
								{/* সিন্ডিকেট: চলমান ড্যাশ */}
								{e.kind === 'syndicate' && (
									<path
										d={d}
										fill="none"
										stroke={color}
										strokeWidth={w * boost}
										strokeDasharray={`${9 * s} ${9 * s}`}
										strokeDashoffset={-frame * 0.9 * s}
										strokeLinecap="round"
										opacity={prog >= 1 ? 1 : 0}
									/>
								)}
								{/* পাথ ট্রেস */}
								{pathInfo[i] && (
									<>
										<path
											d={pathInfo[i].rev ? `M ${b.x} ${b.y} Q ${ctrl.x} ${ctrl.y} ${a.x} ${a.y}` : d}
											pathLength={1}
											strokeDasharray={1}
											strokeDashoffset={1 - pathInfo[i].prog}
											fill="none"
											stroke="#fff"
											strokeWidth={w * 1.5}
											strokeLinecap="round"
											filter="url(#png-glow)"
										/>
										{pathInfo[i].prog < 1 && (
											<circle
												cx={quad(a, ctrl, b, pathInfo[i].rev ? 1 - pathInfo[i].prog : pathInfo[i].prog).x}
												cy={quad(a, ctrl, b, pathInfo[i].rev ? 1 - pathInfo[i].prog : pathInfo[i].prog).y}
												r={9 * s}
												fill="#fff"
												filter="url(#png-glow)"
											/>
										)}
									</>
								)}
								{/* আলোর কণা */}
								{showFlow &&
									[0, 0.5].slice(0, (e.weight ?? 0.5) > 0.55 ? 2 : 1).map((off, k) => {
										const raw = ((frame - flowStart) / FLOW_PERIOD + off + i * 0.13) % 1;
										const t = e.from === e.to ? 0 : raw;
										const p = quad(a, ctrl, b, t);
										const fade = Math.sin(Math.PI * t);
										return (
											<circle
												key={k}
												cx={p.x}
												cy={p.y}
												r={(3.6 + (e.weight ?? 0.5) * 2.4) * s}
												fill="#fff"
												opacity={fade}
												filter="url(#png-glow)"
											/>
										);
									})}
								{/* লেবেল */}
								{showEdgeLabels && e.label && (
									<text
										x={labelPt.x}
										y={labelPt.y - 10 * s}
										textAnchor="middle"
										fontSize={20 * s}
										fontWeight={600}
										fill={color}
										stroke={theme.background}
										strokeWidth={6 * s}
										paintOrder="stroke"
										opacity={labelOp}
									>
										{e.label}
									</text>
								)}
							</g>
						);
					})}

					{/* নোড */}
					{nodes.map((n) => {
						const p = layout.pos[n.id];
						if (!p) return null;
						const isCenter = n.id === centerId;
						const ap = layout.appear[n.id] ?? 0;
						const sp = spring({
							frame: frame - ap,
							fps,
							config: {damping: 13, stiffness: 120, mass: 0.6},
						});
						if (frame < ap) return null;

						const color = colorOf(n);
						const r = (isCenter ? 70 : 28 + (n.weight ?? 0.5) * 20) * s;
						const lit = litNodes.has(n.id) || isCenter;
						const op = dimmed(lit) * clamp01(sp * 1.4);
						const pulse = isCenter ? 1 + 0.035 * Math.sin(frame / 9) : 1;
						const halo = isCenter
							? 0.55 + 0.25 * Math.sin(frame / 9)
							: emph > 0 && litNodes.has(n.id)
							? 0.9
							: 0.5;

						const shape = (extra: Record<string, unknown>) => {
							switch (n.kind) {
								case 'company':
									return <rect x={-r} y={-r} width={r * 2} height={r * 2} rx={r * 0.32} {...extra} />;
								case 'country':
									return <polygon points={hexPoints(r * 1.1)} {...extra} />;
								case 'fund':
									return (
										<polygon
											points={`0,${-r * 1.2} ${r * 1.2},0 0,${r * 1.2} ${-r * 1.2},0`}
											{...extra}
										/>
									);
								default:
									return <circle r={r} {...extra} />;
							}
						};

						const outward = p.y < layout.cy - 4 * s;
						const hasSub = Boolean(n.sublabel);
						const labelSize = (isCenter ? 30 : 23) * s;
						const subSize = 17 * s;
						const below = r * 1.2 + 14 * s;
						const labelY = outward
							? -below - (hasSub ? subSize + 6 * s : 0)
							: below + labelSize * 0.8;
						const subY = outward ? -below : below + labelSize * 0.8 + subSize + 4 * s;

						return (
							<g
								key={n.id}
								transform={`translate(${p.x} ${p.y}) scale(${sp * pulse})`}
								opacity={op}
							>
								{shape({
									fill: color,
									opacity: halo * 0.55,
									filter: 'url(#png-glow)',
								})}
								{shape({
									fill: theme.nodeFill,
									stroke: color,
									strokeWidth: (isCenter ? 4 : 3) * s,
								})}
								{n.kind === 'org' && (
									<circle r={r * 0.78} fill="none" stroke={color} strokeWidth={1.5 * s} opacity={0.7} />
								)}
								<text
									textAnchor="middle"
									dominantBaseline="central"
									fontSize={(isCenter ? 44 : 24) * s}
									fontWeight={700}
									fill={color}
								>
									{n.icon ?? [...n.label][0]}
								</text>
								<text
									y={labelY}
									textAnchor="middle"
									fontSize={labelSize}
									fontWeight={isCenter ? 700 : 600}
									fill={theme.text}
									stroke={theme.background}
									strokeWidth={7 * s}
									paintOrder="stroke"
								>
									{n.label}
								</text>
								{hasSub && (
									<text
										y={subY}
										textAnchor="middle"
										fontSize={subSize}
										fill={theme.muted}
										stroke={theme.background}
										strokeWidth={6 * s}
										paintOrder="stroke"
									>
										{n.sublabel}
									</text>
								)}
							</g>
						);
					})}
				</g>
			</svg>

			{/* শিরোনাম */}
			<div
				style={{
					position: 'absolute',
					left: 72 * s,
					top: 56 * s,
					opacity: titleIn,
					transform: `translateY(${(1 - titleIn) * 14 * s}px)`,
					maxWidth: width * 0.5,
				}}
			>
				<div style={{fontSize: 54 * s, fontWeight: 700, lineHeight: 1.2}}>{title}</div>
				{subtitle && (
					<div style={{fontSize: 24 * s, color: theme.muted, marginTop: 8 * s, lineHeight: 1.5}}>
						{subtitle}
					</div>
				)}
			</div>

			{/* স্পটলাইট ক্যাপশন */}
			{activeSpot?.caption && (
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						bottom: 64 * s,
						textAlign: 'center',
						fontSize: 30 * s,
						fontWeight: 600,
						opacity: spotFade,
						textShadow: `0 2px ${12 * s}px ${theme.background}`,
					}}
				>
					{activeSpot.caption}
				</div>
			)}

			{/* ইনফো কার্ড */}
			{activeSpot?.card &&
				(() => {
					const n = nodes.find((x) => x.id === activeSpot.nodeId);
					if (!n) return null;
					const col = colorOf(n);
					const card = activeSpot.card;
					return (
						<div
							style={{
								position: 'absolute',
								right: 72 * s,
								top: '50%',
								width: 430 * s,
								boxSizing: 'border-box',
								padding: `${26 * s}px ${30 * s}px`,
								transform: `translateY(-50%) translateX(${(1 - spotFade) * 40 * s}px)`,
								opacity: spotFade,
								background: `${theme.nodeFill}F0`,
								border: `${2 * s}px solid ${col}`,
								borderRadius: 16 * s,
								boxShadow: `0 0 ${40 * s}px ${col}40`,
							}}
						>
							<div style={{display: 'flex', alignItems: 'center', gap: 16 * s}}>
								{card?.image && (
									<img
										src={card.image}
										style={{width: 72 * s, height: 72 * s, borderRadius: '50%', objectFit: 'cover', border: `${2 * s}px solid ${col}`}}
									/>
								)}
								<div>
									<div style={{fontSize: 32 * s, fontWeight: 700, lineHeight: 1.3}}>{n.label}</div>
									{n.sublabel && <div style={{fontSize: 20 * s, color: theme.muted}}>{n.sublabel}</div>}
								</div>
							</div>
							<div style={{marginTop: 18 * s, display: 'flex', flexDirection: 'column', gap: 12 * s}}>
								{card.lines.map((ln, k) => (
									<div
										key={k}
										style={{
											display: 'flex',
											gap: 14 * s,
											fontSize: 24 * s,
											lineHeight: 1.45,
											opacity: clamp01((frame - (activeSpot.from + 8 + k * 6)) / 10),
										}}
									>
										<span style={{width: 4 * s, background: col, borderRadius: 2 * s, flexShrink: 0}} />
										<span>{ln}</span>
									</div>
								))}
							</div>
						</div>
					);
				})()}

			{/* পাথ ট্রেস: নিচে শৃঙ্খল */}
			{activePath &&
				(() => {
					const cur: PowerPath = activePath;
					return (
						<div
							style={{
								position: 'absolute',
								left: 0,
								right: 0,
								bottom: 56 * s,
								textAlign: 'center',
								opacity: pathFade,
								textShadow: `0 2px ${12 * s}px ${theme.background}`,
							}}
						>
							{cur.label && (
								<div style={{fontSize: 30 * s, fontWeight: 600, marginBottom: 12 * s}}>{cur.label}</div>
							)}
							<div style={{display: 'inline-flex', gap: 14 * s, alignItems: 'center', fontSize: 25 * s}}>
								{cur.nodes.map((id, k) => {
									const nd = nodes.find((x) => x.id === id);
									const on = k === 0 || frame >= cur.from + (k - 1) * PATH_HOP + PATH_HOP * 0.85;
									return (
										<React.Fragment key={`${id}${k}`}>
											{k > 0 && <span style={{opacity: on ? 1 : 0.35}}>→</span>}
											<span
												style={{
													fontWeight: on ? 700 : 500,
													color: on ? theme.text : theme.muted,
													opacity: on ? 1 : 0.5,
												}}
											>
												{nd?.label ?? id}
											</span>
										</React.Fragment>
									);
								})}
							</div>
						</div>
					);
				})()}

			{/* লেজেন্ড */}
			{showLegend && (
				<div
					style={{
						position: 'absolute',
						right: 72 * s,
						bottom: 56 * s,
						display: 'flex',
						flexDirection: 'column',
						gap: 10 * s,
						fontSize: 20 * s,
						color: theme.muted,
						opacity: clamp01((frame - introFrames) / 20),
					}}
				>
					{usedKinds.map((k) => (
						<div key={k} style={{display: 'flex', alignItems: 'center', gap: 12 * s, justifyContent: 'flex-end'}}>
							<span>{kindLabels[k]}</span>
							<span
								style={{
									width: 38 * s,
									height: 0,
									borderTop: `${3 * s}px ${k === 'syndicate' ? 'dashed' : 'solid'} ${theme.edgeColors[k]}`,
									boxShadow: `0 0 ${8 * s}px ${theme.edgeColors[k]}`,
								}}
							/>
						</div>
					))}
					{Object.entries(groups).length > 0 && (
						<div style={{height: 1, background: theme.muted, opacity: 0.25, margin: `${2 * s}px 0`}} />
					)}
					{Object.entries(groups).map(([id, g]) => (
						<div key={id} style={{display: 'flex', alignItems: 'center', gap: 12 * s, justifyContent: 'flex-end'}}>
							<span>{g.label}</span>
							<span
								style={{
									width: 16 * s,
									height: 16 * s,
									borderRadius: '50%',
									background: g.color,
									boxShadow: `0 0 ${8 * s}px ${g.color}`,
								}}
							/>
						</div>
					))}
				</div>
			)}
		</AbsoluteFill>
	);
};

export default PowerNetworkGraphTemplate;
