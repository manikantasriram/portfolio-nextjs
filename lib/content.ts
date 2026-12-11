/** All the page content in one place. Components and JSON-LD read from here. */

export const hero = {
  /** The middle phrase is underlined. */
  tagline: ["Production React frontends.", "Python and FastAPI behind them.", "One developer, UI to API."],
} as const;

export const about = {
  tenure: "3+ years of production UI for global hospitality brands",
  background:
    "React and TypeScript developer with three years of production UI for global hospitality brands at Cendyn. On the backend, I build Python REST APIs with FastAPI and PostgreSQL.",
} as const;

export const contact = {
  availability: "open to React developer and full stack Python developer roles · Hyderabad or remote · immediate joiner",
} as const;

export type CommitType = "feat" | "perf" | "fix";

export interface Commit {
  hash: string;
  type: CommitType;
  text: string;
}

export interface Role {
  company: string;
  title: string;
  dates: string;
  /** Plain location text, or a link shown after the dates. */
  location?: string;
  link?: { href: string; label: string };
  ref: { label: string; tone: "main" | "branch" };
  commits: Commit[];
}

export const experience: Role[] = [
  {
    company: "Cendyn",
    title: "Software Engineer, HTML Specialist",
    dates: "Apr 2023 – Jul 2026",
    location: "Hyderabad, India",
    ref: { label: "main", tone: "main" },
    commits: [
      {
        hash: "5c8e0f2",
        type: "perf",
        text: "Built a reusable library of React and TypeScript components and HTML/SASS templates, cutting new-template build time by an estimated 25%.",
      },
      {
        hash: "e19a7b3",
        type: "feat",
        text: "Bound 300+ live CRM rate, inventory and room-type codes into dynamic UI with JSON payloads, conditional rendering and third-party API data.",
      },
      {
        hash: "a3f9c1e",
        type: "feat",
        text: "Shipped 20+ production UI releases every month for global hospitality brands, owning each from requirements to release.",
      },
      {
        hash: "7b21d4a",
        type: "feat",
        text: "Turned Figma designs into responsive, accessible, pixel-accurate UI in close loops with designers, product managers and QA.",
      },
      {
        hash: "2d64c8b",
        type: "fix",
        text: "Hardened cross-client rendering at enterprise scale: fixed recurring Outlook/MSO and responsive layout regressions on a subscription preference center.",
      },
    ],
  },
  {
    company: "Ascent Business Technology Inc",
    title: "Jr. UI/UX Designer",
    dates: "Oct 2022 – Nov 2022",
    location: "Hyderabad, India",
    ref: { label: "ui-ux", tone: "main" },
    commits: [
      {
        hash: "6f2b8d3",
        type: "feat",
        text: "Designed wireframes and clickable Figma and Adobe XD prototypes for a risk-management fintech web app.",
      },
      {
        hash: "b40e7c9",
        type: "feat",
        text: "Designed the company's website and web app screens, from first layout to developer-ready handoff.",
      },
      {
        hash: "d93a1f5",
        type: "feat",
        text: "Worked with UI engineers to apply consistent design standards and tighten existing layouts.",
      },
    ],
  },
  {
    company: "Gadgetbytes",
    title: "Freelance Video & Motion Editor",
    dates: "Feb 2022 – Apr 2024",
    link: { href: "https://www.instagram.com/gadgetbytes/", label: "@gadgetbytes on Instagram" },
    ref: { label: "freelance", tone: "main" },
    commits: [
      {
        hash: "9d4e2a1",
        type: "feat",
        text: "Edited short-form tech videos for the Gadgetbytes Instagram page for over two years, from raw footage to the published cut.",
      },
      {
        hash: "4b7c3e8",
        type: "feat",
        text: "Cut, paced and sequenced footage in Adobe Premiere Pro so every video stays tight and easy to follow.",
      },
      {
        hash: "c82f1d6",
        type: "feat",
        text: "Designed motion graphics and animated titles in Adobe After Effects.",
      },
      {
        hash: "1e5a9b0",
        type: "feat",
        text: "Designed cover and thumbnail graphics in Adobe Photoshop.",
      },
    ],
  },
];

