# Manikanta Sriram — Developer Portfolio

[![CI](https://github.com/manikantasriram/portfolio-nextjs/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/manikantasriram/portfolio-nextjs/actions/workflows/ci.yml)

> Production-oriented, responsive portfolio built with Next.js App Router, React, TypeScript, accessible interaction patterns, and progressively enhanced motion.

**Live site → [manikantasriram.vercel.app](https://manikantasriram.vercel.app)** · [LinkedIn](https://linkedin.com/in/manekanttasriram) · [GitHub](https://github.com/manikantasriram) · [Resume (PDF)](https://manikantasriram.vercel.app/Manikanta_Sriram_Resume.pdf)

I build production React frontends and the Python APIs behind them: React and TypeScript on the client, FastAPI and PostgreSQL on the server. I have 3+ years of production UI experience shipping for global hospitality brands at Cendyn, and I've launched a paid Windows desktop app end to end. Based in Hyderabad, open to React and full stack Python roles, on-site or remote, and available to join immediately.

This repository is the source of my portfolio: a Next.js 16 static site designed like a code editor, built to the same standard I'd hold production work to (strict TypeScript, CI on every push, WCAG 2.2 AA, a strict security policy and performance-focused rendering).

---

## Featured work

### 01 · Strider: a scrolling window manager for Windows 10 and 11
**Shipped, paid product** · v1.0.0 · Build 2 · [Website](https://striderwm.vercel.app) · [Release notes](https://striderwm.vercel.app/release-notes/) · source available on request

Windows sit side by side on one endless horizontal strip that you move along with the keyboard, mouse wheel or touchpad, with stacks and tabs, a screen-filling bento grid, FancyZones-style zones and session restore. Designed, built and tested as a standalone Windows utility.

- **Systems engineering:** a pure-Rust layout engine on documented Win32 APIs (no DLL injection), with windows parked off-screen instead of minimised and an animation clock synced to the display (60–144 Hz)
- **Desktop UI:** a Tauri 2 + React 19 settings app
- **Product website:** Next.js static site with an interactive demo, a Three.js hero, regional pricing and checkout
- **Quality:** 153 unit tests and 139 end-to-end checks across 15 suites; 0% CPU at idle, 19 MB of memory and 0 late frames out of 456 while windows glide

### 02 · NexusFlow: multi-tenant B2B project and document intelligence SaaS
[Live demo](https://nexusflow-manikanta.vercel.app) · [Source](https://github.com/manikantasriram/nexusflow)

- **Frontend:** React 19 and TypeScript with TanStack Query, Zustand, React Hook Form and Zod; an optimistic, keyboard-accessible Kanban board
- **Backend:** FastAPI, Pydantic v2, SQLAlchemy 2 and Alembic on PostgreSQL, with Redis caching
- **Security:** every query scoped to the organisation (an outsider gets 404 on every read and write), and refresh-token rotation with reuse detection
- **Quality:** 89 automated tests (49 API, 40 web) in GitHub Actions CI against real PostgreSQL and Redis

### 03 · Hotel Rate & Booking Manager
[Live demo](https://hotel-booking-manager.vercel.app) · [Source](https://github.com/manikantasriram/hotel-booking-manager)

- **Product:** rooms, rate plans and bookings for hotel teams, with admin and staff roles
- **Stack:** React 19, TypeScript, TanStack Query and TanStack Table on a documented FastAPI and PostgreSQL REST API with JWT auth
- **Correctness:** a row-level lock (`SELECT … FOR UPDATE`) so two staff can never book the last room at once, plus optimistic updates that roll back if the server refuses
- **Quality:** 35 automated tests (25 Pytest, 10 Vitest)

> Both demos have demo accounts on their sign-in pages. Their APIs run on Render's free plan, which sleeps when idle, so the first request after a quiet spell can take up to a minute.

---

## Skills

| Tier | Tools |
| ---- | ----- |
| **Core production stack** | React · TypeScript · Next.js · TanStack Query · Tailwind CSS · Python · FastAPI · PostgreSQL · Redis |
| **Systems, testing and DevOps** | Rust · Tauri · Win32 API · Docker · GitHub Actions · Pytest · Vitest · Jest |
| **Design and AI workflow** | Figma · Motion / GSAP · Photoshop |

---

## How this site is engineered

| Area | What's done |
| ---- | ----------- |
| **Performance** | Performance-focused rendering; verify current Lighthouse scores against deployed builds. The hero is CSS-only, so it paints with no JavaScript. GSAP scroll scenes are deferred and reduced on small touch screens; WebGL liquid-glass rendering is disabled. Below-the-fold sections render lazily with `content-visibility`, and photos are served as sized WebP |
| **Accessibility** | Targets WCAG 2.2 AA, checked with axe-core, Lighthouse and a keyboard walk in both themes: a skip link, visible focus rings, 4.5:1 contrast, and full support for `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more` and no-JavaScript. Hover effects run on mouse and trackpad devices only, so nothing sticks after a tap |
| **Motion** | Tuned against Emil Kowalski's animation standards and Apple's Human Interface Guidelines: a strong ease-out curve for everything that enters or reacts, an ease-in-out curve for movement across the screen, interface motion at or under 300ms, press feedback on every button, and the mobile menu icon animated with transforms only |
| **Responsive** | Responsive layouts designed for narrow phones through wide monitors; browser testing is required before claiming zero overflow |
| **Security** | A strict Content-Security-Policy, HSTS with preload, framing blocked, a locked-down Permissions-Policy and `security.txt` |
| **Quality gates** | Strict TypeScript, ESLint, design-token consistency, and a production build run in GitHub Actions for `main` and `develop` pushes and pull requests; Vercel also runs typecheck and lint before building |
| **Design system** | Colours, type, spacing and components are documented in [design/DESIGN.md](design/DESIGN.md) and kept as W3C tokens in [design/tokens.json](design/tokens.json), on a 4/8px spacing grid |
| **SEO** | Next.js Metadata API, `Person` / `ProfilePage` / `WebSite` / `ImageObject` structured data, a sitemap with image entries, and self-hosted fonts with no layout shift |

---

## What's on the site

| Section | Highlights |
| ------- | ---------- |
| **Hero** | Name, tagline and three actions (resume, projects, contact) beside a `Developer.tsx` code card, with floating React stickers |
| **About** | A short summary beside the portrait, and six "How I build" principles |
| **Experience** | Work history drawn as a `git log --graph` that draws itself as you scroll, filterable by `feat`, `perf` and `fix` |
| **Projects** | A category filter, Strider as the featured card (an animated preview, key numbers and both stacks), then NexusFlow and Hotel Manager. Every card has an "Architecture & engineering trade-offs" drawer |
| **Skills** | A three-tier bento grid of tool logos; hover, focus or tap a logo for its name |
| **Frames** | My photography as a filterable horizontal reel. Each photo has its own page with ← / → / Esc navigation |
| **Contact** | A validated contact form, email with one-click copy, the resume, LinkedIn and GitHub |

The site has light and dark themes. It follows the OS setting on the first visit and remembers your choice after that.

---

## Tech stack

| Area | Tools |
| ---- | ----- |
| Framework | Next.js 16 (App Router), static export |
| UI | React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 and hand-written CSS with design tokens for both themes |
| Motion | CSS for the hero and lightweight reveals; GSAP 3 (ScrollTrigger, SplitText) for selectively loaded desktop scroll scenes; native links and accessible button-based project filtering (no active WebGL glass renderer) |
| Assets | lucide-react icons, SVG skill logos, DM Sans and DM Mono, WebP photos generated with sharp |
| Contact form | Web3Forms |
| Hosting | Vercel, with Web Analytics and Speed Insights (no cookies) |
| CI | GitHub Actions |

---

## Run it locally

You need Node.js 24 or newer and npm. `.nvmrc` pins Node 26, which is what Vercel builds with.

```bash
git clone https://github.com/manikantasriram/portfolio-nextjs.git
```

```bash
cd portfolio-nextjs
```

```bash
npm install
```

```bash
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds the static site into `out/` |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run lint` | Runs ESLint |
| `npm run tokens:check` | Checks `design/tokens.json` against the colours in `app/globals.css` |
| `npm run photos` | Regenerates the web-sized photo copies |

To preview the production build the way Vercel serves it, run `npm run build`, then `npx serve out`. The Analytics and Speed Insights scripts exist only on Vercel, so a local build logs two expected 404s for them.

---

## Project structure

```
app/                  layout, home page, global styles, photo pages, 404, sitemap and robots
components/           one file per section, plus the nav, footer, status bar, theme toggle and structured data
  liquid-glass/       legacy third-party source retained in the repository; not used by the current glass link or project filter
  glass.tsx           lightweight native link wrapper retaining existing button CSS classes
  project-filter.tsx  accessible category buttons; React state drives CSS filtering
lib/
  content.ts          all the text: about, experience, projects, skills, education and photos
  site.ts             name, links, resume path and the ordered list of sections
  motion-scenes.ts    GSAP scroll scenes, loaded as their own chunk
design/               style guide (DESIGN.md) and design tokens (tokens.json)
scripts/              photo variants and the token check
public/               resume, social image, skill logos, portrait, photos and security.txt
vercel.json           build command with checks, security headers and cache rules
```

## Architecture and request lifecycle

1. **Static generation:** `app/page.tsx` assembles section components; `next.config.ts` uses `output: "export"` to generate the static `out/` directory. No application server is required to serve the exported pages.
2. **Content model:** `lib/content.ts` owns portfolio data; `lib/site.ts` centralizes canonical URLs, navigation and resume metadata. Update data rather than duplicating strings across components.
3. **Progressive enhancement:** semantic HTML and CSS render first. `components/motion.tsx` activates optional scroll effects from `lib/motion-scenes.ts` when appropriate; lightweight touch devices avoid heavyweight scenes.
4. **Interaction:** `components/project-filter.tsx` manages filter state client-side while project cards remain pre-rendered. `components/glass.tsx` is a native anchor wrapper, not a WebGL renderer.
5. **Delivery:** GitHub Actions validates code; Vercel runs the configured build and serves the static export with headers and cache policies from `vercel.json`.

## Repository map

| Path | Responsibility |
| --- | --- |
| `app/layout.tsx` | Root document, fonts, metadata, theme initialization and analytics |
| `app/page.tsx` | Home-page section composition and progressive hydration boundaries |
| `app/globals.css` | Responsive styles, theme variables and motion fallbacks |
| `components/` | Section-level presentation, accessible controls, navigation and contact UI |
| `components/motion.tsx` | Intersection observers and conditional animation loading |
| `lib/motion-scenes.ts` | GSAP scene definitions for supported devices |
| `lib/content.ts` | Project, experience, skills and photography data |
| `lib/site.ts` | Site-wide identity, routes, URLs and resume configuration |
| `design/DESIGN.md` | Design principles and component conventions |
| `design/tokens.json` | Machine-readable design tokens checked in CI |
| `scripts/` | Photo processing and design-token validation |
| `public/` | Static assets, resume, photo variants and verification files |
| `.github/workflows/ci.yml` | Continuous integration on both maintained branches and PRs |
| `next.config.ts` | Static export, image behavior and build-time site URL |
| `vercel.json` | Deployment build command, security headers and asset caching |

## Branches, CI and deployment

- **`main`** is the production branch; merge only reviewed, validated changes.
- **`develop`** is the integration branch for ongoing work and preview verification.
- Pull requests should target `develop` for routine changes, then promote tested changes from `develop` to `main`.
- CI runs `npm ci`, `npm run typecheck`, `npm run lint`, `npm run tokens:check` and `npm run build`. Vercel deployment status is a **separate check** from GitHub CI.
- A failed historical deployment remains visible in GitHub history even after a later successful deployment; confirm the **latest commit** and its check statuses rather than interpreting old red crosses as current failures.
- After release, smoke-test navigation, project filters, contact form, theme toggle, image galleries, keyboard focus and mobile layout. Lighthouse scores are lab measurements and should not replace functional testing.

## Troubleshooting

| Symptom | First check |
| --- | --- |
| Vercel build fails | Compare Vercel build logs with `npm run typecheck && npm run lint && npm run build` locally |
| GitHub CI fails | Open the failing job in `.github/workflows/ci.yml`; inspect the first actionable error |
| Missing asset in production | Check case-sensitive paths under `public/` and rerun `npm run photos` if relevant |
| Animation missing on mobile | Check the intended reduced-motion / touch-device fallback before treating it as a defect |
| Contact form does not submit | Inspect network requests to Web3Forms and the configuration used by `components/contact-form.tsx` |
| Lighthouse scores vary | Retest in a clean browser profile and compare multiple runs on the same deployed commit |

## Maintaining the site

- **Content:** almost everything lives in `lib/content.ts` (text, experience, projects, skills, photos) and `lib/site.ts` (name, links, resume path, section order).
- **Resume:** replace `public/Manikanta_Sriram_Resume.pdf` with a new file of the same name.
- **New photo:** put the original JPEG in `public/images/photos/full/<slug>.jpg`, run `npm run photos`, then add an entry to `photography.photos` in `lib/content.ts`. The reel, filters, photo page and sitemap pick it up from there.
- **Deploying:** a push to `main` triggers production deployment through the connected Vercel project; `develop` and pull requests can produce preview deployments depending on Vercel project settings. The site URL comes from `NEXT_PUBLIC_SITE_URL`, else Vercel's production domain.
- **Caching:** images and skill logos are cached for up to a week, so give a replaced file a new name if returning visitors must see it straight away.
- Don't delete `public/google9d715ed03759a179.html`: it verifies the site in Google Search Console.

---

## Copyright

© Manikanta Sriram. All rights reserved. Public source does not imply permission to reuse the text, photography, resume, or visual assets. Any retained third-party code remains subject to its own license; see `components/liquid-glass/LICENSE`.
