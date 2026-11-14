"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

function randomFor(index: number, salt: number) {
  const value = Math.sin((index + 1) * 127.1 + (salt + 1) * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

interface DragonParticlesProps {
  count?: number;
  intensity?: number;
  mouthOpenProgress?: number;
}

export const DragonParticles: React.FC<DragonParticlesProps> = ({
  count = 250,
  intensity = 1,
  mouthOpenProgress = 0,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    // Rainbow palette colors
    const palette = [
      new THREE.Color("#ff0055"),
      new THREE.Color("#ffaa00"),
      new THREE.Color("#00ffaa"),
      new THREE.Color("#00e5ff"),
      new THREE.Color("#9d00ff"),
    ];

    for (let i = 0; i < count; i++) {
      // Cylindrical / spherical volume around dragon
      const radius = 1.0 + randomFor(i, 0) * 5.0;
      const angle = randomFor(i, 1) * Math.PI * 2;
      const y = (randomFor(i, 2) - 0.5) * 6;

      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius + (randomFor(i, 3) * 3 - 1);

      const color = palette[Math.floor(randomFor(i, 4) * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      spd[i] = randomFor(i, 5) * 0.8 + 0.2;
    }

    return [pos, col, spd];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array as Float32Array;

    const speedBoost = 1.0 + mouthOpenProgress * 2.5;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Swirl around Y
      const currentX = array[idx];
      const currentZ = array[idx + 2];
      const angleDelta = 0.4 * delta * speeds[i] * speedBoost;

      const cosA = Math.cos(angleDelta);
      const sinA = Math.sin(angleDelta);

      array[idx] = currentX * cosA - currentZ * sinA;
      array[idx + 2] = currentX * sinA + currentZ * cosA;

      // Drift upward and reset
      array[idx + 1] += delta * (0.3 + mouthOpenProgress * 0.8) * speeds[i];
      if (array[idx + 1] > 4) {
        array[idx + 1] = -3;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15 * intensity}
        vertexColors
        transparent
        opacity={0.75 * intensity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
