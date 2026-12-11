# Manikanta Sriram, portfolio

Source for my personal site, [manikantasriram.vercel.app](https://manikantasriram.vercel.app).

I'm a React developer and full stack Python developer in Hyderabad: React and TypeScript on the frontend, Python, FastAPI and PostgreSQL behind it. The site is styled like a code editor with a React theme: each section is a file and a JSX component (`<About />` in `about.md`, `<Projects />` in `projects.tsx`), the hero shows a `Developer.tsx` component with small floating React stickers, my work history is drawn as a `git log --graph`, and a status bar at the bottom shows which file you're reading as you scroll. React cyan (`#61DAFB`) is the second accent alongside blue, and the favicon is a curly-braces `{•}` mark.

## Featured projects

**[Strider](https://striderwm.vercel.app)** leads the Projects section: a scrolling window manager for Windows 10 and 11 that I designed, built, tested and launched end to end with Claude Code. It is a paid product (v2.0.6, 14-day free trial) with its own website.

- **Windows app:** a pure-Rust layout engine on documented Win32 APIs (no DLL injection) and a Tauri 2 + React 19 settings app. 153 unit tests, 139 end-to-end checks across 15 suites, 0% CPU at idle and 19 MB of memory.
- **Product website:** a Next.js static site with an interactive strip demo, a 3D hero (Three.js), regional pricing and checkout.
- **Links:** [website](https://striderwm.vercel.app) · [release notes](https://striderwm.vercel.app/release-notes/). The app's source is available on request.

The two full stack builds below are live, with demo accounts on their sign-in pages.

| Project | What it is | Links |
| ------- | ---------- | ----- |
| **NexusFlow** | Multi-tenant B2B SaaS for projects, tasks and documents. React 19 and TypeScript with TanStack Query, Zustand, React Hook Form and Zod; FastAPI, Pydantic v2, SQLAlchemy 2 and Alembic on PostgreSQL with Redis caching, tenant-isolated queries, refresh-token rotation and 89 automated tests in GitHub Actions CI. | [Live demo](https://nexusflow-manikanta.vercel.app) · [Source](https://github.com/manikantasriram/nexusflow) |
| **Hotel Rate & Booking Manager** | Rooms, rate plans and bookings with admin and staff roles. React 19, TypeScript, TanStack Query and TanStack Table on a documented FastAPI and PostgreSQL REST API, with JWT auth, optimistic updates and a row-level lock that prevents double-booking. | [Live demo](https://hotel-booking-manager.vercel.app) · [Source](https://github.com/manikantasriram/hotel-booking-manager) |

The demo APIs run on Render's free plan, which sleeps when idle, so the first request after a quiet spell can take up to a minute.

## Contents

- [Featured projects](#featured-projects)
- [What's on the site](#whats-on-the-site)
- [Stack](#stack)
- [Running it locally](#running-it-locally)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Adding a photo](#adding-a-photo)
- [Deploying](#deploying)
- [Analytics and Speed Insights](#analytics-and-speed-insights)
- [Security](#security)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [SEO](#seo)
- [Design](#design)

## What's on the site

| Section    | Contents |
| ---------- | -------- |
| Hero       | Name, tagline (React frontends, Python and FastAPI behind them), three buttons (Download resume, View projects, Get in touch), a `Developer.tsx` code card whose first line lists the shipped projects, and small floating React stickers that stay clear of the text at every screen size |
| About      | Tenure line (3+ years of production UI for global hospitality brands), a short React and full stack Python summary beside the portrait (sharing one top edge), and six "How I build" principles |
| Experience | Work history as a commit graph that draws itself as you scroll, filterable by `feat`, `perf` and `fix`. Cendyn leads with the React component library and live CRM/API data work |
| Projects   | A filter bar (All · Systems & Desktop · Full-Stack SaaS), then 01 Strider as the featured card: the "Built with Claude" sticker on its corner, a small animated model of the window strip (windows slide into focus while the dot island follows; still for reduced motion), key numbers, website and release-notes buttons, and the app and website stacks side by side. Then 02 NexusFlow and 03 Hotel Rate & Booking Manager as full-width cards, each showing its six main tools as logos (the full stack is in the description). Every card ends with a closed "Architecture & engineering trade-offs" drawer: the hardest technical challenge and the key performance or reliability metric, all taken from each project's own README |
| Skills     | A bento grid of three tiers, each tile with its JSON-style key, a one-line summary, a tool count and overlapping logos: `core_stack` across the top (React, TypeScript, Next.js, TanStack Query, Tailwind CSS, Python, FastAPI, PostgreSQL, Redis) with its summary and logos on one line, then `systems_testing_devops` (Rust, Tauri, Win32 API, Docker, GitHub Actions, Pytest, Vitest, Jest) beside `design_ai_workflow` (Figma, Motion / GSAP, Photoshop, Claude Code, Grok Build). A logo's name opens below it on hover, focus or tap, so it never covers the key or summary. One column under 900px |
| Education  | Degree and college |
| Frames     | My photography as a horizontal reel with tag filters, ending with a link to my Instagram. Each frame opens a full-size page with ← / → for the previous and next photo and Esc to go back; every image is lazy-loaded with its width and height set |
| Contact    | "Open to hire. Joining immediately.", the contact form (checked in the browser, with a spinner while sending and a success or error message), email with a copy button, resume, LinkedIn and GitHub |

Every photo also has its own page at `/photos/<slug>` with the full-size original, a download button, previous and next links, and keyboard shortcuts (← and → to browse, Esc to go back). Opening a photo from the reel and going back returns you to the same frame.

The site has a light and a dark theme. It follows your OS setting on the first visit and remembers your choice after that. Switching animates as a circle growing from the toggle where the browser supports the View Transitions API.

## Stack

| Area       | Tools |
| ---------- | ----- |
| Framework  | Next.js 16 (App Router), built as a static export |
| UI         | React 19, TypeScript in strict mode |
| Styling    | Tailwind CSS 4 and hand-written CSS with design tokens for both themes |
| Animation  | CSS for the hero, the floating stickers and simple reveals, GSAP 3 with ScrollTrigger and SplitText for the scroll scenes |
| Liquid glass | [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, copied into `components/liquid-glass`) for the hero, Strider and Contact buttons and the project filter. `components/glass.tsx` loads it after the page has painted and the browser is idle, so the first paint is the plain buttons; without WebGL2 or with reduced motion the plain buttons stay. Phones under 560px keep the wrapping filter buttons |
| Icons      | lucide-react, plus SVG logos in `public/skills` |
| Fonts      | Space Grotesk, DM Sans and DM Mono, self-hosted through `next/font` |
| Images     | sharp, which generates the WebP copies of each photo |
| Hosting    | Vercel, with Web Analytics and Speed Insights |
| CI         | GitHub Actions: typecheck, lint, token check and build on every push and pull request |

## Running it locally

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

The dev server runs at [http://localhost:3000](http://localhost:3000) and reloads on save.

## Scripts

| Command             | What it does |
| ------------------- | ------------ |
| `npm run dev`       | Starts the dev server |
| `npm run build`     | Builds the static site into `out/` |
| `npm run lint`      | Runs ESLint |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run photos`    | Regenerates the web-sized photo copies |
| `npm run tokens:check` | Checks `design/tokens.json` matches the colours in `app/globals.css` |

To check the production build the way Vercel serves it, with clean URLs such as `/photos/chai`:

```bash
npm run build
```

```bash
npx serve out
```

The Analytics and Speed Insights scripts only exist on Vercel, so a local build logs two 404s for them. That's expected.

## Project structure

```
app/
  layout.tsx          root layout: fonts, metadata, the pre-paint theme script, Analytics, Speed Insights
  page.tsx            the home page, every section in order
  globals.css         design tokens and every component style
  photos/[slug]/      one statically generated page per photo
  not-found.tsx       404 page
  sitemap.ts          /sitemap.xml, including each photo page and its image
  robots.ts           /robots.txt
components/           one file per section (hero, about, experience, projects, skills, photos)
                      plus the nav, footer, status bar, theme toggle and structured data
lib/
  content.ts          all the text: about, experience, projects, skills, education and photos
  site.ts             name, email, links, resume path and the ordered list of sections
  motion-scenes.ts    the GSAP scroll scenes, loaded as their own chunk
  lazy-sections.ts    renders below-the-fold sections after first paint and keeps in-page jumps exact
  scroll-store.ts     one shared scroll listener for the nav progress bar and status bar
  theme.ts            reads, saves and switches the theme
scripts/
  photo-variants.mjs  writes the WebP copies of each photo
  check-tokens.mjs    checks design/tokens.json against the colours in globals.css
design/
  DESIGN.md           the style guide: colours, type, spacing, components, rules
  tokens.json         the same values as W3C design tokens
.github/workflows/
  ci.yml              the CI workflow
public/               resume PDF, social image, skill logos, portrait, photos and security.txt
vercel.json           build command with checks, security headers and cache rules
```

## Editing content

Almost everything you'd change lives in two files.

`lib/content.ts` holds the about text, experience, projects, skills, education, and the photo titles, captions and alt text.

`lib/site.ts` holds the name, email, GitHub and LinkedIn links, the resume path and the section order. The nav, section headers and status bar are all built from its `sections` list.

To update the resume, replace `public/Manikanta_Sriram_Resume.pdf` with a new file of the same name.

Browsers cache images and skill logos for up to a week. If you replace one and returning visitors need to see it straight away, give the new file a different name and update the reference.

## Adding a photo

1. Put the original JPEG in `public/images/photos/full/<slug>.jpg`.
2. Run `npm run photos`. It writes `reel/<slug>-560.webp` and `reel/<slug>-1080.webp` for the reel and `view/<slug>.webp` for the photo page. The original stays untouched for downloads.
3. Add an entry to `photography.photos` in `lib/content.ts` with a title, tag, caption, alt text and the original's width and height.

The reel, the tag filters, the photo page, the sitemap and the previous and next links pick it up from there.

## Deploying

The repository is connected to Vercel. A push to `main` deploys to production, and any other branch or pull request gets a preview URL.

Two checks guard every deploy:

- GitHub Actions (`.github/workflows/ci.yml`) runs `npm ci`, typecheck, lint, the token check and the build on every push to `main` and every pull request, and shows a pass or fail next to each commit.
- Vercel's build command in `vercel.json` is `npm run typecheck && npm run lint && npm run build`, so if typecheck or lint fails the deploy stops and the current live version stays up.

Canonical links, Open Graph tags, the sitemap and the structured data all use one site URL, set in `next.config.ts`. It uses `NEXT_PUBLIC_SITE_URL` when that's set (for a custom domain), otherwise Vercel's production domain, otherwise `https://manikantasriram.vercel.app`.

`public/google9d715ed03759a179.html` verifies the site in Google Search Console. Don't delete it.

## Analytics and Speed Insights

`<Analytics />` and `<SpeedInsights />` in `app/layout.tsx` send page views and real-user loading times to Vercel. Neither sets cookies. The results are on the project's Analytics and Speed Insights tabs in the Vercel dashboard. Vercel ignores headless browsers, and ad blockers can stop your own visits from being counted.

## Security

The site is static. It has no forms, no backend, no login and no user data, so the work is in the response headers. `vercel.json` sends these with every response:

- `Content-Security-Policy`: scripts, styles, images, fonts and requests from the site's own origin only; no plugins, no frames in or out, no workers; forms can only post to the site itself
- `Strict-Transport-Security`: HTTPS only for two years, including subdomains, with preload
- `X-Frame-Options: DENY` and `frame-ancestors 'none'`, so no other site can frame this one
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and `Cross-Origin-Opener-Policy: same-origin`
- `Permissions-Policy` switching off camera, microphone, location, payments, USB, serial, Bluetooth, HID, screen capture, motion sensors and the Topics API
- `X-DNS-Prefetch-Control: off` and `X-Permitted-Cross-Domain-Policies: none`

`/.well-known/security.txt` gives a contact for reporting problems. External links that open a new tab use `rel="noopener noreferrer"`, and the JSON-LD blocks are serialised with `<` escaped.

The CSP still allows inline scripts, because a Next.js static export inlines its own bootstrap scripts. There's no user input on the site to inject, so the risk is low.

## Accessibility

The target is WCAG 2.2 AA, checked with axe-core, Lighthouse and a keyboard walk in both themes on desktop and phone.

- One `h1`, an `h2` per section, landmarks and a skip link that comes first in the tab order
- Every interactive element has a visible focus ring, and a focused photo in the pinned reel scrolls into view
- Text contrast of 4.5:1 or more in both themes, no visible text below 12px, and targets of at least 24px
- Links that open a new tab say so to screen readers
- No sideways scrolling at 320px wide, and no clipped text with enlarged text spacing
- With `prefers-reduced-motion` nothing animates and nothing is hidden. Without JavaScript, all content is visible.

## Performance

Lighthouse on the production build scores 99 to 100 for performance on desktop and 100 for accessibility and SEO. Mobile runs under Lighthouse's CPU throttle and swings with the test machine's load, so builds are compared by the median of repeated alternating runs rather than one score. Skill logos are cached for 7 days. Next.js 16.5 was benchmarked and not adopted yet because it measured slower than 16.4.

- The hero animates with CSS only, so it shows on first paint. The tagline is the largest paint, and its fade starts at opacity 0.01 because Chrome doesn't count a paint at 0.
- GSAP isn't in the first-load JavaScript. It downloads after your first interaction, and ScrollTrigger waits until the page stops scrolling before it measures.
- Sections below the fold use `content-visibility: auto` and render one at a time during idle moments after load. Clicking an in-page link renders everything first so the jump lands exactly.
- Scroll position feeds the nav and status bar from one listener and is written straight to the DOM, so nothing re-renders while you scroll.
- Photos are WebP at the size each screen needs: 560px or 1080px tall in the reel, and a full-resolution copy on the photo page.

## SEO

- Title, description, canonical URL, Open Graph and Twitter card on every page through the Next.js Metadata API
- `Person`, `ProfilePage` and `WebSite` structured data on the home page, linked to GitHub, LinkedIn and Instagram
- `ImageObject` structured data on each photo page, crediting me as the photographer
- `sitemap.xml` with the home page, all 16 photo pages and their images, and a `robots.txt` that allows everything
- Self-hosted fonts and fixed image dimensions, so nothing shifts while the page loads

After a deploy that changes content, submitting the sitemap again in Search Console gets Google to recrawl it sooner.

## Design

Layout follows a 4/8px spacing grid, with a 1320px content column on large screens. Body text is DM Sans, headings Space Grotesk, and code DM Mono. Every section is checked from 250px wide phones to 2560px screens with no sideways scrolling; under 340px the side padding narrows to 16px and the name in the nav can take two lines.

The colours, fonts, type scale, spacing and components are documented in [design/DESIGN.md](design/DESIGN.md), with the same values as data in [design/tokens.json](design/tokens.json). `npm run tokens:check` fails if the colours there drift from `app/globals.css`; CI runs it on every push.

## Copyright

© Manikanta Sriram. All rights reserved. The code is public so you can read how the site is built; the text, photos, resume and design are not licensed for reuse. Liquid Glass UI in `components/liquid-glass` keeps its own MIT license (`components/liquid-glass/LICENSE`).
