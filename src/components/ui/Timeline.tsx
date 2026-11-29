import { ExternalLink, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

type TimelineItem = {
  id: string;
  title: string;
  organization: string;
  category: string;
  date: string;
  year?: string;
  icon: LucideIcon;
  description?: string;
  credentialUrl?: string;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  const showYears = items.some((item) => item.year);

  return (
    <div className="relative mt-10">
      <div
        aria-hidden="true"
        className={cn("absolute top-0 hidden h-full w-px bg-[var(--color-border)] sm:block", showYears ? "left-[135px]" : "left-[15px]")}
      />
      <ol className="space-y-5">
        {items.map(({ id, title, organization, category, date, year, description, credentialUrl, icon: Icon }, i) => (
          <Reveal key={id} delay={(i % 4) * 0.06} from="left" as="li">
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              {showYears && (
                <span className="w-24 shrink-0 font-[family-name:var(--font-mono)] text-sm font-semibold text-[var(--color-ink)] sm:text-right">
                  {year}
                </span>
              )}
              <span className="z-10 hidden size-8 shrink-0 place-items-center rounded-full border border-[var(--color-accent)] bg-[var(--color-bg)] text-[var(--color-accent)] sm:grid">
                <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </span>

              <div className="glow-card glass flex flex-1 flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--color-bg-soft)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-accent)]">
                      {category}
                    </span>
                    {date !== year && <span className="text-xs text-[var(--color-muted)]">{date}</span>}
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold">
                    {title}
                  </h3>
                  <p className="text-sm text-[var(--color-muted)]">{organization}</p>
                  {description && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{description}</p>
                  )}
                </div>

                {credentialUrl && (
                  <a
                    href={credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-end rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] sm:self-auto"
                  >
                    View credential <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
