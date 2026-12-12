# Manikanta Sriram · React & Full Stack Python Developer

**Live site → [manikantasriram.vercel.app](https://manikantasriram.vercel.app)** · [LinkedIn](https://linkedin.com/in/manekanttasriram) · [GitHub](https://github.com/manikantasriram) · [Resume (PDF)](https://manikantasriram.vercel.app/Manikanta_Sriram_Resume.pdf)

I build production React frontends and the Python APIs behind them: React and TypeScript on the client, FastAPI and PostgreSQL on the server. I have 3+ years of production UI experience shipping for global hospitality brands at Cendyn, and I've launched a paid Windows desktop app end to end. Based in Hyderabad, open to React and full stack Python roles, on-site or remote, and available to join immediately.

This repository is the source of my portfolio: a Next.js 16 static site designed like a code editor, built to the same standard I'd hold production work to (strict TypeScript, CI on every push, WCAG 2.2 AA, a strict security policy and 99–100 Lighthouse scores on desktop).

---

## Featured work

### 01 · Strider: a scrolling window manager for Windows 10 and 11
**Shipped, paid product** · v2.0.6 · [Website](https://striderwm.vercel.app) · [Release notes](https://striderwm.vercel.app/release-notes/) · source available on request

Windows sit side by side on one endless horizontal strip that you move along with the keyboard, mouse wheel or touchpad, with stacks and tabs, a screen-filling bento grid, FancyZones-style zones and session restore. Designed, built, tested and launched end to end with Claude Code.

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
| **Design and AI workflow** | Figma · Motion / GSAP · Photoshop · Claude Code · Grok Build |

---

## How this site is engineered

| Area | What's done |
| ---- | ----------- |
| **Performance** | 99–100 Lighthouse performance on desktop. The hero is CSS-only, so it paints with no JavaScript. GSAP and the WebGL "liquid glass" load only after first paint and idle. Below-the-fold sections render lazily with `content-visibility`, and photos are served as sized WebP |
| **Accessibility** | Targets WCAG 2.2 AA, checked with axe-core, Lighthouse and a keyboard walk in both themes: a skip link, visible focus rings, 4.5:1 contrast, and full support for `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more` and no-JavaScript. Hover effects run on mouse and trackpad devices only, so nothing sticks after a tap |
| **Motion** | Tuned against Emil Kowalski's animation standards and Apple's Human Interface Guidelines: a strong ease-out curve for everything that enters or reacts, an ease-in-out curve for movement across the screen, interface motion at or under 300ms, press feedback on every button, and the mobile menu icon animated with transforms only |
| **Responsive** | Every section is checked from 250px phones to 2560px screens, in both themes, with zero horizontal overflow |
| **Security** | A strict Content-Security-Policy, HSTS with preload, framing blocked, a locked-down Permissions-Policy and `security.txt` |
| **Quality gates** | Strict TypeScript, ESLint and a design-token check run in GitHub Actions on every push and pull request; Vercel refuses to deploy a build that fails typecheck or lint |
| **Design system** | Colours, type, spacing and components are documented in [design/DESIGN.md](design/DESIGN.md) and kept as W3C tokens in [design/tokens.json](design/tokens.json), on a 4/8px spacing grid |
| **SEO** | Next.js Metadata API, `Person` / `ProfilePage` / `WebSite` / `ImageObject` structured data, a sitemap with image entries, and self-hosted fonts with no layout shift |

---

## What's on the site

| Section | Highlights |
| ------- | ---------- |
| **Hero** | Name, tagline and three actions (resume, projects, contact) beside a `Developer.tsx` code card, with floating React stickers |
| **About** | A short summary beside the portrait, and six "How I build" principles |
| **Experience** | Work history drawn as a `git log --graph` that draws itself as you scroll, filterable by `feat`, `perf` and `fix` |
| **Projects** | A category filter, Strider as the featured card (a "Built with Claude" sticker, an animated preview, key numbers and both stacks), then NexusFlow and Hotel Manager. Every card has an "Architecture & engineering trade-offs" drawer |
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
| Motion | CSS for the hero and reveals; GSAP 3 (ScrollTrigger, SplitText) for scroll scenes; [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) for glass buttons and the project filter |
| Assets | lucide-react icons, SVG skill logos, self-hosted Space Grotesk, DM Sans and DM Mono, WebP photos generated with sharp |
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
  liquid-glass/       Liquid Glass UI (MIT), copied in as its README asks
  glass.tsx           loads the glass after first paint, on mouse and trackpad devices; plain buttons on touch screens, without WebGL2, or with reduced motion or reduced transparency
lib/
  content.ts          all the text: about, experience, projects, skills, education and photos
  site.ts             name, links, resume path and the ordered list of sections
  motion-scenes.ts    GSAP scroll scenes, loaded as their own chunk
design/               style guide (DESIGN.md) and design tokens (tokens.json)
scripts/              photo variants and the token check
public/               resume, social image, skill logos, portrait, photos and security.txt
vercel.json           build command with checks, security headers and cache rules
```

## Maintaining the site

- **Content:** almost everything lives in `lib/content.ts` (text, experience, projects, skills, photos) and `lib/site.ts` (name, links, resume path, section order).
- **Resume:** replace `public/Manikanta_Sriram_Resume.pdf` with a new file of the same name.
- **New photo:** put the original JPEG in `public/images/photos/full/<slug>.jpg`, run `npm run photos`, then add an entry to `photography.photos` in `lib/content.ts`. The reel, filters, photo page and sitemap pick it up from there.
- **Deploying:** a push to `main` deploys to production on Vercel; other branches and pull requests get preview URLs. The site URL comes from `NEXT_PUBLIC_SITE_URL`, else Vercel's production domain.
- **Caching:** images and skill logos are cached for up to a week, so give a replaced file a new name if returning visitors must see it straight away.
- Don't delete `public/google9d715ed03759a179.html`: it verifies the site in Google Search Console.

---

## Copyright

© Manikanta Sriram. All rights reserved. The code is public so you can see how the site is built; the text, photos, resume and design are not licensed for reuse. Liquid Glass UI in `components/liquid-glass` keeps its own MIT license (`components/liquid-glass/LICENSE`).
