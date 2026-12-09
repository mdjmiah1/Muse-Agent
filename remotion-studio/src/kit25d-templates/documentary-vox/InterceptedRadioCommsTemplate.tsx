/**
 * InterceptedRadioCommsTemplate
 * গোপন বার্তা, মিশন কন্ট্রোল ও রেডিও ট্রান্সক্রিপ্ট (Remotion)
 *
 * ফাইল: remotion-studio/src/kit25d-templates/documentary-vox/InterceptedRadioCommsTemplate.tsx
 * দৈর্ঘ্য: 390 frames @ 30fps (১৩ সেকেন্ড), 1920×1080
 * ১০০% অফলাইন — কোনো এক্সটার্নাল ইমেজ বা ভিডিও লাগে না।
 *
 * ── টাইমলাইন ──
 *   0–25f    CRT / অসিলোস্কোপ হেডার বার, গ্রিড ও REC ব্লিঙ্ক ডট (Math.sin পালস)
 *   30–320f  প্রতি ৭০ ফ্রেমে একটি করে messages[i] টাইপরাইটার রিভিল + ৪৮-বার অডিও ওয়েভফর্ম
 *   320–390f ট্রান্সক্রিপ্ট লক / ক্রিটিক্যাল স্ট্যাটাস হোল্ড ও ফাইনাল সিগন্যাল ফেড
 *
 * ── Root.tsx ───────────────────────────────────────────────────
 * <Composition
 *   id="InterceptedRadioComms"
 *   component={InterceptedRadioCommsTemplate}
 *   width={1920} height={1080} fps={30}
 *   durationInFrames={INTERCEPTED_RADIO_COMMS_DURATION}
 *   defaultProps={interceptedRadioCommsDefaultProps}
 * />
 *
 * SFX (enableSfx): public/sfx/key_click.wav, public/sfx/console_beep.wav
 */
import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Audio,
	Easing,
	Sequence,
	interpolate,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {useBanglaFont} from '../../kit25d';

/* ───────────────────────────── Types ───────────────────────────── */

export type RadioThemeMode = 'telemetry-green' | 'vintage-sepia' | 'aviation-amber';

export interface RadioMessageItem {
	senderBn: string;
	timecodeBn: string;
	textBn: string;
	side: 'left' | 'right';
	critical?: boolean;
}

export type InterceptedRadioCommsProps = {
	channelLabelBn: string;
	dateTimeBn: string;
	themeMode: RadioThemeMode;
	messages: RadioMessageItem[];
	enableSfx?: boolean;
	sfxClickSrc?: string;
	sfxBeepSrc?: string;
};

export const INTERCEPTED_RADIO_COMMS_DURATION = 390;

/* ───────────────────────────── Default Props ───────────────────────────── */

export const interceptedRadioCommsDefaultProps: InterceptedRadioCommsProps = {
	channelLabelBn: 'মিশন কন্ট্রোল • ফ্রিকোয়েন্সি ১৪৩.৮ MHz',
	dateTimeBn: '১৪ জুলাই ২০২৩ • ০২:৩৫ অপরাহ্ণ',
	themeMode: 'telemetry-green',
	enableSfx: false,
	messages: [
		{
			senderBn: 'ইসট্র্যাক (ISTRAC) বেঙ্গালুরু',
			timecodeBn: 'T+00:14:22',
			textBn: 'চন্দ্রযান-৩, কক্ষপথ পরিবর্তনের প্রথম থ্রাস্টার ফায়ারিংয়ের জন্য টেলিমেট্রি সিগন্যাল স্থিতিশীল আছে।',
			side: 'left',
		},
		{
			senderBn: 'অরবিটার মডিউল (LVM3-M4)',
			timecodeBn: 'T+00:14:48',
			textBn: 'রিসিভড বেঙ্গালুরু। অনবোর্ড কম্পিউটার লক করা হয়েছে, প্রোপালশন চাপ স্বাভাবিক সীমায়।',
			side: 'right',
		},
		{
			senderBn: 'ফ্লাইট ডিরেক্টর • কনসোল ০৪',
			timecodeBn: 'T+00:15:10',
			textBn: 'সতর্কতা: দক্ষিণ-পূর্ব ট্র্যাকিং স্টেশনে সাময়িক সিগন্যাল ড্রিফট — ব্যাকআপ অ্যান্টেনা সক্রিয় করুন।',
			side: 'left',
			critical: true,
		},
		{
			senderBn: 'গ্রাউন্ড স্টেশন (BYLALU)',
			timecodeBn: 'T+00:15:39',
			textBn: 'ব্যাকআপ চ্যানেল সংযুক্ত। ডেটা প্যাকেট ১০০% পুনরুদ্ধার হয়েছে — মিশন নির্ধারিত পথেই এগোচ্ছে।',
			side: 'right',
		},
	],
};

