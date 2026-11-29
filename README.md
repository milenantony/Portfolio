# Portfolio — Next.js Developer Portfolio Template

A premium, fully responsive personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed for fresher engineers targeting Python, Backend, React, Full Stack, Cloud, and AI/ML roles.

## ✨ Highlights

- Light/dark mode with persisted theme (next-themes), no flash on load
- Signature hero: a live "code editor" panel where the role line retypes itself
- Scroll-spy navigation, scroll progress bar, back-to-top button
- Project status filters, experience and education timeline, technology grid, and an interactive About portrait
- Netlify Forms contact form with a honeypot and submission feedback
- SEO: full metadata, Open Graph + Twitter cards, `robots.ts`, `sitemap.ts`
- Accessible: semantic HTML, visible focus states, `prefers-reduced-motion` respected
- One file to edit for all content: `src/lib/data.ts`

## 🚀 Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

> **Note on fonts:** this project uses `next/font/google` (Space Grotesk, Inter, JetBrains Mono), which downloads font files at build time. This requires outbound internet access to `fonts.googleapis.com` — Netlify downloads these at build time. If you're building in a fully offline/sandboxed environment, the build will fail at the font-fetch step only; everything else is unaffected.

## 🛠 Customize your content

Almost everything on the page is driven by **`src/lib/data.ts`** — edit this one file to make the site yours:

- `personalInfo` — name, tagline, bio, location, contact details, resume path, social links
- `aboutHighlights` — the four cards in the About section
- `skillCategories` and `techCloud` — grouped skills and the technology tag grid.
- `projects` — project status, stack, features, case studies, and optional GitHub links and covers
- `timeline` — experience and education entries
- `certifications` — name, issuer, date, credential link
- `navItems`, `footerQuote` — nav labels and the footer quote

### Replace placeholder assets

| What | Where | Notes |
|---|---|---|
| Resume | `public/resume-placeholder.pdf` | Replace with your real PDF, keep the same filename or update `personalInfo.resumeUrl` |
| Avatar | `public/avatar-placeholder.svg` | Replace with a real photo (`.jpg`/`.png` works fine) |
| Project banners | `public/projects/*.svg` | Replace with real screenshots; update paths in `data.ts` |
| OG / social preview image | `public/og-image.png` | Used for link previews on social/chat apps |
| Favicon | `src/app/favicon.ico` | Standard Next.js App Router favicon location |

### Enable contact submissions

In Netlify, enable **Forms → Form detection**, then deploy. Netlify scans `public/__forms.html` for the `portfolio-contact` form. Check the Forms dashboard after a test submission. Configure a form notification in Netlify if you want submissions forwarded to an inbox. The local Next.js server renders the form for development.

## 📁 Project structure

```
src/
  app/
    layout.tsx          # fonts, metadata, theme provider, global chrome
    page.tsx             # assembles all sections in order
    globals.css          # Tailwind v4 theme tokens + design system
    robots.ts / sitemap.ts
  components/
    Navbar.tsx, Footer.tsx, ThemeToggle.tsx, ScrollProgress.tsx, BackToTop.tsx
    sections/            # Hero, About, Skills, Projects, Certifications,
                          # Experience, Contact
    ui/                   # Reveal, SectionHeading, AnimatedCounter
  lib/
    data.ts               # ← all editable content lives here
    utils.ts, useTypewriter.ts
```

## 🎨 Design system

The visual direction is an "engineering console" theme: deep navy dark mode (`#090c13`), a warm amber signal color (`#ff8a3d`) used sparingly for emphasis, a cool mint secondary (`#4fd1c5`), Space Grotesk for display type, Inter for body copy, and JetBrains Mono for labels and the code-editor hero. All tokens live in `src/app/globals.css` under `@theme inline`.

## Deploy on Netlify

1. Import the Git repository in Netlify. The included `netlify.toml` sets Node.js 24, the `npm run build` command, and the `.next` publish directory. Netlify supplies its Next.js adapter automatically.
2. Enable form detection before the deployment that should accept messages.
3. Netlify supplies the production URL for metadata and the sitemap. Set `NEXT_PUBLIC_SITE_URL` in the Netlify build environment if you use a different canonical domain.
4. Check a project page, the résumé download, and one contact submission on the deployed site.

## 🧪 Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run start    # run the production build locally
npm run lint     # ESLint
```
