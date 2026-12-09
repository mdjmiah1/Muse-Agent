/**
 * CourtArticleLawTemplate
 * সংবিধান, আইন ও আদালতের রায় ডসিয়ার (Remotion)
 *
 * দৈর্ঘ্য: 390 frames @ 30fps (১৩ সেকেন্ড), 1920×1080
 * শুধু `remotion` লাগে। HighlighterSweep, StampSlam, CinemaGrade — সব এই ফাইলের ভেতরেই।
 *
 * টাইমলাইন
 *   0–40f     বামে পার্চমেন্ট-ডার্ক ধারা-কার্ড + দাঁড়িপাল্লা আইকন
 *   50–190f   ওপরে অভিযোগ/পূর্বাবস্থা বক্স, নিচে রায়/পরিবর্তন বক্স (স্ট্যাগার) + হাইলাইটার সোয়াইপ
 *   210–300f  সিলমোহর পড়ে (ইমপ্যাক্ট 222f): ঝাঁকুনি, ঢেউ, সিনেমা-গ্রেড (ভিনিয়েট + লেটারবক্স)
 *   300–390f  হোল্ড
 *
 * ── হাইলাইট ──
 * পয়েন্টের লেখায় গুরুত্বপূর্ণ আইনি শব্দ `**…**` দিয়ে ঘিরলে সোয়াইপ হবে:
 *   'আদালত আদেশটি **বাতিল** করেছে'
 * কোনো `**` না থাকলে `highlightWordsBn` (ডিফল্ট: অনুচ্ছেদ, সংবিধান, রায়, বাতিল …) অনুযায়ী নিজে খোঁজে।
 *
 * ── Root.tsx ───────────────────────────────────────────────────
 * <Composition
 *   id="CourtArticleLaw"
 *   component={CourtArticleLawTemplate}
 *   width={1920} height={1080} fps={30}
 *   durationInFrames={COURT_ARTICLE_LAW_DURATION}
 *   defaultProps={courtArticleLawDefaultProps}
 * />
 *
 * SFX (enableSfx): public/sfx/pop_soft.wav (বক্স রিভিল ৫০/১১০f),
 *                  public/sfx/card_reveal.wav (কার্ড ০f ও সিলমোহর-ইমপ্যাক্ট ২২২f)
 *
 * ডিফল্ট মামলা ও ধারা সম্পূর্ণ কাল্পনিক। আসল রায়/অনুচ্ছেদ বসালে বিবরণ ও তারিখ যাচাই করুন।
 */
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useBanglaFont} from '../../kit25d';

/* ───────────────────────────── Types ───────────────────────────── */

export type CourtArticleLawProps = {
	/** যেমন 'অনুচ্ছেদ ৩৭০ • সংবিধান' — '•' এর আগে বড়, পরে ছোট */
	articleCodeBn: string;
	caseTitleBn: string;
	dateBn: string;
	/** [অভিযোগ, পূর্বাবস্থা] */
	petitionPointsBn: [string, string];
	/** [চূড়ান্ত রায়, পরিবর্তন] */
	verdictPointsBn: [string, string];
	stampLabelBn: string;
	enableSfx?: boolean;
	highlightWordsBn?: string[];
	sectionTitlesBn?: [string, string];
	rowLabelsBn?: [string, string, string, string];
	noteBn?: string;
	sfxPopSrc?: string;
	sfxCardSrc?: string;
};

export const COURT_ARTICLE_LAW_DURATION = 390;

