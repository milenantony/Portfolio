import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { footerQuote, personalInfo } from "@/lib/data";

const socialIcons = [
  { icon: Github, href: personalInfo.socials.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personalInfo.socials.twitter, label: "Twitter / X" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-10">
      <div className="section-shell">
        <blockquote className="mx-auto max-w-xl text-center font-[family-name:var(--font-display)] text-base italic text-[var(--color-muted)] sm:text-lg">
          &ldquo;{footerQuote.text}&rdquo;
        </blockquote>

        <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
            © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {socialIcons.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid size-9 place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <social.icon className="size-4" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
