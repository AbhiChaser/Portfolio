"use client";

import React from "react";
import { ProceduralDragon } from "./ProceduralDragon";

interface DragonModelProps {
  mouthOpenProgress: number;
  glowIntensity: number;
  eyeIntensity: number;
}

export const DragonModel: React.FC<DragonModelProps> = (props) => (
  <ProceduralDragon {...props} />
);
