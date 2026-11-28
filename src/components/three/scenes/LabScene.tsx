"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import { MathUtils, type Group } from "three";
import { LIME, SceneCanvas, StoneMaterial, StudioEnvironment } from "./shared";
import type { SceneControls, SceneProps } from "../types";

const plates = [
  { tone: "glass", y: -0.55 },
  { tone: "lime", y: 0.05 },
  { tone: "glass", y: 0.65 },
] as const;

function Plates({ controls }: { controls?: SceneControls }) {
  const group = useRef<Group>(null);
  const refs = useRef<(Group | null)[]>([]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const spread = controls?.spread ?? 0;
    if (group.current) {
      const target = 0.62 + (controls?.turn ?? 0) + Math.sin(t * 0.2) * 0.12;
      group.current.rotation.y = MathUtils.damp(group.current.rotation.y, target, 2.5, delta);
    }
    refs.current.forEach((g, i) => {
      if (!g) return;
      const breathe = Math.sin(t * 0.8 + i * 0.9) * 0.05;
      const targetY = plates[i].y * (1 + spread * 0.9) + breathe;
      g.position.y = MathUtils.damp(g.position.y, targetY, 3, delta);
      g.rotation.y = (i - 1) * (0.08 + spread * 0.18);
    });
  });

  return (
    <group ref={group} position={[0, 0.15, 0]}>
      {plates.map((p, i) => (
        <group key={i} ref={(el) => void (refs.current[i] = el)} position={[0, p.y, 0]}>
          <RoundedBox args={[2.5, 0.13, 2.5]} radius={0.04} smoothness={3}>
            {p.tone === "lime" ? (
              <meshPhysicalMaterial
                color={LIME}
                emissive={LIME}
                emissiveIntensity={0.03}
                transmission={0.55}
                thickness={0.4}
                roughness={0.2}
                clearcoat={1}
              />
            ) : (
              <meshPhysicalMaterial color="#f2f5ee" transmission={1} thickness={0.5} roughness={0.1} ior={1.5} clearcoat={1} />
            )}

          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

export default function LabScene(props: SceneProps) {
  return (
    <SceneCanvas {...props} camera={{ position: [4.6, 3.5, 6.4], fov: 34 }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={2} color="#fff6e8" />
      <pointLight position={[0, 0.2, 0]} color={LIME} intensity={4} distance={4} />
      <StudioEnvironment />
      <Plates controls={props.controls} />
      <mesh position={[0, -1.45, 0]}>
        <boxGeometry args={[2.0, 0.8, 2.0]} />
        <StoneMaterial tint="#c4bcae" />
      </mesh>
      <ContactShadows position={[0, -1.04, 0]} opacity={0.45} scale={4} blur={2.4} far={2.5} resolution={256} />
      {props.interactive ? <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.6} maxPolarAngle={1.45} rotateSpeed={0.5} /> : null}
    </SceneCanvas>
  );
}
