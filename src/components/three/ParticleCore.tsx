"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles() {
  const coreRef = useRef<THREE.Points>(null);
  const ring1Ref = useRef<THREE.Points>(null);
  const ring2Ref = useRef<THREE.Points>(null);
  
  // 1. Core spherical particle distribution
  const [corePositions, coreColors] = useMemo(() => {
    const count = 1200;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.8 + Math.random() * 1.0; // Restrained size
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      // Interpolate between terracotta (#C25D42), muted olive (#5F634F), and graphite (#5A5A5A)
      const rand = Math.random();
      if (rand < 0.33) {
        cols[i * 3] = 0.76;     // R
        cols[i * 3 + 1] = 0.36; // G
        cols[i * 3 + 2] = 0.26; // B (Terracotta)
      } else if (rand < 0.66) {
        cols[i * 3] = 0.37;     // R
        cols[i * 3 + 1] = 0.39; // G
        cols[i * 3 + 2] = 0.31; // B (Muted Olive)
      } else {
        cols[i * 3] = 0.35;     // R
        cols[i * 3 + 1] = 0.35; // G
        cols[i * 3 + 2] = 0.35; // B (Graphite)
      }
    }
    return [pos, cols];
  }, []);

  // 2. Concentric orbital ring 1 (horizontal alignment)
  const ring1Positions = useMemo(() => {
    const count = 250;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.1;
      const r = 2.0 + Math.random() * 0.12;
      pos[i * 3] = r * Math.cos(angle);
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.04;
      pos[i * 3 + 2] = r * Math.sin(angle);
    }
    return pos;
  }, []);

  // 3. Concentric orbital ring 2 (tilted vertical alignment)
  const ring2Positions = useMemo(() => {
    const count = 200;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = 2.2 + Math.random() * 0.06;
      const x = r * Math.cos(angle);
      const y = r * Math.sin(angle);
      pos[i * 3] = x * 0.707 - y * 0.707;
      pos[i * 3 + 1] = x * 0.707 + y * 0.707;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.06;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    
    // Core spin (extremely slow and editorial)
    if (coreRef.current) {
      coreRef.current.rotation.y = elapsed * 0.05;
      coreRef.current.rotation.x = elapsed * 0.025;
      
      const scale = 1.0 + Math.sin(elapsed * 1.0) * 0.03;
      coreRef.current.scale.set(scale, scale, scale);
    }
    
    // Ring orbits
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = -elapsed * 0.06;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = elapsed * 0.08;
      ring2Ref.current.rotation.x = elapsed * 0.03;
    }
    
    // Cursor parallax shift (restrained)
    const targetX = state.pointer.x * 0.8;
    const targetY = state.pointer.y * 0.8;
    
    state.camera.position.x += (targetX - state.camera.position.x) * 0.05;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      {/* Central Core sphere */}
      <Points ref={coreRef} positions={corePositions} colors={coreColors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.05}
          sizeAttenuation={true}
          depthWrite={true}
        />
      </Points>

      {/* Orbit Ring 1 */}
      <Points ref={ring1Ref} positions={ring1Positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#5F634F"
          size={0.035}
          sizeAttenuation={true}
          depthWrite={true}
        />
      </Points>

      {/* Orbit Ring 2 */}
      <Points ref={ring2Ref} positions={ring2Positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#C25D42"
          size={0.03}
          sizeAttenuation={true}
          depthWrite={true}
        />
      </Points>
    </group>
  );
}

export default function ParticleCore() {
  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[450px] lg:min-h-[580px] pointer-events-none select-none relative">
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.0} color="#C25D42" />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#5F634F" />
        <Particles />
      </Canvas>
    </div>
  );
}
