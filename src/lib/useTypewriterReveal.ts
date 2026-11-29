"use client";

import { useEffect, useRef, useState } from "react";

export function useTypewriterReveal<Element extends HTMLElement>(totalLength: number, duration: number) {
  const ref = useRef<Element>(null);
  const [typedLength, setTypedLength] = useState(totalLength);

  useEffect(() => {
    const element = ref.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || preference.matches || !totalLength) return;

    let frame = 0;
    let delay = 0;

    function beginWhenReady() {
      if (document.querySelector(".startup-loader")) {
        delay = window.setTimeout(beginWhenReady, 60);
        return;
      }

      const startedAt = performance.now();
      function type(now: number) {
        const length = Math.min(totalLength, Math.floor((Math.max(0, now - startedAt) / duration) * totalLength));
        setTypedLength(length);
        if (length < totalLength) frame = window.requestAnimationFrame(type);
      }
      frame = window.requestAnimationFrame(type);
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      setTypedLength(0);
      beginWhenReady();
    }, { threshold: 0.2 });

    function cleanup() {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(delay);
    }

    function stopOnReducedMotion() {
      if (!preference.matches) return;
      cleanup();
      setTypedLength(totalLength);
    }

    const bounds = element.getBoundingClientRect();
    const visibleHeight = Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);
    if (bounds.height && visibleHeight >= bounds.height * 0.2) {
      frame = window.requestAnimationFrame(() => {
        setTypedLength(0);
        beginWhenReady();
      });
    } else {
      observer.observe(element);
    }
    preference.addEventListener("change", stopOnReducedMotion);
    return () => {
      cleanup();
      preference.removeEventListener("change", stopOnReducedMotion);
    };
  }, [totalLength, duration]);

  return { ref, typedLength };
}
