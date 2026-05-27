"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function TorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      targetRotation.current.x = (e.clientY / window.innerHeight - 0.5) * 0.5;
      targetRotation.current.y = (e.clientX / window.innerWidth - 0.5) * 0.5;
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useFrame((_, delta) => {
    meshRef.current.rotation.x +=
      (targetRotation.current.x - meshRef.current.rotation.x + 0.15) * delta * 0.8;
    meshRef.current.rotation.y +=
      (targetRotation.current.y - meshRef.current.rotation.y + 0.3) * delta * 0.8;
    meshRef.current.rotation.z += delta * 0.05;
  });

  return (
    <mesh ref={meshRef} position={[0.5, 0, 0]} scale={0.82}>
      <torusKnotGeometry args={[1.75, 0.28, 180, 18]} />
      <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.18} />
    </mesh>
  );
}

function TricolorLights() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    groupRef.current.rotation.y += 0.002;
  });

  return (
    <group ref={groupRef}>
      <pointLight
        position={[3, 1.5, 2]}
        intensity={45}
        color="#0066b1"
        distance={6}
      />
      <pointLight
        position={[-2.5, -0.5, -2]}
        intensity={45}
        color="#1c69d4"
        distance={6}
      />
      <pointLight
        position={[0.5, -2.5, 1.5]}
        intensity={45}
        color="#e22718"
        distance={6}
      />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 44 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <TorusKnot />
      <TricolorLights />
      <EffectComposer>
        <Bloom
          intensity={0.28}
          luminanceThreshold={0.3}
          luminanceSmoothing={0.9}
        />
      </EffectComposer>
    </Canvas>
  );
}