export interface Project {
  name: string;
  description: string;
  stack: string[];
  /** "live" = deployed, "released" = a downloadable app, "in progress" = still being built. */
  status?: "live" | "released" | "in progress";
  /** Shown as a tag next to the status, e.g. how the project was built. */
  builtWith?: string;
  links?: { demo?: string; code?: string };
  category: ProjectCategory;
  /** Shown in the card's "Architecture & engineering trade-offs" drawer. */
  tradeoffs: { challenge: string; metric: string };
}

export type ProjectCategory = "systems" | "saas";
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "systems", label: "Systems & Desktop" },
  { id: "saas", label: "Full-Stack SaaS" },
];

export const projects: Project[] = [
  {
    name: "NexusFlow — Multi-Tenant B2B Project & Document Intelligence SaaS",
    description:
      "Multi-tenant SaaS for projects, tasks and documents. React with TanStack Query, Zustand and Zod on a FastAPI, Pydantic and PostgreSQL backend, with tenant-isolated queries, Redis caching, refresh-token rotation and 89 automated tests in CI.",
    stack: ["React", "TypeScript", "TanStack Query", "FastAPI", "PostgreSQL", "Redis"],
    status: "live",
    links: {
      demo: "https://nexusflow-manikanta.vercel.app",
      code: "https://github.com/manikantasriram/nexusflow",
    },
    category: "saas",
    tradeoffs: {
      challenge:
        "Tenant isolation and safe sessions. Every query is scoped to the organization in the URL, and refresh tokens rotate with reuse detection: a token seen twice after a 10-second grace window revokes its whole family. Board moves use fractional positions, so a move writes one row and the optimistic order matches the server.",
      metric:
        "89 automated tests in CI (49 API, 40 web) against real PostgreSQL and Redis; an outsider gets 404 on every read and write in another organization.",
    },
  },
  {
    name: "Hotel Rate & Booking Manager",
    description:
      "Rooms, rate plans and bookings for hotel teams, with admin and staff roles. A React 19, TypeScript and TanStack Query frontend on a documented FastAPI and PostgreSQL REST API, with JWT auth, optimistic updates and a row-level lock that prevents double-booking.",
    stack: ["React", "TypeScript", "TanStack Query", "FastAPI", "PostgreSQL", "Docker"],
    status: "live",
    links: {
      demo: "https://hotel-booking-manager.vercel.app",
      code: "https://github.com/manikantasriram/hotel-booking-manager",
    },
    category: "saas",
    tradeoffs: {
      challenge:
        "Two staff booking the last room at the same moment. POST /api/bookings opens with SELECT … FOR UPDATE on the room type, so the second request waits for the first to commit, then sees it and gets 409 sold out. Availability is the busiest night of the stay, found with a sweep over check-in and check-out events rather than counting overlaps.",
      metric:
        "35 automated tests (25 pytest, 10 Vitest) covering availability, sold-out and back-to-back stays, roles and validation; cancelling updates the table instantly and rolls back if the server refuses.",
    },
  },
];

/** The featured project, shown above the others: a shipped product with a website and a Windows app. */
export const featuredProject = {
  name: "Strider",
  tagline: "A scrolling window manager for Windows 10 and 11",
  version: "2.0.6",
  description:
    "Your windows sit side by side on one endless horizontal strip, and you move along it with the keyboard, mouse wheel or touchpad. Stacks and tabs, a screen-filling bento grid, FancyZones-style zones and session restore. Designed, built, tested and launched end to end with Claude Code, and on sale with a 14-day free trial.",
  stats: [
    { value: "153", label: "unit tests" },
    { value: "139", label: "end-to-end checks" },
    { value: "0%", label: "CPU at idle" },
    { value: "19 MB", label: "memory in use" },
  ],
  parts: [
    {
      title: "Windows app",
      text: "A pure-Rust layout engine on documented Win32 APIs, with no DLL injection, and a Tauri 2 + React 19 settings app.",
      stack: ["Claude Code", "Rust", "Win32 API", "Tauri", "React", "Motion"],
    },
    {
      title: "Product website",
      text: "A Next.js static site with an interactive strip demo, a 3D hero, regional pricing and checkout.",
      stack: ["Next.js", "React", "TypeScript", "Three.js", "Motion", "Vercel"],
    },
  ],
  category: "systems" as ProjectCategory,
  tradeoffs: {
    challenge:
      "Moving other apps' windows smoothly without touching their code. Strider uses documented Win32 APIs only (no DLL injection), parks off-screen windows just outside the visible area instead of minimising them, computes every layout in a pure Rust engine and glides windows on its own animation clock synced to DwmFlush at 60–144 Hz.",
    metric:
      "0 late frames out of 456 while six windows glide, 0% CPU at idle, 19 MB of memory, and a 600-action stress run with no memory or handle growth. 153 unit tests and 139 end-to-end checks across 15 suites on release builds.",
  },
  links: {
    site: "https://striderwm.vercel.app",
    notes: "https://striderwm.vercel.app/release-notes/",
  },
};

