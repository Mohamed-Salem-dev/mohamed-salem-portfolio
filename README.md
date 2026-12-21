# Mohamed Salem El-Sadik — Premium Portfolio

A production-ready, bilingual (English / Arabic), theme-aware personal portfolio built with the Next.js App Router, TypeScript, Tailwind CSS v4, next-intl, next-themes, Motion for React, Lucide icons, React Hook Form and Zod.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL always redirects to `/en`; Arabic is available at `/ar` (no automatic locale detection).

Other commands:

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm run build       # Production build
npm start           # Serve the production build
```

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your deployment URL so canonical links, hreflang, Open Graph, sitemap, robots, JSON-LD and `/llms.txt` use the correct origin. Set `OPENAI_API_KEY` if you want AI-powered chat replies; without it the chat uses the built-in portfolio knowledge base.

## Search and answer-engine optimization

- Per-locale titles, descriptions, keywords, canonical URL, `hreflang` (including `x-default`), Open Graph and Twitter cards.
- One connected JSON-LD `@graph` per locale: `Person`, `WebSite`, `ProfilePage`, `BreadcrumbList` and an `ItemList` of `CreativeWork` for featured projects.
- `/sitemap.xml`, `/robots.txt` and `/llms.txt` for crawlers and generative answer engines.
- A real 1200×630 Open Graph image generated from the supplied portrait (`npm run assets:og`).
- 404 pages are `noindex`; all structured data is derived from the same content files used by the visible UI. No invented metrics, testimonials or backlinks.

Register `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools after deploying.

## Architecture

```
src/
├── app/
│   ├── [locale]/layout.tsx      # html lang/dir, fonts, providers, navbar, footer, SEO
│   ├── [locale]/page.tsx        # ONLY composes the section components
│   ├── [locale]/not-found.tsx
│   ├── globals.css              # Tailwind v4 + design tokens
│   ├── llms.txt/route.ts        # Concise source of truth for AI crawlers
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/                  # Navbar, MobileMenu, Footer, ThemeProvider, switches
│   ├── seo/                     # JSON-LD renderer
│   ├── sections/                # One independent file per major section
│   ├── projects/                # ProjectCard, FeaturedProject, Gallery, Filter
│   ├── experience/              # ExperienceItem
│   ├── skills/                  # SkillGroup
│   ├── ui/                      # Container, Button, SectionHeading, SocialLinks
│   └── animations/              # Reveal, StaggerContainer
├── content/                     # projects, experience, skills, education data
├── i18n/                        # routing, navigation, request config
├── lib/                         # cn(), localize(), site constants, SEO graph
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
├── images/og/                   # 1200×630 social sharing image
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

No contact backend is configured. The form validates with React Hook Form + Zod and then opens either a prefilled WhatsApp chat or a prefilled Gmail compose window. Nothing is stored on the site. The floating chat widget answers from the same local portfolio content; it can optionally use `OPENAI_API_KEY` for AI replies.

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
