"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { SectionMotif } from "./sectionScene";

const sectionIds = new Set<string>([
  "home", "projects", "about", "skills", "contact",
]);

export function SectionAmbience() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const section = useRef<SectionMotif | null>("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#main-content > section"))
      .filter((element) => sectionIds.has(element.id));
    const project = pathname.startsWith("/projects/")
      ? document.querySelector<HTMLElement>("#main-content > article")
      : null;
    let frame = 0;

    function pickSection() {
      frame = 0;
      const anchor = window.innerHeight * 0.42;
      const visible = sections.find((element) => {
        const bounds = element.getBoundingClientRect();
        return bounds.top <= anchor && bounds.bottom > anchor;
      });

      if (visible) {
        section.current = visible.id as SectionMotif;
        return;
      }

      const projectBounds = project?.getBoundingClientRect();
      section.current = projectBounds && projectBounds.top <= anchor && projectBounds.bottom > anchor
        ? "projects"
        : null;
    }

    function queueUpdate() {
      if (!frame) frame = window.requestAnimationFrame(pickSection);
    }

    pickSection();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    return () => {
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const available = window.matchMedia("(min-width: 80rem) and (prefers-reduced-motion: no-preference)");
    let active = true;
    let generation = 0;
    let timer = 0;
    let dispose: (() => void) | undefined;

    function stop() {
      generation++;
      window.clearTimeout(timer);
      dispose?.();
      dispose = undefined;
    }

    function startWhenReady(target: HTMLCanvasElement, expected: number) {
      if (!active || expected !== generation || !available.matches) return;

      if (document.querySelector(".startup-loader")) {
        timer = window.setTimeout(() => startWhenReady(target, expected), 250);
        return;
      }

      import("./sectionScene").then(({ startSectionScene }) => {
        if (active && expected === generation && available.matches) {
          dispose = startSectionScene(target, () => section.current);
        }
      }).catch(() => {
        // The regular section backgrounds remain available without WebGL.
      });
    }

    const target = canvas;
    function syncPreference() {
      stop();
      if (available.matches) startWhenReady(target, generation);
    }

    syncPreference();
    available.addEventListener("change", syncPreference);
    return () => {
      active = false;
      available.removeEventListener("change", syncPreference);
      stop();
    };
  }, []);

  return <canvas ref={canvasRef} className="section-ambience" aria-hidden="true" />;
}
