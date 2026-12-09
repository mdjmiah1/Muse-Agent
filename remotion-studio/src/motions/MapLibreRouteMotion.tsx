import React, {useEffect, useMemo, useRef, useState} from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import * as turf from '@turf/turf';
import {AbsoluteFill, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';

export type MapCoordinate = [number, number];
export type MapRouteStop = {coordinates: MapCoordinate; label: string};

export type MapLibreRouteMotionProps = {
  start: MapRouteStop;
  end: MapRouteStop;
  /** Optional intermediate points for a specific route corridor. */
  routeCoordinates?: MapCoordinate[];
  /** Optional named stops to show along the route. */
  routeStops?: MapRouteStop[];
  styleUrl?: string;
  animationDurationInFrames?: number;
};

/** Render a deterministic, frame-driven great-circle route on a MapLibre basemap. */
export const MapLibreRouteMotion: React.FC<MapLibreRouteMotionProps> = ({
  start,
  end,
  routeCoordinates,
  routeStops,
  styleUrl = 'https://demotiles.maplibre.org/style.json',
  animationDurationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const initialReleased = useRef(false);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState('');
  const [initialHandle] = useState(() => delayRender('Loading MapLibre basemap'));
  const route = useMemo(() => {
    if (routeCoordinates && routeCoordinates.length >= 2) return turf.lineString(routeCoordinates);
    const feature = turf.greatCircle(start.coordinates, end.coordinates, {npoints: 100});
    if (feature.geometry.type === 'LineString') return turf.lineString(feature.geometry.coordinates);
    const longestSegment = feature.geometry.coordinates.reduce((longest, segment) => segment.length > longest.length ? segment : longest);
    return turf.lineString(longestSegment);
  }, [end.coordinates, routeCoordinates, start.coordinates]);
  const routeLengthKm = turf.length(route);
  const stops = useMemo(() => turf.featureCollection((routeStops ?? [start, end]).map((stop, index, all) =>
    turf.point(stop.coordinates, {name: stop.label, role: index === 0 ? 'start' : index === all.length - 1 ? 'end' : 'waypoint'}),
  )), [end, routeStops, start]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    maplibregl.setWorkerUrl(staticFile('maps/maplibre-gl-worker.mjs'));
    const map = new maplibregl.Map({
      container,
      style: styleUrl,
      center: start.coordinates,
      zoom: 3.8,
      interactive: false,
      attributionControl: false,
      fadeDuration: 0,
      canvasContextAttributes: {preserveDrawingBuffer: true},
    });
    mapRef.current = map;
    const releaseInitial = () => {
      if (initialReleased.current) return;
      initialReleased.current = true;
      continueRender(initialHandle);
    };
    map.on('error', (event) => {
      if (!mapReady && !initialReleased.current) {
        setMapError(event.error?.message || 'Map style or tiles could not be loaded. Check the internet connection.');
        releaseInitial();
      }
    });
    map.once('load', () => {
      map.addSource('lesson-route', {type: 'geojson', data: route});
      map.addLayer({
        id: 'lesson-route-shadow',
        type: 'line',
        source: 'lesson-route',
        paint: {'line-color': '#063B59', 'line-width': 11, 'line-opacity': 0.42},
        layout: {'line-cap': 'round', 'line-join': 'round'},
      });
      map.addLayer({
        id: 'lesson-route-line',
        type: 'line',
        source: 'lesson-route',
        paint: {'line-color': '#00A6D6', 'line-width': 5, 'line-opacity': 0.96},
        layout: {'line-cap': 'round', 'line-join': 'round'},
      });
      map.addSource('lesson-stops', {type: 'geojson', data: stops});
      map.addLayer({
        id: 'lesson-stop-circles',
        type: 'circle',
        source: 'lesson-stops',
        paint: {
          'circle-radius': 8,
          'circle-color': ['match', ['get', 'role'], 'start', '#0B9E9A', '#F5A623'],
          'circle-stroke-width': 3,
          'circle-stroke-color': '#FFFFFF',
        },
      });
      map.addLayer({
        id: 'lesson-stop-labels',
        type: 'symbol',
        source: 'lesson-stops',
        layout: {'text-field': ['get', 'name'], 'text-size': 13, 'text-offset': [0, 1.3], 'text-anchor': 'top', 'text-font': ['Open Sans Semibold']},
        paint: {'text-color': '#0B2B3B', 'text-halo-color': '#FFFFFF', 'text-halo-width': 2},
      });
      map.addSource('lesson-traveler', {type: 'geojson', data: turf.point(start.coordinates)});
      map.addLayer({
        id: 'lesson-traveler-dot',
        type: 'circle',
        source: 'lesson-traveler',
        paint: {'circle-radius': 7, 'circle-color': '#FFFFFF', 'circle-stroke-color': '#007DA6', 'circle-stroke-width': 4},
      });
      setMapReady(true);
      map.once('idle', releaseInitial);
      map.triggerRepaint();
    });
  }, [initialHandle, route, start.coordinates, stops, styleUrl]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const handle = delayRender('Rendering MapLibre route frame');
    const progress = interpolate(frame, [0, animationDurationInFrames * 0.18, animationDurationInFrames * 0.82, animationDurationInFrames - 1], [0, 0, 1, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const currentDistance = Math.max(0.001, routeLengthKm * progress);
    const visibleRoute = turf.lineSliceAlong(route, 0, currentDistance);
    const currentPoint = turf.along(route, currentDistance).geometry.coordinates as MapCoordinate;
    const zoom = interpolate(frame, [0, animationDurationInFrames * 0.2, animationDurationInFrames * 0.35], [3.8, 4.7, 5.4], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    (map.getSource('lesson-route') as maplibregl.GeoJSONSource | undefined)?.setData(visibleRoute);
    (map.getSource('lesson-traveler') as maplibregl.GeoJSONSource | undefined)?.setData(turf.point(currentPoint));
    map.jumpTo({center: currentPoint, zoom});
    map.once('idle', () => continueRender(handle));
    map.triggerRepaint();
  }, [animationDurationInFrames, frame, mapReady, route, routeLengthKm]);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg, #102B43, #1C6576)'}}>
      <div ref={containerRef} style={{inset: 0, position: 'absolute'}} />
      {mapError ? (
        <div style={{background: 'rgba(9, 28, 43, 0.88)', border: '1px solid #5D8293', borderRadius: 16, color: '#FFFFFF', fontFamily: 'Arial, sans-serif', left: '50%', padding: '16px 24px', position: 'absolute', top: '50%', transform: 'translate(-50%, -50%)'}}>
          Map preview needs an internet connection.
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
