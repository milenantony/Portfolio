"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/lib/data";

import "./whirl.css";

type LoadingScreenProps = {
  startup?: boolean;
  onSceneReady?: () => void;
};

export function LoadingScreen({ startup = false, onSceneReady }: LoadingScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      setElapsed((performance.now() - startedAt) / 1000);
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!startup || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = true;
    let dispose: (() => void) | undefined;
    import("./stackScene").then(({ startStackScene }) => {
      if (!active) return;
      dispose = startStackScene(canvas, () => {
        if (!active) return;
        setSceneReady(true);
        onSceneReady?.();
      });
    }).catch(() => {
      // The Whirl fallback remains visible if the WebGL scene cannot load.
    });

    return () => {
      active = false;
      dispose?.();
    };
  }, [startup, onSceneReady]);

  return (
    <div className={cn("fixed inset-0 z-[100] grid place-items-center bg-[var(--color-bg)]", startup && "startup-loader")} role="status">
      <div className="flex flex-col items-center gap-8">
        <div className={cn("relative grid place-items-center", startup && "size-52 sm:size-60")} aria-hidden="true">
          {startup && (
            <canvas ref={canvasRef} className={cn("absolute inset-0 size-full", !sceneReady && "invisible")} />
          )}
          <div className={cn("whirl-double-ringed", sceneReady && "invisible")}>
            <span className="font-[family-name:var(--font-mono)] text-lg font-semibold text-[var(--color-ink)]">
              {personalInfo.initials}
            </span>
          </div>
        </div>
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-sm font-medium text-[var(--color-muted)]">
            {sceneReady && <span className="whirl-double-ringed whirl-double-ringed--compact" aria-hidden="true" />}
            Loading page…
          </p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--color-ink)]" aria-hidden="true">
            {elapsed.toFixed(1)}s elapsed
          </p>
        </div>
      </div>
    </div>
  );
}
