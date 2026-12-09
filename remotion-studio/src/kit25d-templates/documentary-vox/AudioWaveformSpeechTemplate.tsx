/**
 * AudioWaveformSpeechTemplate
 * ঐতিহাসিক ভাষণ ও সাক্ষাৎকার অডিও প্লেয়ার (Remotion) — অ্যাভাটার ছাড়া, রেডিও/পডকাস্ট স্টাইল
 *
 * দৈর্ঘ্য: 360 frames @ 30fps (১২ সেকেন্ড), 1920×1080
 * শুধু `remotion` লাগে। GlassCard ও DocumentaryLowerThird এই ফাইলের ভেতরেই আছে।
 *
 * টাইমলাইন
 *   0–30f    ব্যাকড্রপ, কার্ড ও ওয়েভফর্ম এন্টার
 *   20–45f   লোয়ার-থার্ড (স্পিকার + সাল)
 *   30–330f  উক্তির লাইন একটার পর একটা হাইলাইট; VU মিটার ও ওয়েভফর্ম প্লে-হেড চলে
 *   330–360f শেষ লাইন হোল্ড
 *
 * ── Root.tsx ───────────────────────────────────────────────────
 * <Composition
 *   id="AudioWaveformSpeech"
 *   component={AudioWaveformSpeechTemplate}
 *   width={1920} height={1080} fps={30}
 *   durationInFrames={AUDIO_WAVEFORM_SPEECH_DURATION}
 *   defaultProps={audioWaveformSpeechDefaultProps}
 * />
 *
 * অডিও: `audioSrc` দিলে ৩০তম ফ্রেম থেকে বাজে। 'http…' হলে সরাসরি URL,
 * নইলে public/ ফোল্ডারের পাথ (staticFile)।
 * ওয়েভফর্ম/VU ডিটারমিনিস্টিক সাইন-হার্মোনিক — আসল অডিওর শব্দের সাথে মেলে না;
 * হাইলাইটের সময় ঠিক করতে `lineStartFrames` দিন।
 *
 * ডিফল্ট উক্তি ও স্পিকার কাল্পনিক। আসল ব্যক্তির উদ্ধৃতি বসালে সূত্র যাচাই করুন।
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

export type AudioWaveformSpeechProps = {
	speakerNameBn: string;
	speakerRoleBn: string;
	yearPlaceBn: string;
	/** ২–৪ লাইন */
	quoteLinesBn: string[];
	audioSrc?: string;
	backdropImage?: string;
	accentColor: string;
	enableSfx?: boolean;
	/** দিলে সময় নির্বিশেষে শুধু এই লাইনটি অ্যাক্টিভ থাকে */
	activeLineIndex?: number;
	/** প্রতিটি লাইনের শুরুর ফ্রেম (ঐচ্ছিক; না দিলে ৩০–৩৩০ সমান ভাগ) */
	lineStartFrames?: number[];
	sfxTickSrc?: string;
	clipLabelBn?: string;
	/** 'horizontal' (ডিফল্ট) বা 'circular' — ৬০ বারের বৃত্তাকার ওয়েভফর্ম */
	waveformStyle?: 'horizontal' | 'circular';
};

export const AUDIO_WAVEFORM_SPEECH_DURATION = 360;

export const audioWaveformSpeechDefaultProps: AudioWaveformSpeechProps = {
	speakerNameBn: 'ড. অনুপম সেনগুপ্ত',
	speakerRoleBn: 'পদার্থবিজ্ঞানী ও শিক্ষাবিদ (কাল্পনিক)',
	yearPlaceBn: '১৯৬৮ · কলকাতা বিশ্ববিদ্যালয়',
	quoteLinesBn: [
		'জ্ঞান কোনো সীমান্ত মানে না,',
		'প্রশ্ন করার সাহসই সভ্যতার প্রথম আলো।',
		'যা জানি না, তার সামনে নত না হয়ে',
		'তাকে জানার পথে হাঁটতে শিখতে হবে।',
	],
	accentColor: '#F2B544',
	enableSfx: false,
	clipLabelBn: 'আর্কাইভ ভয়েস ক্লিপ',
};

