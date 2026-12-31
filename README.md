# Manikanta Sriram's portfolio

My portfolio site: [manikantasriram.vercel.app](https://manikantasriram.vercel.app).

The hero is a strip of tiled windows that scrolls sideways, after [Strider](https://github.com/manikantasriram/strider), my window manager for Windows. Each project comes with a small working model of its hardest problem: a layout engine, a booking race and a refresh-token family.

## Run it

You need Node.js 24 or newer.

```bash
npm ci
npm run dev
```

There is no database, API server or environment file to set up.

## Stack

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, exported as static files |
| Language | TypeScript, strict |
| Styling | Tailwind CSS 4 for layout, CSS Modules for the hero and demos |
| Motion | CSS only: transitions and scroll-driven animations |
| Fonts | Mona Sans (variable weight and width) and JetBrains Mono, self-hosted |
| Tests | Vitest, Playwright, axe, Lighthouse CI |
| Contact form | Web3Forms |
| Hosting | Vercel |

## Where things are

| Path | What it holds |
| --- | --- |
| `content/` | All copy and data. Pages, JSON-LD, `llms.txt` and the sitemap read from here |
| `lib/tiling.ts` | Strip geometry, used by the hero and the Strider demo |
| `lib/booking-race.ts` | Two transactions interleaved over one row, with or without a lock |
| `lib/token-family.ts` | Refresh-token rotation with reuse detection |
| `components/desk/` | The hero |
| `components/demos/` | Interfaces for the three models |
| `app/work/[slug]/` | Case studies |
| `scripts/` | Portrait variants, script hashes, local preview, export checks, social cards |

The three files in `lib/` are pure functions with no DOM access. Their tests are in `tests/`.

## Check it

```bash
npm run verify     # types, lint, unit tests, build, exported pages
npm run test:e2e   # browser tests against the build
npm start          # preview the build with production headers on :4173
```

Browser tests need `npx playwright install` once. CI runs them in Chromium, Firefox, WebKit and an emulated phone. On `develop` it also runs Lighthouse, and fails under 90 for performance or under 100 for accessibility, best practices and SEO.

## Design

- **Color:** marigold is the desktop wallpaper, ink is the text and the focus ring. Dark mode swaps them: the wallpaper goes dark and the ring turns marigold. Tokens are at the top of `app/globals.css`.
- **Type:** one family. Mona Sans has a width axis, so headings are set wide and the name stretches as its window grows.
- **Windows:** only things you can operate or open look like windows. Reading text sits on the page.
- **Motion:** it shows windows moving or being resized. It never fades text in, and it stops with `prefers-reduced-motion`.

## Update it

- Copy: edit `content/`, then set `updated` in `content/site.ts`.
- Resume: replace `public/Manikanta_Sriram_Resume.pdf` and keep the file name.
- Social cards: `npm run build && npm run og`, then build again.

## Security and privacy

- `vercel.json` sets the response headers. After each build, `scripts/secure-export.mjs` adds a second policy to every page that allows only that page's inline scripts, by hash.
- PostHog runs on the production domain only. It counts page views and a few link clicks. It doesn't record sessions or read form fields.
- Instagram loads when someone presses play, not before.
- The Web3Forms key in `content/site.ts` is public by design. It can only deliver to my inbox.

## Release

Work goes to `develop`, which Vercel deploys as a preview. Merging to `main` deploys production.

## License

Copyright © 2026 Manikanta Sriram. All rights reserved. The code is here to read and evaluate. See [LICENSE](LICENSE).
