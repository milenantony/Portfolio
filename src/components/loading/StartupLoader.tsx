"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LoadingScreen } from "@/components/loading/LoadingScreen";

const INTRO_MS = 1800;
const SCENE_MS = 900;
const MAX_WAIT_MS = 3400;

export function StartupLoader() {
  const [visible, setVisible] = useState(true);
  const sceneStartedAt = useRef(-Infinity);
  const onSceneReady = useCallback(() => {
    sceneStartedAt.current = performance.now();
  }, []);

  useEffect(() => {
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const introFinished = now - startedAt >= INTRO_MS && now - sceneStartedAt.current >= SCENE_MS;
      if (now - startedAt >= MAX_WAIT_MS || (introFinished && document.readyState === "complete")) {
        window.clearInterval(timer);
        setVisible(false);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, []);

  return visible ? <LoadingScreen startup onSceneReady={onSceneReady} /> : null;
}
