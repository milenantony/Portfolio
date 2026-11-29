"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Status = "idle" | "submitting" | "success" | "error";

const contactDetails = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Location", value: personalInfo.location, href: undefined },
].filter(({ value }) => value);

const socialLinks = [
  { icon: Github, label: "GitHub", href: personalInfo.socials.github },
  { icon: Linkedin, label: "LinkedIn", href: personalInfo.socials.linkedin },
  { icon: ExternalLink, label: "Portfolio repo", href: personalInfo.socials.portfolioRepo },
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const data = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") data.append(key, value);
    });

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(15000),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="contact me"
          title="Let's build something together"
          description="Open to fresher roles, internships, and interesting collaborations. I usually reply within a day."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Details */}
          <Reveal from="left" className="flex flex-col gap-4">
            <div className="glass rounded-2xl border border-[var(--color-border)] p-6">
              <ul className="space-y-4">
                {contactDetails.map((item) => (
                  <li key={item.label} className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-bg-soft)] text-[var(--color-accent)]">
                      <item.icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--color-muted)]">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="block truncate text-sm font-medium hover:text-[var(--color-accent)]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-2xl border border-[var(--color-border)] p-6">
              <p className="text-xs font-medium text-[var(--color-muted)]">Find me elsewhere</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-xs font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    <social.icon className="size-3.5" />
                    {social.label}
                  </a>
                ))}
              </div>
              <a
                href={personalInfo.resumeUrl}
                download
                className="mt-2.5 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-3 py-2.5 text-xs font-semibold text-[#0a0a0a] transition-transform hover:scale-[1.02]"
              >
                Download Resume
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal from="right" delay={0.1}>
            <form
              method="POST"
              action="/__forms.html"
              onSubmit={handleSubmit}
              className="glass space-y-4 rounded-2xl border border-[var(--color-border)] p-6 sm:p-8"
            >
              <input type="hidden" name="form-name" value="portfolio-contact" />
              <div hidden>
                <label htmlFor="bot-field">Leave this field empty</label>
                <input id="bot-field" name="bot-field" autoComplete="off" tabIndex={-1} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" type="text" maxLength={100} required placeholder="Jane Doe" />
                <Field label="Email" name="email" type="email" maxLength={254} required placeholder="jane@example.com" />
              </div>
              <Field label="Subject" name="subject" type="text" maxLength={150} placeholder="Let's collaborate" />
              <div>
                <label htmlFor="message" className="text-xs font-medium text-[var(--color-muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={4000}
                  placeholder="Tell me a bit about the role or project..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)]"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={{ scale: status === "submitting" ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#0a0a0a] transition-opacity disabled:opacity-70"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="size-4" /> Send message
                  </>
                )}
              </motion.button>

              {status === "success" && (
                <p role="status" className="flex items-center gap-2 text-sm text-[var(--color-success)]">
                  <CheckCircle2 className="size-4" /> Message sent — thanks for reaching out!
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">The form could not send your message. Please try again or reach out on LinkedIn.</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
  placeholder,
  maxLength,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
  maxLength: number;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-medium text-[var(--color-muted)]">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        className="mt-1.5 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)]"
      />
    </div>
  );
}
