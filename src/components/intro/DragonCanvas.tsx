"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { DragonModel } from "./DragonModel";
import { DragonParticles } from "./DragonParticles";
import * as THREE from "three";

interface DragonSceneState {
  cameraZ: number;
  cameraY: number;
  mouthOpenProgress: number;
  glowIntensity: number;
  eyeIntensity: number;
  dragonZ: number;
  dragonY: number;
  dragonScale: number;
}

interface DragonCanvasProps {
  sceneState: DragonSceneState;
  isBackgroundMode?: boolean;
}

function SceneRig({ sceneState }: { sceneState: DragonSceneState }) {
  const lightGroupRef = useRef<THREE.Group>(null);

  useFrame(({ camera, clock }) => {
    const time = clock.getElapsedTime();

    // Smooth camera positioning based on current scene state
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, sceneState.cameraZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, sceneState.cameraY, 0.08);
    camera.lookAt(0, sceneState.dragonY * 0.5, sceneState.dragonZ);

    if (lightGroupRef.current) {
      lightGroupRef.current.rotation.y = Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <>
      {/* Deep Atmospheric Fog */}
      <fogExp2 attach="fog" args={["#030305", 0.085]} />

      {/* Ambient Fill */}
      <ambientLight color="#080812" intensity={0.9} />

      {/* Cinematic Dual Rim Lights */}
      <group ref={lightGroupRef}>
        <directionalLight
          position={[-6, 4, -4]}
          color="#00e5ff"
          intensity={3.2}
        />
        <directionalLight
          position={[6, 3, -3]}
          color="#ec4899"
          intensity={2.8}
        />
        <directionalLight
          position={[0, 7, -2]}
          color="#ffffff"
          intensity={1.2}
        />
      </group>

      {/* Dragon Entity Container */}
      <group
        position={[0, sceneState.dragonY, sceneState.dragonZ]}
        scale={[sceneState.dragonScale, sceneState.dragonScale, sceneState.dragonScale]}
      >
        <DragonModel
          mouthOpenProgress={sceneState.mouthOpenProgress}
          glowIntensity={sceneState.glowIntensity}
          eyeIntensity={sceneState.eyeIntensity}
        />
        <DragonParticles
          intensity={sceneState.glowIntensity}
          mouthOpenProgress={sceneState.mouthOpenProgress}
        />
      </group>
    </>
  );
}

export const DragonCanvas: React.FC<DragonCanvasProps> = ({ sceneState, isBackgroundMode }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: isBackgroundMode ? "none" : "auto",
        zIndex: isBackgroundMode ? 0 : 2,
        overflow: "hidden",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 14], fov: 42, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
      >
        <SceneRig sceneState={sceneState} />
      </Canvas>
    </div>
  );
};
