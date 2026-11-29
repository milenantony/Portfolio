"use client";

import { useEffect, useRef } from "react";
import type { SectionMotif } from "./sectionScene";

export function TimelineAccent({ motif }: { motif: Extract<SectionMotif, "experience" | "certifications"> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let visible = false;
    let generation = 0;
    let dispose: (() => void) | undefined;

    function sync() {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (!visible || !motion.matches || !canvas) return;

      const target = canvas;
      import("./sectionScene").then(({ startSectionScene }) => {
        if (current === generation) dispose = startSectionScene(target, () => motif, motif);
      }).catch(() => {
        // The timeline remains readable without WebGL.
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      generation++;
      dispose?.();
    };
  }, [motif]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none size-20 shrink-0 motion-reduce:hidden sm:size-32" />;
}