export const courtArticleLawDefaultProps: CourtArticleLawProps = {
	articleCodeBn: 'অনুচ্ছেদ ১২৭ • কাল্পনিক সংবিধান',
	caseTitleBn: 'নাগরিক অধিকার সংঘ বনাম রাষ্ট্র',
	dateBn: '১২ মার্চ ১৯৭৪',
	petitionPointsBn: [
		'সরকারি আদেশে **মৌলিক অধিকার** ক্ষুণ্ণ হয়েছে বলে আবেদনকারীদের দাবি।',
		'**অনুচ্ছেদ ১২৭** অনুযায়ী নাগরিকরা জমির মালিকানা ও অবাধ চলাচলের নিশ্চয়তা পেতেন।',
	],
	verdictPointsBn: [
		'আদালত আদেশটিকে **সংবিধানবিরুদ্ধ** ঘোষণা করে **বাতিল** করেছে।',
		'ভবিষ্যতে যেকোনো ভূমি-অধিগ্রহণে **স্বাধীন বিচারিক পর্যালোচনা** বাধ্যতামূলক।',
	],
	stampLabelBn: '⚖ ঐতিহাসিক রায়',
	enableSfx: false,
	sectionTitlesBn: ['আবেদন', 'রায়'],
	rowLabelsBn: ['অভিযোগ', 'পূর্বাবস্থা', 'চূড়ান্ত রায়', 'পরিবর্তন'],
	noteBn: 'কাল্পনিক মামলা — প্রকৃত রায় নয়। প্রকাশের আগে প্রকৃত তথ্য বসান।',
	highlightWordsBn: ['অনুচ্ছেদ', 'সংবিধান', 'রায়', 'বাতিল', 'মৌলিক অধিকার', 'আইন', 'অধিকার', 'আদালত'],
};

/* ───────────────────────────── Helpers ───────────────────────────── */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = Easing.out(Easing.cubic);
const C = {
	gold: '#D9B26A',
	goldSoft: 'rgba(217,178,106,0.42)',
	text: '#F3EBDD',
	muted: '#A99E8A',
	parch: '#2A2118',
	parch2: '#1D1812',
	petition: '#E58A7B',
	verdict: '#86C79A',
	stamp: '#CF3B2D',
	ink: '#120E0A',
};
const SERIF = '"Noto Serif Bengali", "Kalpurush", "Hind Siliguri", serif';
const SANS = '"Hind Siliguri", "Noto Sans Bengali", "Segoe UI", system-ui, sans-serif';
const IMPACT = 222;

interface Seg {
	t: string;
	hl: boolean;
}
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const segments = (text: string, words: string[]): Seg[] => {
	if (text.includes('**')) {
		return text
			.split(/\*\*(.+?)\*\*/g)
			.map((t, i) => ({t, hl: i % 2 === 1}))
			.filter((s) => s.t.length > 0);
	}
	if (!words.length) return [{t: text, hl: false}];
	const re = new RegExp(`(${[...words].sort((a, b) => b.length - a.length).map(escRe).join('|')})`, 'g');
	return text
		.split(re)
		.map((t, i) => ({t, hl: i % 2 === 1}))
		.filter((s) => s.t.length > 0);
};

/** মার্কার-পেন সোয়াইপ */
const HighlighterSweep: React.FC<{progress: number; children: React.ReactNode}> = ({progress, children}) => (
	<span
		style={{
			backgroundImage: `linear-gradient(transparent 52%, ${C.goldSoft} 52%, ${C.goldSoft} 94%, transparent 94%)`,
			backgroundRepeat: 'no-repeat',
			backgroundSize: `${progress * 100}% 100%`,
			WebkitBoxDecorationBreak: 'clone',
			boxDecorationBreak: 'clone',
			color: progress > 0.4 ? '#FFF6E0' : C.text,
			fontWeight: 700,
			padding: '0 4px',
		}}
	>
		{children}
	</span>
);

const ScalesIcon: React.FC<{angle: number; frame: number}> = ({angle, frame}) => {
	const a = angle;
	const arm = 138;
	const rad = (a * Math.PI) / 180;
	const lx = -Math.cos(rad) * arm;
	const ly = -Math.sin(rad) * arm;
	const rx = Math.cos(rad) * arm;
	const ry = Math.sin(rad) * arm;
	const pan = (x: number, y: number, key: string) => (
		<g key={key} transform={`translate(${x} ${y})`}>
			<g transform={`rotate(${-a * 0.25 + Math.sin(frame / 14) * 0.6})`}>
				<line x1={0} y1={0} x2={-46} y2={86} stroke={C.gold} strokeWidth={2.5} />
				<line x1={0} y1={0} x2={46} y2={86} stroke={C.gold} strokeWidth={2.5} />
				<path d="M -56 86 Q 0 124 56 86 Z" fill="rgba(217,178,106,0.25)" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
			</g>
		</g>
	);
	return (
		<svg width={430} height={330} viewBox="-215 -55 430 330">
			<defs>
				<filter id="sc-gl" x="-30%" y="-30%" width="160%" height="160%">
					<feGaussianBlur stdDeviation="5" result="b" />
					<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
				</filter>
			</defs>
			<g filter="url(#sc-gl)" opacity={0.55}>
				<line x1={0} y1={0} x2={0} y2={200} stroke={C.gold} strokeWidth={8} />
			</g>
			<line x1={0} y1={-6} x2={0} y2={200} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
			<path d="M -70 214 L 70 214 L 54 196 L -54 196 Z" fill="rgba(217,178,106,0.3)" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
			<circle cx={0} cy={-16} r={13} fill={C.parch2} stroke={C.gold} strokeWidth={4} />
			<g transform={`rotate(${a})`}>
				<line x1={-arm} y1={0} x2={arm} y2={0} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
			</g>
			{pan(lx, ly, 'l')}
			{pan(rx, ry, 'r')}
		</svg>
	);
};

