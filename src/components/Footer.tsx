import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { navItems, personalInfo } from "@/lib/data";

const quickLinks = navItems.filter(({ href }) =>
  ["#projects", "#experience", "#contact"].includes(href)
);

const profiles = [
  { icon: Github, href: personalInfo.socials.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.socials.linkedin, label: "LinkedIn" },
];

const linkClass = "text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)] hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)]">
      <div className="section-shell py-8 text-center sm:py-10">
        <p className="mx-auto max-w-3xl text-balance font-[family-name:var(--font-display)] text-xl font-semibold leading-snug tracking-tight sm:text-2xl lg:text-3xl">
          I believe intelligent software should do more than generate answers.{" "}
          <span className="text-[var(--color-accent-dim)] dark:text-[var(--color-accent)]">
            It should solve meaningful problems.
          </span>
        </p>

        <nav aria-label="Footer quick links" className="mt-5">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {quickLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={`/${href}`} className={linkClass}>{label}</Link>
              </li>
            ))}
            {profiles.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${linkClass}`}>
                  <Icon className="size-4" aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} {personalInfo.fullName}
        </p>
      </div>
    </footer>
  );
}
