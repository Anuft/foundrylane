"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface ForgeProcess3DProps {
  currentStage: number; // 0: Ore, 1: Smelt, 2: Forge, 3: Finish
  progressInStage?: number;
}

// STAGE 0: ORE (Raw rough dark craggy rock)
function OreMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.25;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.15;
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#1A2230"
          roughness={0.88}
          metalness={0.25}
          bumpScale={0.08}
        />
      </mesh>
      {/* Subtle gold vein running through raw ore */}
      <mesh position={[0, 0, 0]} scale={[1.01, 1.01, 1.01]}>
        <dodecahedronGeometry args={[1.48, 0]} />
        <meshBasicMaterial
          color="#C9A24B"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

// STAGE 1: SMELT (Melting glowing liquid gold in crucible + heat-haze)
function SmeltMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const glowLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.15;

    if (liquidRef.current) {
      liquidRef.current.scale.set(
        1 + Math.sin(t * 3) * 0.03,
        1,
        1 + Math.cos(t * 3) * 0.03
      );
    }
    if (glowLightRef.current) {
      glowLightRef.current.intensity = 3.5 + Math.sin(t * 6) * 1.0;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Heavy Crucible Crucible Pot */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.5, 1.1, 1.4, 32, 1, true]} />
        <meshStandardMaterial
          color="#181F2C"
          roughness={0.7}
          metalness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Crucible Base */}
      <mesh position={[0, -1.3, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.2, 32]} />
        <meshStandardMaterial color="#121824" roughness={0.9} />
      </mesh>

      {/* Glowing Molten Liquid Gold Pool */}
      <mesh ref={liquidRef} position={[0, -0.1, 0]}>
        <cylinderGeometry args={[1.45, 1.45, 0.2, 32]} />
        <meshPhysicalMaterial
          color="#FFA500"
          emissive="#FF7700"
          emissiveIntensity={2.8}
          roughness={0.1}
          metalness={0.8}
          clearcoat={1.0}
        />
      </mesh>

      {/* Molten Crucible Glow */}
      <pointLight
        ref={glowLightRef}
        color="#FF8800"
        intensity={4}
        distance={6}
        position={[0, 0.5, 0]}
      />
    </group>
  );
}

// STAGE 2: FORGE (Hammer strike + spark burst)
function ForgeMesh() {
  const hammerRef = useRef<THREE.Group>(null);
  const sparksRef = useRef<THREE.Points>(null);
  const sparkGeoRef = useRef<THREE.BufferGeometry>(null);

  const sparkCount = 70;
  const [sparkPos, sparkVel] = useMemo(() => {
    const pos = new Float32Array(sparkCount * 3);
    const vel = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.4;
      pos[i * 3 + 1] = 0.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.4;

      vel[i * 3] = (Math.random() - 0.5) * 0.08;
      vel[i * 3 + 1] = Math.random() * 0.09 + 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
    }
    return [pos, vel];
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Hammer rhythmic strike cycle (strike every 2 seconds)
    const cycle = (t * 1.5) % 3; // 0 to 3
    if (hammerRef.current) {
      if (cycle < 0.3) {
        // Impact down!
        hammerRef.current.position.y = 0.6;
        hammerRef.current.rotation.z = 0;
      } else if (cycle < 1.5) {
        // Rebound and raise up
        hammerRef.current.position.y = 1.8 + Math.sin(cycle * 2) * 0.3;
        hammerRef.current.rotation.z = 0.3;
      } else {
        // Ready to strike
        hammerRef.current.position.y = 2.2;
        hammerRef.current.rotation.z = 0.45;
      }
    }

    // Spark burst updates
    if (sparksRef.current) {
      const posAttr = sparksRef.current.geometry.attributes.position;
      const array = posAttr.array as Float32Array;

      for (let i = 0; i < sparkCount; i++) {
        const idxY = i * 3 + 1;
        array[i * 3] += sparkVel[i * 3];
        array[idxY] += sparkVel[idxY];
        array[i * 3 + 2] += sparkVel[i * 3 + 2];
        sparkVel[idxY] -= 0.003; // gravity

        if (array[idxY] < -0.5 || cycle < 0.1) {
          array[i * 3] = (Math.random() - 0.5) * 0.3;
          array[idxY] = 0.2;
          array[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
          sparkVel[idxY] = Math.random() * 0.07 + 0.02;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* Heavy Steel Anvil Base */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[2.2, 0.8, 1.4]} />
        <meshStandardMaterial color="#1C2333" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Red-Hot Gold Ingot being shaped */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.2, 0.35, 0.7]} />
        <meshPhysicalMaterial
          color="#FFA500"
          emissive="#FF5500"
          emissiveIntensity={2.2}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* The Sledge Hammer */}
      <group ref={hammerRef} position={[0, 1.8, 0]}>
        {/* Hammer Head */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.5, 0.5]} />
          <meshStandardMaterial color="#3E4758" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Hammer Handle */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 1.4, 16]} />
          <meshStandardMaterial color="#5E4028" roughness={0.6} />
        </mesh>
      </group>

      {/* Spark Burst Particles */}
      <points ref={sparksRef}>
        <bufferGeometry ref={sparkGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[sparkPos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color="#FFF099"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Anvil Strike Flash Light */}
      <pointLight color="#FF9933" intensity={3} distance={5} position={[0, 0.5, 0]} />
    </group>
  );
}

