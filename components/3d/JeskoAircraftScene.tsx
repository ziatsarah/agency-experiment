"use client";

/**
 * JeskoAircraftScene.tsx
 *
 * Top-down Three.js render of a Gulfstream G650-style private jet.
 * Camera: orthographic-perspective from directly above.
 * Accepts `scrollProgress` (0→1) to tilt/scale the aircraft on scroll.
 */

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

// ── Material shared across all aircraft surfaces ───────────────────────────
const CHAMPAGNE = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#C4B08A"),
  metalness: 0.78,
  roughness: 0.22,
  clearcoat: 0.5,
  clearcoatRoughness: 0.08,
  reflectivity: 0.9,
});

const CHAMPAGNE_DARK = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#A89268"),
  metalness: 0.82,
  roughness: 0.18,
  clearcoat: 0.4,
});

const WINDOW_MAT = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#2A3A4A"),
  metalness: 0.1,
  roughness: 0.05,
  transmission: 0.6,
  thickness: 0.5,
});

// ── Wing geometry (swept-back, top-view silhouette) ────────────────────────
function buildWingGeometry(): THREE.BufferGeometry {
  // Shape defined in XY plane; rotated -90° X to lie flat in XZ plane.
  // X = span direction, Y = fuselage-fore/aft direction.
  const shape = new THREE.Shape();
  shape.moveTo(-0.06, 0.10);   // left fuselage attach, front
  shape.lineTo(-1.05, 0.38);   // left wingtip leading edge
  shape.lineTo(-0.88, 0.56);   // left wingtip trailing
  shape.quadraticCurveTo(-0.3, 0.42, -0.06, 0.30); // wing-body fairing
  shape.lineTo(0.06, 0.30);
  shape.quadraticCurveTo(0.3, 0.42, 0.88, 0.56);
  shape.lineTo(1.05, 0.38);
  shape.lineTo(0.06, 0.10);
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 24);
  geo.rotateX(-Math.PI / 2);
  return geo;
}

// ── Horizontal stabilizer (tail plane) ────────────────────────────────────
function buildStabilizerGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.05, 0);
  shape.lineTo(-0.36, 0.12);
  shape.lineTo(-0.3, 0.22);
  shape.lineTo(-0.05, 0.12);
  shape.lineTo(0.05, 0.12);
  shape.lineTo(0.3, 0.22);
  shape.lineTo(0.36, 0.12);
  shape.lineTo(0.05, 0);
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 16);
  geo.rotateX(-Math.PI / 2);
  return geo;
}

// ── The aircraft group ─────────────────────────────────────────────────────
interface AircraftProps {
  scrollProgress: number;
}

function GulfstreamG650({ scrollProgress }: AircraftProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wingGeo = useMemo(buildWingGeometry, []);
  const stabGeo = useMemo(buildStabilizerGeometry, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Cinematic hover — very subtle
    groupRef.current.position.y = Math.sin(t * 0.45) * 0.015;
    // Gentle yaw based on scroll (aircraft "banks into the turn")
    groupRef.current.rotation.y = scrollProgress * 0.08;
    // Slight pitch on scroll
    groupRef.current.rotation.x = scrollProgress * 0.04;
  });

  return (
    <group ref={groupRef}>
      {/* ── Fuselage body ── */}
      <mesh material={CHAMPAGNE} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.058, 0.95, 8, 16]} />
      </mesh>

      {/* Fuselage nose cone (tapered) */}
      <mesh material={CHAMPAGNE} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.02]}>
        <coneGeometry args={[0.058, 0.25, 12]} />
      </mesh>

      {/* ── Wings ── */}
      <mesh geometry={wingGeo} material={CHAMPAGNE} position={[0, 0.025, 0]} />

      {/* Wing thickness (extruded slab under wing shape) */}
      <mesh material={CHAMPAGNE_DARK} position={[0, 0.012, 0.32]}>
        <boxGeometry args={[2.05, 0.018, 0.42]} />
      </mesh>

      {/* ── Wing winglets (angled fins at tips) ── */}
      {([-1.02, 1.02] as number[]).map((x, i) => (
        <mesh
          key={i}
          material={CHAMPAGNE}
          position={[x, 0.035, 0.53]}
          rotation={[0, 0, x < 0 ? -0.35 : 0.35]}
        >
          <boxGeometry args={[0.012, 0.1, 0.12]} />
        </mesh>
      ))}

      {/* ── Rear engines (nacelles) ── */}
      {([-0.24, 0.24] as number[]).map((x, i) => (
        <group key={i} position={[x, 0.04, 0.46]}>
          {/* Nacelle body */}
          <mesh material={CHAMPAGNE_DARK} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.028, 0.26, 4, 10]} />
          </mesh>
          {/* Exhaust ring */}
          <mesh material={CHAMPAGNE_DARK} position={[0, 0, 0.18]}>
            <torusGeometry args={[0.028, 0.006, 6, 16]} />
          </mesh>
        </group>
      ))}

      {/* ── Tail section ── */}
      {/* Horizontal stabilizer */}
      <mesh geometry={stabGeo} material={CHAMPAGNE} position={[0, 0.022, 0.38]} />

      {/* Vertical tail fin (viewed from top, appears as slim strip) */}
      <mesh material={CHAMPAGNE_DARK} position={[0, 0.055, 0.56]}>
        <boxGeometry args={[0.018, 0.14, 0.28]} />
      </mesh>

      {/* ── Cabin windows (oval cutouts effect) ── */}
      {[-0.32, -0.18, -0.04, 0.1, 0.24, 0.36].map((z, i) => (
        <group key={i}>
          <mesh material={WINDOW_MAT} position={[-0.062, 0.05, z]}>
            <boxGeometry args={[0.018, 0.008, 0.048]} />
          </mesh>
          <mesh material={WINDOW_MAT} position={[0.062, 0.05, z]}>
            <boxGeometry args={[0.018, 0.008, 0.048]} />
          </mesh>
        </group>
      ))}

      {/* ── Ground shadow plane ── */}
      <mesh position={[0, -0.2, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.4, 32]} />
        <meshBasicMaterial color="#1A1610" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

// ── Camera rig ─────────────────────────────────────────────────────────────
function CameraRig() {
  useFrame(({ camera }) => {
    // Ensure camera up is set for top-down view
    camera.up.set(0, 0, -1);
    camera.lookAt(0, 0, 0.1);
  });
  return null;
}

// ── Exported canvas ────────────────────────────────────────────────────────
interface JeskoAircraftSceneProps {
  scrollProgress?: number;
  className?: string;
}

export default function JeskoAircraftScene({
  scrollProgress = 0,
  className = "",
}: JeskoAircraftSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 7, 0.1], fov: 14, up: [0, 0, -1] }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className={className}
    >
      <CameraRig />
      <ambientLight intensity={0.35} color="#F2EDE5" />
      <directionalLight
        position={[2, 5, -1]}
        intensity={2.8}
        color="#FFF8EE"
        castShadow
      />
      <directionalLight
        position={[-3, 3, 2]}
        intensity={0.9}
        color="#D4E8F0"
      />
      {/* Warm underbelly fill */}
      <pointLight position={[0, -2, 0]} intensity={0.4} color="#C8B898" />
      <Environment preset="dawn" />
      <GulfstreamG650 scrollProgress={scrollProgress} />
    </Canvas>
  );
}
