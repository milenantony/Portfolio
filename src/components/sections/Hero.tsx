"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { personalInfo } from "@/lib/data";
import { useTypewriter } from "@/lib/useTypewriter";
import { useTypewriterReveal } from "@/lib/useTypewriterReveal";

export function Hero() {
  const typed = useTypewriter({ words: personalInfo.roles });

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-14 lg:flex lg:min-h-svh lg:items-center lg:pt-32 lg:pb-16"
    >
      {/* Ambient backdrop */}
      <div className="grid-fade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/20 blur-[120px]"
        animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[360px] w-[360px] rounded-full bg-[var(--color-accent-2)]/15 blur-[110px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="section-shell grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-3.5 py-1.5"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-success)] opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[var(--color-success)]" />
            </span>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
              open to fresher opportunities
            </span>
          </motion.div>

          <HeroHeading />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.25, 1, 0.5, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: [0.25, 1, 0.5, 1] }}
            className="mt-5 flex flex-wrap items-center gap-4 text-sm text-[var(--color-muted)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {personalInfo.location}
            </span>
            {personalInfo.email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-3.5" /> {personalInfo.email}
              </span>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.25, 1, 0.5, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#0a0a0a] transition-transform hover:scale-[1.03]"
            >
              Explore My Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <Download className="size-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right: signature element — a live "code editor" */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="glow-card glass overflow-hidden rounded-2xl shadow-2xl shadow-black/10">
            {/* window chrome */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
                profile.ts
              </span>
              <span className="w-8" aria-hidden="true" />
            </div>

            {/* code body */}
            <div className="flex font-[family-name:var(--font-mono)] text-[13px] leading-7 sm:text-sm">
              <div
                aria-hidden="true"
                className="select-none border-r border-[var(--color-border)] px-3 py-5 text-right text-[var(--color-muted)]/50"
              >
                {Array.from({ length: 11 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <div className="flex-1 overflow-x-auto px-4 py-5">
                <p>
                  <span className="text-[var(--color-violet)]">const</span>{" "}
                  <span className="text-[var(--color-accent-2)]">engineer</span> = {"{"}
                </p>
                <p className="pl-4">
                  name: <span className="text-[#ffb27a]">&quot;{personalInfo.fullName}&quot;</span>,
                </p>
                <p className="pl-4">
                  status: <span className="text-[#ffb27a]">&quot;fresher&quot;</span>,
                </p>
                <p className="pl-4">
                  location: <span className="text-[#ffb27a]">&quot;{personalInfo.location}&quot;</span>,
                </p>
                <p className="pl-4">
                  role:{" "}
                  <span className="text-[#ffb27a]">
                    &quot;{typed}
                    <span className="animate-pulse text-[var(--color-accent)]">▍</span>&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  focus: [<span className="text-[#ffb27a]">&quot;backend&quot;</span>,{" "}
                  <span className="text-[#ffb27a]">&quot;cloud&quot;</span>,{" "}
                  <span className="text-[#ffb27a]">&quot;AI&quot;</span>],
                </p>
                <p className="pl-4">
                  hireable: <span className="text-[var(--color-success)]">true</span>,
                </p>
                <p>{"}"}</p>
                <p className="mt-2 text-[var(--color-muted)]/60">
                  <span className="text-[var(--color-muted)]/50">{"// "}</span>build status: passing ✓
                </p>
              </div>
            </div>
          </div>

          {/* floating avatar badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl p-3 shadow-xl shadow-black/10 sm:flex"
          >
            <div className="relative size-11 overflow-hidden rounded-full bg-[var(--color-bg-soft)]">
              <Image
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName}
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div className="pr-2">
              <p className="text-xs font-semibold leading-tight">{personalInfo.fullName}</p>
              <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted)]">
                @{personalInfo.socials.github.split("/").pop()}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const intro = `Hi, I'm ${personalInfo.fullName}`;
const focus = "I build software";
const connector = " that";
const closing = "actually ships.";
const headingLength = intro.length + focus.length + connector.length + closing.length;

function HeroHeading() {
  const { ref, typedLength } = useTypewriterReveal<HTMLHeadingElement>(headingLength, 2100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.08, ease: [0.25, 1, 0.5, 1] }}
    >
      <h1 ref={ref} className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
        <span className="sr-only">{intro}. {focus}{connector} {closing}</span>
        <span aria-hidden="true">
          <TypewriterText text={intro} typedLength={typedLength} />
          <span className={typedLength >= intro.length ? "hidden whitespace-nowrap lg:inline" : "invisible hidden whitespace-nowrap lg:inline"}> —</span>
          <br />
          <TypewriterText text={focus} typedLength={typedLength} start={intro.length} className="text-gradient" />
          <TypewriterText text={connector} typedLength={typedLength} start={intro.length + focus.length} />
          <br />
          <TypewriterText text={closing} typedLength={typedLength} start={intro.length + focus.length + connector.length} />
        </span>
      </h1>
    </motion.div>
  );
}
