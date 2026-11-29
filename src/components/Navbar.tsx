"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, personalInfo } from "@/lib/data";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("#home");
  const selectedSection = isHome ? activeSection : pathname.startsWith("/projects/") ? "#projects" : "";
  const sectionHref = (hash: string) => isHome ? hash : `/${hash}`;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="section-shell">
        <nav
          className={cn(
            "glass flex items-center justify-between rounded-2xl px-4 py-2.5 transition-shadow duration-300",
            scrolled ? "shadow-lg shadow-black/5" : "shadow-none"
          )}
          aria-label="Primary"
        >
          <Link
            href={sectionHref("#home")}
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-semibold tracking-tight"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--color-accent)] text-sm font-bold text-[#0a0a0a]">
              {personalInfo.initials}
            </span>
            <span className="hidden sm:inline">{personalInfo.fullName}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={sectionHref(item.href)}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]",
                    selectedSection === item.href && "text-[var(--color-ink)]"
                  )}
                >
                  {selectedSection === item.href && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[var(--color-bg-soft)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={sectionHref("#contact")}
              onClick={() => setIsOpen(false)}
              className="hidden rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[#0a0a0a] transition-transform hover:scale-[1.03] sm:inline-block"
            >
              Let&apos;s talk
            </Link>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full border border-[var(--color-border)] lg:hidden"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
            className="section-shell mt-2 lg:hidden"
          >
            <div className="glass flex max-h-[calc(100dvh-5.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-2xl p-3 shadow-lg shadow-black/10">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={sectionHref(item.href)}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-ink)]",
                    selectedSection === item.href && "bg-[var(--color-bg-soft)] text-[var(--color-ink)]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
