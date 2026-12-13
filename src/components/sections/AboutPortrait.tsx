"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { personalInfo } from "@/lib/data";

export function AboutPortrait() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[290px] lg:mx-0">
      <div className="about-id-stage">
        <div className="about-id-card rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4" data-paused={paused}>
          <span aria-hidden="true" className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-[var(--color-accent)] opacity-55" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--color-border)]">
            <Image
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName}
              fill
              sizes="(max-width: 350px) 75vw, 256px"
              className="object-cover"
            />
          </div>
          <div className="px-1 pt-4 pb-1">
            <p className="font-[family-name:var(--font-display)] text-xl font-semibold">{personalInfo.fullName}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Data Science Intern</p>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((current) => !current)}
        aria-label={paused ? "Play photo animation" : "Pause photo animation"}
        className="mx-auto mt-4 grid size-9 place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
    </figure>
  );
}
