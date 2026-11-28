"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, SRGBColorSpace, type Group } from "three";
import { LIME, SceneCanvas, StoneMaterial, StudioEnvironment } from "./shared";
import type { SceneProps } from "../types";

/** Demo website drawn on a 2D canvas and used as the laptop screen texture. */
function drawScreen(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#1a1d20");
  g.addColorStop(1, "#0c1014");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // nav
  ctx.fillStyle = "#f7f6f2";
  ctx.font = "700 22px 'Manrope Variable', Arial, sans-serif";
  ctx.fillText("PROJET DÉMO", 56, 60);
  ctx.fillStyle = "rgba(247,246,242,.55)";
  ["Concept", "Identité", "Site", "Contact"].forEach((s, i) => ctx.fillText(s, w - 520 + i * 120, 60));
  // hero image block (arches)
  const ix = w * 0.5;
  const iy = 110;
  const iw = w * 0.44;
  const ih = h * 0.62;
  const sky = ctx.createLinearGradient(0, iy, 0, iy + ih);
  sky.addColorStop(0, "#3d362e");
  sky.addColorStop(1, "#c6b291");
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.roundRect(ix, iy, iw, ih, 18);
  ctx.fill();
  ctx.fillStyle = "#ece6da";
  ctx.fillRect(ix + iw * 0.12, iy + ih * 0.32, iw * 0.76, ih * 0.5);
  ctx.fillStyle = "#e2a85e";
  const ax = ix + iw / 2;
  ctx.beginPath();
  ctx.moveTo(ax - 50, iy + ih * 0.82);
  ctx.lineTo(ax - 50, iy + ih * 0.5);
  ctx.arc(ax, iy + ih * 0.5, 50, Math.PI, 0);
  ctx.lineTo(ax + 50, iy + ih * 0.82);
  ctx.fill();
  ctx.fillStyle = "#1f3a40";
  ctx.fillRect(ix, iy + ih * 0.82, iw, ih * 0.18);
  // headline
  ctx.fillStyle = "#f7f6f2";
  ctx.font = "600 86px 'Playfair Display Variable', Georgia, serif";
  ctx.fillText("Projet", 56, 250);
  ctx.fillText("démo", 56, 340);
  ctx.fillStyle = "rgba(247,246,242,.7)";
  ctx.font = "500 24px 'Manrope Variable', Arial, sans-serif";
  ctx.fillText("Étude de cas de démonstration", 56, 400);
  ctx.fillText("non réalisée pour un client.", 56, 432);
  ctx.fillStyle = LIME;
  ctx.beginPath();
  ctx.roundRect(56, 470, 220, 56, 28);
  ctx.fill();
  ctx.fillStyle = "#0c1014";
  ctx.font = "700 22px 'Manrope Variable', Arial, sans-serif";
  ctx.fillText("Voir le projet →", 80, 506);
}

function Laptop() {
  const group = useRef<Group>(null);
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1280;
    c.height = 800;
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 4;
    const ctx = c.getContext("2d");
    if (ctx) drawScreen(ctx, c.width, c.height);
    return tex;
  }, []);

  // Redraw once the web fonts are ready so the screen uses the brand typefaces.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (cancelled) return;
      const c = texture.image as HTMLCanvasElement;
      const ctx = c.getContext("2d");
      if (ctx) {
        drawScreen(ctx, c.width, c.height);
        texture.needsUpdate = true;
      }
    });
    return () => {
      cancelled = true;
      texture.dispose();
    };
  }, [texture]);

  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = -0.42 + Math.sin(clock.getElapsedTime() * 0.25) * 0.07;
  });

  return (
    <group ref={group} position={[0.1, -0.72, 0.2]} scale={0.88}>
      {/* base */}
      <RoundedBox args={[3.4, 0.12, 2.3]} radius={0.05} smoothness={3}>
        <meshStandardMaterial color="#bfc3c7" metalness={0.75} roughness={0.32} />
      </RoundedBox>
      <mesh position={[0, 0.062, -0.18]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[3.0, 1.3]} />
        <meshStandardMaterial color="#25292d" roughness={0.7} />
      </mesh>
      {Array.from({ length: 5 }, (_, row) => Array.from({ length: 12 }, (_, col) => (
        <RoundedBox key={`${row}-${col}`} args={[0.205, 0.018, 0.17]} radius={0.02} smoothness={2} position={[(col - 5.5) * 0.24, 0.08, -0.68 + row * 0.24]}>
          <meshStandardMaterial color="#15191c" roughness={0.46} metalness={0.15} />
        </RoundedBox>
      )))}
      <mesh position={[0, 0.062, 0.72]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.1, 0.6]} />
        <meshStandardMaterial color="#aeb2b6" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* lid, hinged on the back edge */}
      <group position={[0, 0.06, -1.13]} rotation-x={-0.28}>
        <RoundedBox args={[3.4, 2.2, 0.08]} radius={0.04} smoothness={3} position={[0, 1.1, 0]}>
          <meshStandardMaterial color="#1c1f22" metalness={0.6} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 1.1, 0.042]}>
          <planeGeometry args={[3.22, 2.0]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function CaseScene(props: SceneProps) {
  return (
    <SceneCanvas {...props} camera={{ position: [5.4, 3.6, 7.8], fov: 32 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 6, 4]} intensity={2.1} color="#fff4e2" />
      <directionalLight position={[-4, 2, -2]} intensity={0.8} />
      <StudioEnvironment limeAccent={false} />
      {/* stone plinth + blocks */}
      <mesh position={[0, -1.12, 0]}>
        <boxGeometry args={[5.0, 0.7, 3.0]} />
        <StoneMaterial tint="#d6cfc2" repeat={3} />
      </mesh>
      <mesh position={[-2.3, -0.2, -1.2]}>
        <boxGeometry args={[1.5, 2.6, 1.5]} />
        <StoneMaterial tint="#bfb7a8" />
      </mesh>
      <mesh position={[2.0, -0.55, -1.0]}>
        <boxGeometry args={[1.1, 0.45, 1.1]} />
        <StoneMaterial tint="#c9c1b3" />
      </mesh>
      <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.04} position={[2.0, -0.55, 0.95]} rotation-y={0.5}>
        <meshPhysicalMaterial color={LIME} emissive={LIME} emissiveIntensity={0.2} roughness={0.3} clearcoat={1} />
      </RoundedBox>
      <Laptop />
      <ContactShadows position={[0, -0.765, 0]} opacity={0.5} scale={6} blur={2.2} far={3} resolution={512} />
    </SceneCanvas>
  );
}
