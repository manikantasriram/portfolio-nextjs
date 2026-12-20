# Manikanta Sriram — Developer Portfolio

A responsive developer portfolio built with **Next.js 16**, **React 19**, and **TypeScript**. The application uses static generation, data-driven sections, accessible UI components, and progressively enhanced scroll interactions.

**[Live website](https://manikantasriram.vercel.app/)** · **[GitHub profile](https://github.com/manikantasriram)** · **[LinkedIn](https://linkedin.com/in/manekanttasriram)**

## Overview

This repository contains the source code for my personal portfolio. It presents professional experience, selected software projects, technical skills, photography, and contact information through a developer-inspired interface.

The implementation prioritizes:

- **Static-first rendering:** Next.js App Router generates deployable HTML and assets; interactive controls hydrate only where required.
- **Progressive enhancement:** core content and navigation remain usable independently of scroll animation effects.
- **Responsive design:** layouts adapt from narrow mobile viewports to desktop displays.
- **Accessibility:** semantic markup, keyboard navigation, visible focus states, and reduced-motion support.
- **Maintainability:** centralized content, reusable components, design tokens, and automated validation.
- **Performance:** appropriately sized WebP images and conditional loading of GSAP scenes.

## Technology stack

| Layer | Implementation |
| --- | --- |
| Framework | Next.js 16, App Router, static export |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4, custom CSS, design tokens |
| Animation | CSS, GSAP and ScrollTrigger for page motion. React Three Fiber, Anime.js and Lottie for the optional editor view |
| Assets | SVG icons, responsive WebP images, Next.js font integration |
| Contact | Web3Forms |
| Hosting | Vercel |
| Observability | Vercel Analytics and Speed Insights |
| Automation | GitHub Actions, Lighthouse CI |

## Architecture

The application uses Next.js static export (`output: "export"` in `next.config.ts`). At build time, route content is rendered into the `out/` directory. Vercel serves the exported assets with the routing and HTTP headers configured in `vercel.json`.

The home page is composed in `app/page.tsx` from section-level components. Portfolio content is maintained separately from presentation logic in `lib/content.ts`, while `lib/site.ts` contains shared site metadata and URLs.

Project filters and theme switching use client-side React state. Native anchors handle navigation. The marquee scrolls in CSS, including on mobile. `components/motion.tsx` loads the GSAP scenes in `lib/motion-scenes.ts` after interaction on eligible devices.

The editor starts in code view. Opening the cube control loads either `lib/orbit-three.tsx` (WebGL2 with on-demand rendering) or `lib/orbit-vector.ts` (SVG). Closing the view releases the renderer. See [interaction design](design/DESIGN.md#interaction-design) for motion preferences and keyboard behavior.

### Directory reference

```text
app/
  layout.tsx                 Root layout, fonts, metadata and analytics
  page.tsx                   Home-page composition
  globals.css                Global styles, themes and responsive rules
components/
  hero.tsx                   Introduction, CTAs and code-editor illustration
  projects.tsx               Project presentation
  project-filter.tsx         Accessible, client-side category filtering
  motion.tsx                 Conditional animation initialization
  photos.tsx                 Responsive photography gallery
  contact-form.tsx           Contact form UI
lib/
  content.ts                 Portfolio content and structured data
  site.ts                    Shared site identity, links and routes
  motion-scenes.ts           GSAP animation definitions
design/
  DESIGN.md                  Design-system documentation
  tokens.json                Design tokens
scripts/
  photo-variants.mjs         Image variant generation
  check-tokens.mjs           Design-token consistency check
public/                      Resume, images, icons and verification files
.github/workflows/           CI and automated audits
next.config.ts               Next.js static-export configuration
vercel.json                  Build command, headers and cache rules
```

## Getting started

**Requirements:** Node.js 24 or newer and npm. The repository's `.nvmrc` specifies Node.js 26.

```bash
git clone https://github.com/manikantasriram/portfolio-nextjs.git
cd portfolio-nextjs
npm ci
npm run dev
```

Open **http://localhost:3000**.

### Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run typecheck` | Validate TypeScript without emitting files |
| `npm run lint` | Run ESLint |
| `npm run tokens:check` | Validate design-token consistency |
| `npm run build` | Generate the production static export in `out/` |
| `npm start` | Serve the compressed static export at http://127.0.0.1:4173 |
| `npm test` | Run Playwright across Chromium, Firefox and WebKit, including axe checks in Chromium |
| `npm run photos` | Regenerate optimized photography assets |

To inspect the static production output locally:

```bash
npm run typecheck
npm run lint
npm run tokens:check
npm run build
node scripts/check-seo.mjs
npx playwright install chromium firefox webkit
npm test
npm start
```

## Updating content

| Change | Location |
| --- | --- |
| Profile, experience, projects, skills and photo metadata | `lib/content.ts` |
| Site URLs, resume reference and shared identity | `lib/site.ts` |
| Page section composition | `app/page.tsx` |
| Layout, spacing, colors and themes | `app/globals.css`, `design/tokens.json` |
| Resume PDF | `public/Manikanta_Sriram_Resume.pdf` |
| Photography | `public/images/photos/` and `npm run photos` |
| Deployment headers and cache behavior | `vercel.json` |

For a new photograph, add its source asset, generate responsive variants with `npm run photos`, and register the item in `lib/content.ts`. Preserve the existing Google Search Console verification file in `public/`.

## Branching and release workflow

Two long-lived branches are maintained:

- **`main`** — production branch connected to the live Vercel deployment.
- **`develop`** — integration branch for changes before production promotion.

Use pull requests for review and merge validated changes into `main`. CI runs on pushes and pull requests for both branches.

The primary workflow (`.github/workflows/ci.yml`) installs dependencies with `npm ci`, then runs TypeScript, ESLint, token validation and a production build. Separate Lighthouse workflows perform performance and accessibility audits. These lab audits run against a locally served static export; results can differ from Vercel production because of hosting, compression, throttling and runner conditions. Lighthouse CI checks the median Largest Contentful Paint against a 2.5-second budget across three samples per device. The preview applies the site's response headers except for HTTPS enforcement on loopback.

The browser tests intercept Web3Forms requests to exercise validation, retries, success and cooldown without sending mail. Verify inbox delivery separately before release.

### Security and privacy

- `npm run build` runs `scripts/secure-export.mjs` after Next.js exports the site. Each page receives a second Content Security Policy allowing its generated inline scripts by SHA-256 hash. Both the response header and the page policy apply. Serve the exported HTML without rewriting script contents.
- `vercel.json` blocks framing, native form posts and cross-origin referrers. The React form sends the submitted name, email and message to Web3Forms over HTTPS. It rejects redirects and omits credentials. The recipient key is public. The honeypot and cooldown are browser safeguards. Provider-side abuse protection must be configured separately.
- Storage is limited by the application to the theme preference and a session flag used for photo navigation. Vercel Analytics and Speed Insights are disabled by default. Only a production build with `ENABLE_METRICS=1` includes them.

The site restricts third-party scripts. To keep the injected feedback toolbar out of `develop` previews, set `VERCEL_PREVIEW_FEEDBACK_ENABLED=0` in Vercel's Preview environment for the `develop` branch and redeploy. Existing preview URLs retain their original setting. See [Vercel's branch configuration](https://vercel.com/docs/vercel-toolbar/managing-toolbar#enable-or-disable-the-toolbar-for-a-specific-branch).

**Deployment verification:** check the latest commit's GitHub Actions results and Vercel deployment status separately. Historical failed runs remain visible even after newer successful builds.

## Quality and verification

Before promoting changes, validate the production build and manually exercise:

1. Navigation, anchor links and keyboard focus.
2. Project filtering, expandable content and theme persistence.
3. Contact form submission and external links.
4. Mobile layouts, touch interactions and reduced-motion behavior.
5. Image loading and photography navigation.
6. Browser console errors and deployment response headers.

PageSpeed Insights and Lighthouse provide **point-in-time lab measurements**, not guarantees for every visitor. The latest verified mobile PageSpeed report achieved 100 in Performance, Accessibility, Best Practices and SEO; scores may vary between runs.

## Security and licensing

Security-related response headers, including Content Security Policy, are configured in `vercel.json`. Review external integrations and headers when changing third-party scripts or APIs.

**License:** This repository is source-available for inspection and technical evaluation; it is **not open source**. Copyright © 2026 Manikanta Sriram. All rights reserved. No permission to copy, redistribute, modify or commercially reuse original materials is granted. See [`LICENSE`](LICENSE) for the full notice. Third-party components and assets retain their respective licenses.
