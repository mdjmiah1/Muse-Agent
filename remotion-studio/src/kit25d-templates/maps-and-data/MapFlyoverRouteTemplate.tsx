import {CutDemo} from '../../demos/CutDemo';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import * as turf from '@turf/turf';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  getRemotionEnvironment,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Solid,
  Sequence,
  CanvasImage,
} from 'remotion';
import {
  CinemaGrade,
  DocumentaryLowerThird,
  GlassCard,
  StepProgressBar,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
} from '../../kit25d';

export type MapCoordinate = [number, number];

export type MapFlyoverStop = {
  /** বাস্তব ভৌগোলিক স্থানাঙ্ক [longitude, latitude] */
  coordinates: MapCoordinate;
  /** বাংলা শিরোনাম */
  bnTitle: string;
  /** ম্যাপের পিন লেবেল (বাংলা) */
  pinLabel: string;
  /** কলআউট উপ-তথ্য (যেমন উচ্চতা বা বৈশিষ্ট্য) */
  calloutSub?: string;
  /** এই স্থানের শিক্ষামূলক বিবরণ */
  note: string;
  /** ব্যাজ রঙ */
  accent: string;
};

export type MapStylePreset = 'satellite' | 'voyager' | 'dark';

export type MapFlyoverRouteProps = {
  kicker?: string;
  title?: string;
  totalDistanceKm?: number;
  /** 'voyager' = পরিষ্কার ভূগোল ম্যাপ, 'satellite' = আসল স্যাটেলাইট (Esri), 'dark' = ডার্ক ডকুমেন্টারি ম্যাপ */
  mapStyle?: MapStylePreset;
  stops?: MapFlyoverStop[];
  /** মাল্টি-সিন কম্পোজিশনে Sequence-এর নিজস্ব ফ্রেম দৈর্ঘ্য */
  sceneDurationInFrames?: number;
};

const DEFAULT_STOPS: MapFlyoverStop[] = [
  {
    accent: '#0284C7',
    bnTitle: 'গঙ্গোত্রী হিমবাহ',
    calloutSub: 'উৎপত্তিস্থল · ৩,৮৯২ মি.',
    coordinates: [78.9398, 30.9947],
    note: 'উত্তরাখণ্ডের হিমালয়ে গঙ্গোত্রী হিমবাহের গোমুখ গুহা থেকে ভাগীরথী রূপে গঙ্গার উৎপত্তি।',
    pinLabel: 'গঙ্গোত্রী',
  },
  {
    accent: '#0EA5E9',
    bnTitle: 'হরিদ্বার',
    calloutSub: 'সমভূমিতে প্রবেশ',
    coordinates: [78.1642, 29.9457],
    note: 'পাহাড়ি পথ পেরিয়ে হরিদ্বারে এসে গঙ্গা প্রথম উত্তর ভারতের বিশাল সমভূমিতে প্রবেশ করে।',
    pinLabel: 'হরিদ্বার',
  },
  {
    accent: '#F59E0B',
    bnTitle: 'প্রয়াগরাজ (সঙ্গম)',
    calloutSub: 'গঙ্গা–যমুনা ত্রিবেণী সঙ্গম',
    coordinates: [81.8463, 25.4358],
    note: 'এখানে গঙ্গার প্রধান উপনদী যমুনা এসে মিলিত হয়, যা ত্রিবেণী সঙ্গম নামে পরিচিত।',
    pinLabel: 'প্রয়াগরাজ',
  },
  {
    accent: '#8B5CF6',
    bnTitle: 'বারাণসী',
    calloutSub: 'ঐতিহাসিক ও সাংস্কৃতিক নগরী',
    coordinates: [83.0068, 25.3176],
    note: 'প্রাচীন ভারতের ঐতিহাসিক ও সাংস্কৃতিক কেন্দ্র বারাণসীর ঘাটগুলোর পাশ দিয়ে নদী পূর্বদিকে বয়ে যায়।',
    pinLabel: 'বারাণসী',
  },
  {
    accent: '#10B981',
    bnTitle: 'কলকাতা ও বঙ্গোপসাগর',
    calloutSub: 'সুন্দরবন বদ্বীপ ও মোহনা',
    coordinates: [88.3639, 22.5726],
    note: 'হুগলি শাখানদী হয়ে কলকাতা পেরিয়ে বিশ্বের বৃহত্তম বদ্বীপ সুন্দরবন গড়ে তুলে বঙ্গোপসাগরে মিশেছে।',
    pinLabel: 'কলকাতা',
  },
];

