"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/lib/data";

const faces = ["front", "back", "right", "left", "top", "bottom"];

const faceLabels: Record<string, string> = {
  front: personalInfo.initials,
  right: "</>",
  back: "AI",
  left: "Py",
};

export default function Loading() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      setElapsed(Math.floor((performance.now() - startedAt) / 1000));
    }, 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[var(--color-bg)]" role="status">
      <div className="flex flex-col items-center gap-8">
        <div className="loading-scene" aria-hidden="true">
          <div className="loading-cube">
            {faces.map((face) => (
              <span key={face} className={`loading-face loading-face--${face}`}>
                {faceLabels[face]}
              </span>
            ))}
          </div>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-[var(--color-muted)]">Loading page…</p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--color-ink)]" aria-hidden="true">
            {elapsed}s elapsed
          </p>
        </div>
      </div>
    </div>
  );
}