/* ───────────────────────────── Component ───────────────────────────── */

export const CourtArticleLawTemplate: React.FC<Partial<CourtArticleLawProps>> = (rawProps) => {
	const banglaFont = useBanglaFont();
	const sansFont = `${banglaFont}, ${SANS}`;
	const serifFont = `${banglaFont}, ${SERIF}`;
	const props = {...courtArticleLawDefaultProps, ...rawProps};
	const {
		articleCodeBn,
		caseTitleBn,
		dateBn,
		stampLabelBn,
		enableSfx = false,
		noteBn,
		sfxPopSrc = 'sfx/pop_soft.wav',
		sfxCardSrc = 'sfx/card_reveal.wav',
	} = props;
	const words = props.highlightWordsBn ?? [];
	const [sec1, sec2] = props.sectionTitlesBn ?? ['আবেদন', 'রায়'];
	const labels = props.rowLabelsBn ?? ['অভিযোগ', 'পূর্বাবস্থা', 'চূড়ান্ত রায়', 'পরিবর্তন'];

	const frame = useCurrentFrame();
	const {width, fps} = useVideoConfig();

	const [artMain, artSub] = useMemo(() => {
		const parts = articleCodeBn.split('•').map((s) => s.trim());
		return [parts[0], parts.slice(1).join(' • ')];
	}, [articleCodeBn]);

	/* ── বাম কার্ড ── */
	const cardIn = spring({frame, fps, config: {damping: 18, stiffness: 100, mass: 0.9}, durationInFrames: 36});
	const cardOp = clamp01(frame / 12);

	/* ── দাঁড়িপাল্লা কোণ: কাঁপতে কাঁপতে বাঁয়ে হেলে থাকে, ইমপ্যাক্টে ডানে ঝুঁকে স্থির ── */
	const wobble = 14 * Math.exp(-frame / 22) * Math.sin(frame / 4.2);
	const snap = spring({frame: frame - IMPACT, fps, config: {damping: 7, stiffness: 140, mass: 0.7}});
	const angle = (-9 + wobble) * (1 - Math.min(1, snap)) + 7 * Math.min(1, snap) + (frame > IMPACT ? Math.sin((frame - IMPACT) / 3) * 3 * Math.exp(-(frame - IMPACT) / 14) : 0);

	/* ── ডান বক্স ── */
	const boxIn = (start: number) => easeOut(clamp01((frame - start) / 22));
	const rowIn = (start: number) => easeOut(clamp01((frame - start) / 18));
	const rowStarts = [58, 82, 118, 142];

	/* ── সিলমোহর ── */
	const t = frame - 210;
	const fall = t < 0 ? 0 : Math.min(1, t / 12);
	const stampScale = t < 0 ? 3 : t < 12 ? 3 - 2 * Math.pow(fall, 2.2) : 1 + 0.06 * Math.exp(-(t - 12) / 5) * Math.cos((t - 12) / 2);
	const stampOp = clamp01(t / 5);
	const stampRot = -9 + (1 - fall) * 7;
	const since = frame - IMPACT;
	const shake = since >= 0 && since < 20 ? 11 * Math.exp(-since / 4) * Math.sin(since * 2.3) : 0;
	const shakeY = since >= 0 && since < 20 ? 7 * Math.exp(-since / 4) * Math.cos(since * 2.9) : 0;
	const ring = since >= 0 ? clamp01(since / 20) : 0;
	const SX = 1490;
	const SY = 880;

	/* ── সিনেমা-গ্রেড ── */
	const g = clamp01((frame - 205) / 40);
	const bar = 40 * easeOut(clamp01((frame - 212) / 22));

	const renderRow = (text: string, k: number, label: string, color: string) => {
		const s = rowStarts[k];
		const o = rowIn(s);
		const segs = segments(text, words);
		let hi = 0;
		return (
			<div key={k} style={{display: 'flex', gap: 24, alignItems: 'flex-start', opacity: o, transform: `translateX(${(1 - o) * 36}px)`, marginTop: k % 2 === 0 ? 0 : 22}}>
				<div style={{flexShrink: 0, width: 168, textAlign: 'center', fontSize: 25, fontWeight: 700, color: C.ink, background: color, borderRadius: 8, padding: '4px 6px', marginTop: 8}}>{label}</div>
				<div style={{fontSize: 35, lineHeight: 1.6, color: C.text, fontFamily: sansFont}}>
					{segs.map((sg, i) => {
						if (!sg.hl) return <React.Fragment key={i}>{sg.t}</React.Fragment>;
						const start = s + 16 + hi * 14;
						hi++;
						return (
							<HighlighterSweep key={i} progress={easeOut(clamp01((frame - start) / 18))}>
								{sg.t}
							</HighlighterSweep>
						);
					})}
				</div>
			</div>
		);
	};

	const boxStyle = (start: number): React.CSSProperties => {
		const o = boxIn(start);
		return {
			position: 'absolute',
			left: 790,
			width: 1040,
			opacity: o,
			transform: `translateX(${(1 - o) * 70}px)`,
			background: 'linear-gradient(160deg, rgba(42,33,24,0.92), rgba(29,24,18,0.92))',
			border: '2px solid rgba(217,178,106,0.35)',
			borderRadius: 16,
			boxShadow: '0 16px 50px rgba(0,0,0,0.5)',
			boxSizing: 'border-box',
			padding: '24px 34px 28px',
		};
	};

	return (
		<AbsoluteFill style={{background: '#100C08', fontFamily: sansFont, color: C.text, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 35%, #3A2B1B 0%, #15100B 62%, #0C0907 100%)'}} />

			<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${width / 1920}) translate(${shake}px, ${shakeY}px)`, transformOrigin: '0 0'}}>
				{/* বাম: ধারা-কার্ড */}
				<div style={{position: 'absolute', left: 90, top: 120, width: 630, height: 830, opacity: cardOp, transform: `translateX(${(1 - cardIn) * -120}px) rotate(${(1 - cardIn) * -3}deg)`}}>
					<div
						style={{
							width: '100%',
							height: '100%',
							boxSizing: 'border-box',
							borderRadius: 14,
							padding: '40px 40px 34px',
							background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0 2px, transparent 2px 5px), linear-gradient(165deg, ${C.parch} 0%, ${C.parch2} 100%)`,
							border: '3px solid rgba(217,178,106,0.55)',
							boxShadow: '0 20px 70px rgba(0,0,0,0.6), inset 0 0 90px rgba(0,0,0,0.45)',
							position: 'relative',
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							textAlign: 'center',
						}}
					>
						<div style={{position: 'absolute', inset: 12, border: '1.5px solid rgba(217,178,106,0.3)', borderRadius: 8, pointerEvents: 'none'}} />
						<div style={{fontSize: 70, fontWeight: 700, lineHeight: 1.25, fontFamily: serifFont, color: C.text}}>{artMain}</div>
						{artSub && <div style={{fontSize: 30, color: C.gold, fontWeight: 600, letterSpacing: 1, marginTop: 4}}>{artSub}</div>}
						<div style={{width: 220, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, margin: '18px 0 6px'}} />
						<ScalesIcon angle={angle} frame={frame} />
						<div style={{width: 220, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, margin: '6px 0 18px'}} />
						<div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.4, fontFamily: serifFont}}>{caseTitleBn}</div>
						<div style={{marginTop: 14, fontSize: 27, color: C.gold, border: '1.5px solid rgba(217,178,106,0.5)', borderRadius: 999, padding: '2px 22px'}}>{dateBn}</div>
					</div>
				</div>

				{/* ওপরের বক্স: অভিযোগ / পূর্বাবস্থা */}
				<div style={{...boxStyle(50), top: 120, height: 395}}>
					<div style={{fontSize: 30, fontWeight: 700, color: C.petition, fontFamily: serifFont, marginBottom: 14, letterSpacing: 1}}>{sec1}</div>
					{renderRow(props.petitionPointsBn[0], 0, labels[0], C.petition)}
					{renderRow(props.petitionPointsBn[1], 1, labels[1], '#C9A38F')}
				</div>

				{/* নিচের বক্স: রায় / পরিবর্তন */}
				<div style={{...boxStyle(110), top: 555, height: 395}}>
					<div style={{fontSize: 30, fontWeight: 700, color: C.verdict, fontFamily: serifFont, marginBottom: 14, letterSpacing: 1}}>{sec2}</div>
					{renderRow(props.verdictPointsBn[0], 2, labels[2], C.verdict)}
					{renderRow(props.verdictPointsBn[1], 3, labels[3], '#A9CDB3')}
				</div>

				{/* সিলমোহরের ঢেউ + ধুলো */}
				{since >= 0 && since < 22 && (
					<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
						<circle cx={SX} cy={SY} r={90 + ring * 300} fill="none" stroke={C.stamp} strokeWidth={6 * (1 - ring)} opacity={0.6 * (1 - ring)} />
						{Array.from({length: 14}, (_, i) => {
							const ang = (i / 14) * Math.PI * 2 + 0.3;
							const d = 150 + ring * (120 + (i % 3) * 50);
							return <rect key={i} x={SX + Math.cos(ang) * d - 4} y={SY + Math.sin(ang) * d * 0.6 - 4} width={8} height={8} rx={2} fill="#E8D5B0" opacity={0.7 * (1 - ring)} transform={`rotate(${i * 40 + ring * 120} ${SX + Math.cos(ang) * d} ${SY + Math.sin(ang) * d * 0.6})`} />;
						})}
					</svg>
				)}

				{/* সিলমোহর */}
				{t >= 0 && (
					<div style={{position: 'absolute', left: SX, top: SY, transform: `translate(-50%, -50%) rotate(${stampRot}deg) scale(${stampScale})`, opacity: stampOp * 0.96, filter: 'url(#grunge)'}}>
						<div style={{border: `9px solid ${C.stamp}`, borderRadius: 16, padding: 7}}>
							<div style={{border: `3px solid ${C.stamp}`, borderRadius: 8, padding: '10px 40px', color: C.stamp, fontSize: 60, fontWeight: 700, whiteSpace: 'nowrap', letterSpacing: 2, fontFamily: SERIF, background: 'rgba(207,59,45,0.07)'}}>
								{stampLabelBn}
							</div>
						</div>
					</div>
				)}

				{noteBn && <div style={{position: 'absolute', left: 90, top: 1000, fontSize: 19, color: C.muted, opacity: clamp01((frame - 30) / 20)}}>{noteBn}</div>}
			</div>

			{/* সিনেমা-গ্রেড */}
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="grunge" x="-10%" y="-10%" width="120%" height="120%">
						<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale={4} />
					</filter>
					<filter id="grain" x="0" y="0" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={1} seed={frame % 6} stitchTiles="stitch" />
						<feColorMatrix type="saturate" values="0" />
					</filter>
				</defs>
			</svg>
			<AbsoluteFill style={{pointerEvents: 'none'}}>
				<AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent ${62 - 14 * g}%, rgba(0,0,0,${0.35 + 0.35 * g}) 100%)`}} />
				<AbsoluteFill style={{background: `linear-gradient(180deg, rgba(255,170,90,${0.05 * g}) 0%, rgba(40,90,110,${0.07 * g}) 100%)`, mixBlendMode: 'overlay'}} />
				<svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'overlay'}}>
					<rect width="100%" height="100%" filter="url(#grain)" />
				</svg>
				<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: bar, background: '#000'}} />
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, background: '#000'}} />
			</AbsoluteFill>

			{/* SFX */}
			{enableSfx && (
				<>
					<Sequence from={0} durationInFrames={30}><Audio src={staticFile(sfxCardSrc)} volume={0.6} /></Sequence>
					<Sequence from={50} durationInFrames={25}><Audio src={staticFile(sfxPopSrc)} /></Sequence>
					<Sequence from={110} durationInFrames={25}><Audio src={staticFile(sfxPopSrc)} /></Sequence>
					<Sequence from={IMPACT} durationInFrames={45}><Audio src={staticFile(sfxCardSrc)} /></Sequence>
				</>
			)}
		</AbsoluteFill>
	);
};

export default CourtArticleLawTemplate;
