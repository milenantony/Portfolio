import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { Timeline } from "@/components/ui/Timeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading eyebrow="background" title="Experience & education" />
        <Timeline items={timeline.map((entry) => ({
          ...entry,
          id: entry.title,
          category: entry.type,
          date: entry.period,
          icon: entry.type === "Education" ? GraduationCap : BriefcaseBusiness,
        }))} />
      </div>
    </section>
  );
}