/* ───────────────────────────── Helpers ───────────────────────────── */

const SPEECH_START = 30;
const SPEECH_END = 330;
const BARS = 60;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = (v: number | string) => String(v).replace(/\d/g, (d) => BN[Number(d)]).replace(/-/g, '−');
const timecode = (frames: number) => {
	const s = Math.max(0, Math.floor(frames / 30));
	return toBn(`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`);
};

const FONT = '"Hind Siliguri", "Noto Sans Bengali", "Kalpurush", "Segoe UI", system-ui, sans-serif';

/** ডিটারমিনিস্টিক "কণ্ঠ-সদৃশ" তরঙ্গ: u = ক্লিপের ০..১ অংশ */
const makeAmp = (lines: number) => (u: number) => {
	const h =
		0.5 * Math.sin(u * 2 * Math.PI * 7.3) +
		0.3 * Math.sin(u * 2 * Math.PI * 17.1 + 1.3) +
		0.2 * Math.sin(u * 2 * Math.PI * 41.7 + 0.4);
	const syll = Math.abs(h);
	// লাইনের মাঝে বিরতি
	const x = u * lines;
	const nearest = Math.round(x);
	const pause = nearest > 0 && nearest < lines ? Math.exp(-Math.pow((x - nearest) / 0.06, 2)) : 0;
	const gate = 1 - 0.88 * pause;
	return Math.min(1, Math.max(0.04, gate * (0.16 + 0.84 * syll)));
};

const GlassCard: React.FC<{style?: React.CSSProperties; border?: string; children?: React.ReactNode}> = ({
	style,
	border = 'rgba(255,255,255,0.16)',
	children,
}) => (
	<div
		style={{
			background: 'linear-gradient(145deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
			border: `2px solid ${border}`,
			borderRadius: 22,
			backdropFilter: 'blur(16px)',
			boxShadow: '0 16px 60px rgba(0,0,0,0.45)',
			boxSizing: 'border-box',
			...style,
		}}
	>
		{children}
	</div>
);

