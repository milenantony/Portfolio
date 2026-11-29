"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";

export function usePointerTilt(maxDegrees: number) {
  const reduceMotion = useReducedMotion();
  const pitch = useMotionValue(0);
  const yaw = useMotionValue(0);
  const rotateX = useSpring(pitch, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(yaw, { stiffness: 180, damping: 22 });

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - left) / width;
    const vertical = (event.clientY - top) / height;
    yaw.set((horizontal * 2 - 1) * maxDegrees);
    pitch.set((1 - vertical * 2) * maxDegrees);
  }

  function reset() {
    pitch.set(0);
    yaw.set(0);
  }

  return {
    style: reduceMotion ? undefined : { rotateX, rotateY },
    handlers: { onPointerMove: tilt, onPointerLeave: reset, onPointerCancel: reset },
  };
}
