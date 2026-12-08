"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { ArrowUpRight, Camera, X } from "lucide-react";
import {
  CAMERA_PRESETS,
  CampusScene,
  type CameraPresetId,
  type CampusBuildingInfo,
} from "./CampusScene";
import { CampusFallback } from "./CampusFallback";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface CampusCanvasProps {
  onInspectModule?: (moduleId: string) => void;
}

const PRESET_ORDER: CameraPresetId[] = ["overview", "hub", "aerial", "campus"];

export function CampusCanvas({ onInspectModule }: CampusCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { checked, supported } = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>("overview");
  const [presetNonce, setPresetNonce] = useState(0);
  const [selectedBuilding, setSelectedBuilding] =
    useState<CampusBuildingInfo | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  if (!checked) {
    return <CampusFallback isSkeleton />;
  }

  if (!supported || contextLost) {
    return <CampusFallback />;
  }

  const shouldAnimate = isVisible && isTabActive && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full touch-pan-y"
    >
      <div aria-hidden="true" className="h-full w-full">
        <WebGLErrorBoundary fallback={<CampusFallback />}>
          <Canvas
            dpr={[1, 2]}
            frameloop={shouldAnimate ? "always" : "demand"}
            camera={{ position: [0.25, 0.95, 6.2], fov: 40, near: 0.1, far: 40 }}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
            }}
            onCreated={({ gl }) => {
              const canvasEl = gl.domElement;
              const handleLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              canvasEl.addEventListener("webglcontextlost", handleLost, false);
            }}
            style={{ touchAction: "pan-y", background: "transparent" }}
          >
            <CampusScene
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              cameraPreset={cameraPreset}
              presetNonce={presetNonce}
              selectedBuildingId={selectedBuilding?.id ?? null}
              onSelectBuilding={setSelectedBuilding}
            />
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      {/* Bottom Interactive 3D HUD */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-30 flex flex-wrap items-end justify-between gap-2 sm:inset-x-8">
        {selectedBuilding ? (
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-[#0F172A]/15 bg-white/90 px-4 py-2 text-[#0F172A] backdrop-blur-md shadow-lg">
            <div className="min-w-0">
              <p className="text-xs font-bold truncate">
                {selectedBuilding.name}
              </p>
              <p className="text-[11px] text-[#475569] truncate">
                {selectedBuilding.subtitle}
              </p>
            </div>
            {onInspectModule && (
              <button
                type="button"
                onClick={() => onInspectModule(selectedBuilding.moduleId)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#258BFF] cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelectedBuilding(null)}
              aria-label="Close core details"
              className="rounded-lg p-1 text-[#475569] hover:bg-black/5 hover:text-[#0F172A] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div />
        )}

        {/* Camera Viewpoint Presets */}
        <div
          role="group"
          aria-label="3D camera viewpoints"
          className="pointer-events-auto ml-auto inline-flex items-center gap-1 rounded-full border border-[#0F172A]/10 bg-white/75 p-1 backdrop-blur-md shadow-sm"
        >
          <Camera className="ml-2 h-3.5 w-3.5 text-[#334155]" aria-hidden="true" />
          {PRESET_ORDER.map((id) => {
            const active = cameraPreset === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setCameraPreset(id);
                  setPresetNonce((n) => n + 1);
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0F172A] text-white"
                    : "text-[#334155] hover:text-[#0F172A]"
                }`}
              >
                {CAMERA_PRESETS[id].label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