/* ───────────────────────────── Theme Palette ───────────────────────────── */

interface ThemePalette {
	bgRadial: string;
	bgEdge: string;
	primary: string;
	primaryDim: string;
	primaryGlow: string;
	cardLeftBg: string;
	cardRightBg: string;
	textMain: string;
	textMuted: string;
	critical: string;
	criticalBg: string;
	scanline: string;
	badgeLabel: string;
}

const THEMES: Record<RadioThemeMode, ThemePalette> = {
	'telemetry-green': {
		bgRadial: '#0B1F17',
		bgEdge: '#040B08',
		primary: '#3DDC97',
		primaryDim: 'rgba(61, 220, 151, 0.22)',
		primaryGlow: 'rgba(61, 220, 151, 0.45)',
		cardLeftBg: 'rgba(13, 38, 28, 0.82)',
		cardRightBg: 'rgba(18, 52, 38, 0.85)',
		textMain: '#E6FFF4',
		textMuted: '#7FB89E',
		critical: '#FF5A5F',
		criticalBg: 'rgba(255, 90, 95, 0.14)',
		scanline: 'rgba(61, 220, 151, 0.045)',
		badgeLabel: 'ENCRYPTED TELEMETRY • LIVE',
	},
	'vintage-sepia': {
		bgRadial: '#261D15',
		bgEdge: '#120D09',
		primary: '#E6B87D',
		primaryDim: 'rgba(230, 184, 125, 0.24)',
		primaryGlow: 'rgba(230, 184, 125, 0.42)',
		cardLeftBg: 'rgba(46, 35, 25, 0.85)',
		cardRightBg: 'rgba(58, 44, 31, 0.88)',
		textMain: '#FBF2E3',
		textMuted: '#B89D7A',
		critical: '#E85D4A',
		criticalBg: 'rgba(232, 93, 74, 0.16)',
		scanline: 'rgba(230, 184, 125, 0.04)',
		badgeLabel: 'DECLASSIFIED ARCHIVE • WIRE',
	},
	'aviation-amber': {
		bgRadial: '#241808',
		bgEdge: '#0E0903',
		primary: '#FFB32C',
		primaryDim: 'rgba(255, 179, 44, 0.24)',
		primaryGlow: 'rgba(255, 179, 44, 0.45)',
		cardLeftBg: 'rgba(42, 28, 10, 0.84)',
		cardRightBg: 'rgba(54, 36, 12, 0.86)',
		textMain: '#FFF5E0',
		textMuted: '#C49A52',
		critical: '#FF4D4D',
		criticalBg: 'rgba(255, 77, 77, 0.16)',
		scanline: 'rgba(255, 179, 44, 0.045)',
		badgeLabel: 'ATC VHF BAND • GUARD 121.5',
	},
};

const FONT_BN = '"Hind Siliguri", "Noto Sans Bengali", "Kalpurush", "Segoe UI", system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", "Fira Code", "Consolas", monospace';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = Easing.out(Easing.cubic);

/* ───────────────────────────── Subcomponents ───────────────────────────── */

/** হেডার অসিলোস্কোপ সাইন-ওয়েভ (অফলাইন SVG) */
const HeaderOscilloscope: React.FC<{
	frame: number;
	color: string;
	isTransmitting: boolean;
}> = ({frame, color, isTransmitting}) => {
	const d = useMemo(() => {
		const pts: string[] = [];
		const steps = 64;
		const w = 260;
		const h = 42;
		const mid = h / 2;
		const amp = isTransmitting ? 13 : 4;
		for (let i = 0; i <= steps; i++) {
			const t = i / steps;
			const x = t * w;
			const envelope = Math.sin(t * Math.PI); // দুই প্রান্তে স্মুথ টেপার
			const wave =
				Math.sin(t * 18 + frame * 0.32) * 0.65 +
				Math.sin(t * 37 - frame * 0.55) * 0.35;
			const y = mid + wave * amp * envelope;
			pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
		}
		return pts.join(' ');
	}, [frame, isTransmitting]);

	return (
		<svg width={260} height={42} viewBox="0 0 260 42" style={{overflow: 'visible'}}>
			<line x1={0} y1={21} x2={260} y2={21} stroke={color} strokeOpacity={0.22} strokeWidth={1} strokeDasharray="4 4" />
			<path d={d} fill="none" stroke={color} strokeWidth={5} strokeOpacity={0.22} strokeLinecap="round" />
			<path d={d} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
		</svg>
	);
};

