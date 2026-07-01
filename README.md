# Portfolio — Next.js Developer Portfolio Template

A premium, fully responsive personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed for fresher engineers targeting Python, Backend, React, Full Stack, Cloud, and AI/ML roles.

## ✨ Highlights

- Light/dark mode with persisted theme (next-themes), no flash on load
- Signature hero: a live "code editor" panel where the role line retypes itself
- Scroll-spy navigation, scroll progress bar, back-to-top button
- Filterable project grid, animated certifications timeline, animated GitHub stats
- Fully working contact form backed by an API route (`/api/contact`) — wire up a real email provider in minutes
- SEO: full metadata, Open Graph + Twitter cards, `robots.ts`, `sitemap.ts`
- Accessible: semantic HTML, visible focus states, `prefers-reduced-motion` respected
- One file to edit for all content: `src/lib/data.ts`

## 🚀 Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

> **Note on fonts:** this project uses `next/font/google` (Space Grotesk, Inter, JetBrains Mono), which downloads font files at build time. This requires outbound internet access to `fonts.googleapis.com` — it works out of the box on Vercel and any normal dev machine. If you're building in a fully offline/sandboxed environment, the build will fail at the font-fetch step only; everything else is unaffected.

## 🛠 Customize your content

Almost everything on the page is driven by **`src/lib/data.ts`** — edit this one file to make the site yours:

- `personalInfo` — name, tagline, bio, location, contact details, resume path, social links
- `aboutHighlights` — the four cards in the About section
- `skillCategories` / `techCloud` — your skills, grouped and as a flat list for the tech cloud
- `projects` — title, description, tech, features, GitHub/live links, banner image
- `certifications` — name, issuer, date, credential link
- `currentlyLearning` — what you're learning right now
- `githubStats` — profile link and stat counters (wire up to the real GitHub API if you want live numbers)
- `blogPosts` — placeholder posts, or leave as "coming soon"
- `navItems`, `footerQuote` — nav labels and the footer quote

### Replace placeholder assets

| What | Where | Notes |
|---|---|---|
| Resume | `public/resume-placeholder.pdf` | Replace with your real PDF, keep the same filename or update `personalInfo.resumeUrl` |
| Avatar | `public/avatar-placeholder.svg` | Replace with a real photo (`.jpg`/`.png` works fine) |
| Project banners | `public/projects/*.svg` | Replace with real screenshots; update paths in `data.ts` |
| OG / social preview image | `public/og-image.png` | Used for link previews on social/chat apps |
| Favicon | `src/app/favicon.ico` | Standard Next.js App Router favicon location |

### Wire up the contact form

The form at `/api/contact` (`src/app/api/contact/route.ts`) validates input and logs submissions out of the box — it's fully functional but doesn't send email yet. To send real email, add a provider like [Resend](https://resend.com):

```bash
npm install resend
```

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({
  from: "portfolio@yourdomain.com",
  to: process.env.CONTACT_EMAIL_TO!,
  subject: `[Portfolio] ${subject || "New message"} — from ${name}`,
  text: `${message}\n\nReply to: ${email}`,
});
```

Copy `.env.example` to `.env.local` and fill in your keys.

## 📁 Project structure

```
src/
  app/
    layout.tsx          # fonts, metadata, theme provider, global chrome
    page.tsx             # assembles all sections in order
    globals.css          # Tailwind v4 theme tokens + design system
    api/contact/route.ts # contact form endpoint
    robots.ts / sitemap.ts
  components/
    Navbar.tsx, Footer.tsx, ThemeToggle.tsx, ScrollProgress.tsx, BackToTop.tsx
    sections/            # Hero, About, Skills, Projects, Certifications,
                          # CurrentlyLearning, GitHubActivity, Blog, Contact
    ui/                   # Reveal, SectionHeading, AnimatedCounter
  lib/
    data.ts               # ← all editable content lives here
    utils.ts, useTypewriter.ts
```

## 🎨 Design system

The visual direction is an "engineering console" theme: deep navy dark mode (`#090c13`), a warm amber signal color (`#ff8a3d`) used sparingly for emphasis, a cool mint secondary (`#4fd1c5`), Space Grotesk for display type, Inter for body copy, and JetBrains Mono for labels and the code-editor hero. All tokens live in `src/app/globals.css` under `@theme inline`.

## ☁️ Deploy

This is Vercel-ready with zero extra configuration:

```bash
npx vercel
```

Or connect the repo in the Vercel dashboard. Set any environment variables from `.env.example` in your project settings before going live.

## 🧪 Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run start    # run the production build locally
npm run lint     # ESLint
```
