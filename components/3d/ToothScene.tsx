"use client";

import { Component, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";
import ToothIcon from "@/components/common/ToothIcon";

const ToothModel = dynamic(() => import("@/components/3d/ToothModel"), {
  ssr: false,
  loading: () => <ToothFallback />,
});

class ModelErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function ToothFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      role="img"
      aria-label="Three-dimensional tooth model"
    >
      <div className="animate-float-soft relative flex h-56 w-56 items-center justify-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_32%_25%,rgba(255,255,255,0.55),rgba(186,230,248,0.12)_45%,transparent_70%)] shadow-[0_0_90px_-25px_rgba(120,214,245,0.85)] sm:h-72 sm:w-72">
        <div className="absolute inset-8 rounded-full border border-white/10" />
        <div className="absolute bottom-[18%] left-1/2 h-16 w-32 -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(6,42,66,0.45),transparent_70%)] blur-lg" />
        <ToothIcon className="relative h-24 w-24 text-white/90 drop-shadow-[0_0_22px_rgba(160,225,250,0.9)] sm:h-32 sm:w-32" />
      </div>
    </div>
  );
}

function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

const subscribe = () => () => {};

export default function ToothScene() {
  const supported = useSyncExternalStore(
    subscribe,
    detectWebGL,
    () => null,
  );

  return (
    <div className="relative h-full w-full">
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-sky-300/15 blur-3xl" />
      <div className="relative h-full w-full">
        {supported === false ? (
          <ToothFallback />
        ) : supported === true ? (
          <ModelErrorBoundary fallback={<ToothFallback />}>
            <ToothModel />
          </ModelErrorBoundary>
        ) : (
          <ToothFallback />
        )}
      </div>
    </div>
  );
}
