import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="certifications"
          title="Certifications & credentials"
          description="Structured learning I've completed alongside hands-on building, organized as a timeline."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-[15px] top-0 hidden h-full w-px bg-[var(--color-border)] sm:block"
          />
          <ol className="space-y-5">
            {certifications.map((cert, i) => (
              <Reveal key={cert.id} delay={(i % 4) * 0.06} from="left" as="li">
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <span className="z-10 hidden size-8 shrink-0 place-items-center rounded-full border border-[var(--color-accent)] bg-[var(--color-bg)] text-[var(--color-accent)] sm:grid">
                    <Award className="size-4" strokeWidth={1.75} />
                  </span>

                  <div className="glow-card glass flex flex-1 flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--color-bg-soft)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-accent)]">
                          {cert.category}
                        </span>
                        <span className="text-xs text-[var(--color-muted)]">{cert.date}</span>
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-[var(--color-muted)]">{cert.issuer}</p>
                    </div>

                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] sm:self-auto"
                    >
                      View credential <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
