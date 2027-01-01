# Architecture

How the site is put together, for anyone reading or changing the code. Start with the [README](../README.md) for setup.

- [Static export](#static-export)
- [Routes and data flow](#routes-and-data-flow)
- [Motion and progressive enhancement](#motion-and-progressive-enhancement)
- [Hero editor](#hero-editor)
- [Reels timeline](#reels-timeline)
- [Status bar](#status-bar)
- [Search and link previews](#search-and-link-previews)
- [Security and privacy](#security-and-privacy)

## Static export

The application uses Next.js static export (`output: "export"` in `next.config.ts`). At build time, route content is rendered into the `out/` directory. Vercel serves the exported assets with the routing and HTTP headers configured in `vercel.json`.

The home page is composed in `app/page.tsx` from section-level components. Portfolio content is maintained separately from presentation logic in `lib/content.ts`, while `lib/site.ts` contains shared site metadata and URLs.

## Routes and data flow

| URL | Entry point | Responsibility |
| --- | --- | --- |
| `/` | [app/page.tsx](../app/page.tsx) | Composes the portfolio sections and renders [JSON-LD](../components/json-ld.tsx) |
| `/work/nexusflow`, `/work/hotel-booking-manager` | [app/work/[slug]/page.tsx](../app/work/%5Bslug%5D/page.tsx) | Case studies, written in [lib/case-studies.ts](../lib/case-studies.ts) |
| `/llms.txt` | [Text profile](../app/llms.txt/route.ts) | Builds a structured public summary (roles, skills, experience, projects, video editing, education, FAQs and social links) for AI and answer engines |
| `/sitemap.xml`, `/robots.txt` | [Sitemap](../app/sitemap.ts) and [robots](../app/robots.ts) | Publish canonical routes, `lastmod` timestamps, and standard + AI crawler directives |

[Root layout](../app/layout.tsx) configures Plus Jakarta Sans for headings and body copy and JetBrains Mono for code, tags, metadata and the marquee. [Shared site configuration](../lib/site.ts) supplies the section order, navigation labels, profile URLs and SEO defaults. [Portfolio data](../lib/content.ts) supplies the content rendered by the section components.

## Motion and progressive enhancement

Project filters and theme switching use client-side React state. Native anchors handle section jumps. At 860px and below, the [navigation sheet](../components/nav.tsx) uses a native modal dialog with numbered links and a back-to-top shortcut. On touch screens up to 600px wide, [Motion](../components/motion.tsx) keeps CSS section fades and loads [GSAP and ScrollTrigger](../lib/scroll-scenes.ts) on first scroll for the About text, Experience timeline and marquee speed. The marquee loops in CSS independently. Larger screens and fine pointers also get [desktop effects](../lib/motion-scenes.ts) after interaction. Reduced motion skips both modules.

## Hero editor

The hero editor has two files, switched with a keyboard-accessible tab list. It starts in code view. On fine-pointer devices, GSAP tracks the hovered code row unless reduced motion is enabled. Opening the cube control loads either `lib/orbit-three.tsx` (WebGL2 with on-demand rendering) or `lib/orbit-vector.ts` (SVG). Closing the view releases the renderer. See [interaction design](../design/DESIGN.md#interaction-design) for motion preferences and keyboard behavior.

## Reels timeline

The [reels section](../components/reel-studio.tsx) shows six published edits as cards, with one editing timeline underneath. On the timeline each clip is as wide as the reel is long, and the cut marks on its video track and the waveform on its audio track come from the reel itself. Clicking a card plays it and moves the playhead. Clicking anywhere on the timeline plays the matching card from that moment, and a second click pauses. While it is paused, moving a mouse over a card or clip shows that moment, from 12 frames a reel in `public/images/reels`. There is one `<video>` element, which sits over the chosen card, so two reels can't play at once, and nothing in `public/videos/reels` downloads until a visitor presses play. "Ask for a quote" starts the contact message from the services the visitor ticked. Each clip has its own color, and its card uses the same one.

## Status bar

The [status bar](../components/status-bar.tsx) shows the branch and commit that produced the build. Vercel supplies both; local builds read them from Git in `next.config.ts`.

## Search and link previews

The [homepage graph](../components/json-ld.tsx) connects the `Person` (with `hasOccupation` and `knowsAbout`), `ProfilePage`, `WebSite`, `Service` (freelance video & motion editing), and `ImageObject` to a single identity, reinforced by `rel="me"` GitHub, LinkedIn, and Instagram (`@manikantasriram.mov`) links, plus `<link rel="alternate" type="text/plain" href="/llms.txt">`. The full-size portrait is listed in the image sitemap, while the browser chooses an appropriate resolution for the About section. Run `node scripts/check-seo.mjs` after building to verify the exported HTML, linked accounts, image dimensions, plain-text profile and canonical URLs.

To refresh the 1200 × 630 sharing card, install Playwright Chromium and run `npm run build`, then `node scripts/render-card.mjs`. The script also renders one card per case study in `public/images/work/`. Review the images and rebuild before publishing.

The [IndexNow route](../app/indexnow.txt/route.ts) exports a public ownership key for this host. Use the absolute production URL of `/indexnow.txt` as the key location. Read the current key from production each time, as the build rotates it. Submit only changed canonical URLs after verifying the live deployment. Deployment alone does not submit URLs.

Keep the Google verification file in `public/` and its rewrite in [vercel.json](../vercel.json) synchronized.

## Security and privacy

- **Content Security Policy.** `npm run build` runs [`scripts/secure-export.mjs`](../scripts/secure-export.mjs) after Next.js exports the site. Each page receives a second policy that allows its generated inline scripts by SHA-256 hash. Both the response header and the page policy apply, so serve the exported HTML without rewriting script contents.
- **Headers.** [vercel.json](../vercel.json) blocks framing, native form posts and cross-origin referrers, and turns off browser features the site doesn't use.
- **Contact form.** The React form sends the submitted name, email and message to Web3Forms over HTTPS. It rejects redirects and omits credentials. The recipient key is public by design. The honeypot and cooldown are browser safeguards. Provider-side abuse protection must be configured separately.
- **Analytics.** On the production domain only, [`instrumentation-client.ts`](../instrumentation-client.ts) loads PostHog once the page is idle. It records page views, uncaught errors, contact form submissions without their contents, and clicks on the resume, profile, project, email and contact links. Autocapture and session recording are off. PostHog keeps an anonymous identifier in the visitor's browser. Local and preview builds don't load it.
- **Optional metrics.** Vercel Analytics and Speed Insights are included only in a production build with `ENABLE_METRICS=1`.
- **Storage.** The site's own code stores only the theme preference.
- **Reporting a problem.** Contact details are in [security.txt](https://manikantasriram.vercel.app/.well-known/security.txt).
