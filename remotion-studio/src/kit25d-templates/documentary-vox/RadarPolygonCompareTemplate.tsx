import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { useBanglaFont } from '../../kit25d';

export interface RadarMetric {
  labelBn: string;
  labelEn: string;
  valueA: number; // 0 - 100
  valueB: number; // 0 - 100
}

export interface RadarSeries {
  nameBn: string;
  nameEn: string;
  color: string;
  glowColor: string;
}

export type RadarPolygonCompareProps = {
  badgeText: string;
  titleBn: string;
  subtitleBn: string;
  descriptionBn: string;
  sourceTextBn: string;
  seriesA: RadarSeries;
  seriesB: RadarSeries;
  metrics: [RadarMetric, RadarMetric, RadarMetric, RadarMetric, RadarMetric];
};

export const defaultRadarProps: RadarPolygonCompareProps = {
  badgeText: 'TECH & GEO VOX | DATA VISUALIZATION',
  titleBn: '৫-মাপকাঠির রাডার তুলনা',
  subtitleBn: 'নবায়নযোগ্য শক্তি বনাম জীবাশ্ম জ্বালানি',
  descriptionBn: '৫টি মৌলিক মাপকাঠিতে দুই শক্তি ব্যবস্থার গ্লোয়িং পলিগন জাল ওভারলে',
  sourceTextBn: 'ডাটা সোর্স: আন্তর্জাতিক শক্তি সংস্থা (IEA)',
  seriesA: {
    nameBn: 'নবায়নযোগ্য শক্তি',
    nameEn: 'Renewable Energy',
    color: '#22f3e0',
    glowColor: 'rgba(34, 243, 224, 0.55)',
  },
  seriesB: {
    nameBn: 'জীবাশ্ম জ্বালানি',
    nameEn: 'Fossil Fuels',
    color: '#ff9436',
    glowColor: 'rgba(255, 148, 54, 0.55)',
  },
  metrics: [
    { labelBn: 'পরিবেশবান্ধবতা', labelEn: 'ECO-FRIENDLINESS', valueA: 92, valueB: 20 },
    { labelBn: 'দক্ষতা', labelEn: 'EFFICIENCY', valueA: 65, valueB: 82 },
    { labelBn: 'নিরাপত্তা', labelEn: 'SECURITY', valueA: 85, valueB: 45 },
    { labelBn: 'খরচ', labelEn: 'COST', valueA: 60, valueB: 75 },
    { labelBn: 'স্থায়িত্ব', labelEn: 'SUSTAINABILITY', valueA: 95, valueB: 28 },
  ],
};

// ইংরেজি সংখ্যাকে বাংলা সংখ্যায় রূপান্তর
const toBnDigits = (num: number | string): string => {
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => bn[Number(d)]);
};

// ৫টি কোণের (Pentagon) স্থানাঙ্ক বের করার ফাংশন
const getPoint = (
  index: number,
  percent: number,
  cx: number,
  cy: number,
  maxRadius: number
) => {
  const angleRad = ((-90 + index * 72) * Math.PI) / 180;
  const r = (percent / 100) * maxRadius;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
};

