"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  /** Direction the content travels in from */
  from?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  as?: "div" | "li";
  once?: boolean;
};

const distances: Record<NonNullable<RevealProps["from"]>, { x?: number; y?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 12 },
  right: { x: -12 },
  none: {},
};

export function Reveal({
  children,
  delay = 0,
  from = "up",
  className,
  as = "div",
  once = true,
}: RevealProps) {
  const offset = distances[from];

  const variants: Variants = {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  const MotionTag = as === "li" ? motion.li : motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
