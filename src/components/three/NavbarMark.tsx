"use client";

import { useEffect, useRef } from "react";
import "@/components/loading/whirl.css";

export function NavbarMark({ initials }: { initials: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const link = canvas?.closest("a");
    if (!canvas || !link) return;
    const target = canvas;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let generation = 0;
    let playing = false;
    let fallbackTimer = 0;
    let dispose: (() => void) | undefined;

    function stop() {
      generation++;
      playing = false;
      delete target.dataset.ready;
      delete target.dataset.fallback;
      window.clearTimeout(fallbackTimer);
      dispose?.();
      dispose = undefined;
    }

    function showFallback() {
      target.dataset.fallback = "true";
      fallbackTimer = window.setTimeout(stop, 1500);
    }

    function play() {
      if (playing || !motion.matches) return;
      const current = ++generation;
      playing = true;
      import("./brandScene").then(({ startBrandScene }) => {
        if (current !== generation) return;
        dispose = startBrandScene(target, () => { target.dataset.ready = "true"; }, stop);
        if (!dispose) showFallback();
      }).catch(() => {
        if (current === generation) showFallback();
      });
    }

    const intro = window.setTimeout(play, 4200);
    link.addEventListener("pointerenter", play);
    link.addEventListener("focus", play);
    motion.addEventListener("change", stop);
    return () => {
      window.clearTimeout(intro);
      link.removeEventListener("pointerenter", play);
      link.removeEventListener("focus", play);
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center">
      <canvas ref={canvasRef} className="peer pointer-events-none absolute -inset-1 size-11 opacity-0 data-[ready=true]:opacity-100" />
      <span className="whirl-double-ringed whirl-double-ringed--navbar pointer-events-none invisible peer-data-[fallback=true]:visible" />
      <span className="relative grid size-7 place-items-center rounded-md bg-[var(--color-accent)] text-xs font-bold text-[#0a0a0a]">
        {initials}
      </span>
    </span>
  );
}
