import React, { useEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type ThreeCharacterProps = {
  /** Path inside public/, e.g. "characters/new-presenter.glb" */
  src: string;
  width: number;
  height: number;
  /** "bust" frames head & shoulders; "full" frames full body */
  framing?: "bust" | "full";
  /** Optional animation clip name (defaults to first embedded clip) */
  clipName?: string;
  /** Enable procedural talking (jaw + head nod + presenter hand gestures + breathing) */
  talking?: boolean;
  /** Gentle alive sway amplitude in radians */
  swayAmount?: number;
  style?: React.CSSProperties;
};

type BoneEntry = {
  bone: THREE.Object3D;
  rest: THREE.Euler;
};

export const ThreeCharacter: React.FC<ThreeCharacterProps> = ({
  src,
  width,
  height,
  framing = "bust",
  clipName,
  talking = true,
  swayAmount = 0.06,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [handle] = useState(() => delayRender(`Loading 3D character: ${src}`));

  const stateRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    mixer: THREE.AnimationMixer | null;
    root: THREE.Object3D | null;
    clipDuration: number;
    bones: Record<string, BoneEntry>;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.05, 100);

    // 3-Point Studio Lighting
    const hemi = new THREE.HemisphereLight(0xeef6ff, 0x1e3a5f, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6e5, 2.25);
    keyLight.position.set(1.8, 2.6, 2.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.4);
    rimLight.position.set(-2.2, 2.0, -2.0);
    scene.add(rimLight);

    const loader = new GLTFLoader();
    let cancelled = false;

    loader.load(
      staticFile(src),
      (gltf) => {
        if (cancelled) return;
        const model = gltf.scene;
        scene.add(model);

        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= box.min.y;

        const h = Math.max(0.5, size.y);
        if (framing === "bust") {
          const targetY = h * 0.8;
          camera.position.set(0, targetY + h * 0.01, h * 0.78);
          camera.lookAt(0, targetY, 0);
        } else {
          const targetY = h * 0.52;
          camera.position.set(0, targetY + h * 0.04, h * 2.05);
          camera.lookAt(0, targetY, 0);
        }

        let mixer: THREE.AnimationMixer | null = null;
        let clipDuration = 0;
        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          const clip =
            (clipName ? gltf.animations.find((a) => a.name === clipName) : undefined) ??
            gltf.animations[0];
          const action = mixer.clipAction(clip);
          action.play();
          clipDuration = clip.duration;
          mixer.setTime(0);
        }

        // Capture rest rotations of key talking & gesturing bones
        const targetNames = [
          "jaw",
          "head",
          "neck01",
          "spine02",
          "upperarm01.L",
          "upperarm01.R",
          "lowerarm01.L",
          "lowerarm01.R",
          "wrist.L",
          "wrist.R",
        ];
        const bones: Record<string, BoneEntry> = {};
        model.traverse((obj) => {
          if (targetNames.includes(obj.name)) {
            bones[obj.name] = { bone: obj, rest: obj.rotation.clone() };
          }
        });

        stateRef.current = { renderer, scene, camera, mixer, root: model, clipDuration, bones };
        renderer.render(scene, camera);
        continueRender(handle);
      },
      undefined,
      (err) => {
        console.error("Failed to load GLB:", err);
        continueRender(handle);
      }
    );

    return () => {
      cancelled = true;
      renderer.dispose();
      stateRef.current = null;
    };
  }, [src, width, height, framing, clipName, handle]);

  // Deterministic per-frame talking & gesturing animation
  useEffect(() => {
    const st = stateRef.current;
    if (!st) return;
    const t = frame / fps;

    if (st.mixer) {
      const animT = st.clipDuration > 0 ? t % st.clipDuration : t;
      st.mixer.setTime(animT);
    }

    const { bones } = st;
    const setDelta = (name: string, dx: number, dy: number, dz: number) => {
      const entry = bones[name];
      if (!entry) return;
      entry.bone.rotation.set(entry.rest.x + dx, entry.rest.y + dy, entry.rest.z + dz);
    };

    // Speech cadence envelope (natural brief pauses between phrases)
    const phraseGate = Math.sin(t * 1.45) > -0.65 ? 1 : 0.08;
    const syllable =
      talking
        ? Math.max(
            0,
            Math.sin(t * 11.2) * 0.5 + Math.sin(t * 17.8) * 0.35 + Math.sin(t * 6.7) * 0.25
          ) * phraseGate
        : 0;

    // 1. Jaw talking movement
    setDelta("jaw", syllable * 0.24, 0, 0);

    // 2. Expressive head & neck nod / tilt
    setDelta(
      "head",
      talking ? Math.sin(t * 2.6) * 0.065 + syllable * 0.04 : Math.sin(t * 1.2) * 0.02,
      talking ? Math.sin(t * 1.35) * 0.11 : Math.sin(t * 0.8) * 0.04,
      talking ? Math.sin(t * 1.9) * 0.045 : 0
    );
    setDelta("neck01", Math.sin(t * 1.8) * 0.025, Math.sin(t * 0.9) * 0.04, 0);

    // 3. Chest breathing
    setDelta("spine02", Math.sin(t * 2.2) * 0.02, 0, 0);

    // 4. Bring arms down from A-pose into natural presenter gesturing stance
    const gestureL = talking ? Math.sin(t * 2.4) * 0.12 * phraseGate : 0;
    const gestureR = talking ? Math.cos(t * 2.1 + 0.7) * 0.14 * phraseGate : 0;
    setDelta("upperarm01.L", 0.22 + gestureL * 0.4, 0.12, -0.58);
    setDelta("upperarm01.R", 0.22 + gestureR * 0.4, -0.12, 0.58);
    setDelta("lowerarm01.L", 0.55 + gestureL, 0.18, 0.12);
    setDelta("lowerarm01.R", 0.58 + gestureR, -0.18, -0.12);
    setDelta("wrist.L", gestureL * 0.6, 0, 0.1);
    setDelta("wrist.R", gestureR * 0.6, 0, -0.1);

    if (st.root) {
      st.root.rotation.y = Math.sin(t * 0.9) * swayAmount;
      st.root.position.y = Math.sin(t * 2.2) * 0.006;
    }

    st.renderer.render(st.scene, st.camera);
  }, [frame, fps, talking, swayAmount]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", display: "block", ...style }}
    />
  );
};
