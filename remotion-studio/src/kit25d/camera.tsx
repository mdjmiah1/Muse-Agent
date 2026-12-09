import React, {createContext, useContext} from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {EASE} from './easing';

/**
 * 2.5D camera model.
 *
 * World units: on the focal plane (z = 0) at zoom 1 and dolly 0, one world
 * unit equals one screen pixel and world (0, 0) is the frame centre.
 * Positive z is farther away (moves less, looks smaller); negative z is
 * foreground (moves more, looks bigger).
 */
export const FOCAL = 1000;

export type CameraState = {
  /** Look-at point on the focal plane. */
  x: number;
  y: number;
  /** Lens zoom: scales every layer equally (no parallax). */
  zoom: number;
  /** Physical push toward the scene: near layers grow faster than far ones (parallax depth). */
  dolly: number;
  /** Camera roll in degrees. Keep within ±3. */
  roll: number;
  /** Depth that stays sharp when layers use `blur`. */
  focusZ: number;
};

export const DEFAULT_CAMERA: CameraState = {x: 0, y: 0, zoom: 1, dolly: 0, roll: 0, focusZ: 0};

export type CameraKey = {frame: number; cam: Partial<CameraState>; ease?: (t: number) => number};

/**
 * Interpolates camera keyframes. Each key inherits unspecified fields from the
 * previous key, so repeating a key with `{}` creates a hold.
 */
export const cameraAt = (frame: number, keys: CameraKey[]): CameraState => {
  if (keys.length === 0) return DEFAULT_CAMERA;
  const sorted = [...keys].sort((a, b) => a.frame - b.frame);
  const states: CameraState[] = [];
  sorted.forEach((key, i) => states.push({...(i === 0 ? DEFAULT_CAMERA : states[i - 1]), ...key.cam}));
  if (frame <= sorted[0].frame) return states[0];
  for (let i = 1; i < sorted.length; i++) {
    if (frame <= sorted[i].frame) {
      const t = interpolate(frame, [sorted[i - 1].frame, sorted[i].frame], [0, 1], {
        easing: sorted[i].ease ?? EASE.camera,
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const a = states[i - 1];
      const b = states[i];
      const lerp = (p: number, q: number) => p + (q - p) * t;
      return {
        x: lerp(a.x, b.x),
        y: lerp(a.y, b.y),
        // Geometric interpolation makes zoom feel perceptually linear.
        zoom: a.zoom * Math.pow(b.zoom / a.zoom, t),
        dolly: lerp(a.dolly, b.dolly),
        roll: lerp(a.roll, b.roll),
        focusZ: lerp(a.focusZ, b.focusZ),
      };
    }
  }
  return states[states.length - 1];
};

/** Distance from camera to a plane; layers closer than this are culled. */
const NEAR = 60;

export const planeDistance = (z: number, cam: CameraState) => FOCAL + z - cam.dolly;

/** Screen scale of a plane at depth z (includes lens zoom). */
export const depthScale = (z: number, cam: CameraState) => (FOCAL / Math.max(NEAR, planeDistance(z, cam))) * cam.zoom;

export type WorldPoint = {x: number; y: number; z?: number};

/** Projects a world point to screen pixels. Matches the transform used by <Layer>. */
export const project = (p: WorldPoint, cam: CameraState, width: number, height: number) => {
  const k = depthScale(p.z ?? 0, cam);
  const dx = (p.x - cam.x) * k;
  const dy = (p.y - cam.y) * k;
  const r = (cam.roll * Math.PI) / 180;
  return {
    x: width / 2 + dx * Math.cos(r) - dy * Math.sin(r),
    y: height / 2 + dx * Math.sin(r) + dy * Math.cos(r),
    scale: k,
    visible: planeDistance(p.z ?? 0, cam) > NEAR,
  };
};

type StageContext = {cam: CameraState; width: number; height: number};
const Ctx = createContext<StageContext | null>(null);

export const useStage = (): StageContext => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('kit25d: this component must be rendered inside <Stage>.');
  return ctx;
};

/** Root of a 2.5D scene. Children are <Layer>, <ScreenLayer> and <Callout>. */
export const Stage: React.FC<{camera: CameraState; background?: string; children: React.ReactNode}> = ({camera, background, children}) => {
  const {width, height} = useVideoConfig();
  return (
    <div style={{background, height, left: 0, overflow: 'hidden', position: 'absolute', top: 0, width}}>
      <Ctx.Provider value={{cam: camera, height, width}}>{children}</Ctx.Provider>
    </div>
  );
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type LayerProps = {
  /** Depth. Background 800–2000, subject 0, foreground −150 to −400. */
  z: number;
  children: React.ReactNode;
  /** Depth-of-field blur relative to camera.focusZ (max 8 px). */
  blur?: boolean;
  /** Atmospheric perspective for far layers (less saturation, lighter). Default true. */
  haze?: boolean;
  /** Fade out as the camera dollies through this layer. Default true. */
  fadeNear?: boolean;
  opacity?: number;
};

/**
 * A depth plane. Children are positioned in world units with absolute
 * left/top relative to world origin (use <At>).
 */
export const Layer: React.FC<LayerProps> = ({z, children, blur = false, haze = true, fadeNear = true, opacity = 1}) => {
  const {cam, width, height} = useStage();
  const distance = planeDistance(z, cam);
  if (distance <= NEAR) return null;
  const k = depthScale(z, cam);
  const blurPx = blur ? Math.min(8, Math.abs(z - cam.focusZ) * 0.006) : 0;
  const hazeT = haze ? clamp01(z / 1800) : 0;
  const nearFade = fadeNear ? interpolate(distance, [NEAR + 60, 420], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const filters = [
    blurPx > 0.2 ? `blur(${blurPx.toFixed(2)}px)` : '',
    hazeT > 0 ? `saturate(${(1 - 0.45 * hazeT).toFixed(3)}) brightness(${(1 + 0.1 * hazeT).toFixed(3)})` : '',
  ].filter(Boolean).join(' ');
  return (
    <div style={{filter: filters || undefined, height, left: 0, opacity: opacity * nearFade, pointerEvents: 'none', position: 'absolute', top: 0, width}}>
      <div
        style={{
          height: 0,
          left: 0,
          position: 'absolute',
          top: 0,
          transform: `translate(${width / 2}px, ${height / 2}px) rotate(${cam.roll}deg) scale(${k}) translate(${-cam.x}px, ${-cam.y}px)`,
          transformOrigin: '0 0',
          width: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Screen-space overlay (titles, captions, UI). Not affected by the camera. */
export const ScreenLayer: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => {
  const {width, height} = useStage();
  return <div style={{height, left: 0, opacity, position: 'absolute', top: 0, width}}>{children}</div>;
};

/** Places children at a world point inside a <Layer>. */
export const At: React.FC<{
  x: number;
  y: number;
  anchor?: 'center' | 'bottom' | 'top-left';
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({x, y, anchor = 'center', style, children}) => (
  <div
    style={{
      left: x,
      position: 'absolute',
      top: y,
      transform: anchor === 'center' ? 'translate(-50%, -50%)' : anchor === 'bottom' ? 'translate(-50%, -100%)' : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);
