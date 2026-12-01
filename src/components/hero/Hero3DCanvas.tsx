"use client";

import { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { MoltenIngot, EmberParticles, CursorLight } from "./MoltenIngot";

export default function Hero3DCanvas() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
    } catch {
      hasWebGL = false;
    }
    setCanRender3D(!isMobile && !prefersReducedMotion && hasWebGL);
  }, []);

  if (!canRender3D) {
    return null;
  }

  return (
    <div className="relative w-full h-full select-none">
      {/* Soft radial forge glow behind the floating ingot (borderless, no box) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        className="w-full h-full"
      >
        <hemisphereLight args={["#FFF2D6", "#2B1F0A", 1.1]} />
        <ambientLight intensity={0.85} color="#1D273B" />
        <directionalLight position={[3.5, 4.5, 3]} intensity={2.6} color="#FFE8AE" />
        <directionalLight position={[-3.5, -2, 3]} intensity={1.5} color="#D8AE52" />
        <pointLight position={[-4, 2, -3]} intensity={3.5} color="#9E2A38" distance={10} />
        <CursorLight />

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.2} color="#FFF0C2" scale={[8, 3, 1]} position={[0, 4, 2]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.4} color="#C9A24B" scale={[6, 2, 1]} position={[-4, -2, 3]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.2} color="#F4EFE6" scale={[5, 4, 1]} position={[4, 0, 3]} target={[0, 0, 0]} />
        </Environment>

        <Suspense fallback={null}>
          <MoltenIngot />
          <EmberParticles count={75} />
        </Suspense>
      </Canvas>
    </div>
  );
}
