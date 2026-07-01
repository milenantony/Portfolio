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
  Twitter,
} from "lucide-react";
import { personalInfo } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Status = "idle" | "submitting" | "success" | "error";

const contactDetails = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Location", value: personalInfo.location, href: undefined },
];

const socialLinks = [
  { icon: Github, label: "GitHub", href: personalInfo.socials.github },
  { icon: Linkedin, label: "LinkedIn", href: personalInfo.socials.linkedin },
  { icon: Twitter, label: "Twitter / X", href: personalInfo.socials.twitter },
  { icon: ExternalLink, label: "Portfolio repo", href: personalInfo.socials.portfolioRepo },
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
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
              onSubmit={handleSubmit}
              className="glass space-y-4 rounded-2xl border border-[var(--color-border)] p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" type="text" required placeholder="Jane Doe" />
                <Field label="Email" name="email" type="email" required placeholder="jane@example.com" />
              </div>
              <Field label="Subject" name="subject" type="text" placeholder="Let's collaborate" />
              <div>
                <label htmlFor="message" className="text-xs font-medium text-[var(--color-muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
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
                <p className="flex items-center gap-2 text-sm text-[var(--color-success)]">
                  <CheckCircle2 className="size-4" /> Message sent — thanks for reaching out!
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">{errorMsg}</p>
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
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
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
        className="mt-1.5 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)]"
      />
    </div>
  );
}