/** ৪৮-বারের অ্যানিমেটেড অডিও ওয়েভফর্ম */
const AudioWaveform48: React.FC<{
	frame: number;
	seed: number;
	activeProgress: number; // 0..1 টাইপিং চলাকালীন > 0, শেষে 0
	color: string;
	dimColor: string;
}> = ({frame, seed, activeProgress, color, dimColor}) => {
	const bars = 48;
	return (
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'space-between',
				height: 30,
				gap: 3,
				marginTop: 14,
				padding: '4px 8px',
				borderRadius: 8,
				background: 'rgba(0, 0, 0, 0.28)',
				border: `1px solid ${dimColor}`,
			}}
		>
			{Array.from({length: bars}, (_, idx) => {
				const norm = idx / (bars - 1);
				const centerWeight = Math.sin(norm * Math.PI); // মাঝখানে বেশি উঁচু
				// ডিটারমিনিস্টিক মাল্টি-ফ্রিকোয়েন্সি স্পন্দন
				const osc1 = Math.sin(frame * 0.48 + idx * 0.65 + seed * 3.1);
				const osc2 = Math.cos(frame * 0.31 - idx * 1.15 + seed * 1.7);
				const rawEnergy = Math.abs(osc1 * 0.6 + osc2 * 0.4);

				const idleHeight = 3 + ((idx * 7 + seed * 13) % 5);
				const activeHeight = 4 + rawEnergy * 20 * (0.35 + 0.65 * centerWeight);
				const h = idleHeight + (activeHeight - idleHeight) * activeProgress;

				const isLit = activeProgress > 0.05 && rawEnergy > 0.25;
				return (
					<div
						key={idx}
						style={{
							flex: 1,
							height: `${h.toFixed(1)}px`,
							borderRadius: 2,
							backgroundColor: isLit ? color : dimColor,
							boxShadow: isLit ? `0 0 6px ${color}` : 'none',
						}}
					/>
				);
			})}
		</div>
	);
};

/* ───────────────────────────── Main Component ───────────────────────────── */

