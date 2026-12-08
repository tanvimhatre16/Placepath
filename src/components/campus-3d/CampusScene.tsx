"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

interface CampusSceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

const TREE_POSITIONS: [number, number, number][] = [
  [-2.6, 0.25, -1.5],
  [-2.2, 0.25, 1.8],
  [2.5, 0.25, -1.7],
  [2.3, 0.25, 1.6],
  [-0.9, 0.25, -2.5],
  [1.0, 0.25, -2.4],
  [-3.1, 0.25, 0.3],
  [3.0, 0.25, 0.2],
  [0.2, 0.25, 2.7],
  [-1.3, 0.25, 2.4],
];

const STUDENT_POSITIONS: [number, number, number][] = [
  [-1.0, 0.22, 0.9],
  [-0.75, 0.22, 1.15],
  [1.1, 0.22, 0.85],
  [0.9, 0.22, -1.0],
  [-1.2, 0.22, -0.8],
  [0.45, 0.22, 1.4],
  [-0.35, 0.22, -1.35],
  [1.45, 0.22, -0.2],
];

const BUILDINGS: {
  pos: [number, number, number];
  size: [number, number, number];
  accent: string;
}[] = [
  { pos: [-2.0, 0.55, -1.1], size: [1.05, 1.1, 0.9], accent: "#258BFF" },
  { pos: [2.05, 0.65, -1.0], size: [1.1, 1.3, 0.95], accent: "#8855FF" },
  { pos: [-1.85, 0.45, 1.35], size: [0.95, 0.9, 0.85], accent: "#24D8FF" },
  { pos: [1.85, 0.5, 1.3], size: [1.0, 1.0, 0.9], accent: "#A855F7" },
  { pos: [0.0, 0.42, -2.15], size: [1.25, 0.84, 0.78], accent: "#258BFF" },
];

function createSeededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function CampusScene({ isMobile, reducedMotion }: CampusSceneProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const holoPRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const treesTrunkRef = useRef<THREE.InstancedMesh>(null);
  const treesCrownRef = useRef<THREE.InstancedMesh>(null);
  const studentsRef = useRef<THREE.InstancedMesh>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });

  const { pointer } = useThree();

  const particleCount = isMobile ? 150 : 600;
  const visibleBuildings = isMobile ? BUILDINGS.slice(0, 3) : BUILDINGS;
  const visibleTrees = isMobile ? TREE_POSITIONS.slice(0, 6) : TREE_POSITIONS;

  // Shared geometries & materials for clean reuse and explicit disposal
  const shared = useMemo(() => {
    const baseGeo = new THREE.CylinderGeometry(3.8, 4.1, 0.24, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: "#0A1230",
      roughness: 0.6,
      metalness: 0.35,
    });

    const buildingMat = new THREE.MeshStandardMaterial({
      color: "#111E4D",
      roughness: 0.35,
      metalness: 0.55,
    });

    const trunkGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.22, 6);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: "#1B2B5E",
      roughness: 0.8,
    });

    const crownGeo = new THREE.ConeGeometry(0.18, 0.42, 7);
    const crownMat = new THREE.MeshStandardMaterial({
      color: "#123C69",
      emissive: "#24D8FF",
      emissiveIntensity: 0.22,
      roughness: 0.5,
    });

    const studentGeo = new THREE.CapsuleGeometry(0.05, 0.14, 4, 8);
    const studentMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      emissive: "#24D8FF",
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });

    const particleGeo = new THREE.BufferGeometry();
    const rand = createSeededRandom(42);
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cBlue = new THREE.Color("#258BFF");
    const cCyan = new THREE.Color("#24D8FF");
    const cViolet = new THREE.Color("#A855F7");

    for (let i = 0; i < particleCount; i++) {
      const radius = 3.2 + rand() * 5.2;
      const theta = rand() * Math.PI * 2;
      const y = (rand() - 0.3) * 4.5;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radius;

      const pick = rand();
      const col = pick < 0.4 ? cBlue : pick < 0.75 ? cCyan : cViolet;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });

    // Connection lines from buildings to central hub
    const linePoints: THREE.Vector3[] = [];
    for (const b of visibleBuildings) {
      linePoints.push(new THREE.Vector3(0, 0.22, 0));
      linePoints.push(new THREE.Vector3(b.pos[0], 0.22, b.pos[2]));
    }
    const pathLineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const pathLineMat = new THREE.LineBasicMaterial({
      color: "#24D8FF",
      transparent: true,
      opacity: 0.55,
    });

    return {
      baseGeo,
      baseMat,
      buildingMat,
      trunkGeo,
      trunkMat,
      crownGeo,
      crownMat,
      studentGeo,
      studentMat,
      particleGeo,
      particleMat,
      pathLineGeo,
      pathLineMat,
    };
  }, [isMobile, particleCount, visibleBuildings]);

  // Populate instanced meshes for trees & student avatars
  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (treesTrunkRef.current && treesCrownRef.current) {
      visibleTrees.forEach((pos, idx) => {
        dummy.position.set(pos[0], pos[1], pos[2]);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        treesTrunkRef.current!.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(pos[0], pos[1] + 0.28, pos[2]);
        dummy.updateMatrix();
        treesCrownRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      treesTrunkRef.current.instanceMatrix.needsUpdate = true;
      treesCrownRef.current.instanceMatrix.needsUpdate = true;
    }

    if (studentsRef.current && !isMobile) {
      STUDENT_POSITIONS.forEach((pos, idx) => {
        dummy.position.set(pos[0], pos[1], pos[2]);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        studentsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      studentsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [isMobile, visibleTrees]);

  // Dispose geometries and materials on unmount
  useEffect(() => {
    return () => {
      shared.baseGeo.dispose();
      shared.baseMat.dispose();
      shared.buildingMat.dispose();
      shared.trunkGeo.dispose();
      shared.trunkMat.dispose();
      shared.crownGeo.dispose();
      shared.crownMat.dispose();
      shared.studentGeo.dispose();
      shared.studentMat.dispose();
      shared.particleGeo.dispose();
      shared.particleMat.dispose();
      shared.pathLineGeo.dispose();
      shared.pathLineMat.dispose();
    };
  }, [shared]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const t = state.clock.elapsedTime;

    // Smooth pointer-driven subtle tilt
    pointerOffset.current.x = THREE.MathUtils.lerp(
      pointerOffset.current.x,
      pointer.x * 0.08,
      0.06
    );
    pointerOffset.current.y = THREE.MathUtils.lerp(
      pointerOffset.current.y,
      pointer.y * 0.05,
      0.06
    );

    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y =
        Math.sin(t * 0.22) * 0.12 + pointerOffset.current.x;
      rootGroupRef.current.rotation.x = pointerOffset.current.y * 0.5;
    }

    if (holoPRef.current) {
      holoPRef.current.position.y = 2.05 + Math.sin(t * 1.6) * 0.1;
      holoPRef.current.rotation.y += delta * 0.55;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.35;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <>
      <color attach="background" args={["#05091F"]} />
      <fog attach="fog" args={["#05091F", 9, 18]} />

      {/* Minimal, high-impact studio lighting (no heavy real-time shadow maps) */}
      <ambientLight intensity={0.7} color="#AAB6D3" />
      <directionalLight position={[5, 8, 5]} intensity={1.6} color="#FFFFFF" />
      <pointLight position={[0, 1.8, 0]} intensity={3.2} distance={7} color="#24D8FF" />
      <pointLight position={[2.8, 2.2, -1.5]} intensity={2.0} distance={6} color="#A855F7" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.25}
      />

      {/* Digital Universe Particle Field */}
      <points
        ref={particlesRef}
        geometry={shared.particleGeo}
        material={shared.particleMat}
      />

      <group ref={rootGroupRef} position={[0, -0.55, 0]}>
        {/* Baked-style contact shadow disc */}
        <mesh position={[0, -0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[4.4, 32]} />
          <meshBasicMaterial color="#020512" transparent opacity={0.65} />
        </mesh>

        {/* Campus Base Platform */}
        <mesh geometry={shared.baseGeo} material={shared.baseMat} position={[0, 0, 0]} />

        {/* Glowing Campus Perimeter Ring */}
        <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.72, 3.8, 48]} />
          <meshBasicMaterial color="#258BFF" transparent opacity={0.45} />
        </mesh>

        {/* Illuminated Pathways */}
        <lineSegments geometry={shared.pathLineGeo} material={shared.pathLineMat} />

        {/* Central Placement Hub */}
        <group position={[0, 0.15, 0]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.55, 0.68, 0.9, 8]} />
            <meshStandardMaterial
              color="#0F1E4D"
              emissive="#258BFF"
              emissiveIntensity={0.38}
              roughness={0.25}
              metalness={0.6}
            />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.38, 0.5, 0.16, 8]} />
            <meshStandardMaterial
              color="#24D8FF"
              emissive="#24D8FF"
              emissiveIntensity={0.9}
            />
          </mesh>
          {/* Rotating Orbital Ring */}
          <mesh ref={ringRef} position={[0, 0.65, 0]} rotation={[Math.PI / 2.3, 0, 0]}>
            <torusGeometry args={[1.05, 0.02, 12, 48]} />
            <meshBasicMaterial color="#24D8FF" transparent opacity={0.7} />
          </mesh>
        </group>

        {/* Modern Academic Buildings */}
        {visibleBuildings.map((b, i) => (
          <group key={i} position={b.pos}>
            <mesh material={shared.buildingMat}>
              <boxGeometry args={b.size} />
            </mesh>
            {/* Glowing Rooftop Accent Strip */}
            <mesh position={[0, b.size[1] / 2 + 0.03, 0]}>
              <boxGeometry args={[b.size[0] * 0.88, 0.05, b.size[2] * 0.88]} />
              <meshStandardMaterial
                color={b.accent}
                emissive={b.accent}
                emissiveIntensity={0.85}
              />
            </mesh>
          </group>
        ))}

        {/* Instanced Trees */}
        <instancedMesh
          ref={treesTrunkRef}
          args={[shared.trunkGeo, shared.trunkMat, visibleTrees.length]}
        />
        <instancedMesh
          ref={treesCrownRef}
          args={[shared.crownGeo, shared.crownMat, visibleTrees.length]}
        />

        {/* Instanced Student Avatars (desktop/tablet) */}
        {!isMobile && (
          <instancedMesh
            ref={studentsRef}
            args={[shared.studentGeo, shared.studentMat, STUDENT_POSITIONS.length]}
          />
        )}

        {/* Floating Holographic PlacePath 'P' Symbol */}
        <group ref={holoPRef} position={[0, 2.05, 0]}>
          {/* Outer holographic ring */}
          <mesh>
            <torusGeometry args={[0.56, 0.025, 12, 40]} />
            <meshStandardMaterial
              color="#A855F7"
              emissive="#A855F7"
              emissiveIntensity={1.1}
            />
          </mesh>
          {/* Vertical stem of P */}
          <mesh position={[-0.14, 0, 0]}>
            <boxGeometry args={[0.11, 0.56, 0.1]} />
            <meshStandardMaterial
              color="#24D8FF"
              emissive="#24D8FF"
              emissiveIntensity={1.2}
            />
          </mesh>
          {/* Top loop of P */}
          <mesh position={[0.04, 0.14, 0]}>
            <boxGeometry args={[0.28, 0.1, 0.1]} />
            <meshStandardMaterial
              color="#24D8FF"
              emissive="#24D8FF"
              emissiveIntensity={1.2}
            />
          </mesh>
          <mesh position={[0.15, 0.05, 0]}>
            <boxGeometry args={[0.1, 0.24, 0.1]} />
            <meshStandardMaterial
              color="#258BFF"
              emissive="#258BFF"
              emissiveIntensity={1.2}
            />
          </mesh>
          <mesh position={[0.04, -0.02, 0]}>
            <boxGeometry args={[0.26, 0.09, 0.1]} />
            <meshStandardMaterial
              color="#8855FF"
              emissive="#8855FF"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}
