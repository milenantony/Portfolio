import { ExternalLink, Github, GitFork, Star } from "lucide-react";
import { githubStats, personalInfo } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const repoShowcase = [
  { name: "ai-document-assistant", description: "RAG-powered Q&A over your own docs.", stars: 18, forks: 4 },
  { name: "django-task-api", description: "Multi-tenant task management REST API.", stars: 12, forks: 2 },
  { name: "nextjs-dashboard", description: "Analytics dashboard with live charts.", stars: 9, forks: 3 },
];

export function GitHubActivity() {
  return (
    <section id="github" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow=""
          title="GitHub activity"
          description="A snapshot of what I'm building and shipping in public."
        />

        <Reveal delay={0.1} className="mt-10">
          <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--color-border)] p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-[var(--color-bg-soft)]">
                <Github className="size-5" />
              </span>
              <div>
                <p className="font-[family-name:var(--font-display)] text-sm font-semibold">
                  @{githubStats.username}
                </p>
                <p className="text-xs text-[var(--color-muted)]">Updated automatically from GitHub</p>
              </div>
            </div>
            <a
              href={githubStats.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              View profile <ExternalLink className="size-3.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {githubStats.highlights.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07}>
              <div className="glow-card glass h-full rounded-2xl p-6 text-center">
                <p className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--color-accent)]">
                  <AnimatedCounter value={stat.value} suffix="+" />
                </p>
                <p className="mt-1.5 text-xs text-[var(--color-muted)]">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repoShowcase.map((repo, i) => (
            <Reveal key={repo.name} delay={i * 0.08} from="up">
              <a
                href={`${personalInfo.socials.github}/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card glass block h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="font-[family-name:var(--font-mono)] text-sm font-medium text-[var(--color-accent)]">
                  {repo.name}
                </p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{repo.description}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-[var(--color-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3.5" /> {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3.5" /> {repo.forks}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
