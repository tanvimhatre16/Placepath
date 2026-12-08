"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type CameraPresetId = "overview" | "hub" | "aerial" | "campus";

export interface CampusBuildingInfo {
  id: string;
  name: string;
  subtitle: string;
  moduleId: string;
  pos: [number, number, number];
  size: [number, number, number];
  accent: string;
}

export const CAMPUS_BUILDINGS: CampusBuildingInfo[] = [
  {
    id: "company-dna",
    name: "Company DNA Lab",
    subtitle: "48+ hiring profiles & round weights",
    moduleId: "company-dna-profile",
    pos: [-2.0, 0.58, -1.1],
    size: [1.05, 1.16, 0.9],
    accent: "#258BFF",
  },
  {
    id: "readiness-core",
    name: "Readiness Passport Tower",
    subtitle: "Live skill index & eligibility",
    moduleId: "placement-readiness-passport",
    pos: [2.05, 0.72, -1.0],
    size: [1.1, 1.44, 0.95],
    accent: "#8855FF",
  },
  {
    id: "peer-exchange",
    name: "Peer Exchange Commons",
    subtitle: "Collaborative prep pods & mocks",
    moduleId: "peer-skill-exchange",
    pos: [-1.85, 0.48, 1.35],
    size: [0.95, 0.96, 0.85],
    accent: "#24D8FF",
  },
  {
    id: "interview-bank",
    name: "Interview Memory Vault",
    subtitle: "Verified round-by-round archives",
    moduleId: "interview-memory-bank",
    pos: [1.85, 0.54, 1.3],
    size: [1.0, 1.08, 0.9],
    accent: "#A855F7",
  },
  {
    id: "pattern-engine",
    name: "Pattern Evolution Center",
    subtitle: "Cohort trend & cutoff analytics",
    moduleId: "interview-pattern-evolution",
    pos: [0.0, 0.45, -2.15],
    size: [1.28, 0.9, 0.8],
    accent: "#258BFF",
  },
];

export const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; position: [number, number, number]; target: [number, number, number] }
> = {
  overview: {
    label: "Overview",
    position: [4.8, 3.6, 5.4],
    target: [0, 0.25, 0],
  },
  hub: {
    label: "Hub Core",
    position: [2.1, 2.2, 2.6],
    target: [0, 0.95, 0],
  },
  aerial: {
    label: "Aerial",
    position: [0.2, 6.2, 3.4],
    target: [0, 0, 0],
  },
  campus: {
    label: "Street",
    position: [-3.9, 1.65, 4.2],
    target: [0, 0.5, 0],
  },
};

interface CampusSceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
  cameraPreset: CameraPresetId;
  presetNonce: number;
  selectedBuildingId: string | null;
  onSelectBuilding: (building: CampusBuildingInfo | null) => void;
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

function createSeededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function CampusScene({
  isMobile,
  reducedMotion,
  cameraPreset,
  presetNonce,
  selectedBuildingId,
  onSelectBuilding,
}: CampusSceneProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const holoPRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerGyroRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const treesTrunkRef = useRef<THREE.InstancedMesh>(null);
  const treesCrownRef = useRef<THREE.InstancedMesh>(null);
  const studentsRef = useRef<THREE.InstancedMesh>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const buildingRefs = useRef<(THREE.Group | null)[]>([]);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const isTransitioningCamera = useRef(false);
  const desiredCamPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.position));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { pointer, camera } = useThree();

  const particleCount = isMobile ? 160 : 620;
  const visibleBuildings = isMobile ? CAMPUS_BUILDINGS.slice(0, 3) : CAMPUS_BUILDINGS;
  const visibleTrees = isMobile ? TREE_POSITIONS.slice(0, 6) : TREE_POSITIONS;

  // Trigger smooth camera preset transition when preset changes
  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPreset];
    desiredCamPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    isTransitioningCamera.current = true;
  }, [cameraPreset, presetNonce]);

  // Cursor feedback on hover
  useEffect(() => {
    document.body.style.cursor = hoveredId ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredId]);

  // Shared geometries & materials for clean reuse and explicit disposal
  const shared = useMemo(() => {
    const baseGeo = new THREE.CylinderGeometry(3.85, 4.2, 0.26, 48);
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: "#0A1230",
      roughness: 0.38,
      metalness: 0.55,
      clearcoat: 0.65,
      clearcoatRoughness: 0.25,
    });

    const buildingMat = new THREE.MeshPhysicalMaterial({
      color: "#111E4D",
      roughness: 0.2,
      metalness: 0.45,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
    });

    const podiumMat = new THREE.MeshStandardMaterial({
      color: "#09112C",
      roughness: 0.5,
      metalness: 0.4,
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
      emissiveIntensity: 0.24,
      roughness: 0.45,
    });

    const studentGeo = new THREE.CapsuleGeometry(0.05, 0.14, 4, 8);
    const studentMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      emissive: "#24D8FF",
      emissiveIntensity: 0.5,
      roughness: 0.25,
    });

    const pulseGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: "#24D8FF",
      transparent: true,
      opacity: 0.92,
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
      opacity: 0.82,
      depthWrite: false,
    });

    const linePoints: THREE.Vector3[] = [];
    for (const b of visibleBuildings) {
      linePoints.push(new THREE.Vector3(0, 0.22, 0));
      linePoints.push(new THREE.Vector3(b.pos[0], 0.22, b.pos[2]));
    }
    const pathLineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const pathLineMat = new THREE.LineBasicMaterial({
      color: "#24D8FF",
      transparent: true,
      opacity: 0.65,
    });

    return {
      baseGeo,
      baseMat,
      buildingMat,
      podiumMat,
      trunkGeo,
      trunkMat,
      crownGeo,
      crownMat,
      studentGeo,
      studentMat,
      pulseGeo,
      pulseMat,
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
      shared.podiumMat.dispose();
      shared.trunkGeo.dispose();
      shared.trunkMat.dispose();
      shared.crownGeo.dispose();
      shared.crownMat.dispose();
      shared.studentGeo.dispose();
      shared.studentMat.dispose();
      shared.pulseGeo.dispose();
      shared.pulseMat.dispose();
      shared.particleGeo.dispose();
      shared.particleMat.dispose();
      shared.pathLineGeo.dispose();
      shared.pathLineMat.dispose();
    };
  }, [shared]);

  const pulseDummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Smooth camera preset interpolation (works even if reducedMotion is on)
    if (isTransitioningCamera.current && controlsRef.current) {
      const alpha = reducedMotion ? 1 : 0.08;
      camera.position.lerp(desiredCamPos.current, alpha);
      controlsRef.current.target.lerp(desiredTarget.current, alpha);
      controlsRef.current.update();
      if (
        camera.position.distanceTo(desiredCamPos.current) < 0.03 &&
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
      ) {
        isTransitioningCamera.current = false;
      }
    }

    // Smooth hover/select scale on interactive buildings
    visibleBuildings.forEach((b, i) => {
      const group = buildingRefs.current[i];
      if (!group) return;
      const isHighlighted = hoveredId === b.id || selectedBuildingId === b.id;
      const targetScale = isHighlighted ? 1.07 : 1;
      group.scale.x = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.14);
      group.scale.y = THREE.MathUtils.lerp(group.scale.y, targetScale, 0.14);
      group.scale.z = THREE.MathUtils.lerp(group.scale.z, targetScale, 0.14);
    });

    if (reducedMotion) return;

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
      holoPRef.current.position.y = 2.08 + Math.sin(t * 1.6) * 0.1;
      holoPRef.current.rotation.y += delta * 0.55;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.42;
    }

    if (outerGyroRef.current) {
      outerGyroRef.current.rotation.x += delta * 0.25;
      outerGyroRef.current.rotation.y -= delta * 0.32;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.04;
    }

    // Animate data-pulse spheres traveling along pathways to central hub
    if (pulsesRef.current) {
      visibleBuildings.forEach((b, idx) => {
        const progress = (t * 0.45 + idx * 0.22) % 1;
        const x = THREE.MathUtils.lerp(b.pos[0], 0, progress);
        const z = THREE.MathUtils.lerp(b.pos[2], 0, progress);
        const arcY = 0.24 + Math.sin(progress * Math.PI) * 0.16;
        pulseDummy.position.set(x, arcY, z);
        const s = 0.75 + Math.sin(progress * Math.PI) * 0.5;
        pulseDummy.scale.setScalar(s);
        pulseDummy.updateMatrix();
        pulsesRef.current!.setMatrixAt(idx, pulseDummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <color attach="background" args={["#05091F"]} />
      <fog attach="fog" args={["#05091F", 9, 18]} />

      {/* Procedural Studio IBL Environment (zero external HDRI fetches) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#24D8FF"
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#258BFF"
          position={[-6, 2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#A855F7"
          position={[5, 3, -3]}
          target={[0, 0, 0]}
          scale={[4, 4, 1]}
        />
      </Environment>

      {/* Studio Lighting Rig */}
      <ambientLight intensity={0.55} color="#AAB6D3" />
      <directionalLight position={[5, 8, 5]} intensity={1.7} color="#FFFFFF" />
      <pointLight position={[0, 1.8, 0]} intensity={3.4} distance={7.5} color="#24D8FF" />
      <pointLight position={[2.8, 2.2, -1.5]} intensity={2.2} distance={6.5} color="#A855F7" />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.2}
        onStart={() => {
          isTransitioningCamera.current = false;
        }}
      />

      {/* Digital Universe Particle Field */}
      <points
        ref={particlesRef}
        geometry={shared.particleGeo}
        material={shared.particleMat}
      />

      <group ref={rootGroupRef} position={[0, -0.55, 0]}>
        {/* Baked-style contact shadow disc */}
        <mesh position={[0, -0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[4.55, 40]} />
          <meshBasicMaterial color="#020512" transparent opacity={0.7} />
        </mesh>

        {/* Campus Base Platform */}
        <mesh geometry={shared.baseGeo} material={shared.baseMat} position={[0, 0, 0]} />

        {/* Glowing Campus Perimeter Rings */}
        <mesh position={[0, 0.135, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.72, 3.82, 64]} />
          <meshBasicMaterial color="#258BFF" transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.55, 2.59, 48]} />
          <meshBasicMaterial color="#8855FF" transparent opacity={0.3} />
        </mesh>

        {/* Illuminated Pathways */}
        <lineSegments geometry={shared.pathLineGeo} material={shared.pathLineMat} />

        {/* Animated Data Pulses along Pathways */}
        <instancedMesh
          ref={pulsesRef}
          args={[shared.pulseGeo, shared.pulseMat, visibleBuildings.length]}
        />

        {/* Central Placement Hub */}
        <group position={[0, 0.15, 0]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.55, 0.72, 0.9, 8]} />
            <meshPhysicalMaterial
              color="#0F1E4D"
              emissive="#258BFF"
              emissiveIntensity={0.4}
              roughness={0.2}
              metalness={0.65}
              clearcoat={0.85}
            />
          </mesh>
          <mesh position={[0, 0.94, 0]}>
            <cylinderGeometry args={[0.38, 0.5, 0.16, 8]} />
            <meshStandardMaterial
              color="#24D8FF"
              emissive="#24D8FF"
              emissiveIntensity={0.95}
            />
          </mesh>
          {/* Rotating Orbital Rings (Gyroscope) */}
          <mesh ref={ringRef} position={[0, 0.65, 0]} rotation={[Math.PI / 2.3, 0, 0]}>
            <torusGeometry args={[1.08, 0.022, 12, 56]} />
            <meshBasicMaterial color="#24D8FF" transparent opacity={0.78} />
          </mesh>
          <mesh ref={outerGyroRef} position={[0, 0.75, 0]} rotation={[Math.PI / 3.2, 0.4, 0]}>
            <torusGeometry args={[1.32, 0.016, 10, 56]} />
            <meshBasicMaterial color="#A855F7" transparent opacity={0.55} />
          </mesh>
        </group>

        {/* Interactive Modern Academic Buildings */}
        {visibleBuildings.map((b, i) => {
          const isHighlighted = hoveredId === b.id || selectedBuildingId === b.id;
          return (
            <group
              key={b.id}
              ref={(el) => {
                buildingRefs.current[i] = el;
              }}
              position={b.pos}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(b.id);
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                setHoveredId((prev) => (prev === b.id ? null : prev));
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectBuilding(selectedBuildingId === b.id ? null : b);
              }}
            >
              {/* Tiered Podium Base */}
              <mesh
                material={shared.podiumMat}
                position={[0, -b.size[1] / 2 + 0.07, 0]}
              >
                <boxGeometry args={[b.size[0] * 1.12, 0.14, b.size[2] * 1.12]} />
              </mesh>

              {/* Main Glass-Clad Tower */}
              <mesh material={shared.buildingMat}>
                <boxGeometry args={b.size} />
              </mesh>

              {/* Horizontal Architectural Window Bands */}
              {[-0.18, 0.12].map((yOff, bandIdx) => (
                <mesh key={bandIdx} position={[0, yOff * b.size[1], 0]}>
                  <boxGeometry
                    args={[b.size[0] + 0.015, 0.055, b.size[2] + 0.015]}
                  />
                  <meshStandardMaterial
                    color={b.accent}
                    emissive={b.accent}
                    emissiveIntensity={isHighlighted ? 1.45 : 0.65}
                  />
                </mesh>
              ))}

              {/* Glowing Rooftop Crown */}
              <mesh position={[0, b.size[1] / 2 + 0.035, 0]}>
                <boxGeometry args={[b.size[0] * 0.88, 0.055, b.size[2] * 0.88]} />
                <meshStandardMaterial
                  color={b.accent}
                  emissive={b.accent}
                  emissiveIntensity={isHighlighted ? 1.6 : 0.9}
                />
              </mesh>

              {/* Rooftop Beacon Spire */}
              <mesh position={[0, b.size[1] / 2 + 0.16, 0]}>
                <cylinderGeometry args={[0.015, 0.025, 0.22, 6]} />
                <meshStandardMaterial
                  color={b.accent}
                  emissive={b.accent}
                  emissiveIntensity={1.1}
                />
              </mesh>
            </group>
          );
        })}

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
        <group ref={holoPRef} position={[0, 2.08, 0]}>
          <mesh>
            <torusGeometry args={[0.58, 0.026, 12, 48]} />
            <meshStandardMaterial
              color="#A855F7"
              emissive="#A855F7"
              emissiveIntensity={1.15}
            />
          </mesh>
          <mesh position={[-0.14, 0, 0]}>
            <boxGeometry args={[0.11, 0.56, 0.1]} />
            <meshStandardMaterial
              color="#24D8FF"
              emissive="#24D8FF"
              emissiveIntensity={1.25}
            />
          </mesh>
          <mesh position={[0.04, 0.14, 0]}>
            <boxGeometry args={[0.28, 0.1, 0.1]} />
            <meshStandardMaterial
              color="#24D8FF"
              emissive="#24D8FF"
              emissiveIntensity={1.25}
            />
          </mesh>
          <mesh position={[0.15, 0.05, 0]}>
            <boxGeometry args={[0.1, 0.24, 0.1]} />
            <meshStandardMaterial
              color="#258BFF"
              emissive="#258BFF"
              emissiveIntensity={1.25}
            />
          </mesh>
          <mesh position={[0.04, -0.02, 0]}>
            <boxGeometry args={[0.26, 0.09, 0.1]} />
            <meshStandardMaterial
              color="#8855FF"
              emissive="#8855FF"
              emissiveIntensity={1.25}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}