export const InterceptedRadioCommsTemplate: React.FC<Partial<InterceptedRadioCommsProps>> = (rawProps) => {
	const banglaFont = useBanglaFont();
	const props = {...interceptedRadioCommsDefaultProps, ...rawProps};
	const {
		channelLabelBn,
		dateTimeBn,
		themeMode = 'telemetry-green',
		messages = [],
		enableSfx = false,
		sfxClickSrc = 'sfx/key_click.wav',
		sfxBeepSrc = 'sfx/console_beep.wav',
	} = props;

	const theme = THEMES[themeMode] ?? THEMES['telemetry-green'];
	const frame = useCurrentFrame();
	const {width, fps} = useVideoConfig();

	const visibleMessages = messages.slice(0, 4);
	const START_FRAME = 30;
	const STEP_FRAMES = 70; // 30..310f পর্যন্ত ৪টি মেসেজ (প্রতি ৭০ ফ্রেমে ১টি)
	const TYPE_DURATION = 52; // প্রতি মেসেজ টাইপ হতে ৫২ ফ্রেম নেয়

	/* ── 0–25f হেডার এন্ট্রি ও Math.sin REC পালস ── */
	const headerSpring = spring({
		frame,
		fps,
		config: {damping: 18, stiffness: 130},
		durationInFrames: 25,
	});
	const headerOpacity = clamp01(frame / 18);
	const gridOpacity = clamp01(frame / 25) * 0.35;

	// Math.sin দিয়ে স্মুথ REC পালস (0.25 থেকে 1.0 এর মধ্যে)
	const recPulse = 0.625 + 0.375 * Math.sin(frame * 0.22);

	// বর্তমানে কোনো মেসেজ টাইপ হচ্ছে কি না (হেডার অসিলোস্কোপের জন্য)
	const isAnyTyping = visibleMessages.some((_, idx) => {
		const mStart = START_FRAME + idx * STEP_FRAMES;
		return frame >= mStart && frame <= mStart + TYPE_DURATION;
	});

	/* ── অটো-স্ক্রল অফসেট (৪র্থ মেসেজ এলে নিচের কার্ড যেন না কাটে) ── */
	const scrollShift = interpolate(
		frame,
		[START_FRAME + 2 * STEP_FRAMES, START_FRAME + 3 * STEP_FRAMES + 20],
		[0, -95],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)},
	);

	/* ── ফাইনাল স্ট্যাটাস ব্যাজ (320–390f) ── */
	const endBannerIn = easeOut(clamp01((frame - 320) / 18));

	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(circle at 50% 42%, ${theme.bgRadial} 0%, ${theme.bgEdge} 88%)`,
				fontFamily: `${banglaFont}, ${FONT_BN}`,
				color: theme.textMain,
				overflow: 'hidden',
			}}
		>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: 1920,
					height: 1080,
					transform: `scale(${width / 1920})`,
					transformOrigin: '0 0',
				}}
			>
				{/* ব্যাকগ্রাউন্ড টেলিমেট্রি গ্রিড */}
				<svg
					width={1920}
					height={1080}
					style={{position: 'absolute', inset: 0, opacity: gridOpacity, pointerEvents: 'none'}}
				>
					{Array.from({length: 24}, (_, i) => (i + 1) * 80).map((x) => (
						<line
							key={`gx-${x}`}
							x1={x}
							y1={0}
							x2={x}
							y2={1080}
							stroke={theme.primary}
							strokeOpacity={x % 320 === 0 ? 0.24 : 0.08}
							strokeWidth={1}
						/>
					))}
					{Array.from({length: 13}, (_, i) => (i + 1) * 80).map((y) => (
						<line
							key={`gy-${y}`}
							x1={0}
							y1={y}
							x2={1920}
							y2={y}
							stroke={theme.primary}
							strokeOpacity={y % 320 === 0 ? 0.24 : 0.08}
							strokeWidth={1}
						/>
					))}
				</svg>

				{/* CRT স্ক্যানলাইন ওভারলে */}
				<div
					style={{
						position: 'absolute',
						inset: 0,
						backgroundImage: `repeating-linear-gradient(0deg, ${theme.scanline} 0px, ${theme.scanline} 2px, transparent 2px, transparent 6px)`,
						pointerEvents: 'none',
						zIndex: 20,
					}}
				/>

				{/* বাইরের CRT কনসোল ফ্রেম */}
				<div
					style={{
						position: 'absolute',
						inset: 42,
						borderRadius: 24,
						border: `2px solid ${theme.primaryDim}`,
						boxShadow: `inset 0 0 80px rgba(0,0,0,0.65), 0 0 40px rgba(0,0,0,0.5)`,
						display: 'flex',
						flexDirection: 'column',
						overflow: 'hidden',
					}}
				>
					{/* ── 0–25f: CRT / অসিলোস্কোপ হেডার বার ── */}
					<div
						style={{
							height: 116,
							padding: '0 44px',
							background: 'rgba(0, 0, 0, 0.48)',
							borderBottom: `2px solid ${theme.primaryDim}`,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
							opacity: headerOpacity,
							transform: `translateY(${(1 - headerSpring) * -28}px)`,
							zIndex: 10,
						}}
					>
						{/* বাম পাশ: REC ইন্ডিকেটর + চ্যানেল লেবেল */}
						<div style={{display: 'flex', alignItems: 'center', gap: 22}}>
							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 10,
									padding: '8px 16px',
									borderRadius: 10,
									background: 'rgba(255, 59, 59, 0.14)',
									border: '1.5px solid rgba(255, 75, 75, 0.45)',
								}}
							>
								<div
									style={{
										width: 14,
										height: 14,
										borderRadius: '50%',
										backgroundColor: '#FF4545',
										opacity: recPulse,
										boxShadow: `0 0 ${14 * recPulse}px #FF4545`,
									}}
								/>
								<span
									style={{
										fontFamily: FONT_MONO,
										fontSize: 20,
										fontWeight: 700,
										letterSpacing: 1.5,
										color: '#FF6B6B',
									}}
								>
									REC
								</span>
							</div>

							<div>
								<div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.2, color: theme.textMain}}>
									{channelLabelBn}
								</div>
								<div
									style={{
										fontFamily: FONT_MONO,
										fontSize: 15,
										letterSpacing: 1.8,
										color: theme.primary,
										marginTop: 4,
									}}
								>
									{theme.badgeLabel}
								</div>
							</div>
						</div>

						{/* মাঝখান: লাইভ অসিলোস্কোপ */}
						<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
							<HeaderOscilloscope frame={frame} color={theme.primary} isTransmitting={isAnyTyping} />
							<span style={{fontFamily: FONT_MONO, fontSize: 12, color: theme.textMuted, marginTop: 2}}>
								{isAnyTyping ? 'SIGNAL CARRIER LOCKED' : 'STANDBY NOISE FLOOR'}
							</span>
						</div>

						{/* ডান পাশ: তারিখ ও সময় */}
						<div style={{textAlign: 'right'}}>
							<div style={{fontSize: 26, fontWeight: 600, color: theme.primary}}>{dateTimeBn}</div>
							<div style={{fontFamily: FONT_MONO, fontSize: 16, color: theme.textMuted, marginTop: 4}}>
								FRAME {String(frame).padStart(3, '0')} / {INTERCEPTED_RADIO_COMMS_DURATION}
							</div>
						</div>
					</div>

					{/* ── 30–320f: ট্রান্সক্রিপ্ট ফিড এরিয়া ── */}
					<div
						style={{
							flex: 1,
							position: 'relative',
							padding: '34px 64px',
							overflow: 'hidden',
						}}
					>
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								gap: 24,
								transform: `translateY(${scrollShift}px)`,
							}}
						>
							{visibleMessages.map((msg, idx) => {
								const mStart = START_FRAME + idx * STEP_FRAMES;
								if (frame < mStart) return null;

								const localFrame = frame - mStart;
								const cardIn = spring({
									frame: localFrame,
									fps,
									config: {damping: 16, stiffness: 140},
									durationInFrames: 20,
								});

								// টাইপরাইটার অক্ষর সংখ্যা (Array.from ব্যবহার করে বাংলা যুক্তাক্ষর নিরাপদ রাখা হয়েছে)
								const chars = Array.from(msg.textBn);
								const typeProgress = clamp01(localFrame / TYPE_DURATION);
								const visibleCount = Math.floor(chars.length * typeProgress);
								const displayedText = chars.slice(0, visibleCount).join('');
								const isTyping = localFrame <= TYPE_DURATION;

								// ওয়েভফর্ম অ্যাক্টিভ থাকা অবস্থার স্মুথ ফ্যাক্টর (টাইপিং শেষে ১০ ফ্রেমে শান্ত হয়)
								const waveActive = isTyping
									? clamp01(localFrame / 6)
									: 1 - clamp01((localFrame - TYPE_DURATION) / 10);

								const isLeft = msg.side === 'left';
								const isCritical = Boolean(msg.critical);
								const accentColor = isCritical ? theme.critical : theme.primary;
								const borderColor = isCritical ? theme.critical : theme.primaryDim;

								// ক্রিটিক্যাল মেসেজে হালকা পালসিং বর্ডার গ্লো
								const critPulse = isCritical ? 0.55 + 0.45 * Math.sin(frame * 0.28) : 0;

								return (
									<div
										key={`msg-${idx}`}
										style={{
											alignSelf: isLeft ? 'flex-start' : 'flex-end',
											width: '74%',
											opacity: clamp01(localFrame / 10),
											transform: `translateX(${(1 - cardIn) * (isLeft ? -36 : 36)}px)`,
										}}
									>
										<div
											style={{
												background: isCritical ? theme.criticalBg : isLeft ? theme.cardLeftBg : theme.cardRightBg,
												border: `2px solid ${borderColor}`,
												borderLeftWidth: isLeft ? 7 : 2,
												borderRightWidth: !isLeft ? 7 : 2,
												borderRadius: 16,
												padding: '20px 28px',
												backdropFilter: 'blur(10px)',
												boxShadow: isCritical
													? `0 10px 32px rgba(0,0,0,0.45), 0 0 ${22 * critPulse}px rgba(255, 77, 77, 0.35)`
													: '0 10px 30px rgba(0,0,0,0.38)',
											}}
										>
											{/* প্রেরক ও টাইমকোড হেডার */}
											<div
												style={{
													display: 'flex',
													justifyContent: 'space-between',
													alignItems: 'center',
													marginBottom: 10,
												}}
											>
												<div style={{display: 'flex', alignItems: 'center', gap: 12}}>
													<span
														style={{
															fontSize: 23,
															fontWeight: 700,
															color: accentColor,
														}}
													>
														{msg.senderBn}
													</span>
													{isCritical && (
														<span
															style={{
																fontFamily: FONT_MONO,
																fontSize: 14,
																fontWeight: 700,
																padding: '2px 10px',
																borderRadius: 6,
																backgroundColor: theme.critical,
																color: '#0B0B0B',
																letterSpacing: 1,
															}}
														>
															PRIORITY ALERT
														</span>
													)}
												</div>

												<span
													style={{
														fontFamily: FONT_MONO,
														fontSize: 19,
														fontWeight: 600,
														color: theme.textMuted,
														background: 'rgba(0,0,0,0.3)',
														padding: '3px 10px',
														borderRadius: 6,
													}}
												>
													[{msg.timecodeBn}]
												</span>
											</div>

											{/* টাইপরাইটার বার্তা টেক্সট */}
											<div
												style={{
													fontSize: 30,
													fontWeight: 500,
													lineHeight: 1.52,
													color: theme.textMain,
													minHeight: 46,
												}}
											>
												{displayedText}
												{isTyping && (
													<span
														style={{
															display: 'inline-block',
															width: 12,
															height: 28,
															backgroundColor: accentColor,
															marginLeft: 6,
															verticalAlign: 'middle',
															opacity: 0.5 + 0.5 * Math.sin(frame * 0.6),
														}}
													/>
												)}
											</div>

											{/* ৪৮-বারের অ্যানিমেটেড অডিও ওয়েভফর্ম */}
											<AudioWaveform48
												frame={frame}
												seed={idx + 1}
												activeProgress={waveActive}
												color={accentColor}
												dimColor={isCritical ? 'rgba(255, 90, 95, 0.25)' : theme.primaryDim}
											/>
										</div>
									</div>
								);
							})}
						</div>

						{/* নিচের ফাইনাল ট্রান্সমিশন স্ট্যাটাস বার (320–390f) */}
						{endBannerIn > 0 && (
							<div
								style={{
									position: 'absolute',
									left: 64,
									right: 64,
									bottom: 24,
									opacity: endBannerIn,
									transform: `translateY(${(1 - endBannerIn) * 18}px)`,
									background: 'rgba(0, 0, 0, 0.72)',
									border: `1.5px solid ${theme.primary}`,
									borderRadius: 12,
									padding: '12px 24px',
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'center',
									backdropFilter: 'blur(8px)',
								}}
							>
								<span style={{fontSize: 22, fontWeight: 700, color: theme.primary}}>
									● ট্রান্সমিশন লগ যাচাইকৃত ও সংরক্ষিত
								</span>
								<span style={{fontFamily: FONT_MONO, fontSize: 17, color: theme.textMuted}}>
									END OF INTERCEPT • CHECKSUM OK
								</span>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* ── SFX অডিও সিকোয়েন্স ── */}
			{enableSfx && (
				<>
					{/* হেডার অন হওয়ার বিপ */}
					<Sequence from={4} durationInFrames={25}>
						<Audio src={staticFile(sfxBeepSrc)} volume={0.6} />
					</Sequence>

					{/* প্রতিটি মেসেজ শুরুতে কনসোল বিপ + টাইপিং চলাকালীন কী-ক্লিক লুপ */}
					{visibleMessages.map((msg, idx) => {
						const mStart = START_FRAME + idx * STEP_FRAMES;
						return (
							<React.Fragment key={`sfx-${idx}`}>
								<Sequence from={mStart} durationInFrames={24}>
									<Audio src={staticFile(sfxBeepSrc)} volume={msg.critical ? 0.85 : 0.65} />
								</Sequence>
								<Sequence from={mStart + 4} durationInFrames={TYPE_DURATION - 4}>
									<Audio src={staticFile(sfxClickSrc)} volume={0.45} />
								</Sequence>
							</React.Fragment>
						);
					})}
				</>
			)}
		</AbsoluteFill>
	);
};

export default InterceptedRadioCommsTemplate;