const DocumentaryLowerThird: React.FC<{
	name: string;
	role: string;
	meta: string;
	accent: string;
	frame: number;
	inAt: number;
}> = ({name, role, meta, accent, frame, inAt}) => {
	const t = clamp01((frame - inAt) / 22);
	const e = 1 - Math.pow(1 - t, 3);
	return (
		<div style={{position: 'absolute', left: 100, bottom: 86, display: 'flex', gap: 22, alignItems: 'stretch'}}>
			<div style={{width: 8, borderRadius: 4, background: accent, transform: `scaleY(${e})`, transformOrigin: 'bottom', boxShadow: `0 0 24px ${accent}88`}} />
			<div>
				<div style={{overflow: 'hidden', clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`}}>
					<div style={{fontSize: 56, fontWeight: 700, lineHeight: 1.25, whiteSpace: 'nowrap'}}>{name}</div>
				</div>
				<div style={{fontSize: 27, color: '#C9CEE3', marginTop: 2, opacity: clamp01((frame - inAt - 8) / 14), transform: `translateX(${(1 - e) * -16}px)`}}>
					{role}
				</div>
				<div style={{fontSize: 24, color: accent, fontWeight: 600, marginTop: 4, opacity: clamp01((frame - inAt - 14) / 14)}}>{meta}</div>
			</div>
		</div>
	);
};

/* ───────────────────────────── Component ───────────────────────────── */

export const AudioWaveformSpeechTemplate: React.FC<Partial<AudioWaveformSpeechProps>> = (rawProps) => {
	const banglaFont = useBanglaFont();
	const props = {...audioWaveformSpeechDefaultProps, ...rawProps};
	const {
		speakerNameBn,
		speakerRoleBn,
		yearPlaceBn,
		audioSrc,
		backdropImage,
		accentColor: accent,
		enableSfx = false,
		activeLineIndex,
		sfxTickSrc = 'sfx/tick_light.wav',
		clipLabelBn,
		waveformStyle = 'horizontal',
	} = props;
	const lines = props.quoteLinesBn.slice(0, 4);
	const L = Math.max(1, lines.length);

	const frame = useCurrentFrame();
	const {width, fps} = useVideoConfig();

	/* উক্তির ফন্ট-সাইজ: লাইন লম্বা হলে নিজে ছোট হয়ে ডান-কলামে ঠিকঠাক বসে */
	const quoteFont = useMemo(() => {
		const usable = 740 - 30;
		for (const fs of [52, 46, 40, 36, 32, 28]) {
			const rows = lines.reduce((acc, ln) => acc + Math.max(1, Math.ceil(([...ln].length * fs * 0.54) / usable)), 0);
			if (rows * fs * 1.5 + (lines.length - 1) * 20 <= 600) return fs;
		}
		return 28;
	}, [lines]);

	const amp = useMemo(() => makeAmp(L), [L]);
	const barAmps = useMemo(
		() => Array.from({length: BARS}, (_, i) => amp((i + 0.5) / BARS)),
		[amp],
	);

	/* ── লাইনের সময় ── */
	const starts = useMemo(() => {
		if (props.lineStartFrames && props.lineStartFrames.length >= L) return props.lineStartFrames.slice(0, L);
		const len = (SPEECH_END - SPEECH_START) / L;
		return Array.from({length: L}, (_, i) => Math.round(SPEECH_START + i * len));
	}, [props.lineStartFrames, L]);
	const ends = starts.map((s, i) => (i + 1 < L ? starts[i + 1] : SPEECH_END));

	let active = -1;
	starts.forEach((s, i) => {
		if (frame >= s) active = i;
	});
	if (activeLineIndex !== undefined) active = Math.min(L - 1, Math.max(0, activeLineIndex));
	const lineProg = (i: number) =>
		activeLineIndex !== undefined ? 1 : clamp01((frame - starts[i]) / Math.max(1, (ends[i] - starts[i]) * 0.9));

	/* ── প্লে-হেড, লেভেল ── */
	const u = clamp01((frame - SPEECH_START) / (SPEECH_END - SPEECH_START));
	const playing = frame >= SPEECH_START && frame < SPEECH_END;
	const live = (f: number) => {
		const x = clamp01((f - SPEECH_START) / (SPEECH_END - SPEECH_START));
		const base = f >= SPEECH_START && f < SPEECH_END ? amp(x) : 0.03;
		return Math.min(1, base * (0.82 + 0.18 * Math.abs(Math.sin(f * 1.9))));
	};
	// স্টেটলেস নিডল ব্যালিস্টিক্স: দ্রুত ওঠে, ধীরে নামে
	let level = 0;
	for (let k = 0; k < 10; k++) level = Math.max(level, live(frame - k) * Math.pow(0.8, k));
	const needleDeg = -50 + 100 * Math.min(1, level * 0.95);

	/* ── এন্ট্রি ── */
	const cardIn = spring({frame: frame - 4, fps, config: {damping: 200}, durationInFrames: 26});
	const quoteIn = spring({frame: frame - 12, fps, config: {damping: 200}, durationInFrames: 26});
	const bgScale = interpolate(frame, [0, 360], [1, 1.07]);

	/* ── VU জ্যামিতি ── */
	const cx = 404;
	const cy = 292;
	const R = 236;
	const pt = (deg: number, r: number) => {
		const a = (deg * Math.PI) / 180;
		return [cx + r * Math.sin(a), cy - r * Math.cos(a)] as const;
	};
	const arc = (d0: number, d1: number, r: number) => {
		const [x0, y0] = pt(d0, r);
		const [x1, y1] = pt(d1, r);
		return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
	};
	const ticks = [
		{l: 0, t: '−২০'},
		{l: 0.14, t: '−১০'},
		{l: 0.3, t: '−৫'},
		{l: 0.46, t: '−৩'},
		{l: 0.62, t: '০'},
		{l: 0.78, t: '+১'},
		{l: 0.9, t: '+২'},
		{l: 1, t: '+৩'},
	];
	const [nx, ny] = pt(needleDeg, R * 0.9);

	return (
		<AbsoluteFill style={{background: '#0B0F1D', fontFamily: `${banglaFont}, ${FONT}`, color: '#fff', overflow: 'hidden'}}>
			{/* ব্যাকড্রপ */}
			<AbsoluteFill>
				{backdropImage ? (
					<img src={backdropImage} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${bgScale})`, filter: 'grayscale(0.5) brightness(0.38) contrast(1.1)'}} />
				) : (
					<AbsoluteFill style={{background: `radial-gradient(ellipse at 28% 40%, ${accent}26 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, #26305e 0%, #0B0F1D 70%)`, transform: `scale(${bgScale})`}} />
				)}
				<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(8,11,22,0.78) 0%, rgba(8,11,22,0.35) 55%, rgba(8,11,22,0.7) 100%)'}} />
				<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
			</AbsoluteFill>

			<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${width / 1920})`, transformOrigin: '0 0'}}>
				{/* বাম কার্ড: VU + ওয়েভফর্ম */}
				<div style={{position: 'absolute', left: 100, top: 120, width: 880, height: 700, opacity: cardIn, transform: `translateY(${(1 - cardIn) * 30}px)`}}>
					<GlassCard style={{width: '100%', height: '100%', padding: '26px 36px'}}>
						<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 23}}>
							<span style={{display: 'flex', alignItems: 'center', gap: 12, color: '#D6DAEE'}}>
								<span style={{width: 14, height: 14, borderRadius: '50%', background: playing ? '#FF5A5A' : '#6B7090', boxShadow: playing ? '0 0 14px #FF5A5A' : 'none', opacity: playing ? 0.55 + 0.45 * Math.abs(Math.sin(frame / 7)) : 1}} />
								{clipLabelBn}
							</span>
							<span style={{fontVariantNumeric: 'tabular-nums', color: '#fff', fontWeight: 600}}>
								{timecode(Math.max(0, frame - SPEECH_START))} <span style={{color: '#8E96B3'}}>/ {timecode(SPEECH_END - SPEECH_START)}</span>
							</span>
						</div>

						{/* VU মিটার */}
						<svg width={808} height={316} viewBox="0 0 808 316" style={{display: 'block', marginTop: 6}}>
							<defs>
								<linearGradient id="vu-face" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0" stopColor="#262C4B" />
									<stop offset="1" stopColor="#141831" />
								</linearGradient>
								<filter id="vu-glow" x="-50%" y="-50%" width="200%" height="200%">
									<feGaussianBlur stdDeviation="4" result="b" />
									<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
								</filter>
							</defs>
							<rect x={30} y={8} width={748} height={300} rx={22} fill="url(#vu-face)" stroke="rgba(255,255,255,0.14)" strokeWidth={2} />
							<path d={arc(-50, 50, R)} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={3} />
							<path d={arc(14, 50, R)} fill="none" stroke="#FF5A5A" strokeWidth={9} strokeLinecap="butt" opacity={0.9} />
							<path d={arc(-50, 14, R - 3)} fill="none" stroke={accent} strokeWidth={5} opacity={0.55} />
							{ticks.map((tk) => {
								const deg = -50 + 100 * tk.l;
								const [x0, y0] = pt(deg, R - 4);
								const [x1, y1] = pt(deg, R - 26);
								const [lx, ly] = pt(deg, R - 54);
								const hot = tk.l >= 0.7;
								return (
									<g key={tk.t}>
										<line x1={x0} y1={y0} x2={x1} y2={y1} stroke={hot ? '#FF8A8A' : '#fff'} strokeWidth={3} strokeLinecap="round" />
										<text x={lx} y={ly + 7} textAnchor="middle" fontSize={21} fill={hot ? '#FF8A8A' : '#D6DAEE'}>{tk.t}</text>
									</g>
								);
							})}
							{Array.from({length: 21}, (_, i) => {
								const deg = -50 + (100 * i) / 20;
								const [x0, y0] = pt(deg, R - 4);
								const [x1, y1] = pt(deg, R - 14);
								return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={0.45} strokeWidth={1.5} />;
							})}
							<text x={cx} y={cy - 96} textAnchor="middle" fontSize={44} fontWeight={700} fill="#fff" fillOpacity={0.9}>VU</text>
							<text x={cx} y={cy - 64} textAnchor="middle" fontSize={19} fill="#8E96B3">ভলিউম ইউনিট</text>
							{/* নিডল */}
							<line x1={cx} y1={cy} x2={nx} y2={ny} stroke={accent} strokeWidth={7} strokeOpacity={0.35} strokeLinecap="round" filter="url(#vu-glow)" />
							<line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth={3.4} strokeLinecap="round" />
							<circle cx={cx} cy={cy} r={16} fill="#0B0F1D" stroke={accent} strokeWidth={4} />
						</svg>

						{waveformStyle === 'circular' ? (
							<>
						{/* ওয়েভফর্ম (বৃত্তাকার) */}
						<svg width={808} height={262} viewBox="0 0 808 262" style={{display: 'block', marginTop: 14}}>
							<defs>
								<filter id="wc-glow" x="-100%" y="-100%" width="300%" height="300%">
									<feGaussianBlur stdDeviation="4" result="b" />
									<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
								</filter>
							</defs>
							<circle cx={404} cy={131} r={52} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={2} />
							{barAmps.map((a, i) => {
								const frac = (i + 0.5) / BARS;
								const ang = frac * 2 * Math.PI - Math.PI / 2;
								const played = frame >= SPEECH_START && frac <= u;
								const near = Math.abs(frac - u) < 0.03 && playing;
								const grow = clamp01((frame - 8 - i * 0.35) / 18);
								const jitter = near ? 0.22 * Math.abs(Math.sin(frame * 1.3 + i)) : 0;
								const len = Math.max(5, Math.min(1, a + jitter) * 74) * grow;
								const x0 = 404 + Math.cos(ang) * 60;
								const y0 = 131 + Math.sin(ang) * 60;
								const x1 = 404 + Math.cos(ang) * (60 + len);
								const y1 = 131 + Math.sin(ang) * (60 + len);
								return (
									<line
										key={i}
										x1={x0}
										y1={y0}
										x2={x1}
										y2={y1}
										stroke={near ? '#fff' : played ? accent : '#fff'}
										strokeOpacity={near ? 1 : played ? 0.95 : 0.2}
										strokeWidth={5}
										strokeLinecap="round"
										filter={near ? 'url(#wc-glow)' : undefined}
									/>
								);
							})}
							<text x={404} y={128} textAnchor="middle" fontSize={34} fontWeight={700} fill="#fff" style={{fontVariantNumeric: 'tabular-nums'}}>
								{timecode(Math.max(0, frame - SPEECH_START))}
							</text>
							<text x={404} y={156} textAnchor="middle" fontSize={17} fill="#8E96B3">চলছে</text>
						</svg>
							</>
						) : (
							<>
						{/* ওয়েভফর্ম */}
						<svg width={808} height={262} viewBox="0 0 808 262" style={{display: 'block', marginTop: 14}}>
							<defs>
								<filter id="wf-glow" x="-100%" y="-30%" width="300%" height="160%">
									<feGaussianBlur stdDeviation="5" result="b" />
									<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
								</filter>
							</defs>
							<line x1={0} x2={808} y1={131} y2={131} stroke="#fff" strokeOpacity={0.1} />
							{barAmps.map((a, i) => {
								const pitch = 808 / BARS;
								const x = i * pitch + pitch / 2;
								const frac = (i + 0.5) / BARS;
								const played = frame >= SPEECH_START && frac <= u;
								const near = Math.abs(frac - u) < 0.03 && playing;
								const grow = clamp01((frame - 8 - i * 0.35) / 18);
								const jitter = near ? 0.22 * Math.abs(Math.sin(frame * 1.3 + i)) : 0;
								const h = Math.max(5, Math.min(1, a + jitter) * 240) * grow;
								return (
									<rect
										key={i}
										x={x - 4}
										y={131 - h / 2}
										width={8}
										height={h}
										rx={4}
										fill={near ? '#fff' : played ? accent : '#fff'}
										fillOpacity={near ? 1 : played ? 0.95 : 0.2}
										filter={near ? 'url(#wf-glow)' : undefined}
									/>
								);
							})}
							{playing && (
								<line x1={u * 808} x2={u * 808} y1={4} y2={258} stroke="#fff" strokeWidth={2} strokeOpacity={0.7} />
							)}
						</svg>
							</>
						)}
					</GlassCard>
				</div>

				{/* ডান: উক্তি */}
				<div style={{position: 'absolute', left: 1080, top: 205, width: 740, opacity: quoteIn, transform: `translateX(${(1 - quoteIn) * 40}px)`}}>
					<div style={{fontSize: 190, lineHeight: 0.7, fontWeight: 700, color: accent, opacity: 0.9, height: 100, marginLeft: -6}}>“</div>
					<div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 18}}>
						{lines.map((ln, i) => {
							const isActive = i === active;
							const isPast = i < active;
							const p = isActive ? lineProg(i) : isPast ? 1 : 0;
							const barT = isActive ? clamp01((frame - starts[i]) / 10) : isPast ? 1 : 0;
							const op = isActive ? 1 : isPast ? 0.55 : 0.28;
							return (
								<div key={i} style={{position: 'relative', paddingLeft: 30, opacity: op}}>
									<div
										style={{
											position: 'absolute',
											left: 0,
											top: 6,
											bottom: 6,
											width: 7,
											borderRadius: 4,
											background: accent,
											opacity: isActive ? 1 : 0,
											transform: `scaleY(${isActive ? barT : 0})`,
											boxShadow: isActive ? `0 0 18px ${accent}99` : 'none',
										}}
									/>
									<div
										style={{
											fontSize: quoteFont,
											fontWeight: 600,
											lineHeight: 1.5,
											color: '#fff',
											...(isActive
												? {
														backgroundImage: `linear-gradient(90deg, #ffffff ${p * 100}%, rgba(255,255,255,0.72) ${p * 100}%)`,
														WebkitBackgroundClip: 'text',
														backgroundClip: 'text',
														WebkitTextFillColor: 'transparent',
												  }
												: {}),
										}}
									>
										{ln}
									</div>
								</div>
							);
						})}
					</div>
				</div>

				<DocumentaryLowerThird name={speakerNameBn} role={speakerRoleBn} meta={yearPlaceBn} accent={accent} frame={frame} inAt={20} />
			</div>

			{/* অডিও + SFX */}
			{audioSrc && (
				<Sequence from={SPEECH_START}>
					<Audio src={/^https?:/.test(audioSrc) ? audioSrc : staticFile(audioSrc)} />
				</Sequence>
			)}
			{enableSfx &&
				starts.map((s, i) => (
					<Sequence key={`sfx${i}`} from={s} durationInFrames={20}>
						<Audio src={staticFile(sfxTickSrc)} volume={0.5} />
					</Sequence>
				))}
		</AbsoluteFill>
	);
};

export default AudioWaveformSpeechTemplate;
