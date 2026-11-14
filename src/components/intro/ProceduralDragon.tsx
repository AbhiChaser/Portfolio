"use client";

import React, { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { dragonScaleShader, mouthBeamShader } from "./RainbowShaders";

interface ProceduralDragonProps {
  mouthOpenProgress: number; // 0 to 1
  glowIntensity: number; // 0 to 1
  eyeIntensity: number; // 0 to 1
  headRotation?: [number, number, number];
}

export const ProceduralDragon: React.FC<ProceduralDragonProps> = ({
  mouthOpenProgress,
  glowIntensity,
  eyeIntensity,
}) => {
  const headGroupRef = useRef<THREE.Group>(null);
  const lowerJawRef = useRef<THREE.Group>(null);
  const scaleMeshRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const mouthLightRef = useRef<THREE.PointLight>(null);
  const mouthBeamRef = useRef<THREE.Mesh>(null);

  // Custom Shader Materials
  const scaleMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: dragonScaleShader.vertexShader,
      fragmentShader: dragonScaleShader.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouthOpen: { value: 0 },
        uGlowIntensity: { value: 0 },
        uEyeIntensity: { value: 0 },
        uBaseColor: { value: new THREE.Color("#08080f") },
        uRimColor1: { value: new THREE.Color("#00e5ff") },
        uRimColor2: { value: new THREE.Color("#ec4899") },
      },
      side: THREE.DoubleSide,
    });
  }, []);

  const hornMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#121118"),
      roughness: 0.35,
      metalness: 0.85,
      emissive: new THREE.Color("#00e5ff"),
      emissiveIntensity: 0.15,
    });
  }, []);

  const teethMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f1f5f9"),
      roughness: 0.2,
      metalness: 0.1,
    });
  }, []);

  const beamMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: mouthBeamShader.vertexShader,
      fragmentShader: mouthBeamShader.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 },
        uLength: { value: 1.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Update scale shader uniforms
    const activeScaleMaterial = scaleMeshRef.current?.material;
    if (activeScaleMaterial instanceof THREE.ShaderMaterial) {
      const scaleUniforms = activeScaleMaterial.uniforms;
      scaleUniforms.uTime.value = time;
      scaleUniforms.uMouthOpen.value = mouthOpenProgress;
      scaleUniforms.uGlowIntensity.value = glowIntensity;
      scaleUniforms.uEyeIntensity.value = eyeIntensity;
    }

    // Update mouth beam shader uniforms
    const activeBeamMaterial = mouthBeamRef.current?.material;
    if (activeBeamMaterial instanceof THREE.ShaderMaterial) {
      const beamUniforms = activeBeamMaterial.uniforms;
      beamUniforms.uTime.value = time;
      beamUniforms.uIntensity.value = mouthOpenProgress * glowIntensity;
    }

    // Idle organic movement: head sway and predatory breathing
    if (headGroupRef.current) {
      const breath = Math.sin(time * 1.8) * 0.04;
      const swayX = Math.sin(time * 0.7) * 0.05;
      const swayY = Math.cos(time * 0.9) * 0.04;
      headGroupRef.current.position.y = breath;
      headGroupRef.current.rotation.y = swayX;
      headGroupRef.current.rotation.x = swayY - mouthOpenProgress * 0.15;
    }

    // Jaw hinging down when opening
    if (lowerJawRef.current) {
      // Rotate around X axis down as mouth opens (max ~0.65 rad / ~37 deg)
      lowerJawRef.current.rotation.x = -mouthOpenProgress * 0.65;
    }

    // Mouth light intensity surging
    if (mouthLightRef.current) {
      mouthLightRef.current.intensity = mouthOpenProgress * (8 + Math.sin(time * 15) * 2.5);
    }

    // Eye emissive glow pulsing
    if (leftEyeRef.current && rightEyeRef.current) {
      const eyeMatLeft = leftEyeRef.current.material as THREE.MeshStandardMaterial;
      const eyeMatRight = rightEyeRef.current.material as THREE.MeshStandardMaterial;
      const eyeGlow = eyeIntensity * (1.2 + Math.sin(time * 3) * 0.4);
      if (eyeMatLeft && eyeMatRight) {
        eyeMatLeft.emissiveIntensity = eyeGlow;
        eyeMatRight.emissiveIntensity = eyeGlow;
      }
    }
  });

  return (
    <group ref={headGroupRef} position={[0, 0, 0]}>
      {/* ================= UPPER SKULL & SNOUT ================= */}
      <group position={[0, 0, 0]}>
        {/* Main Cranium */}
        <mesh ref={scaleMeshRef} position={[0, 0.35, -0.5]} material={scaleMaterial} castShadow>
          <boxGeometry args={[1.5, 1.0, 1.8]} />
        </mesh>

        {/* Snout / Upper Jaw Bridge */}
        <mesh position={[0, 0.1, 0.9]} rotation={[-0.08, 0, 0]} material={scaleMaterial}>
          <coneGeometry args={[0.75, 2.0, 5]} />
        </mesh>

        {/* Brow Crest / Forehead Ridge */}
        <mesh position={[0, 0.85, -0.4]} material={scaleMaterial}>
          <boxGeometry args={[0.9, 0.4, 1.2]} />
        </mesh>

        {/* Nostrils */}
        <mesh position={[-0.22, 0.22, 1.6]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.12, 0.08, 0.25]} />
          <meshStandardMaterial color="#000000" roughness={0.9} />
        </mesh>
        <mesh position={[0.22, 0.22, 1.6]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.12, 0.08, 0.25]} />
          <meshStandardMaterial color="#000000" roughness={0.9} />
        </mesh>

        {/* Upper Teeth & Fangs */}
        {[-0.32, -0.2, -0.08, 0.08, 0.2, 0.32].map((x, i) => (
          <mesh
            key={`upper-tooth-${i}`}
            position={[x, -0.25, 0.8 + (i % 3) * 0.25]}
            rotation={[Math.PI, 0, 0]}
            material={teethMaterial}
          >
            <coneGeometry args={[0.07, i === 0 || i === 5 ? 0.38 : 0.24, 4]} />
          </mesh>
        ))}

        {/* Massive Main Dragon Horns (Curved Backward) */}
        {/* Left Horn */}
        <group position={[-0.65, 0.85, -0.8]} rotation={[-0.45, -0.3, -0.35]}>
          <mesh position={[0, 0.6, -0.3]} rotation={[0.4, 0, 0]} material={hornMaterial}>
            <coneGeometry args={[0.22, 1.8, 8]} />
          </mesh>
          <mesh position={[0, 1.5, -0.9]} rotation={[0.7, 0, 0]} material={hornMaterial}>
            <coneGeometry args={[0.13, 1.2, 8]} />
          </mesh>
        </group>

        {/* Right Horn */}
        <group position={[0.65, 0.85, -0.8]} rotation={[-0.45, 0.3, 0.35]}>
          <mesh position={[0, 0.6, -0.3]} rotation={[0.4, 0, 0]} material={hornMaterial}>
            <coneGeometry args={[0.22, 1.8, 8]} />
          </mesh>
          <mesh position={[0, 1.5, -0.9]} rotation={[0.7, 0, 0]} material={hornMaterial}>
            <coneGeometry args={[0.13, 1.2, 8]} />
          </mesh>
        </group>

        {/* Secondary Lateral Cheek Horns */}
        <mesh position={[-0.85, 0.1, -0.6]} rotation={[0, -0.4, -0.6]} material={hornMaterial}>
          <coneGeometry args={[0.15, 0.9, 6]} />
        </mesh>
        <mesh position={[0.85, 0.1, -0.6]} rotation={[0, 0.4, 0.6]} material={hornMaterial}>
          <coneGeometry args={[0.15, 0.9, 6]} />
        </mesh>

        {/* Spinal Crest Spikes (Along Upper Neck & Skull) */}
        {[0, 1, 2, 3].map((idx) => (
          <mesh
            key={`spine-${idx}`}
            position={[0, 1.05 - idx * 0.05, -0.2 - idx * 0.45]}
            rotation={[-0.35, 0, 0]}
            material={hornMaterial}
          >
            <coneGeometry args={[0.12, 0.55 - idx * 0.05, 5]} />
          </mesh>
        ))}

        {/* Dragon Eyes (Luminous Fiery Iridescent Eyes) */}
        {/* Left Eye */}
        <group position={[-0.6, 0.42, 0.25]} rotation={[0, -0.3, 0]}>
          <mesh>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#050508" roughness={0.1} />
          </mesh>
          <mesh ref={leftEyeRef} position={[0, 0, 0.08]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={1.5}
              roughness={0.1}
            />
          </mesh>
          {/* Slit Pupil */}
          <mesh position={[0, 0, 0.16]}>
            <boxGeometry args={[0.02, 0.16, 0.02]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        </group>

        {/* Right Eye */}
        <group position={[0.6, 0.42, 0.25]} rotation={[0, 0.3, 0]}>
          <mesh>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#050508" roughness={0.1} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0, 0, 0.08]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={1.5}
              roughness={0.1}
            />
          </mesh>
          {/* Slit Pupil */}
          <mesh position={[0, 0, 0.16]}>
            <boxGeometry args={[0.02, 0.16, 0.02]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        </group>
      </group>

      {/* ================= LOWER JAW (ARTICULATED HINGE) ================= */}
      <group ref={lowerJawRef} position={[0, -0.22, -0.2]}>
        {/* Mandible Plates */}
        <mesh position={[0, -0.15, 0.7]} rotation={[0.08, 0, 0]} material={scaleMaterial}>
          <boxGeometry args={[0.85, 0.25, 1.8]} />
        </mesh>

        {/* Chin Spire */}
        <mesh position={[0, -0.32, 1.4]} rotation={[0.4, 0, 0]} material={hornMaterial}>
          <coneGeometry args={[0.12, 0.5, 5]} />
        </mesh>

        {/* Lower Teeth & Fangs */}
        {[-0.3, -0.18, -0.06, 0.06, 0.18, 0.3].map((x, i) => (
          <mesh
            key={`lower-tooth-${i}`}
            position={[x, 0.06, 0.75 + (i % 3) * 0.25]}
            material={teethMaterial}
          >
            <coneGeometry args={[0.065, i === 0 || i === 5 ? 0.36 : 0.22, 4]} />
          </mesh>
        ))}

        {/* Internal Throat Cavern */}
        <mesh position={[0, 0.08, -0.1]}>
          <sphereGeometry args={[0.42, 16, 16]} />
          <meshStandardMaterial
            color="#2a0033"
            emissive="#ff0088"
            emissiveIntensity={0.8}
            roughness={0.6}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Inner Mouth Radiant Light Source */}
        <pointLight
          ref={mouthLightRef}
          position={[0, 0.15, 0.2]}
          color="#00e5ff"
          distance={12}
          decay={2}
          intensity={0}
        />

        {/* Volumetric Rainbow Beam radiating from throat */}
        <mesh
          ref={mouthBeamRef}
          position={[0, 0.2, 2.6]}
          rotation={[Math.PI / 2, 0, 0]}
          material={beamMaterial}
        >
          <coneGeometry args={[1.2, 5.0, 32, 1, true]} />
        </mesh>
      </group>

      {/* ================= NECK & BODY SEGMENTS ================= */}
      <group position={[0, 0, -1.8]}>
        <mesh position={[0, 0.1, 0.2]} material={scaleMaterial}>
          <cylinderGeometry args={[0.9, 1.2, 1.4, 8]} />
        </mesh>
        <mesh position={[0, -0.3, -0.9]} rotation={[-0.3, 0, 0]} material={scaleMaterial}>
          <cylinderGeometry args={[1.2, 1.5, 1.8, 8]} />
        </mesh>
      </group>
    </group>
  );
};
