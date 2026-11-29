"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePointerTilt } from "@/lib/usePointerTilt";
import { cn } from "@/lib/utils";

const statuses = ["All", "In Development", "Completed", "Proposed"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof statuses)[number]>("All");
  const filtered = filter === "All" ? projects : projects.filter((project) => project.status === filter);

  return (
    <section id="projects" className="scroll-mt-24 pt-12 pb-20 sm:pt-16 lg:pt-24 lg:pb-28">
      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="projects"
            title="Selected projects"
            description="Completed work, active development, and proposed projects."
          />
        </div>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
          {statuses.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                filter === cat
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[#0a0a0a]"
                  : "border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              )}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.08} from="up">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { style, handlers } = usePointerTilt(4);

  return (
    <div className="h-full [perspective:1200px]" {...handlers}>
      <motion.article
        style={style}
        className="project-card glow-card glass group flex h-full flex-col overflow-hidden rounded-2xl"
      >
        {project.cover && (
          <div className="project-cover relative aspect-[2.4] overflow-hidden">
            <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
          </div>
        )}

        <div className="flex flex-1 flex-col p-4">
          <p className="mb-2 self-start rounded-full bg-[var(--color-bg-soft)] px-3 py-1 text-xs font-medium text-[var(--color-ink)]">
            {project.status}
          </p>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium">{project.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            {project.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-md bg-[var(--color-bg-soft)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] text-[var(--color-ink)]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`View project details for ${project.name}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[#0a0a0a]"
            >
              Project details <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Github className="size-3.5" aria-hidden="true" /> Source code
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