export const RadarPolygonCompareTemplate: React.FC<Partial<RadarPolygonCompareProps>> = (
  incoming
) => {
  const props = { ...defaultRadarProps, ...incoming };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const font = useBanglaFont();

  const {
    badgeText,
    titleBn,
    subtitleBn,
    descriptionBn,
    sourceTextBn,
    seriesA,
    seriesB,
    metrics,
  } = props;

  // অ্যানিমেশন প্রগ্রেস (Staggered Reveal)
  const headerProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const webProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  // প্রথম পলিগন (Series A) প্রসারিত হবে
  const polyAProgress = spring({
    frame: frame - 24,
    fps,
    config: { damping: 14, stiffness: 75 },
  });

  // দ্বিতীয় পলিগন (Series B) একটু পর ওভারলে হবে
  const polyBProgress = spring({
    frame: frame - 46,
    fps,
    config: { damping: 14, stiffness: 75 },
  });

  const summaryProgress = spring({
    frame: frame - 68,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  // হালকা পালস ও HUD রিং রোটেশন
  const hudRotation = interpolate(frame, [0, 300], [0, 28]);
  const nodePulse = 1 + Math.sin(frame * 0.12) * 0.14;

  // রাডার জ্যামিতি
  const cx = 960;
  const cy = 565;
  const maxRadius = 295;
  const gridLevels = [20, 40, 60, 80, 100];

  // পলিগন পয়েন্ট ক্যালকুলেশন
  const pointsA = metrics.map((m, i) =>
    getPoint(i, m.valueA * polyAProgress, cx, cy, maxRadius)
  );
  const pointsB = metrics.map((m, i) =>
    getPoint(i, m.valueB * polyBProgress, cx, cy, maxRadius)
  );

  const polygonStrA = pointsA.map((p) => `${p.x},${p.y}`).join(' ');
  const polygonStrB = pointsB.map((p) => `${p.x},${p.y}`).join(' ');

  // গড় স্কোর (তুলনামূলক বিশ্লেষণ কার্ডের জন্য)
  const avgA = Math.round(
    metrics.reduce((acc, m) => acc + m.valueA, 0) / metrics.length
  );
  const avgB = Math.round(
    metrics.reduce((acc, m) => acc + m.valueB, 0) / metrics.length
  );

  // ৫টি লেবেলের পজিশন অফসেট
  const labelPositions: Array<{ x: number; y: number; align: 'center' | 'left' | 'right' }> = [
    { x: cx, y: cy - maxRadius - 115, align: 'center' },           // Top
    { x: cx + maxRadius + 85, y: cy - 115, align: 'left' },        // Top-Right
    { x: cx + maxRadius * 0.72 + 30, y: cy + maxRadius * 0.92, align: 'left' }, // Bottom-Right
    { x: cx - maxRadius * 0.72 - 30, y: cy + maxRadius * 0.92, align: 'right' }, // Bottom-Left
    { x: cx - maxRadius - 85, y: cy - 115, align: 'right' },       // Top-Left
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #102536 0%, #07131d 65%, #040b11 100%)',
        fontFamily: font,
        color: '#f1f5f9',
        overflow: 'hidden',
      }}
    >
      {/* ব্যাকগ্রাউন্ড গ্রিড প্যাটার্ন */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* টপ-লেফট হেডার */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 64,
          maxWidth: 520,
          opacity: headerProgress,
          transform: `translateY(${(1 - headerProgress) * 24}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 16px',
            borderRadius: 8,
            border: `1px solid ${seriesA.color}66`,
            backgroundColor: 'rgba(13, 36, 51, 0.75)',
            color: seriesA.color,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '1.2px',
            marginBottom: 18,
          }}
        >
          <span>◈</span>
          <span>{badgeText}</span>
        </div>

        <h1
          style={{
            fontSize: 54,
            fontWeight: 800,
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: '-0.5px',
          }}
        >
          {titleBn}
        </h1>

        <p
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: '#cbd5e1',
            margin: '10px 0 18px 0',
          }}
        >
          {subtitleBn}
        </p>

        <div
          style={{
            width: 84,
            height: 3,
            background: `linear-gradient(90deg, ${seriesA.color}, transparent)`,
            marginBottom: 16,
          }}
        />

        <p
          style={{
            fontSize: 19,
            color: '#94a3b8',
            margin: 0,
            lineHeight: 1.45,
          }}
        >
          {descriptionBn}
        </p>
      </div>

      {/* টপ-রাইট লিজেন্ড কার্ড */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          right: 64,
          padding: '20px 28px',
          borderRadius: 14,
          background: 'rgba(12, 29, 44, 0.78)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.4)',
          opacity: headerProgress,
          transform: `translateX(${(1 - headerProgress) * 24}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {[seriesA, seriesB].map((s, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: s.color,
                boxShadow: `0 0 14px ${s.color}`,
              }}
            />
            <div style={{ fontSize: 21, fontWeight: 600, color: s.color }}>
              {s.nameBn}{' '}
              <span style={{ color: '#94a3b8', fontWeight: 400, fontSize: 17 }}>
                ({s.nameEn})
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* মূল SVG রাডার চার্ট */}
      <svg
        width={1920}
        height={1080}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', fontFamily: font }}
      >
        <defs>
          <filter id="glowA" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowB" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="fillGradA" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={seriesA.color} stopOpacity="0.12" />
            <stop offset="100%" stopColor={seriesA.color} stopOpacity="0.34" />
          </radialGradient>

          <radialGradient id="fillGradB" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={seriesB.color} stopOpacity="0.14" />
            <stop offset="100%" stopColor={seriesB.color} stopOpacity="0.36" />
          </radialGradient>
        </defs>

        {/* ঘূর্ণায়মান আউটার HUD রিং */}
        <g
          transform={`rotate(${hudRotation} ${cx} ${cy})`}
          opacity={0.35 * webProgress}
        >
          <circle
            cx={cx}
            cy={cy}
            r={maxRadius + 58}
            fill="none"
            stroke="#64748b"
            strokeWidth={1.5}
            strokeDasharray="180 65 40 65"
          />
          <circle
            cx={cx}
            cy={cy}
            r={maxRadius + 84}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={1}
            strokeDasharray="6 14"
          />
        </g>

        {/* ৫ স্তরের পেন্টাগন জাল (Web Grid) */}
        <g opacity={webProgress}>
          {gridLevels.map((lvl) => {
            const pts = metrics
              .map((_, i) => getPoint(i, lvl * webProgress, cx, cy, maxRadius))
              .map((p) => `${p.x},${p.y}`)
              .join(' ');
            return (
              <polygon
                key={lvl}
                points={pts}
                fill="none"
                stroke={lvl === 100 ? 'rgba(148,163,184,0.45)' : 'rgba(148,163,184,0.22)'}
                strokeWidth={lvl === 100 ? 1.8 : 1.2}
              />
            );
          })}

          {/* কেন্দ্র থেকে ৫টি অক্ষের রেখা */}
          {metrics.map((_, i) => {
            const end = getPoint(i, 100 * webProgress, cx, cy, maxRadius);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="rgba(148,163,184,0.28)"
                strokeWidth={1.2}
              />
            );
          })}

          {/* পার্সেন্টেজ স্কেল লেবেল */}
          {gridLevels.map((lvl) => {
            const p = getPoint(0, lvl, cx, cy, maxRadius);
            return (
              <g key={`lbl-${lvl}`}>
                <text
                  x={p.x - 10}
                  y={p.y - 6}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize={14}
                  fontWeight={600}
                >
                  {toBnDigits(lvl)}%
                </text>
              </g>
            );
          })}
        </g>

        {/* Series A গ্লোয়িং পলিগন */}
        <g opacity={polyAProgress > 0.01 ? 1 : 0}>
          <polygon
            points={polygonStrA}
            fill="url(#fillGradA)"
            stroke={seriesA.color}
            strokeWidth={3.5}
            strokeLinejoin="round"
            filter="url(#glowA)"
          />
          {pointsA.map((p, idx) => (
            <g key={`dotA-${idx}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={10 * nodePulse}
                fill={seriesA.color}
                opacity={0.25}
              />
              <circle
                cx={p.x}
                cy={p.y}
                r={6.5}
                fill={seriesA.color}
                filter="url(#glowA)"
              />
            </g>
          ))}
        </g>

        {/* Series B গ্লোয়িং পলিগন (ওভারলে) */}
        <g opacity={polyBProgress > 0.01 ? 1 : 0}>
          <polygon
            points={polygonStrB}
            fill="url(#fillGradB)"
            stroke={seriesB.color}
            strokeWidth={3.5}
            strokeLinejoin="round"
            filter="url(#glowB)"
          />
          {pointsB.map((p, idx) => (
            <g key={`dotB-${idx}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={10 * nodePulse}
                fill={seriesB.color}
                opacity={0.25}
              />
              <circle
                cx={p.x}
                cy={p.y}
                r={6.5}
                fill={seriesB.color}
                filter="url(#glowB)"
              />
            </g>
          ))}
        </g>
      </svg>

      {/* ৫টি মাপকাঠির টাইটেল ও অ্যানিমেটেড স্কোর পিল */}
      {metrics.map((m, i) => {
        const pos = labelPositions[i];
        const animA = Math.round(m.valueA * polyAProgress);
        const animB = Math.round(m.valueB * polyBProgress);

        const translateX =
          pos.align === 'center' ? '-50%' : pos.align === 'right' ? '-100%' : '0%';

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              transform: `translate(${translateX}, 0)`,
              textAlign: pos.align,
              opacity: webProgress,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.15 }}>
              {m.labelBn}
            </div>
            <div
              style={{
                fontSize: 13,
                letterSpacing: '1.4px',
                color: '#94a3b8',
                marginTop: 2,
                marginBottom: 8,
              }}
            >
              {m.labelEn}
            </div>
            <div
              style={{
                display: 'inline-flex',
                gap: 8,
                justifyContent:
                  pos.align === 'center'
                    ? 'center'
                    : pos.align === 'right'
                    ? 'flex-end'
                    : 'flex-start',
              }}
            >
              <span
                style={{
                  padding: '3px 11px',
                  borderRadius: 8,
                  border: `1.5px solid ${seriesA.color}`,
                  backgroundColor: 'rgba(10, 32, 43, 0.85)',
                  color: seriesA.color,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                {toBnDigits(animA)}%
              </span>
              <span
                style={{
                  padding: '3px 11px',
                  borderRadius: 8,
                  border: `1.5px solid ${seriesB.color}`,
                  backgroundColor: 'rgba(38, 22, 12, 0.85)',
                  color: seriesB.color,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                {toBnDigits(animB)}%
              </span>
            </div>
          </div>
        );
      })}

      {/* বটম-লেফট তুলনামূলক বিশ্লেষণ কার্ড */}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: 64,
          width: 340,
          padding: '20px 24px',
          borderRadius: 14,
          background: 'rgba(12, 29, 44, 0.82)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          opacity: summaryProgress,
          transform: `translateY(${(1 - summaryProgress) * 20}px)`,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 14 }}>
          তুলনামূলক বিশ্লেষণ (গড়)
        </div>

        {/* বার A */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <div style={{ width: 92, fontSize: 16, color: '#cbd5e1' }}>
            {seriesA.nameBn.split(' ')[0]}
          </div>
          <div
            style={{
              flex: 1,
              height: 12,
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 6,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${avgA * summaryProgress}%`,
                height: '100%',
                background: seriesA.color,
                boxShadow: `0 0 12px ${seriesA.color}`,
              }}
            />
          </div>
          <div style={{ width: 46, textAlign: 'right', fontWeight: 700, color: seriesA.color }}>
            {toBnDigits(Math.round(avgA * summaryProgress))}%
          </div>
        </div>

        {/* বার B */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 92, fontSize: 16, color: '#cbd5e1' }}>
            {seriesB.nameBn.split(' ')[0]}
          </div>
          <div
            style={{
              flex: 1,
              height: 12,
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 6,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${avgB * summaryProgress}%`,
                height: '100%',
                background: seriesB.color,
                boxShadow: `0 0 12px ${seriesB.color}`,
              }}
            />
          </div>
          <div style={{ width: 46, textAlign: 'right', fontWeight: 700, color: seriesB.color }}>
            {toBnDigits(Math.round(avgB * summaryProgress))}%
          </div>
        </div>
      </div>

      {/* বটম-রাইট সোর্স কার্ড */}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          right: 64,
          padding: '14px 22px',
          borderRadius: 12,
          background: 'rgba(12, 29, 44, 0.78)',
          border: '1px solid rgba(148, 163, 184, 0.22)',
          color: '#94a3b8',
          fontSize: 16,
          opacity: summaryProgress,
        }}
      >
        {sourceTextBn}
      </div>
    </AbsoluteFill>
  );
};