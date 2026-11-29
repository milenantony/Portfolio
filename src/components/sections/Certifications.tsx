import { Award } from "lucide-react";
import { certifications } from "@/lib/data";
import { Timeline } from "@/components/ui/Timeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineAccent } from "@/components/three/TimelineAccent";

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <div className="flex items-center justify-between gap-3">
          <SectionHeading
            eyebrow="certifications"
            title="Certifications & credentials"
            description="Structured learning I've completed alongside hands-on building, organized as a timeline."
          />
          <TimelineAccent motif="certifications" />
        </div>

        <Timeline items={certifications.map((cert) => ({
          ...cert,
          title: cert.name,
          organization: cert.issuer,
          year: cert.date.match(/\b\d{4}\b/)?.[0],
          icon: Award,
        }))} />
      </div>
    </section>
  );
}
