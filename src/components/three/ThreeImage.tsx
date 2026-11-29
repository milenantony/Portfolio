"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import type { ImageEffect } from "./imageScene";

type ThreeImageProps = {
  src: string;
  alt: string;
  sizes: string;
  effect: ImageEffect;
  className: string;
};

export function ThreeImage({ src, alt, sizes, effect, className }: ThreeImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!active || !image || !canvas) return;

    let current = true;
    let dispose: (() => void) | undefined;

    function start(source: HTMLImageElement, target: HTMLCanvasElement) {
      import("./imageScene").then(({ startImageScene }) => {
        if (!current || !source.naturalWidth) return;
        dispose = startImageScene(target, source, effect, () => pointer.current, () => {
          if (current) setRendered(true);
        });
      }).catch(() => {
        // Keep the original image if the Three.js scene cannot load.
      });
    }

    const onImageLoad = () => start(image, canvas);
    if (image.complete) onImageLoad();
    else image.addEventListener("load", onImageLoad, { once: true });

    return () => {
      current = false;
      image.removeEventListener("load", onImageLoad);
      dispose?.();
    };
  }, [active, effect, src]);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      y: 1 - ((event.clientY - bounds.top) / bounds.height) * 2,
    };
  }

  function enter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    move(event);
    setActive(true);
  }

  function stop() {
    setActive(false);
    setRendered(false);
  }

  function tap(event: PointerEvent<HTMLDivElement>) {
    if (effect !== "portrait" || event.pointerType !== "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (active) {
      stop();
    } else {
      pointer.current = { x: 0, y: 0 };
      setActive(true);
    }
  }

  return (
    <div
      className={className}
      onPointerEnter={enter}
      onPointerMove={move}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") stop();
      }}
      onPointerDown={tap}
      onPointerCancel={stop}
    >
      <Image ref={imageRef} src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      {active && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0 size-full", !rendered && "invisible")}
          onContextMenu={(event) => event.preventDefault()}
        />
      )}
    </div>
  );
}
