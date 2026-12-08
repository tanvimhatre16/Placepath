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
    name: "Company DNA Array",
    subtitle: "48+ hiring profiles & round weights",
    moduleId: "company-dna-profile",
    pos: [-1.1, 0.2, 0.4],
    size: [0.4, 1.0, 0.4],
    accent: "#258BFF",
  },
  {
    id: "readiness-core",
    name: "Readiness Passport Core",
    subtitle: "Live skill index & eligibility",
    moduleId: "placement-readiness-passport",
    pos: [0, 0.4, 0],
    size: [0.6, 1.4, 0.6],
    accent: "#24D8FF",
  },
  {
    id: "interview-bank",
    name: "Interview Memory Vault",
    subtitle: "Verified round-by-round archives",
    moduleId: "interview-memory-bank",
    pos: [1.1, 0.2, -0.3],
    size: [0.4, 1.0, 0.4],
    accent: "#8855FF",
  },
];

export const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; position: [number, number, number]; target: [number, number, number] }
> = {
  overview: {
    label: "Hero",
    position: [0.25, 0.95, 6.2],
    target: [0, 0.35, 0],
  },
  hub: {
    label: "Core",
    position: [1.8, 0.65, 3.6],
    target: [0, -0.15, 0],
  },
  aerial: {
    label: "Top",
    position: [0.1, 5.2, 3.2],
    target: [0, 0.2, 0],
  },
  campus: {
    label: "Angle",
    position: [-3.4, 1.35, 4.6],
    target: [0, 0.25, 0],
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

const ROD_OFFSETS: [number, number, number][] = [
  [-0.56, 0.28, -0.32],
  [-0.18, 0.46, -0.45],
  [0.24, 0.42, -0.42],
  [0.58, 0.26, -0.26],
  [-0.46, 0.34, 0.16],
  [0.0, 0.56, 0.0],
  [0.48, 0.32, 0.18],
  [-0.22, 0.22, 0.46],
  [0.25, 0.24, 0.44],
];

const BOLT_COUNT = 18;

export function CampusScene({
  isMobile,
  reducedMotion,
  cameraPreset,
  presetNonce,
  selectedBuildingId,
  onSelectBuilding,
}: CampusSceneProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const boltsRef = useRef<THREE.InstancedMesh>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const isTransitioningCamera = useRef(false);
  const desiredCamPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.position));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));

  const [hovered, setHovered] = useState(false);
  const { pointer, camera } = useThree();

  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPreset];
    desiredCamPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    isTransitioningCamera.current = true;
  }, [cameraPreset, presetNonce]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  const materials = useMemo(() => {
    const chrome = new THREE.MeshPhysicalMaterial({
      color: "#EDF2F8",
      metalness: 0.94,
      roughness: 0.13,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.45,
    });

    const brushedSteel = new THREE.MeshStandardMaterial({
      color: "#B9C5D6",
      metalness: 0.88,
      roughness: 0.24,
      envMapIntensity: 1.2,
    });

    const darkAnodized = new THREE.MeshStandardMaterial({
      color: "#1B2230",
      metalness: 0.82,
      roughness: 0.28,
      envMapIntensity: 1.0,
    });

    const coreGlow = new THREE.MeshStandardMaterial({
      color: "#24D8FF",
      emissive: "#258BFF",
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.3,
    });

    const boltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.16, 6);

    return { chrome, brushedSteel, darkAnodized, coreGlow, boltGeo };
  }, []);

  useEffect(() => {
    if (!boltsRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < BOLT_COUNT; i++) {
      const angle = (i / BOLT_COUNT) * Math.PI * 2;
      const r = 1.46;
      dummy.position.set(Math.cos(angle) * r, -0.35, Math.sin(angle) * r);
      dummy.rotation.set(0, -angle, 0);
      dummy.updateMatrix();
      boltsRef.current.setMatrixAt(i, dummy.matrix);
    }
    boltsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useEffect(() => {
    return () => {
      materials.chrome.dispose();
      materials.brushedSteel.dispose();
      materials.darkAnodized.dispose();
      materials.coreGlow.dispose();
      materials.boltGeo.dispose();
    };
  }, [materials]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (isTransitioningCamera.current && controlsRef.current) {
      const alpha = reducedMotion ? 1 : 0.08;
      camera.position.lerp(desiredCamPos.current, alpha);
      controlsRef.current.target.lerp(desiredTarget.current, alpha);
      controlsRef.current.update();
      if (
        camera.position.distanceToSquared(desiredCamPos.current) < 0.0009 &&
        controlsRef.current.target.distanceToSquared(desiredTarget.current) < 0.0009
      ) {
        isTransitioningCamera.current = false;
      }
    }

    if (reducedMotion) return;

    pointerOffset.current.x = THREE.MathUtils.lerp(
      pointerOffset.current.x,
      pointer.x * 0.14,
      0.06
    );
    pointerOffset.current.y = THREE.MathUtils.lerp(
      pointerOffset.current.y,
      pointer.y * 0.06,
      0.06
    );

    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y =
        Math.sin(t * 0.25) * 0.12 + pointerOffset.current.x;
      rootGroupRef.current.rotation.x = pointerOffset.current.y * 0.35;
    }

    if (coreRingRef.current) {
      coreRingRef.current.rotation.z += delta * 0.35;
    }
  });

  const visibleRods = isMobile ? ROD_OFFSETS.slice(0, 6) : ROD_OFFSETS;

  return (
    <>
      {/* Crisp Daylight Studio IBL Environment for Realistic Chrome Reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFFFFF"
          position={[0, 7, 3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#8EC5FF"
          position={[-7, 3, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFF3E0"
          position={[7, -1, 3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[8, 6, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#24D8FF"
          position={[0, -4, 4]}
          target={[0, 0, 0]}
          scale={[5, 5, 1]}
        />
      </Environment>

      <ambientLight intensity={0.85} color="#EAF1FA" />
      <directionalLight position={[5, 8, 6]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-6, 3, 4]} intensity={1.1} color="#9AC5FF" />
      <pointLight position={[0, -0.6, 1.5]} intensity={2.4} distance={6} color="#24D8FF" />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.95}
        onStart={() => {
          isTransitioningCamera.current = false;
        }}
      />

      {/* Monumental Centered Chrome PlacePath Core Spire */}
      <group
        ref={rootGroupRef}
        position={[0, -0.95, 0]}
        scale={isMobile ? 0.84 : 1}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectBuilding(
            selectedBuildingId ? null : CAMPUS_BUILDINGS[1]
          );
        }}
      >
        {/* Lower Pressure Vessel Base Cylinder */}
        <mesh position={[0, -1.25, 0]} material={materials.brushedSteel}>
          <cylinderGeometry args={[1.32, 1.38, 1.65, 48]} />
        </mesh>

        {/* Precision Bolted Flange Ring */}
        <mesh position={[0, -0.38, 0]} material={materials.chrome}>
          <cylinderGeometry args={[1.52, 1.52, 0.16, 48]} />
        </mesh>
        <instancedMesh
          ref={boltsRef}
          args={[materials.boltGeo, materials.darkAnodized, BOLT_COUNT]}
        />

        {/* Cutaway Hemispherical Chrome Dome (Back/Side Shell) */}
        <mesh
          position={[0, -0.3, 0]}
          rotation={[0, -Math.PI * 0.72, 0]}
          material={materials.chrome}
        >
          <sphereGeometry
            args={[1.34, 48, 32, 0, Math.PI * 1.44, 0, Math.PI * 0.5]}
          />
        </mesh>

        {/* Inner Cutaway Rim Thickness */}
        <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.darkAnodized}>
          <ringGeometry args={[1.05, 1.32, 48]} />
        </mesh>

        {/* Internal Hexagonal Core Lattice */}
        <mesh position={[0, -0.78, 0]} material={materials.darkAnodized}>
          <cylinderGeometry args={[0.92, 0.92, 0.85, 6]} />
        </mesh>

        {/* Glowing Energy Core Ring Inside Chamber */}
        <mesh
          ref={coreRingRef}
          position={[0, -0.45, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.coreGlow}
        >
          <torusGeometry args={[0.88, 0.028, 12, 48]} />
        </mesh>

        {/* Vertical Precision Chrome & Carbon Control Rods */}
        {visibleRods.map(([rx, topOffset, rz], idx) => {
          const totalHeight = 2.65 + topOffset;
          const centerY = -0.35 + totalHeight / 2;
          return (
            <group key={idx} position={[rx, 0, rz]}>
              {/* Dark inner drive shaft */}
              <mesh position={[0, -0.1, 0]} material={materials.darkAnodized}>
                <cylinderGeometry args={[0.045, 0.045, 1.4, 16]} />
              </mesh>
              {/* Polished Chrome Upper Column */}
              <mesh position={[0, centerY + 0.35, 0]} material={materials.chrome}>
                <cylinderGeometry args={[0.088, 0.088, totalHeight * 0.65, 24]} />
              </mesh>
              {/* Machined Top Cap */}
              <mesh position={[0, centerY + 0.35 + (totalHeight * 0.65) / 2 + 0.06, 0]} material={materials.brushedSteel}>
                <cylinderGeometry args={[0.115, 0.1, 0.12, 24]} />
              </mesh>
              {/* Glowing Cyan Tip Collar */}
              <mesh position={[0, centerY + 0.35 + (totalHeight * 0.65) / 2, 0]} material={materials.coreGlow}>
                <cylinderGeometry args={[0.095, 0.095, 0.025, 20]} />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}
