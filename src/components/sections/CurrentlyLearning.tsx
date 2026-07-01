import { Sparkles } from "lucide-react";
import { currentlyLearning } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CurrentlyLearning() {
  return (
    <section id="learning" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow=""
          title="Currently learning"
          description="What's in progress right now — because the stack never stops moving, and neither do I."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {currentlyLearning.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.07} from="up">
              <div className="glow-card glass h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid size-9 place-items-center rounded-lg bg-[var(--color-bg-soft)] text-[var(--color-accent)]">
                  <Sparkles className="size-4" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