// Detailed real-world river corridor waypoints (smoothed via turf.bezierSpline)
const GANGA_CORRIDOR: MapCoordinate[] = [
  [78.9398, 30.9947], // Gangotri
  [78.55, 30.45],
  [78.1642, 29.9457], // Haridwar
  [78.95, 28.45],
  [80.35, 26.45], // Kanpur
  [81.8463, 25.4358], // Prayagraj
  [83.0068, 25.3176], // Varanasi
  [85.1376, 25.5941], // Patna
  [87.85, 25.05], // Farakka
  [88.3639, 22.5726], // Kolkata
];

function getMapLibreStyle(preset: MapStylePreset): string | maplibregl.StyleSpecification {
  if (preset === 'voyager') return 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json';
  if (preset === 'dark') return 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';
  return {
    layers: [
      {id: 'esri-satellite', source: 'esri-imagery', type: 'raster'},
    ],
    sources: {
      'esri-imagery': {
        attribution: 'Esri World Imagery',
        tileSize: 256,
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        type: 'raster',
      },
    },
    version: 8,
  };
}

/**
 * Starter Template: Smooth 3D MapLibre Flyover, Exact Stop Pauses & Final Full-Route Zoom-Out
 * (1920×1080, 30 fps, 22s = 660 frames).
 * - Smoothed via turf.bezierSpline so the glowing line & camera glide with zero shake.
 * - Computes exact km distance of every stop so pauses happen squarely on each city.
 * - Zooms out at the finale to frame the entire 2,525 km route cleanly on screen.
 */
