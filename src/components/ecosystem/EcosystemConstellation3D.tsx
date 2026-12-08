"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { PLACEPATH_MODULES } from "@/lib/demo-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

interface ConstellationProps {
  activeModuleId: string;
  onSelectModule: (id: string) => void;
  onOpenModule: (id: string) => void;
}

class ConstellationErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const ACCENT_HEX: Record<string, string> = {
  student: "#24D8FF",
  coordinator: "#258BFF",
  analytics: "#A855F7",
  shared: "#60A5FA",
};

function ConstellationScene({
  activeModuleId,
  onSelectModule,
  onOpenModule,
  reducedMotion,
}: ConstellationProps & { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredId ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredId]);

  // 13 nodes on a 3D Fibonacci sphere
  const nodes = useMemo(() => {
    const count = PLACEPATH_MODULES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const radius = 2.05;

    return PLACEPATH_MODULES.map((mod, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const pos: [number, number, number] = [
        Math.cos(theta) * rAtY * radius,
        y * (radius * 0.72),
        Math.sin(theta) * rAtY * radius,
      ];
      const color = ACCENT_HEX[mod.category] ?? "#24D8FF";
      return { mod, pos, color };
    });
  }, []);

  const lineGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (const n of nodes) {
      pts.push(new THREE.Vector3(0, 0, 0));
      pts.push(new THREE.Vector3(...n.pos));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
    };
  }, [lineGeo]);

  useFrame((_, delta) => {
    for (let idx = 0; idx < nodes.length; idx++) {
      const mesh = nodeRefs.current[idx];
      if (!mesh) continue;
      const modId = nodes[idx].mod.id;
      const isActive = modId === activeModuleId || modId === hoveredId;
      const targetScale = isActive ? 1.55 : 1;
      mesh.scale.x = THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.15);
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.15);
      mesh.scale.z = THREE.MathUtils.lerp(mesh.scale.z, targetScale, 0.15);
    }

    if (reducedMotion) return;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.45;
      coreRef.current.rotation.x += delta * 0.22;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.35;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.28;
    }
  });

  return (
    <>
      <color attach="background" args={["#05091F"]} />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2}
          color="#24D8FF"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color="#A855F7"
          position={[-4, -2, 3]}
          target={[0, 0, 0]}
          scale={[3, 3, 1]}
        />
      </Environment>

      <ambientLight intensity={0.6} color="#AAB6D3" />
      <pointLight position={[0, 0, 0]} intensity={3.2} distance={6} color="#24D8FF" />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#FFFFFF" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
      />

      <group ref={groupRef}>
        {/* Central PlacePath Intelligence Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshPhysicalMaterial
            color="#0E1D4A"
            emissive="#258BFF"
            emissiveIntensity={0.65}
            roughness={0.15}
            metalness={0.7}
            clearcoat={0.9}
          />
        </mesh>

        {/* Orbital Gyro Rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[0.92, 0.015, 10, 48]} />
          <meshBasicMaterial color="#24D8FF" transparent opacity={0.6} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[1.25, 0.012, 10, 48]} />
          <meshBasicMaterial color="#A855F7" transparent opacity={0.45} />
        </mesh>

        {/* Neural Connection Lines */}
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#258BFF" transparent opacity={0.38} />
        </lineSegments>

        {/* 13 Interactive Module Nodes */}
        {nodes.map((n, idx) => {
          const isActive = n.mod.id === activeModuleId || n.mod.id === hoveredId;
          return (
            <mesh
              key={n.mod.id}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              position={n.pos}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(n.mod.id);
                onSelectModule(n.mod.id);
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                setHoveredId((prev) => (prev === n.mod.id ? null : prev));
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectModule(n.mod.id);
                onOpenModule(n.mod.id);
              }}
            >
              <octahedronGeometry args={[0.14, 1]} />
              <meshPhysicalMaterial
                color={n.color}
                emissive={n.color}
                emissiveIntensity={isActive ? 1.7 : 0.65}
                roughness={0.2}
                metalness={0.4}
                clearcoat={0.8}
              />
            </mesh>
          );
        })}
      </group>
    </>
  );
}

export function EcosystemConstellation3D({
  activeModuleId,
  onSelectModule,
  onOpenModule,
}: ConstellationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { checked, supported } = useWebGLSupport();
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsVisible(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setIsTabActive(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!checked || !supported) {
    return null;
  }

  const shouldAnimate = isVisible && isTabActive && !reducedMotion;

  return (
    <ConstellationErrorBoundary>
      <div
        ref={containerRef}
        className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#05091F] sm:h-[300px]"
      >
        <div aria-hidden="true" className="h-full w-full">
          <Canvas
            dpr={[1, 2]}
            frameloop={shouldAnimate ? "always" : "demand"}
            camera={{ position: [0, 0.8, 5.1], fov: 42 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
            style={{ touchAction: "pan-y" }}
          >
            <ConstellationScene
              activeModuleId={activeModuleId}
              onSelectModule={onSelectModule}
              onOpenModule={onOpenModule}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </div>

        <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-[#AAB6D3]">
          <span className="rounded-full border border-white/10 bg-[#05091F]/80 px-2.5 py-0.5 backdrop-blur-sm">
            Drag to orbit 3D core · Click any node to open
          </span>
        </div>
      </div>
    </ConstellationErrorBoundary>
  );
}
