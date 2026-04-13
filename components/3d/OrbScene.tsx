"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

// ── Wireframe ring that orbits the distort sphere ──────────────────────────
function OrbitRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.7;
    ref.current.rotation.y = state.clock.elapsedTime * speed;
    ref.current.rotation.z = state.clock.elapsedTime * speed * 0.4;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.004, 4, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} />
    </mesh>
  );
}

// ── Particle field ─────────────────────────────────────────────────────────
function Particles({ count = 600 }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.04;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        color="#C9A96E"
        size={0.012}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

// ── Central distort orb ────────────────────────────────────────────────────
function GoldOrb() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    // Gentle breathing float
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    ref.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color="#C9A96E"
        metalness={0.9}
        roughness={0.08}
        distort={0.28}
        speed={1.6}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

// ── Inner dark core (depth) ────────────────────────────────────────────────
function InnerCore() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.2;
    ref.current.rotation.z = state.clock.elapsedTime * 0.1;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.62, 1]} />
      <meshStandardMaterial
        color="#0D0D0D"
        wireframe
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

// ── Full scene composition ─────────────────────────────────────────────────
function SceneContents() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[4, 4, 4]} color="#C9A96E" intensity={3} />
      <pointLight position={[-4, -2, -4]} color="#F5F5F7" intensity={0.8} />
      <spotLight
        position={[0, 6, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        color="#C9A96E"
        castShadow
      />
      <Environment preset="night" />
      <GoldOrb />
      <InnerCore />
      <OrbitRing radius={1.6} speed={0.22} color="#C9A96E" />
      <OrbitRing radius={2.1} speed={0.14} color="#F5F5F7" />
      <OrbitRing radius={2.6} speed={0.09} color="#C9A96E" />
      <Particles count={700} />
    </>
  );
}

// ── Exported canvas wrapper ────────────────────────────────────────────────
export default function OrbScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 55 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <SceneContents />
    </Canvas>
  );
}
