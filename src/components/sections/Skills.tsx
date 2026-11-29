"use client";

import { SkillLogo } from "@/components/sections/SkillLogo";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Boxes,
  Brain,
  Cloud,
  Code2,
  Database,
  Layers,
  Users,
} from "lucide-react";
import { skillCategories, techCloud } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categoryIcons: Record<string, React.ElementType> = {
  programming: Code2,
  backend: Layers,
  frontend: Boxes,
  "ai-ml": Brain,
  "cloud-devops": Cloud,
  databases: Database,
  "soft-skills": Users,
};

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow=" skills"
          title="What I bring to a team"
          description="A practical, fast-growing toolkit across the stack — from API design to cloud deployment to applied AI."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            return (
              <Reveal key={category.id} delay={(i % 3) * 0.07} from="up">
                <div className="glow-card glass h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  {category.image && (
                    <div className="relative mb-4 h-[4.5rem] overflow-hidden rounded-lg bg-[#101723] sm:h-20">
                      <Image src={category.image} alt="" fill className="object-cover" />
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-[var(--color-bg-soft)] text-[var(--color-accent)]">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                        {category.label}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">{category.description}</p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)]/60 px-3 py-1 text-xs font-medium text-[var(--color-ink)]"
                      >
                        <SkillLogo name={skill} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Tech stack visualization */}
        <Reveal delay={0.1} className="mt-16">
          <div className="glass rounded-2xl border border-[var(--color-border)] p-8 sm:p-10">
            <h3 className="mt-3 text-center font-[family-name:var(--font-display)] text-xl font-semibold">
              Technologies I work with
            </h3>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3 py-3">
              {techCloud.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: (i % 12) * 0.04 }}
                  whileHover={{ y: -4, scale: 1.06 }}
                  className="skill-tag inline-flex cursor-default items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[12.5px] text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <SkillLogo name={tech} showFallback />
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
