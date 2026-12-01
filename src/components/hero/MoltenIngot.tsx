"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function MoltenIngot() {
  const meshRef = useRef<THREE.Group>(null);
  const glowLightRef = useRef<THREE.PointLight>(null);

  // Custom trapezoidal Ingot geometry with beveled facets
  const ingotGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    // Ingot cross-section trapezoid
    const topW = 1.3;
    const botW = 1.6;
    const h = 0.55;

    shape.moveTo(-botW / 2, -h / 2);
    shape.lineTo(botW / 2, -h / 2);
    shape.lineTo(topW / 2, h / 2);
    shape.lineTo(-topW / 2, h / 2);
    shape.closePath();

    const extrudeSettings = {
      steps: 2,
      depth: 2.8,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 4,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.center();
    return geom;
  }, []);

  // Frame animation loop
  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.getElapsedTime();

    // Idle floating & slow rotation
    meshRef.current.rotation.y = Math.sin(t * 0.4) * 0.45 + (state.pointer.x * 0.35);
    meshRef.current.rotation.x = 0.45 + Math.sin(t * 0.6) * 0.12 - (state.pointer.y * 0.25);
    meshRef.current.rotation.z = Math.cos(t * 0.3) * 0.08;
    meshRef.current.position.y = Math.sin(t * 1.2) * 0.15;

    // Glowing molten internal pulse
    if (glowLightRef.current) {
      glowLightRef.current.intensity = 2.2 + Math.sin(t * 2.5) * 0.6;
    }
  });

  return (
    <group ref={meshRef}>
      {/* The Solid Burnished Gold Ingot */}
      <mesh geometry={ingotGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#DFB858"
          emissive="#6E4E12"
          emissiveIntensity={0.45}
          roughness={0.24}
          metalness={0.82}
          clearcoat={0.75}
          clearcoatRoughness={0.18}
          reflectivity={0.95}
        />
      </mesh>

      {/* Internal molten gold core accent line */}
      <mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.0, 2.3]} />
        <meshBasicMaterial
          color="#FFD15C"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Subtle core point light inside the ingot for molten heat aura */}
      <pointLight
        ref={glowLightRef}
        color="#FFAA22"
        intensity={2.5}
        distance={3.5}
        decay={2}
        position={[0, 0.2, 0]}
      />
    </group>
  );
}

// Floating ember particles
export function EmberParticles({ count = 85 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Spread across a volume around the ingot
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4 - 1;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;

      vel[i * 3] = (Math.random() - 0.5) * 0.008; // X drift
      vel[i * 3 + 1] = Math.random() * 0.02 + 0.008; // Upward Y speed
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.008; // Z drift
    }
    return [pos, vel];
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idxY = i * 3 + 1;
      array[idxY] += velocities[idxY];
      array[i * 3] += velocities[i * 3];

      // Reset when particle drifts too high
      if (array[idxY] > 3) {
        array[idxY] = -2.5;
        array[i * 3] = (Math.random() - 0.5) * 5;
        array[i * 3 + 2] = (Math.random() - 0.5) * 4;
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
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        color="#F0C35B"
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Mouse tracking cursor light in 3D
export function CursorLight() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!lightRef.current) return;
    // Map normalized pointer coordinates (-1 to 1) to 3D light space
    const targetX = state.pointer.x * 4.5;
    const targetY = state.pointer.y * 3.5;

    lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, targetX, 0.08);
    lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, targetY, 0.08);
  });

  return (
    <pointLight
      ref={lightRef}
      position={[0, 0, 4.5]}
      intensity={3.8}
      color="#F7D88B"
      distance={8}
      decay={2}
    />
  );
}
