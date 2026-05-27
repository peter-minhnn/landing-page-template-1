"use client";

import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 300;

// Deterministic seeded pseudo-random generator (mulberry32)
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Module-level precomputed sphere positions (deterministic)
function generatePositions(): Float32Array {
  const rng = mulberry32(42);
  const pos = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const phi = Math.acos(2 * rng() - 1);
    const theta = 2 * Math.PI * rng();
    const r = 5 + rng() * 3;
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = r * Math.cos(phi);
  }
  return pos;
}

const initialPositions = generatePositions();

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null!);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const positionArray = useMemo(
    () => new Float32Array(initialPositions),
    [],
  );

  useFrame(() => {
    const p = scrollProgress.current;
    const geom = pointsRef.current.geometry;
    const attr = geom.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const sX = initialPositions[i * 3];
      const sY = initialPositions[i * 3 + 1];
      const sZ = initialPositions[i * 3 + 2];

      const col = i % 20;
      const row = Math.floor(i / 20);
      const gX = (col - 10) * 0.6;
      const gY = (row - 7) * 0.6;
      const gZ = 0;

      const t = i / PARTICLE_COUNT;
      const rX = Math.cos(t * Math.PI * 6) * 4;
      const rY = (t - 0.5) * 8;
      const rZ = Math.sin(t * Math.PI * 6) * 1.5;

      if (p < 0.33) {
        const t2 = p / 0.33;
        arr[i * 3] = sX + (gX - sX) * t2;
        arr[i * 3 + 1] = sY + (gY - sY) * t2;
        arr[i * 3 + 2] = sZ + (gZ - sZ) * t2;
      } else if (p < 0.66) {
        const t2 = (p - 0.33) / 0.33;
        arr[i * 3] = gX + (rX - gX) * t2;
        arr[i * 3 + 1] = gY + (rY - gY) * t2;
        arr[i * 3 + 2] = gZ + (rZ - gZ) * t2;
      } else {
        arr[i * 3] = rX;
        arr[i * 3 + 1] = rY;
        arr[i * 3 + 2] = rZ;
      }
    }

    attr.needsUpdate = true;
    pointsRef.current.rotation.y += 0.0003;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positionArray, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ffffff"
        transparent
        opacity={0.12}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function ScrollBackdrop() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <ParticleField />
    </Canvas>
  );
}
