"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Icosahedron() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    meshRef.current.rotation.x += delta * 0.3;
    meshRef.current.rotation.y += delta * 0.6;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.5} />
    </mesh>
  );
}

export default function ServiceCardModel() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 40 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Icosahedron />
    </Canvas>
  );
}
