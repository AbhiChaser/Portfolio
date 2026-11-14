import * as THREE from "three";

/**
 * GLSL Shaders for the Rainbow Dragon Iridescence & Dragon Breath
 */

export const dragonScaleShader = {
  uniforms: {
    uTime: { value: 0 },
    uMouthOpen: { value: 0 },
    uGlowIntensity: { value: 0 },
    uEyeIntensity: { value: 0 },
    uBaseColor: { value: new THREE.Color("#0a0a10") },
    uRimColor1: { value: new THREE.Color("#00e5ff") },
    uRimColor2: { value: new THREE.Color("#ec4899") },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uMouthOpen;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      
      // Subtle organic breathing wave on vertices
      vec3 pos = position;
      float wave = sin(pos.y * 3.0 + uTime * 2.0) * 0.015;
      pos += normal * wave;

      vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
      vWorldPosition = worldPosition.xyz;

      vec4 mvPosition = viewMatrix * worldPosition;
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    uniform float uTime;
    uniform float uMouthOpen;
    uniform float uGlowIntensity;
    uniform vec3 uBaseColor;
    uniform vec3 uRimColor1;
    uniform vec3 uRimColor2;

    // Cosine based rainbow palette generator
    vec3 rainbow(float t) {
      vec3 a = vec3(0.5, 0.5, 0.5);
      vec3 b = vec3(0.5, 0.5, 0.5);
      vec3 c = vec3(1.0, 1.0, 1.0);
      vec3 d = vec3(0.00, 0.33, 0.67);
      return a + b * cos(6.28318 * (c * t + d));
    }

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);

      // Fresnel reflection factor
      float fresnel = 1.0 - max(0.0, dot(viewDir, normal));
      float fresnelPower = pow(fresnel, 2.2);

      // Rainbow color shifting over scale angle and time
      float colorShift = fresnel * 1.8 + vWorldPosition.y * 0.2 + uTime * 0.15;
      vec3 rainbowColor = rainbow(colorShift);

      // Base dark obsidian / graphite dragon hide
      vec3 diffuse = uBaseColor;

      // Specular rim light mix
      vec3 rim = mix(uRimColor1, uRimColor2, sin(uTime + vWorldPosition.x) * 0.5 + 0.5);
      vec3 finalColor = diffuse + rainbowColor * fresnelPower * (0.8 + uGlowIntensity * 0.6);
      finalColor += rim * pow(fresnel, 4.0) * 0.9;

      // Extra internal mouth glow illumination if vertex is near mouth
      if (vWorldPosition.z > 0.0 && vWorldPosition.y < 0.2) {
        finalColor += rainbow(uTime * 0.5) * uMouthOpen * 0.6;
      }

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};

export const mouthBeamShader = {
  uniforms: {
    uTime: { value: 0 },
    uIntensity: { value: 0 },
    uLength: { value: 1.0 }
  },
  vertexShader: `
    varying vec3 vPosition;
    varying vec2 vUv;
    uniform float uTime;

    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vPosition;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uIntensity;

    vec3 rainbow(float t) {
      vec3 a = vec3(0.5, 0.5, 0.5);
      vec3 b = vec3(0.5, 0.5, 0.5);
      vec3 c = vec3(1.0, 1.0, 1.0);
      vec3 d = vec3(0.00, 0.33, 0.67);
      return a + b * cos(6.28318 * (c * t + d));
    }

    void main() {
      // Cylindrical / conical beam falloff
      float radial = 1.0 - length(vUv - vec2(0.5, 0.5)) * 2.0;
      radial = clamp(radial, 0.0, 1.0);
      float centerGlow = pow(radial, 1.8);

      // Pulsing rainbow beam core
      float shift = vUv.y * 3.0 - uTime * 2.5;
      vec3 beamColor = rainbow(shift);
      
      // Core white-hot energy
      beamColor = mix(beamColor, vec3(1.0, 1.0, 1.0), pow(centerGlow, 3.0));

      float alpha = centerGlow * uIntensity * (0.8 + 0.2 * sin(uTime * 12.0));
      gl_FragColor = vec4(beamColor, alpha);
    }
  `
};
