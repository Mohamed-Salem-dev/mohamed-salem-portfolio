# Mohamed Salem El-Sadik — Premium Portfolio

A production-ready, bilingual (English / Arabic), theme-aware personal portfolio built with the Next.js App Router, TypeScript, Tailwind CSS v4, next-intl, next-themes, Motion for React, Lucide icons, React Hook Form and Zod.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to `/en` (or `/ar` based on your browser preferences).

Other commands:

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm run build       # Production build
npm start           # Serve the production build
```

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your deployment URL so canonical, Open Graph, sitemap and robots metadata use the correct origin.

## Architecture

```
src/
├── app/
│   ├── [locale]/layout.tsx      # html lang/dir, fonts, providers, navbar, footer, SEO
│   ├── [locale]/page.tsx        # ONLY composes the section components
│   ├── [locale]/not-found.tsx
│   ├── globals.css              # Tailwind v4 + design tokens
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/                  # Navbar, MobileMenu, Footer, ThemeProvider, switches
│   ├── sections/                # One independent file per major section
│   ├── projects/                # ProjectCard, FeaturedProject, Gallery, Filter
│   ├── experience/              # ExperienceItem
│   ├── skills/                  # SkillGroup
│   ├── ui/                      # Container, Button, SectionHeading, SocialLinks
│   └── animations/              # Reveal, StaggerContainer
├── content/                     # projects, experience, skills, education data
├── i18n/                        # routing, navigation, request config
├── lib/                         # cn(), localize(), site constants
├── types/                       # Shared content interfaces
└── proxy.ts                     # next-intl locale negotiation
messages/
├── en.json
└── ar.json
public/
├── cv/                          # Real CV PDF
├── fonts/                       # Self-hosted Inter + Readex Pro
├── images/portrait/             # Real portrait
├── images/projects/             # Real project screenshots (WebP)
└── videos/                      # Hero video slot + poster
```

Every major section lives in its own component file. `page.tsx` contains no section markup — it only imports and orders the section components.

## Content accuracy

All professional history, skills, education, project names and links come from the supplied CV, the brief, and the existing public portfolio at `mohamed-salem-dev.github.io/MohamedSalem`. No achievements, metrics or testimonials were invented.

All screenshots in `public/images/projects/` are real captures recovered from that existing portfolio, converted to optimized WebP. Descriptions are deliberately conservative.

## Missing asset (graceful fallback in place)

- `public/videos/hero-background.mp4` — not supplied. The hero detects this path at build time. Drop a licensed, optimized MP4 there and it will be used automatically. Until then, the hero renders a designed cinematic gradient canvas with the real portrait and a poster fallback. No broken media request is made.

No portrait, CV or screenshot placeholder is used: the real assets are bundled.

## Contact form

No contact backend or API keys are configured. The form validates with React Hook Form + Zod and then opens the visitor's mail client with a pre-filled message (`mailto:`). The UI states this explicitly — no data is stored or sent to a server.

## Accessibility and motion

- Semantic landmarks, skip link, keyboard-accessible navigation and dialog
- Visible focus states, labelled form fields, alt text
- `prefers-reduced-motion` disables Motion entrances, CSS transitions and the background video
- Full RTL support with Readex Pro Arabic typography

## Regenerating optimized assets

```bash
npm run assets:optimize
```

Source screenshots and portrait are retrieved from the existing public portfolio; see `scripts/`.
