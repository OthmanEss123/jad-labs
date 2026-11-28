"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";
import { LIME, SceneCanvas, StoneMaterial, StudioEnvironment } from "./shared";
import type { SceneProps } from "../types";

function Sculpture() {
  const glass = useRef<Group>(null);
  const cube = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (glass.current) glass.current.rotation.z = -0.32 + Math.sin(t * 0.35) * 0.04;
    if (cube.current) {
      cube.current.rotation.y = t * 0.18;
      cube.current.position.y = -0.18 + Math.sin(t * 0.9) * 0.05;
    }
  });
  return (
    <group rotation-y={-0.5}>
      {/* long stone slab */}
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[4.3, 0.5, 1.6]} />
        <StoneMaterial tint="#d2cabd" repeat={3} />
      </mesh>
      <mesh position={[-1.5, -1.6, 0]}>
        <boxGeometry args={[0.9, 0.8, 1.4]} />
        <StoneMaterial tint="#a9a194" />
      </mesh>
      {/* leaning glass slab */}
      <group ref={glass} position={[0.7, 0.18, -0.2]} rotation={[0, 0.2, -0.32]}>
        <RoundedBox args={[2.6, 1.7, 0.14]} radius={0.04} smoothness={3}>
          <meshPhysicalMaterial color="#f2f6ee" transmission={1} thickness={0.6} roughness={0.08} ior={1.5} clearcoat={1} />

        </RoundedBox>
      </group>
      {/* lime core */}
      <group ref={cube} position={[-0.6, -0.18, 0.25]}>
        <RoundedBox args={[0.82, 0.82, 0.82]} radius={0.05} smoothness={3}>
          <meshPhysicalMaterial color={LIME} emissive={LIME} emissiveIntensity={0.04} roughness={0.25} clearcoat={1} />
        </RoundedBox>
      </group>
    </group>
  );
}

export default function ContactScene(props: SceneProps) {
  return (
    <SceneCanvas {...props} camera={{ position: [3.6, 2.6, 7.4], fov: 32 }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={2.1} color="#fff4e2" />
      <pointLight position={[-0.6, 0.2, 0.6]} color={LIME} intensity={3} distance={3.5} />
      <StudioEnvironment />
      <Sculpture />
      <ContactShadows position={[0, -0.69, 0]} opacity={0.5} scale={5.5} blur={2.4} far={2} resolution={256} />
    </SceneCanvas>
  );
}
