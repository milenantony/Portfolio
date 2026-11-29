"use client";

import { TypewriterText } from "@/components/ui/TypewriterText";
import { useTypewriterReveal } from "@/lib/useTypewriterReveal";
import { personalInfo } from "@/lib/data";

const BIO_CLASS = "mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-[var(--color-muted)]";
const paragraphs = personalInfo.aboutBio;
const totalLength = paragraphs.reduce((total, paragraph) => total + paragraph.length, 0);
const typingDuration = 6000;
const bioLines = paragraphs.map((paragraph, index) => ({
  paragraph,
  start: paragraphs.slice(0, index).reduce((count, item) => count + item.length, 0),
}));

export function AboutBio() {
  const { ref, typedLength } = useTypewriterReveal<HTMLDivElement>(totalLength, typingDuration);

  return (
    <div ref={ref} className={BIO_CLASS}>
      {bioLines.map(({ paragraph, start }) => (
        <p key={paragraph}>
          {typedLength === totalLength ? paragraph : (
            <>
              <span className="sr-only">{paragraph}</span>
              <span aria-hidden="true">
                <TypewriterText text={paragraph} typedLength={typedLength} start={start} />
              </span>
            </>
          )}
        </p>
      ))}
    </div>
  );
}
