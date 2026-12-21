"use client";

import { Component, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

import type { SceneModel } from "./Canvas3D";

/** three.js + react-three-fiber arrivano in un chunk separato, solo nel browser. */
const Canvas3D = dynamic(() => import("./Canvas3D"), { ssr: false });

/** Senza WebGL (o se il contesto fallisce) la scena sparisce: è solo decorativa. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

/** Esegue `callback` quando il browser è libero (dopo LCP e idratazione), con un tetto di attesa. */
function whenIdle(callback: () => void) {
  const w = window as IdleWindow;
  if (w.requestIdleCallback && w.cancelIdleCallback) {
    const handle = w.requestIdleCallback(callback, { timeout: 1500 });
    return () => w.cancelIdleCallback?.(handle);
  }
  const handle = window.setTimeout(callback, 300);
  return () => window.clearTimeout(handle);
}

export type Scene3DProps = {
  model: SceneModel;
  /** Media query sotto la quale la scena non viene nemmeno scaricata. */
  media?: string;
  /** Classi del contenitore (posizione e dimensioni). Il contenitore è sempre aria-hidden. */
  className?: string;
  /** Alone azzurro sfocato dietro l'attrezzo. */
  glow?: boolean;
};

/**
 * Elemento 3D decorativo. Il codice WebGL si scarica solo se:
 * - la media query è soddisfatta (niente 3D su schermi piccoli);
 * - il contenitore si avvicina al viewport (rootMargin 300px);
 * - il browser è inattivo (non compete con LCP e idratazione).
 * Il render loop gira solo mentre la scena è visibile; con prefers-reduced-motion
 * si disegna un solo fotogramma in posa.
 */
export function Scene3D({ model, media = "(min-width: 64rem)", className, glow = false }: Scene3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const matches = useMediaQuery(media);
  const still = useReducedMotion() === true;
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [matches]);

  useEffect(() => {
    if (!near || mounted) return;
    return whenIdle(() => setMounted(true));
  }, [near, mounted]);

  const show = matches && mounted;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "transition-opacity duration-1000 ease-boom motion-reduce:transition-none",
        ready && show ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {glow ? (
        <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgb(56_182_245/0.3),transparent)] blur-2xl" />
      ) : null}
      {show ? (
        <SceneBoundary>
          <Canvas3D model={model} active={inView} still={still} onReady={() => setReady(true)} />
        </SceneBoundary>
      ) : null}
    </div>
  );
}
