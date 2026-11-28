"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, type ReactNode } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap } from "three";
import type { SceneProps } from "../types";

export const LIME = "#BBE253";
export const IVORY = "#F7F6F2";
export const STONE = "#D9D3C7";

/** Procedural stone grain (no external texture download). */
function makeStoneCanvas(size = 256, seed = 7) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const base = 200 + rnd() * 40;
    const speck = rnd() > 0.985 ? -70 * rnd() : 0;
    const v = Math.max(0, Math.min(255, base + speck));
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v - 3;
    img.data[i * 4 + 2] = v - 9;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // soft veins
  ctx.globalAlpha = 0.08;
  ctx.strokeStyle = "#5b554b";
  for (let i = 0; i < 14; i++) {
    ctx.lineWidth = 1 + rnd() * 2;
    ctx.beginPath();
    ctx.moveTo(rnd() * size, 0);
    ctx.bezierCurveTo(rnd() * size, size * 0.3, rnd() * size, size * 0.7, rnd() * size, size);
    ctx.stroke();
  }
  return c;
}

export function useStoneTextures(repeat = 2) {
  const textures = useMemo(() => {
    const canvas = makeStoneCanvas(512);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    const bump = new CanvasTexture(canvas);
    for (const t of [map, bump]) {
      t.wrapS = t.wrapT = RepeatWrapping;
      t.repeat.set(repeat, repeat);
    }
    return { map, bump };
  }, [repeat]);
  useEffect(() => () => { textures.map.dispose(); textures.bump.dispose(); }, [textures]);
  return textures;
}

export function StoneMaterial({ tint = STONE, repeat = 2 }: { tint?: string; repeat?: number }) {
  const { map, bump } = useStoneTextures(repeat);
  return <meshStandardMaterial color={tint} map={map} bumpMap={bump} bumpScale={0.025} roughness={0.68} metalness={0} />;
}

/** Soft studio light rig built from lightformers — no HDRI download. */
export function StudioEnvironment({ limeAccent = true }: { limeAccent?: boolean }) {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#171c1b"]} />
      <Lightformer form="rect" intensity={4} color="#fff5e6" position={[-3, 5, 3]} rotation={[Math.PI / 3, 0, -0.4]} scale={[5, 3, 1]} />
      <Lightformer form="rect" intensity={3} color="#e8efff" position={[5, 1, 2]} rotation-y={-Math.PI / 2.4} scale={[1, 5, 1]} />
      <Lightformer form="rect" intensity={2} color="#ffffff" position={[-4, 1, -3]} rotation-y={Math.PI / 2.4} scale={[2, 5, 1]} />
      <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[0, 2, 5]} scale={[0.4, 4, 1]} />
      {limeAccent ? <Lightformer form="rect" intensity={0.5} color={LIME} position={[-3, -1, 4]} scale={[3, 1, 1]} /> : null}
    </Environment>
  );
}

interface CanvasProps extends Pick<SceneProps, "active" | "onReady" | "onLost" | "dpr"> {
  camera: { position: [number, number, number]; fov: number };
  children: ReactNode;
}

/** Shared Canvas: paused when inactive, alpha, capped DPR, context-loss → fallback. */
export function SceneCanvas({ active, onReady, onLost, dpr, camera, children }: CanvasProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={dpr}
      camera={camera}
      shadows={{ type: PCFShadowMap }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: ACESFilmicToneMapping }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05;
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onLost();
          },
          { once: true },
        );
        requestAnimationFrame(() => onReady());
      }}
    >
      {children}
    </Canvas>
  );
}

/** 0 → 1 progress of an element through the viewport (read inside useFrame). */
export function scrollProgressOf(el: HTMLElement | null) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
}