// STAGE 3: FINISH (Polished gold 'F' monogram plaque with light sweep)
function FinishMesh() {
  const plaqueRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!plaqueRef.current) return;
    const t = state.clock.getElapsedTime();

    plaqueRef.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    plaqueRef.current.rotation.x = 0.15 + Math.cos(t * 0.3) * 0.08;

    // Slow light sweep across the plaque face
    if (sweepLightRef.current) {
      sweepLightRef.current.position.x = Math.sin(t * 0.9) * 2.8;
      sweepLightRef.current.position.y = Math.cos(t * 0.9) * 1.5;
    }
  });

  return (
    <group ref={plaqueRef}>
      {/* Luxury Gold Plaque Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.0, 2.5, 0.18]} />
        <meshPhysicalMaterial
          color="#DFB858"
          emissive="#5E4210"
          emissiveIntensity={0.42}
          roughness={0.2}
          metalness={0.82}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
          reflectivity={1.0}
        />
      </mesh>

      {/* Embossed 'F' Monogram Plaque Relief */}
      <group position={[0, 0, 0.12]}>
        {/* F Vertical Spine */}
        <mesh position={[-0.3, 0, 0]}>
          <boxGeometry args={[0.22, 1.4, 0.08]} />
          <meshPhysicalMaterial
            color="#FFF2C2"
            emissive="#7A5A1A"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
        {/* F Top Arm */}
        <mesh position={[0.08, 0.55, 0]}>
          <boxGeometry args={[0.76, 0.22, 0.08]} />
          <meshPhysicalMaterial
            color="#FFF2C2"
            emissive="#7A5A1A"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
        {/* F Middle Arm */}
        <mesh position={[-0.02, 0.08, 0]}>
          <boxGeometry args={[0.54, 0.2, 0.08]} />
          <meshPhysicalMaterial
            color="#FFF2C2"
            emissive="#7A5A1A"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
      </group>

      {/* Sweeping Specular Light Source */}
      <pointLight
        ref={sweepLightRef}
        position={[-1.5, 1, 1.8]}
        intensity={4.5}
        color="#FFF6D6"
        distance={4.5}
      />

      {/* Rim light */}
      <pointLight
        position={[2, -2, -1]}
        intensity={1.5}
        color="#C9A24B"
      />
    </group>
  );
}

// Stage Scene Controller
function StageScene({ currentStage }: { currentStage: number }) {
  return (
    <group>
      {currentStage === 0 && <OreMesh />}
      {currentStage === 1 && <SmeltMesh />}
      {currentStage === 2 && <ForgeMesh />}
      {currentStage === 3 && <FinishMesh />}
    </group>
  );
}

export default function ForgeProcess3D({ currentStage }: ForgeProcess3DProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[350px] cursor-grab active:cursor-grabbing select-none">
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        className="w-full h-full"
      >
        <hemisphereLight args={["#FFF2D6", "#1A2233", 0.95]} />
        <ambientLight intensity={0.8} color="#1C2538" />
        <directionalLight position={[4, 5, 3]} intensity={2.4} color="#FFEBB8" />
        <directionalLight position={[-4, -3, 2]} intensity={1.3} color="#C9A24B" />

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.0} color="#FFF0C2" scale={[8, 3, 1]} position={[0, 4, 2]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.4} color="#C9A24B" scale={[6, 2, 1]} position={[-4, -2, 3]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.2} color="#F4EFE6" scale={[5, 4, 1]} position={[4, 0, 3]} target={[0, 0, 0]} />
        </Environment>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3}
          rotateSpeed={0.8}
        />

        <StageScene currentStage={currentStage} />
      </Canvas>
    </div>
  );
}