export const approach = [
  {
    title: "Accessible by default",
    text: "Semantic HTML, keyboard support and visible focus, WCAG-aware.",
  },
  {
    title: "Reliable across browsers",
    text: "Responsive UI tested across browsers and email clients.",
  },
  {
    title: "Reusable components",
    text: "Composable React components that keep new screens fast to ship.",
  },
  {
    title: "Typed and tested",
    text: "TypeScript, Jest, React Testing Library and Pytest in CI.",
  },
  {
    title: "Owned end to end",
    text: "From requirements to release and production support.",
  },
  {
    title: "Clear communication",
    text: "Trade-offs explained plainly to design, QA and product.",
  },
];

/**
 * icon:   SVG in /public/skills
 * badge:  two-letter badge drawn in CSS
 * inline: small inline SVG mark
 */
export type SkillIcon =
  | { kind: "icon"; file: string; invert?: boolean }
  | { kind: "badge"; text: string; color: string; bg: string; small?: boolean }
  | { kind: "inline"; mark: "claude" | "cursor" };

export interface Skill {
  name: string;
  icon: SkillIcon;
}

const icon = (file: string, invert = false): SkillIcon => ({ kind: "icon", file, invert });
const badge = (text: string, color: string, bg: string, small = false): SkillIcon => ({
  kind: "badge",
  text,
  color,
  bg,
  small,
});

export const skillGroups: { title: string; key: string; blurb: string; skills: Skill[] }[] = [
  {
    title: "Core production stack",
    key: "core_stack",
    blurb: "What I ship to production: typed React frontends on Python APIs.",
    skills: [
      { name: "React", icon: icon("react") },
      { name: "TypeScript", icon: icon("typescript") },
      { name: "Next.js", icon: icon("nextjs", true) },
      { name: "TanStack Query", icon: icon("tanstack") },
      { name: "Tailwind CSS", icon: icon("tailwindcss") },
      { name: "Python", icon: icon("python") },
      { name: "FastAPI", icon: icon("fastapi") },
      { name: "PostgreSQL", icon: icon("postgresql") },
      { name: "Redis", icon: icon("redis") },
    ],
  },
  {
    title: "Systems, testing and DevOps",
    key: "systems_testing_devops",
    blurb: "Native desktop code, containers, and the tests that gate every release.",
    skills: [
      { name: "Rust", icon: icon("rust", true) },
      { name: "Tauri", icon: icon("tauri") },
      { name: "Win32 API", icon: icon("windows") },
      { name: "Docker", icon: icon("docker") },
      { name: "GitHub Actions", icon: icon("github", true) },
      { name: "Pytest", icon: icon("pytest") },
      { name: "Vitest", icon: icon("vitest") },
      { name: "Jest", icon: icon("jest") },
    ],
  },
  {
    title: "Design and AI workflow",
    key: "design_ai_workflow",
    blurb: "Figma and motion for the craft, AI pair-programming for the pace. Strider was built with Claude Code.",
    skills: [
      { name: "Figma", icon: icon("figma") },
      { name: "Motion / GSAP", icon: icon("motion", true) },
      { name: "Photoshop", icon: badge("Ps", "#31A8FF", "#001E36") },
      { name: "Claude Code", icon: icon("claude") },
      { name: "Grok Build", icon: icon("grok", true) },
    ],
  },
];

/** Tools that appear in project stacks but not in the Skills section. */
const stackOnlyIcons: Record<string, SkillIcon> = {
  // Official marks from Devicon (MIT); Three.js from its own logo.
  Motion: icon("motion", true),
  Vercel: icon("vercel", true),
  "Three.js": icon("threejs", true),
};

