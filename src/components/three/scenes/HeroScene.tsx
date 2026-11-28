"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import { Color, MathUtils, type Group } from "three";
import { LIME, SceneCanvas, StoneMaterial, StudioEnvironment } from "./shared";
import type { SceneProps } from "../types";

const backdrop = new Color("#19201e");

function GlassCube() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, 0.55 + Math.sin(t * 0.18) * 0.28 + state.pointer.x * 0.16, 2.5, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.25 - state.pointer.y * 0.08, 2.5, delta);
    group.current.position.y = 0.38 + Math.sin(t * 0.65) * 0.07;
  });
  return (
    <group ref={group} position={[0, 0.38, 0]} rotation={[0.25, 0.55, -0.14]}>
      <RoundedBox args={[1.85, 1.85, 1.85]} radius={0.12} smoothness={6}>
        <MeshTransmissionMaterial
          background={backdrop} backside backsideThickness={0.12}
          transmission={1} thickness={0.22} roughness={0.045} ior={1.5}
          chromaticAberration={0.008} anisotropicBlur={0.03}
          samples={6} resolution={512} backsideResolution={256}
          color="#f4fff8" attenuationColor="#cbe4d8" attenuationDistance={5}
        />
      </RoundedBox>
      <RoundedBox args={[0.88, 0.88, 0.88]} radius={0.09} smoothness={5} castShadow rotation={[0.08, -0.18, 0]}>
        <meshPhysicalMaterial color={LIME} roughness={0.24} metalness={0.24} clearcoat={1} clearcoatRoughness={0.12} />
      </RoundedBox>
    </group>
  );
}

function Pedestal() {
  return (
    <group position={[0, -1.3, 0]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[1.5, 1.52, 0.55, 96]} />
        <StoneMaterial tint="#c2b7a4" repeat={2} />
      </mesh>
      <mesh position={[0, -0.295, 0]}>
        <cylinderGeometry args={[1.51, 1.51, 0.04, 96]} />
        <meshStandardMaterial color="#5d6458" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.46, 0]} castShadow>
        <cylinderGeometry args={[1.6, 1.62, 0.3, 96]} />
        <StoneMaterial tint="#837b6c" repeat={2} />
      </mesh>
    </group>
  );
}

export default function HeroScene(props: SceneProps) {
  return (
    <SceneCanvas {...props} camera={{ position: [3.5, 2.1, 7.7], fov: 35 }}>
      <ambientLight intensity={0.16} />
      <directionalLight position={[-3, 6, 4]} intensity={2.8} color="#fff1db" shadow-mapSize={[1024, 1024]} shadow-bias={-0.001} />
      <directionalLight position={[4, 2, -3]} intensity={1.4} color="#dae7ff" />
      <StudioEnvironment />
      <group position={[0, 0.2, 0]}>
        <GlassCube />
        <Pedestal />
        <ContactShadows position={[0, -1.02, 0]} opacity={0.65} scale={4} blur={2} far={3.5} resolution={512} color="#11170c" />
      </group>
      <ContactShadows position={[0, -1.72, 0]} opacity={0.5} scale={7} blur={3} far={4} resolution={256} color="#080e08" />
    </SceneCanvas>
  );
}
