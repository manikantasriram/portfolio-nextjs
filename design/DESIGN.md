# Design

The visual rules for [manikantasriram.vercel.app](https://manikantasriram.vercel.app). The values here match `app/globals.css`, which is the source of truth, and `design/tokens.json` holds the same values as data. `npm run tokens:check` (also run in CI) fails if the colours in the two drift apart.

The site is styled like a code editor: each section is a file (`about.md`, `experience.log`, `projects.tsx`, `skills.json`, `reels.mov`, `contact.sh`), work history is a `git log --graph`, and a status bar tracks which file you're reading.

## Colour

Two themes. Light mode sits on pure white and dark mode on pure black, with neutral zinc greys in between. Contrast is measured against the page background; every text colour is at least 4.6:1 on both the page and the card colour, so all of them pass WCAG AA.

| Token | Role | Light | Dark |
| --- | --- | --- | --- |
| `--bg` | Page background | `#ffffff` | `#000000` |
| `--surface` | Cards, code card, chips | `#f7f7f8` | `#0c0c0e` |
| `--line` | Borders and hairline rules | `#e4e4e7` | `#27272a` |
| `--ink` | Headings and body text | `#09090b` · 19.9:1 | `#fafafa` · 20.1:1 |
| `--mute` | Secondary text, captions | `#52525b` · 7.7:1 | `#a1a1aa` · 8.2:1 |
| `--c` | Comments, hashes, labels | `#63636d` · 5.9:1 | `#8a8a93` · 6.1:1 |
| `--acc` | Accent, links, focus ring | `#2563eb` · 5.2:1 | `#60a5fa` · 8.3:1 |
| `--ok` | Live status | `#15803d` · 5.0:1 | `#4ade80` · 12.1:1 |
| `--warn` | Fix commit label | `#b45309` · 5.0:1 | `#fb923c` · 9.3:1 |
| `--re` | React cyan: JSX tags, sticker chips, component labels, the atom icon | `#0a7699` · 5.2:1 | `#61dafb` · 12.9:1 |
| `--k` | Code keywords | `#be123c` | `#fb7185` |
| `--s` | Code strings | `#15803d` | `#4ade80` |
| `--p` | Code properties, JSON keys | `#1d4ed8` · 6.7:1 | `#7dd3fc` · 12.6:1 |
| `--n` | Code numbers | `#a16207` · 4.9:1 | `#fbbf24` · 12.6:1 |

Labels on tinted pills (status badges, timeline labels) mix their colour with `--ink` (70 to 80 percent colour) so the text stays readable on the tint. The phone's browser bar follows the chosen theme: `#FFFFFF` in light mode, `#000000` in dark.

## Typography

| Font | Use | Weights |
| --- | --- | --- |
| Plus Jakarta Sans | The name, section and project titles, the tagline, the About statement | 400, 500, 600, 700 |
| Plus Jakarta Sans | Body text, buttons, navigation, captions | 400, 500, 700 |
| JetBrains Mono | File names, `//` comments, `$` prompts, the code card, chips, the status bar, the marquee | 400, 500 |

Both families are self-hosted through `next/font`.

| Role | Spec |
| --- | --- |
| Name | Plus Jakarta Sans 700, 52 to 128px, line height 1, tracking -0.035em |
| Section title | Plus Jakarta Sans 700, 32 to 56px, line height 1.14, tracking -0.035em |
| Project title | Plus Jakarta Sans 700, 30 to 48px, line height 1.2 |
| Tagline | Plus Jakarta Sans 700, 24 to 36px, line height 1.25 |
| About statement | Plus Jakarta Sans 600, 20 to 30px, line height 1.5 |
| Body | Plus Jakarta Sans 400, 17px (16px under 720px), line height 1.65 |
| Small body | Plus Jakarta Sans 400, 15px, line height 1.6 |
| Labels and code | JetBrains Mono 400, 13 to 15px, never below 12px |

Display tracking is -0.035em and smaller headings use -0.025em. Body copy, navigation, labels and footer text use normal tracking. The uppercase marquee uses 0.08em.

Display sizes are fluid (`clamp`), so the larger number is the desktop size.

## Spacing and shape

- The reels share one card, split into three columns from 860px and stacked below that. The reel that was started last gets an `--acc` ring.
- The marquee is 36px high with a 44px pause target.
- The page column is 1320px wide on laptops and 90% of the screen on larger monitors, up to 1760px.
- Sections have 44 to 80px of padding top and bottom.
- Gaps step through 8, 12, 16, 24, 32, 48 and 72px.
- Radii: 16px for cards, 999px for buttons, badges and chips, 5 to 6px for small tags.
- One soft drop shadow for raised cards (`0 28px 56px -32px`), never a coloured glow.

## Components

- **Buttons:** 48px tall pills. Primary is filled with `--ink`; secondary is outlined. Text links use `--acc` with an underline that thickens on hover.
- **Section header:** number and file name, a hairline rule, the title, then a `//` comment.
- **Editor card:** 16px radius, a 42px tab bar with the file name underlined in `--acc`, syntax colours from the `--k --s --p --n --c` tokens.
- **Commit filters:** JetBrains Mono 13px chips.
- **Commit graph** uses one accent line for all roles and tags each entry by type.
- **Status badges** use `--ok` for live and released projects.
- **Tech stack chips:** logo and name in a bordered pill.
- **Skill logos:** overlapping 48px circles; hover or keyboard focus lifts one 4px, scales it 1.12 times, adds an `--acc` ring and shows its name.
- **Project visuals:** small animated drawings of what each app does. They run only while on screen.

## Interaction design

- At 860px and below the navigation opens in a modal sheet. A single list of sections supplies desktop links and the numbered mobile links. The sheet scrolls independently, marks the current location and closes on Escape, section selection or a switch to desktop width.

- The marquee uses two equal groups on a single CSS track inside a clipped viewport. A native checkbox pauses playback. ScrollTrigger briefly increases the speed during scrolling on mobile and desktop. Reduced motion shows a single static list.
- The editor defaults to code. The cube button loads an interactive React symbol on demand. React Three Fiber renders frames during rotation and resize. Anime.js drives the rotation. Browsers without WebGL2 load a separate Lottie SVG animation. Escape returns focus to the toggle.
- The marquee, disclosure, split headings and pointer spotlight are local implementations inspired by Magic UI, Animate UI, React Bits and Aceternity UI. The scroll transitions draw on Awwwards examples. Native controls remain usable without the animation layer.

## Rules

- Text contrast of 4.5:1 or more in both themes.
- No visible text under 12px.
- Every control at least 24px, and 40px on touch screens.
- A visible focus ring on everything interactive.
- With `prefers-reduced-motion`, nothing animates and nothing is hidden.
- Motion: things entering or answering the pointer use `--ease` (a strong ease-out); something travelling across the screen uses `--ease-move`. Interface motion stays at or under 300ms; scroll reveals and marketing moments may run longer. Nothing grows from zero: the smallest entrance scale is 0.8.
- Buttons answer a press: `.btn` shrinks to 0.97 and the round icon buttons to 0.92, in 160ms (`--press`).
- Hover effects apply on mouse and trackpad devices only (`@media (hover: hover) and (pointer: fine)`), so a tap on a phone never leaves a hover state or tooltip stuck on.
- With Reduce Transparency, the blurred nav turns solid. With Increase Contrast, secondary text and hairlines darken in both themes.
- Links that open a new tab (LinkedIn, GitHub, the live demo, source code and Instagram) say so to screen readers.

## Editor tools and case studies

The editor idea is functional, not only visual: the terminal, inspect mode and status bar all do real work. Rules for them:

- Every value shown is real (branch, commit, file paths, scroll position). No invented metrics.
- Each tool opens from the keyboard and from a visible control, closes with Escape and returns focus.
- Tools load on first use, so they add nothing to the first paint.
- Case studies share the home page's tokens. Numbers in them come from the project's own README, or say how they were measured.

## Large monitors (1700px and up)

The extra width holds more of the editor, not wider margins: the explorer on the left, a preview under the hero code, commits in two columns, the two web apps side by side. Smaller screens keep their own layouts. Do not bring back the minimap or the command palette.
