import { Linkedin } from "lucide-react";
import { AboutPortrait } from "@/components/sections/AboutPortrait";
import { aboutHighlights, personalInfo } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(230px,290px)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="about me"
              title="About Me"
            />
            <Reveal delay={0.12} className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-[var(--color-muted)]">
              {personalInfo.aboutBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
            <Reveal delay={0.18} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform hover:scale-[1.03]"
              >
                Get in touch
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                Resume
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Linkedin className="size-4" aria-hidden="true" /> LinkedIn
              </a>
            </Reveal>
          </div>

          <Reveal from="right" className="self-center">
            <AboutPortrait />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {aboutHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} from="up">
                <div className="glow-card glass h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
