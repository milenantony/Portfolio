import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Blog() {
  return (
    <section id="blog" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="blog.posts"
          title="Writing & notes"
          description="Long-form notes on what I'm building and learning. First posts coming soon."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.08} from="up">
              <article className="glow-card glass flex h-full flex-col rounded-2xl p-6 opacity-90 transition-transform duration-300 hover:-translate-y-1 hover:opacity-100">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[var(--color-bg-soft)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-accent)]">
                    {post.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-muted)]">
                    <Clock className="size-3" /> {post.readTime}
                  </span>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs">
                  <span className="text-[var(--color-muted)]">{post.date}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--color-muted)]">
                    Read article <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
