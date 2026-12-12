"use client";

import {
  Component,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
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
      <div className="animate-float-soft relative flex h-56 w-56 items-center justify-center rounded-full border border-ocean/15 bg-[radial-gradient(circle_at_32%_25%,rgba(255,255,255,0.95),rgba(186,230,248,0.45)_45%,transparent_72%)] shadow-[0_30px_80px_-35px_rgba(23,134,189,0.55)] sm:h-72 sm:w-72">
        <div className="absolute inset-8 rounded-full border border-ocean/10" />
        <div className="absolute bottom-[18%] left-1/2 h-16 w-32 -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(10,39,64,0.22),transparent_70%)] blur-lg" />
        <ToothIcon className="relative h-24 w-24 text-ocean drop-shadow-[0_10px_24px_rgba(23,134,189,0.35)] sm:h-32 sm:w-32" />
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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (supported !== true) return;

    void import("@/components/3d/ToothModel");

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 900 });
      return () => win.cancelIdleCallback?.(id);
    }

    const id = window.setTimeout(() => setReady(true), 250);
    return () => window.clearTimeout(id);
  }, [supported]);

  return (
    <div className="relative h-full w-full">
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-sky-300/15 blur-3xl" />
      <div className="relative h-full w-full">
        {supported === true && ready ? (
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
