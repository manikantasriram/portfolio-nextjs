# Manikanta Sriram — Developer Portfolio

A responsive developer portfolio built with **Next.js 16**, **React 19**, and **TypeScript**. The application uses static generation, data-driven sections, accessible UI components, and progressively enhanced scroll interactions.

**[Live website](https://manikantasriram.vercel.app/)** · **[GitHub profile](https://github.com/manikantasriram)** · **[LinkedIn](https://www.linkedin.com/in/manekanttasriram/)**

## Quick start

Use Node.js 24 or newer with npm. The repository pins Node.js 26 in [`.nvmrc`](.nvmrc). The first build downloads the font files that Next.js serves locally.

```bash
git clone --branch develop https://github.com/manikantasriram/portfolio-nextjs.git
cd portfolio-nextjs
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No database or local API server is required. For deployment checks, use the [static build and test sequence](#build-and-test).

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

[Frames](components/photos.tsx) uses a responsive bento grid. Two mirrored groups share a 12-column grid on desktop. Tablets use two columns. At 600px and below, visitors can swipe through a single row with native scroll snapping. Each tile uses one responsive WebP with `object-fit: cover` and subject-specific focal points. A bottom gradient keeps overlaid titles readable. Hover or keyboard focus reveals viewfinder brackets and a centered zoom. Reduced motion disables the zoom. Filtered results reflow by count. Each tile opens the full photo and its caption in a new tab. Filters preserve original frame numbers. The Instagram link follows the grid in normal reading order.

The editor starts in code view. On fine-pointer devices, GSAP tracks the hovered code row unless reduced motion is enabled. Opening the cube control loads either `lib/orbit-three.tsx` (WebGL2 with on-demand rendering) or `lib/orbit-vector.ts` (SVG). Closing the view releases the renderer. See [interaction design](design/DESIGN.md#interaction-design) for motion preferences and keyboard behavior.

### Routes and data flow

| URL | Entry point | Responsibility |
| --- | --- | --- |
| `/` | [app/page.tsx](app/page.tsx) | Composes the portfolio sections and renders [JSON-LD](components/json-ld.tsx) |
| `/photos/[slug]` | [Photo page](app/photos/%5Bslug%5D/page.tsx) | Generates a page for each registered photo with metadata and keyboard navigation |
| `/photography-license` | [License page](app/photography-license/page.tsx) | Describes permitted use of the photographs |
| `/llms.txt` | [Text profile](app/llms.txt/route.ts) | Build a public summary from the same biography, social links, experience and projects as the homepage |
| `/sitemap.xml`, `/robots.txt` | [Sitemap](app/sitemap.ts) and [robots](app/robots.ts) | Publish canonical routes and crawler directives |

[Root layout](app/layout.tsx) configures Plus Jakarta Sans for headings and body copy and JetBrains Mono for code, tags, metadata and the marquee. [Shared site configuration](lib/site.ts) supplies the section order, navigation labels, profile URLs and SEO defaults. [Portfolio data](lib/content.ts) supplies the content rendered by the section components.

### Search and link previews

The [homepage graph](components/json-ld.tsx) connects the profile, portrait and projects to a single person. Photo pages reference the same author ID. The full-size portrait is listed in the image sitemap, while the browser chooses an appropriate resolution for the About section. Run `node scripts/check-seo.mjs` after building to verify the exported HTML, linked accounts, image dimensions, plain-text profile and canonical URLs.

To refresh the 1200 × 630 sharing card, install Playwright Chromium and run `npm run build`, then `node scripts/render-card.mjs`. Review `public/og.png` and rebuild before publishing.

The [export script](scripts/secure-export.mjs) creates an IndexNow ownership file on each build except Vercel previews. For a submission, use `/indexnow-<digest>.txt` as the key location, where the digest is the SHA-256 hex of the deployed `/llms.txt` bytes. Read the current key from that file. Submit only changed canonical URLs once the production hostname serves the new build. Deployment alone does not submit URLs.

## Build and test

Run these commands from the repository root. Rebuild after source changes because the browser tests serve files from `out/` on an ephemeral port.

```bash
npm run typecheck
npm run lint
npm run tokens:check
npm run build
node scripts/check-seo.mjs
npx playwright install chromium firefox webkit
npm test
node scripts/measure-bundle.mjs
```

- **Static preview** — Run `npm start` and open [127.0.0.1:4173](http://127.0.0.1:4173). The [preview server](scripts/preview.mjs) uses compression and production headers with HTTPS enforcement omitted for local HTTP.
- **Browser coverage** — [Playwright](scripts/check-browser.mjs) exercises 18 viewport widths, keyboard navigation, touch controls, reduced motion and mocked form submissions. Chromium also runs axe accessibility checks and checks the script policy on exported pages.
- **Bundle analysis** — `bundle-report.json` lists raw and gzip sizes for all JavaScript chunks, including deferred chunks. Use the network panel to measure what a visitor actually downloads.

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

### Add a photograph

1. Place a publication-ready JPEG at `public/images/photos/full/<slug>.jpg`. Files under `public/` are accessible by URL. Remove private metadata before adding originals.
2. Run `npm run photos`. [Sharp](scripts/photo-variants.mjs) writes 560px and 1080px high WebP previews under `reel/`, a full-resolution WebP under `view/` and the 240px profile portrait.
3. Add the matching slug, title, tag, caption, alt text and original dimensions to `photography.photos` in [lib/content.ts](lib/content.ts). Rebuild and check the gallery, detail route and sitemap.

### Build configuration

| Variable | Behavior |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Overrides the canonical origin. Defaults to the Vercel production domain or the public portfolio URL in [next.config.ts](next.config.ts). |
| `ENABLE_METRICS` | Set to `1` to include Analytics and Speed Insights when `VERCEL_ENV=production`. |
| `VERCEL_PREVIEW_FEEDBACK_ENABLED` | Set to `0` on the Vercel Preview environment scoped to `develop` to disable toolbar injection. |

Keep the Google verification file in `public/` and its rewrite in [vercel.json](vercel.json) synchronized.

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

## Release checks

[Quality gates](.github/workflows/portfolio-ci.yml) run on pull requests into either long-lived branch and pushes to `develop`. The [Lighthouse workflow](.github/workflows/portfolio-audit.yml) runs on pushes to `develop` or manual dispatch. Inspect the mobile and desktop reports alongside the [mobile](.lighthouserc.json) and [desktop](.lighthouserc.desktop.json) budgets.

After deployment, confirm the deployed commit, canonical URL, résumé download, mobile marquee and photo navigation. Check the browser console for blocked resources. A passing local audit does not verify the hosted response headers.

## License

Copyright © 2026 Manikanta Sriram. All rights reserved. The repository is available for inspection and technical evaluation. See [LICENSE](LICENSE) for reuse restrictions and third-party terms.
