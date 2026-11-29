import { Award } from "lucide-react";
import { certifications } from "@/lib/data";
import { Timeline } from "@/components/ui/Timeline";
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
