"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Github, Pause, Play } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ThreeImage } from "@/components/three/ThreeImage";
import { cn } from "@/lib/utils";

const statuses = ["All", "In Development", "Completed", "Proposed"] as const;
const rotationInterval = 4500;

export function Projects() {
  const [filter, setFilter] = useState<(typeof statuses)[number]>("All");
  const filtered = filter === "All" ? projects : projects.filter((project) => project.status === filter);

  return (
    <section id="projects" className="scroll-mt-24 pt-12 pb-20 sm:pt-16 lg:pt-24 lg:pb-28">
      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="projects"
            title="Featured projects"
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

        <ProjectCarousel key={filter} items={filtered} />
      </div>
    </section>
  );
}

type Slot = "left" | "center" | "right";

const slots = {
  left: { column: "hidden sm:col-start-1 sm:block", rotateY: 26, scale: 0.94, opacity: 0.78 },
  center: { column: "z-10 sm:col-start-2", rotateY: 0, scale: 1, opacity: 1 },
  right: { column: "hidden sm:col-start-3 sm:block", rotateY: -26, scale: 0.94, opacity: 0.78 },
};

function ProjectCarousel({ items }: { items: Project[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  const inView = useInView(region, { amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const project = items[index];
  const canRotate = items.length > 1 && !reduceMotion;
  const rotating = canRotate && inView && !paused;

  useEffect(() => {
    if (!rotating) return;

    let timer = 0;
    function schedule() {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => {
          setIndex((index + 1) % items.length);
        }, rotationInterval);
      }
    }

    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [index, items.length, rotating]);

  if (!project) {
    return <p className="mt-8 text-sm text-[var(--color-muted)]">No projects in this category.</p>;
  }

  const previous = (index + items.length - 1) % items.length;
  const next = (index + 1) % items.length;
  const slides: { index: number; slot: Slot }[] = [
    ...(items.length > 2 ? [{ index: previous, slot: "left" as const }] : []),
    { index, slot: "center" },
    ...(items.length > 1 ? [{ index: next, slot: "right" as const }] : []),
  ];

  return (
    <div
      ref={region}
      className="mt-8"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project gallery"
      tabIndex={-1}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
      onKeyDown={(event) => {
        if (items.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        setIndex(event.key === "ArrowLeft" ? previous : next);
      }}
    >
      <div className="grid grid-cols-1 items-center gap-3 [perspective:1100px] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-6">
        {slides.map(({ index: slideIndex, slot }) => {
          const item = items[slideIndex];
          const { column, rotateY, scale, opacity } = slots[slot];
          return (
            <motion.div
              key={item.slug}
              data-project-slot={slot}
              className={cn("min-w-0 sm:row-start-1", column, slot === "center" && "touch-pan-y")}
              layout={reduceMotion ? false : "position"}
              initial={false}
              animate={{ rotateY, scale, opacity }}
              transition={{ duration: reduceMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
              onPanEnd={slot === "center" && items.length > 1 ? (_, { offset }) => {
                if (Math.abs(offset.x) < 45 || Math.abs(offset.x) < Math.abs(offset.y)) return;
                setIndex(offset.x > 0 ? previous : next);
              } : undefined}
            >
              {slot === "center" ? <ProjectCard project={item} /> : (
                <button
                  type="button"
                  aria-label={`Show ${item.name}`}
                  className="project-card glass group block w-full overflow-hidden rounded-2xl text-left hover:border-[var(--color-accent)]"
                  onClick={(event) => {
                    if (!event.detail) region.current?.focus({ preventScroll: true });
                    setIndex(slideIndex);
                  }}
                >
                  {item.cover && (
                    <span className="relative block aspect-video overflow-hidden">
                      <Image src={item.cover.src} alt="" fill sizes="(min-width: 768px) 25vw, 20vw" className="object-cover" />
                    </span>
                  )}
                  <span className="block px-3 py-2 text-sm font-semibold sm:px-4 sm:py-3">{item.name}</span>
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            className="glass grid size-11 place-items-center rounded-full transition-colors hover:border-[var(--color-accent)]"
            onClick={() => setIndex(previous)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <p className="min-w-13 text-center text-sm tabular-nums text-[var(--color-muted)]" aria-live={rotating ? "off" : "polite"}>
            <span className="sr-only">{project.name}, project </span>{index + 1} / {items.length}
          </p>
          <button
            type="button"
            aria-label="Next project"
            className="glass grid size-11 place-items-center rounded-full transition-colors hover:border-[var(--color-accent)]"
            onClick={() => setIndex(next)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={paused ? "Play automatic rotation" : "Pause automatic rotation"}
            className="glass grid size-11 place-items-center rounded-full transition-colors hover:border-[var(--color-accent)] motion-reduce:hidden"
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card glow-card glass flex h-full flex-col overflow-hidden rounded-2xl">
      {project.cover && (
        <ThreeImage
          src={project.cover.src}
          alt={project.cover.alt}
          sizes="(min-width: 1180px) 480px, (min-width: 640px) 45vw, 100vw"
          effect="project"
          className="project-cover relative aspect-[2.4] overflow-hidden"
        />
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
    </article>
  );
}
