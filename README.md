# Manikanta Sriram | Developer Portfolio

The source of [manikantasriram.vercel.app](https://manikantasriram.vercel.app/), my portfolio as a Frontend and Python Full Stack Developer. It is a static Next.js site styled like a code editor: every section is a file, work history reads as a `git log --graph`, and my video edits sit on a timeline you can play.

**[Live site](https://manikantasriram.vercel.app/)** · **[Resume](https://manikantasriram.vercel.app/Manikanta_Sriram_Resume.pdf)** · **[LinkedIn](https://www.linkedin.com/in/manekanttasriram/)** · **[GitHub](https://github.com/manikantasriram)**

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/images/home-light.webp">
  <img src="docs/images/home-dark.webp" alt="Home page: the name Manikanta Sriram beside a code editor card, with buttons to download the resume and view projects" width="100%">
</picture>

## Contents

- [Highlights](#highlights)
- [Projects featured](#projects-featured)
- [Technology stack](#technology-stack)
- [Quick start](#quick-start)
- [Commands](#commands)
- [Project structure](#project-structure)
- [Testing and quality checks](#testing-and-quality-checks)
- [Updating content](#updating-content)
- [Configuration](#configuration)
- [Branches and releases](#branches-and-releases)
- [Documentation](#documentation)
- [License](#license)

## Highlights

- **Static and fast.** Every page is rendered at build time. Animation code, the 3D view and the videos load only when they are needed.
- **Accessible.** Full keyboard support, visible focus, reduced-motion support and text contrast of at least 4.5:1 in both themes. Automated axe checks run with the browser tests.
- **Works on any screen.** Layouts are tested at 22 widths from 320px to 2560px in Chromium, Firefox and WebKit.
- **Reels on an editing timeline.** Six published edits play one at a time. Each clip is as wide as its reel is long, and the cuts and waveform come from the reel itself.
- **Readable by search and AI tools.** Linked JSON-LD, a sitemap, canonical URLs, sharing cards and a plain-text profile at [`/llms.txt`](https://manikantasriram.vercel.app/llms.txt).
- **Locked down.** A strict Content Security Policy with a hash for every inline script, plus HSTS and framing protection.

<img src="docs/images/reels.webp" alt="Reels section: six video cards above an editing timeline with a colored clip and a green waveform for each reel" width="100%">

<img src="docs/images/phones.webp" alt="Four phone screens: home, experience, projects and reels" width="100%">

## Projects featured

| Project | What it is | Built with | Links |
| --- | --- | --- | --- |
| **Strider** | A scrolling window manager for Windows | Rust, Win32, Tauri 2, React | [Website](https://striderwm.vercel.app) · [Code](https://github.com/manikantasriram/strider) |
| **NexusFlow** | Multi-tenant SaaS for projects, tasks and documents | React, TypeScript, FastAPI, PostgreSQL, Redis | [Demo](https://nexusflow-manikanta.vercel.app) · [Code](https://github.com/manikantasriram/nexusflow) · [Case study](https://manikantasriram.vercel.app/work/nexusflow) |
| **Hotel Rate & Booking Manager** | Bookings that never sell the same room twice | React, TypeScript, FastAPI, PostgreSQL, Docker | [Demo](https://hotel-booking-manager.vercel.app) · [Code](https://github.com/manikantasriram/hotel-booking-manager) · [Case study](https://manikantasriram.vercel.app/work/hotel-booking-manager) |

## Technology stack

| Layer | Implementation |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4, custom CSS, design tokens |
| Motion | CSS, GSAP and ScrollTrigger |
| Optional 3D view | React Three Fiber, Anime.js, Lottie |
| Contact form | Web3Forms |
| Analytics | PostHog, on the production domain only |
| Testing | Playwright, axe, Lighthouse CI |
| Hosting | Vercel |

## Quick start

You need Node.js 24 or newer and npm. The repository pins Node.js 26 in [`.nvmrc`](.nvmrc).

```bash
git clone https://github.com/manikantasriram/portfolio-nextjs.git
cd portfolio-nextjs
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). There is no database or API server to set up. The first build downloads the font files that Next.js then serves locally.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Exports the site to `out/` and adds the script hashes |
| `npm start` | Serves `out/` at [127.0.0.1:4173](http://127.0.0.1:4173) with compression and the production headers, except HTTPS enforcement |
| `npm run verify` | Runs type checks, lint and design token checks, then builds and checks the exported pages |
| `npm test` | Runs the browser tests against `out/` |
| `node scripts/measure-bundle.ts` | Lists the largest JavaScript files and the total compressed size |
| `node scripts/render-card.ts` | Redraws the sharing cards |

## Project structure

```text
app/                  Routes, metadata and global styles
  work/[slug]/        Case study pages
  llms.txt/           Plain-text profile for AI tools
components/           Page sections and interactive parts
lib/
  content.ts          Experience, projects, skills and reels
  case-studies.ts     Case study text
  site.ts             Name, links, SEO defaults and section order
  motion-scenes.ts    Desktop motion
  scroll-scenes.ts    Scroll motion for phones
design/               Design rules and tokens
docs/                 Architecture notes and README images
public/               Resume, images, reels and icons
scripts/              Build, preview and test scripts (TypeScript, run directly by Node.js)
```

## Testing and quality checks

```bash
npm run verify
npx playwright install chromium firefox webkit
npm test
```

Rebuild after changing source files, because the browser tests serve the files in `out/`.

- **Browser tests.** [`scripts/check-browser.ts`](scripts/check-browser.ts) covers responsive layouts, keyboard navigation, touch controls, reduced motion, reel playback and the contact form in all three engines. Chromium also runs axe and checks the Content Security Policy on every exported page. Set `BROWSERS=chromium` to test one engine.
- **Contact form.** Tests intercept the Web3Forms request, so no mail is sent. Check inbox delivery by hand before a release.
- **Lighthouse.** The [shared configuration](scripts/lighthouse.json) takes three samples per device. It requires at least 90 for performance and 100 for accessibility, best practices and SEO, with a median Largest Contentful Paint within 2.5 seconds.

## Updating content

| Change | Location |
| --- | --- |
| Experience, projects, skills and reels | `lib/content.ts` |
| Name, links, SEO defaults and section order | `lib/site.ts` |
| Case studies | `lib/case-studies.ts` |
| Page composition | `app/page.tsx` |
| Shared layout, color and themes | `app/globals.css`, `design/tokens.json` |
| Section styles | `app/sections.css`, `app/reels.css`, `app/mobile.css`, `app/status-bar.css`, `app/work/case-study.css` |
| Resume | `public/Manikanta_Sriram_Resume.pdf` |
| Headers, redirects and caching | `vercel.json` |

## Configuration

Every variable is optional.

| Variable | Behavior |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Overrides the canonical origin. The default is the Vercel production domain, or the public portfolio URL outside Vercel. |
| `ENABLE_METRICS` | Set to `1` to include Vercel Analytics and Speed Insights in production builds. |
| `VERCEL_PREVIEW_FEEDBACK_ENABLED` | Set to `0` in Vercel's Preview environment to keep the [feedback toolbar](https://vercel.com/docs/vercel-toolbar/managing-toolbar#enable-or-disable-the-toolbar-for-a-specific-branch) out of previews. |

## Branches and releases

| Branch | Purpose |
| --- | --- |
| `develop` | Daily work. Vercel builds a preview for each push. |
| `main` | Production. Vercel deploys each push to the live site. |

[CI](.github/workflows/ci.yml) is set up for pushes and pull requests to both branches. It installs the locked dependencies, builds once, and runs the checks and browser tests against that build. Lighthouse also runs on pushes to `develop` and on manual runs.

After a release, confirm the deployed commit, the canonical URL, the resume download and reel playback, and check the browser console for blocked resources.

## Documentation

- [Architecture](docs/ARCHITECTURE.md): routes, motion, the reels timeline, search metadata, security and privacy
- [Design](design/DESIGN.md): color, typography, spacing, components and interaction rules

## License

Copyright © 2027 Manikanta Sriram. All rights reserved.

This repository is public for viewing and technical evaluation. It is not open source. See [LICENSE](LICENSE) for reuse restrictions and third-party terms.
