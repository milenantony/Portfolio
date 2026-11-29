"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePointerTilt } from "@/lib/usePointerTilt";
import { personalInfo } from "@/lib/data";

export function AboutPortrait() {
  const { style, handlers } = usePointerTilt(10);

  return (
    <div
      className="mx-auto w-full max-w-[290px] [perspective:950px] lg:mx-0"
      {...handlers}
    >
      <motion.figure
        className="glass relative rounded-3xl p-3 shadow-xl [transform-style:preserve-3d]"
        style={style}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl [transform:translateZ(16px)]">
          <Image
            src={personalInfo.avatarUrl}
            alt={personalInfo.fullName}
            fill
            sizes="(max-width: 350px) 85vw, 290px"
            className="object-cover object-center"
          />
        </div>
      </motion.figure>
    </div>
  );
}