/** The logo for a tool named in a project's stack: the Skills icon if there is one, else a badge. */
export function stackIcon(name: string): SkillIcon {
  for (const group of skillGroups) {
    const skill = group.skills.find((s) => s.name === name);
    if (skill) return skill.icon;
  }
  const initials = name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return stackOnlyIcons[name] ?? badge(initials || "?", "#fff", "#55627D", true);
}

export const education = {
  school: "Sri Vasavi Engineering College",
  degree: "Bachelor of Technology, Electronics and Communications Engineering",
  dates: "2016 – 2020",
  location: "Tadepalligudem, India",
};

/**
 * Adding a photo: put the original in public/images/photos/full/<slug>.jpg, run `npm run photos`,
 * then add an entry here (`full` is the original's pixel size).
 */
export interface Photo {
  slug: string;
  title: string;
  /** Used for the filter chips and the frame label. */
  tag: string;
  caption: string;
  alt: string;
  full: { width: number; height: number };
}

export const photography = {
  intro:
    "Away from the keyboard I shoot architecture, temples, birds and macro. It's the same eye I bring to UI: wait for the right light, look twice, and notice the detail most people walk past, from the grid in a plastic chair to a temple tower lit tier by tier. Open any frame for the full-resolution original.",
  instagram: { handle: "travelwithmanik", url: "https://instagram.com/travelwithmanik" },
  photos: [
    {
      slug: "charminar",
      title: "Charminar, after dark",
      tag: "architecture",
      caption: "Hyderabad's Charminar at night: four minarets, one clock and four centuries of history, holding still for a second.",
      alt: "Charminar in Hyderabad lit up at night against a deep blue sky, seen from below",
      full: { width: 1170, height: 1560 },
    },
    {
      slug: "macaw",
      title: "Red-and-green macaw",
      tag: "birds",
      caption: "Every colour turned all the way up. Nature never needed a design system.",
      alt: "A red-and-green macaw with turquoise wings perched on a wooden bar inside an aviary",
      full: { width: 1000, height: 2000 },
    },
    {
      slug: "raja-gopuram",
      title: "Raja Gopuram",
      tag: "architecture",
      caption: "Arunachaleswarar Temple in Tiruvannamalai, lit tier by tier, like a page that loads from the bottom up.",
      alt: "The towering Raja Gopuram of Arunachaleswarar Temple outlined in lights at night",
      full: { width: 1500, height: 2000 },
    },
    {
      slug: "ambedkar-statue",
      title: "Dr. B. R. Ambedkar statue",
      tag: "architecture",
      caption: "Lit gold against a black sky, one hand pointing ahead. Some subjects make you look up.",
      alt: "A giant statue of Dr. B. R. Ambedkar lit gold at night, holding a book and pointing upward",
      full: { width: 1125, height: 2000 },
    },
    {
      slug: "chai",
      title: "Chai, from above",
      tag: "still life",
      caption: "A cup of tea centred in a plastic chair's lattice. Grids aren't only a CSS thing.",
      alt: "Top-down view of a frothy cup of tea in the centre of a plastic chair's lattice pattern",
      full: { width: 1125, height: 2000 },
    },
    {
      slug: "signature-spider",
      title: "Signature spider",
      tag: "macro",
      caption: "It weaves its own zigzags into the web. Every good builder leaves a signature.",
      alt: "Close-up of a yellow and black signature spider in its web, with zigzag silk bands",
      full: { width: 1500, height: 2000 },
    },
    {
      slug: "reclining-vishnu",
      title: "Reclining Vishnu",
      tag: "devotion",
      caption: "Still stone, moving water. Good contrast makes everything readable.",
      alt: "Black stone statue of a reclining Vishnu with marigold garlands, in a green temple pond",
      full: { width: 1500, height: 2000 },
    },
    {
      slug: "wings",
      title: "Wings, up close",
      tag: "macro",
      caption: "Ink-black and ice-blue, resting in an open palm. A pattern no stylesheet could fake.",
      alt: "A black butterfly with pale blue, black-spotted hind wings resting on an open palm",
      full: { width: 1000, height: 2000 },
    },
  ] satisfies Photo[],
};