export const MapFlyoverRouteTemplate: React.FC<MapFlyoverRouteProps> = ({
  kicker = 'MUSE MAP FLYOVER · ভূগোল ও ইতিহাস',
  mapStyle = 'voyager',
  sceneDurationInFrames,
  stops,
  title = 'গঙ্গা নদীর যাত্রাপথ (Map Flyover)',
  totalDistanceKm = 2525,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: compDuration} = useVideoConfig();
  const durationInFrames = sceneDurationInFrames ?? compDuration;
  const font = useBanglaFont();

  const safeStops = useMemo(() => (stops && stops.length >= 2 ? stops : DEFAULT_STOPS), [stops]);
  const n = safeStops.length;

  // Build a silky-smooth Bezier river spline (zero sharp kinks → zero camera shake!)
  const {overviewCenter, route, routeLengthKm, stopDistancesKm} = useMemo(() => {
    const rawCoords = !stops || stops.length < 2 ? GANGA_CORRIDOR : safeStops.map((s) => s.coordinates);
    const rawLine = turf.lineString(rawCoords);
    const smooth = turf.bezierSpline(rawLine, {resolution: 10000, sharpness: 0.65});
    const totalKm = Math.max(1, turf.length(smooth));

    // Exact cumulative distance (km) along the smooth curve for each stop
    const dists = safeStops.map((s, idx) => {
      if (idx === 0) return 0;
      if (idx === safeStops.length - 1) return totalKm;
      const snapped = turf.nearestPointOnLine(smooth, turf.point(s.coordinates));
      return Math.max(0.1, Math.min(totalKm, snapped.properties.location ?? (idx / (safeStops.length - 1)) * totalKm));
    });

    // Geographic bounding-box center for the finale zoom-out shot
    const bbox = turf.bbox(smooth);
    const center: MapCoordinate = [(bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2 - 0.35];

    return {overviewCenter: center, route: smooth, routeLengthKm: totalKm, stopDistancesKm: dists};
  }, [safeStops, stops]);

  // Timeline choreography (660f = 22s):
  // - 0..30f: Hold on Stop 0 (Gangotri)
  // - 30..530f: For each leg i → i+1, smoothly glide to Stop i+1 then pause cleanly ON Stop i+1
  // - 530..660f: Smooth cinematic zoom-out to show the ENTIRE route!
  const zoomOutStart = Math.round(durationInFrames * 0.80);
  const travelStart = 30;
  const travelSpan = zoomOutStart - travelStart;
  const segCount = n - 1;
  const segFrames = travelSpan / segCount;

  // Compute exact current distance along the spline + active stop index
  let currentDistKm = 0;
  let activeIdx = 0;
  let stopEnterFrame = 0;

  if (frame <= travelStart) {
    currentDistKm = 0;
    activeIdx = 0;
    stopEnterFrame = 0;
  } else if (frame >= zoomOutStart) {
    currentDistKm = routeLengthKm;
    activeIdx = n - 1;
    stopEnterFrame = zoomOutStart - segFrames * 0.35;
  } else {
    const elapsed = frame - travelStart;
    const segIdx = Math.min(segCount - 1, Math.floor(elapsed / segFrames));
    const localF = elapsed - segIdx * segFrames;
    // First 62% of segment = smooth eased flight to next stop; last 38% = crisp stop pause ON the city!
    const flyPortion = segFrames * 0.62;
    const t = interpolate(localF, [0, flyPortion], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const d0 = stopDistancesKm[segIdx];
    const d1 = stopDistancesKm[segIdx + 1];
    currentDistKm = d0 + (d1 - d0) * t;
    activeIdx = t >= 0.85 ? segIdx + 1 : segIdx;
    stopEnterFrame = travelStart + segIdx * segFrames + (t >= 0.85 ? flyPortion * 0.85 : 0);
  }

  // Exact frame when each stop is first reached (drives smooth line-draw -> card-reveal callout animation!)
  const stopReachFrames = safeStops.map((_, idx) => {
    if (idx === 0) return 6;
    const flyPortion = segFrames * 0.62;
    return travelStart + (idx - 1) * segFrames + flyPortion * 0.82;
  });

  const progress01 = Math.min(1, Math.max(0, currentDistKm / routeLengthKm));
  const isFinaleOverview = frame >= zoomOutStart;
  const overviewT = interpolate(frame, [zoomOutStart, durationInFrames - 28], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeStop = safeStops[activeIdx] ?? safeStops[0];
  const coveredKm = Math.round(progress01 * totalDistanceKm);

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const initialReleased = useRef(false);
  const [mapReady, setMapReady] = useState(false);
  const [projectedPins, setProjectedPins] = useState<Array<{x: number; y: number}>>([]);
  const [initialHandle] = useState(() => delayRender('Loading MapLibre basemap'));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    maplibregl.setWorkerUrl(staticFile('maps/maplibre-gl-worker.mjs'));

    const map = new maplibregl.Map({
      attributionControl: false,
      bearing: 0,
      canvasContextAttributes: {preserveDrawingBuffer: true},
      center: safeStops[0].coordinates,
      container,
      fadeDuration: 0,
      interactive: false,
      pitch: 34,
      style: getMapLibreStyle(mapStyle),
      zoom: 7.1,
    });
    mapRef.current = map;

    const releaseInitial = () => {
      if (initialReleased.current) return;
      initialReleased.current = true;
      continueRender(initialHandle);
    };

    map.on('error', () => {
      if (!initialReleased.current) releaseInitial();
    });

    map.once('load', () => {
      map.addSource('full-route', {data: route, type: 'geojson'});
      map.addLayer({
        id: 'full-route-dashed',
        layout: {'line-cap': 'round', 'line-join': 'round'},
        paint: {'line-color': '#0284C7', 'line-dasharray': [2, 2], 'line-opacity': 0.35, 'line-width': 3},
        source: 'full-route',
        type: 'line',
      });

      map.addSource('active-route', {data: route, type: 'geojson'});
      map.addLayer({
        id: 'active-route-halo',
        layout: {'line-cap': 'round', 'line-join': 'round'},
        paint: {'line-blur': 6, 'line-color': '#0EA5E9', 'line-opacity': 0.65, 'line-width': 14},
        source: 'active-route',
        type: 'line',
      });
      map.addLayer({
        id: 'active-route-core',
        layout: {'line-cap': 'round', 'line-join': 'round'},
        paint: {'line-color': '#F59E0B', 'line-opacity': 0.98, 'line-width': 5.5},
        source: 'active-route',
        type: 'line',
      });

      map.addSource('traveler', {data: turf.point(safeStops[0].coordinates), type: 'geojson'});
      map.addLayer({
        id: 'traveler-halo',
        paint: {'circle-blur': 0.5, 'circle-color': '#F59E0B', 'circle-opacity': 0.55, 'circle-radius': 18},
        source: 'traveler',
        type: 'circle',
      });
      map.addLayer({
        id: 'traveler-dot',
        paint: {'circle-color': '#FFFFFF', 'circle-radius': 8, 'circle-stroke-color': '#0284C7', 'circle-stroke-width': 4},
        source: 'traveler',
        type: 'circle',
      });

      setMapReady(true);
      map.once('idle', releaseInitial);
      map.triggerRepaint();
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [initialHandle, mapStyle, route, safeStops]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const isRendering = getRemotionEnvironment().isRendering;
    const handle = isRendering ? delayRender('Rendering MapLibre flyover frame') : null;

    const safeDist = Math.max(0.5, Math.min(routeLengthKm, currentDistKm));
    const visibleRoute = turf.lineSliceAlong(route, 0, safeDist);
    const travelerPt = turf.along(route, safeDist).geometry.coordinates as MapCoordinate;

    // Smooth camera center: follow the traveler along the spline, then glide to overviewCenter at finale
    const camLng = travelerPt[0] + (overviewCenter[0] - travelerPt[0]) * overviewT;
    const camLat = travelerPt[1] + (overviewCenter[1] - travelerPt[1]) * overviewT;
    const zoom = interpolate(overviewT, [0, 1], [7.1, 5.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const pitch = interpolate(overviewT, [0, 1], [34, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

    (map.getSource('active-route') as maplibregl.GeoJSONSource | undefined)?.setData(visibleRoute);
    (map.getSource('traveler') as maplibregl.GeoJSONSource | undefined)?.setData(turf.point(travelerPt));
    map.jumpTo({bearing: 0, center: [camLng, camLat], pitch, zoom});

    setProjectedPins(
      safeStops.map((s) => {
        const pt = map.project(s.coordinates);
        return {x: pt.x, y: pt.y};
      }),
    );

    if (handle !== null) {
      map.once('idle', () => continueRender(handle));
    }
    map.triggerRepaint();
  }, [currentDistKm, mapReady, overviewCenter, overviewT, route, routeLengthKm, safeStops]);

  return (
    <>
      <AbsoluteFill style={{background: '#071828', fontFamily: font}}>
        {/* Real High-Res MapLibre GL Map */}
        <div ref={containerRef} style={{inset: 0, position: 'absolute'}} />
      
        {/* Crisp Projected Bengali Elbow Callouts Glued to Exact Real Coordinates */}
        <div style={{inset: 0, overflow: 'hidden', pointerEvents: 'none', position: 'absolute'}}>
          <svg height={1080} style={{inset: 0, position: 'absolute'}} viewBox="0 0 1920 1080" width={1920}>
            {safeStops.map((s, idx) => {
              const pt = projectedPins[idx];
              if (!pt || pt.x < 50 || pt.x > 1870 || pt.y < 130 || pt.y > 830) return null;
              const isCurrent = !isFinaleOverview && idx === activeIdx;
              const reached = currentDistKm >= stopDistancesKm[idx] - 25;
              const showCallout = isCurrent || (isFinaleOverview && overviewT > 0.35) || reached;
              const goRight = idx % 2 === 0;
              const dx = goRight ? 110 : -110;
              const dy = idx % 2 === 0 ? -70 : -52;
              const endX = Math.min(1680, Math.max(240, pt.x + dx));
              const endY = Math.min(760, Math.max(175, pt.y + dy));
              const kneeX = pt.x + (endX - pt.x) * 0.45;
              const pulse = isCurrent ? 1 + Math.sin(frame / 9) * 0.18 : 1;

              // Line draws first (0..0.6), then card reveals (0.45..1)
              const calloutP = interpolate(frame, [stopReachFrames[idx], stopReachFrames[idx] + 22], [0, 1], {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const lineP = Math.min(1, calloutP / 0.6);
              const seg1Len = Math.hypot(kneeX - pt.x, endY - pt.y);
              const seg2Len = Math.hypot(endX - kneeX, 0);
              const totalLen = Math.max(1, seg1Len + seg2Len);
              const drawnLen = totalLen * lineP;
      
              return (
                <g key={`line-${s.pinLabel}`} opacity={isCurrent || isFinaleOverview ? 1 : reached ? 0.72 : 0.25}>
                  {isCurrent ? (
                    <circle cx={pt.x} cy={pt.y} fill={s.accent} opacity={0.28} r={22 * pulse} />
                  ) : null}
                  <circle cx={pt.x} cy={pt.y} fill={s.accent} r={(isCurrent ? 9 : 6.5) * Math.min(1, calloutP * 2.5 + 0.35)} stroke="#FFFFFF" strokeWidth={3} />
                  {showCallout && lineP > 0.01 ? (
                    <polyline
                      fill="none"
                      points={`${pt.x},${pt.y} ${kneeX},${endY} ${endX},${endY}`}
                      stroke={s.accent}
                      strokeDasharray={`${drawnLen} ${totalLen + 10}`}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={isCurrent ? 3.5 : 2.4}
                      style={{filter: isCurrent ? `drop-shadow(0 0 8px ${s.accent})` : undefined}}
                    />
                  ) : null}
                </g>
              );
            })}
          </svg>
      
          {safeStops.map((s, idx) => {
            const pt = projectedPins[idx];
            if (!pt || pt.x < 50 || pt.x > 1870 || pt.y < 130 || pt.y > 830) return null;
            const isCurrent = !isFinaleOverview && idx === activeIdx;
            const reached = currentDistKm >= stopDistancesKm[idx] - 25;
            if (!isCurrent && !reached && !isFinaleOverview) return null;
      
            const goRight = idx % 2 === 0;
            const dx = goRight ? 110 : -110;
            const dy = idx % 2 === 0 ? -70 : -52;
            const endX = Math.min(1680, Math.max(240, pt.x + dx));
            const endY = Math.min(760, Math.max(175, pt.y + dy));

            const calloutP = interpolate(frame, [stopReachFrames[idx], stopReachFrames[idx] + 22], [0, 1], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const cardRevealP = Math.min(1, Math.max(0, (calloutP - 0.45) / 0.55));
            if (cardRevealP <= 0.01) return null;
      
            return (
              <div
                key={s.pinLabel}
                style={{
                  backdropFilter: 'blur(10px)',
                  background: isCurrent ? 'rgba(7, 22, 40, 0.94)' : 'rgba(7, 22, 40, 0.84)',
                  border: `2px solid ${isCurrent ? s.accent : `${s.accent}99`}`,
                  borderRadius: 14,
                  boxShadow: isCurrent ? `0 0 26px ${s.accent}77, 0 10px 24px rgba(0,0,0,0.5)` : '0 6px 14px rgba(0,0,0,0.38)',
                  color: '#FFFFFF',
                  ...(goRight ? {left: endX + 8} : {right: 1920 - (endX - 8)}),
                  opacity: cardRevealP * (isCurrent || isFinaleOverview ? 1 : 0.82),
                  padding: isCurrent ? '8px 18px' : '5px 14px',
                  position: 'absolute',
                  top: endY,
                  transform: `translateY(-50%) translateX(${(1 - cardRevealP) * (goRight ? -12 : 12)}px) scale(${0.92 + cardRevealP * 0.08})`,
                  whiteSpace: 'nowrap',
                  zIndex: isCurrent ? 6 : 2,
                }}
              >
                <div style={{alignItems: 'center', display: 'flex', fontSize: isCurrent ? 25 : 20, gap: 8}}>
                  <span style={{background: s.accent, borderRadius: '50%', height: 9, width: 9}} />
                  <span>{isCurrent ? s.bnTitle : s.pinLabel}</span>
                </div>
                {isCurrent && s.calloutSub ? (
                  <div style={{color: '#FDE68A', fontSize: 18, marginTop: 2, paddingLeft: 17}}>{s.calloutSub}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      
        {/* Subtle Top & Bottom Cinema Scrims for Crisp Bengali HUD Legibility */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 15, 28, 0.68) 0%, rgba(5, 15, 28, 0) 18%, rgba(5, 15, 28, 0) 70%, rgba(5, 15, 28, 0.84) 100%)',
            pointerEvents: 'none',
          }}
        />
      
        <TitleBadge fontFamily={font} frame={frame} hideAfterFrames={105} kicker={kicker} title={title} />
      
        {/* Top-Right Live Distance Telemetry Pill */}
        <GlassCard
          accent={activeStop.accent}
          borderRadius={22}
          focused
          padding="16px 28px"
          style={{
            border: `1.5px solid ${activeStop.accent}99`,
            position: 'absolute',
            right: 48,
            textAlign: 'right',
            top: 38,
          }}
        >
          <div style={{color: '#A7CBEB', fontSize: 19}}>
            {isFinaleOverview ? 'সম্পূর্ণ যাত্রাপথ' : 'অতিক্রান্ত দূরত্ব'}
          </div>
          <div style={{color: '#FFFFFF', fontSize: 38, lineHeight: 1.2, marginTop: 4}}>
            {toBanglaNum(coveredKm)} <span style={{color: '#F6C94E', fontSize: 24}}>কিমি</span>
          </div>
        </GlassCard>
      
        {/* Sleek Animated Broadcast Documentary Lower-Third (replaces boxy bottom card) */}
        <div style={{bottom: 0, left: 0, maxWidth: 1640, position: 'absolute', right: 120}}>
          <DocumentaryLowerThird
            accent={isFinaleOverview ? '#F6C94E' : activeStop.accent}
            bottom={96}
            eyebrow={
              isFinaleOverview
                ? 'সম্পূর্ণ মানচিত্র · গঙ্গোত্রী থেকে বঙ্গোপসাগর'
                : `স্থান ${toBanglaNum(activeIdx + 1)} · ${activeStop.bnTitle}`
            }
            eyebrowColor={isFinaleOverview ? '#FDE68A' : '#BAE6FD'}
            fontFamily={font}
            frame={frame}
            left={72}
            startFrame={Math.max(0, Math.round(stopEnterFrame))}
            title={
              isFinaleOverview
                ? 'হিমালয়ের গঙ্গোত্রী হিমবাহ থেকে প্রায় ২,৫২৫ কিমি পথ পেরিয়ে গঙ্গা বঙ্গোপসাগরে মিশেছে।'
                : activeStop.note
            }
            titleSize={36}
          />
        </div>
      
        <StepProgressBar
          activeIndex={activeIdx}
          fontFamily={font}
          frame={frame}
          steps={safeStops.map((s) => s.bnTitle)}
        />
        <CinemaGrade vignette={0.22} />
      </AbsoluteFill>
    </>
  );
};
