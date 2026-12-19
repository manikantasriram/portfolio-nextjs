/** All the page content in one place. Components and JSON-LD read from here. */

export const hero = {
  /** The middle phrase is underlined. */
  tagline: ["React & TypeScript frontends.", "Python & FastAPI backends.", "From UI to API."],
} as const;

export const about = {
  tenure: "3+ years delivering production UI · React, TypeScript & CRM",
  background:
    "I’m a frontend developer with 3+ years of experience building responsive interfaces, dynamic HTML email templates and CRM-driven customer experiences for global hospitality brands at Cendyn. My core toolkit includes HTML, CSS, JavaScript, React and TypeScript. I also develop full-stack projects with Python, FastAPI, REST APIs and PostgreSQL. I care about maintainable components, cross-client compatibility, accessibility and reliable delivery from design handoff through QA.",
} as const;

export const contact = {
  availability: "open to frontend and Python full-stack engineering roles · Hyderabad or remote · available immediately",
} as const;

export type CommitType = "feat" | "perf" | "fix";

export interface Commit {
  hash: string;
  type: CommitType;
  text: string;
}

export interface Role {
  company: string;
  website?: string;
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
    website: "https://www.cendyn.com/",
    title: "Software Engineer, HTML Specialist",
    dates: "Apr 2023 – Jul 2026",
    location: "Hyderabad, India",
    ref: { label: "main", tone: "main" },
    commits: [
      {
        hash: "5c8e0f2",
        type: "perf",
        text: "Developed reusable responsive HTML/SASS email templates and UI components, standardizing layouts and accelerating delivery across CRM campaigns.",
      },
      {
        hash: "e19a7b3",
        type: "feat",
        text: "Implemented dynamic CRM content using property-level rules, conditional rendering and hospitality data fields to personalize guest communications.",
      },
      {
        hash: "a3f9c1e",
        type: "feat",
        text: "Delivered production-ready email and web assets for hospitality clients, coordinating requirements, implementation, cross-client QA and release.",
      },
      {
        hash: "7b21d4a",
        type: "feat",
        text: "Translated design specifications into responsive HTML/CSS interfaces, collaborating with designers, account teams and QA on visual consistency.",
      },
      {
        hash: "2d64c8b",
        type: "fix",
        text: "Debugged Outlook/MSO rendering issues, responsive email layouts and subscription-preference experiences across major email clients.",
      },
    ],
  },
  {
    company: "Ascent Business Technology Inc",
    website: "https://www.ascentbusiness.com/",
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
    website: "https://www.instagram.com/gadgetbytes/",
    location: "Hyderabad, India",
    title: "Freelance Video & Motion Editor",
    dates: "Feb 2022 – Apr 2024",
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
  version: "1.0.0 · Build 2",
  description:
    "Give each app room to breathe. Strider puts your windows side by side on a horizontal strip you can move through with the keyboard, mouse or touchpad. Split two apps with Quick Pair, see everything in Bento Grid, or save a workspace to pick up later. Build 2 adds a live split preview and lets you send a window to an empty monitor.",
  stats: [
    { value: "7 days", label: "free trial" },
    { value: "$12", label: "one-time licence for one PC" },
    { value: "x64", label: "Windows 10 and 11" },
    { value: "6 hr", label: "between automatic update checks" },
  ],
  parts: [
    {
      title: "Windows app",
      text: "The Rust layout engine calculates window positions per display. Win32 moves the windows, the native tray keeps shortcuts active, and a Tauri 2 + React 19 interface handles settings and workspaces.",
      stack: ["Rust", "Win32 API", "Tauri", "React", "Vite", "Motion"],
    },
    {
      title: "Product website",
      text: "A statically exported Next.js site with a Three.js strip demo, GSAP animations, installer downloads and Dodo Payments checkout.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "GSAP", "Vercel"],
    },
  ],
  category: "systems" as ProjectCategory,
  tradeoffs: {
    challenge:
      "Keep other apps responsive without modifying them. The Rust engine calculates geometry and focus separately from the Win32 calls that move windows, while a separate tray host keeps tiling active when Settings closes.",
    metric:
      "Update checks run at startup and every six hours. The updater verifies a signed manifest and the installer checksum before applying an update. The standalone installer is not publisher-signed and can still trigger a Windows warning.",
  },
  links: {
    site: "https://striderwm.vercel.app",
    notes: "https://striderwm.vercel.app/release-notes/",
    engineering: "https://striderwm.vercel.app/engineering/",
  },
};

export const approach = [
  {
    title: "Accessible by default",
    text: "Semantic HTML, accessible interaction patterns, keyboard navigation and visible focus states.",
  },
  {
    title: "Reliable across browsers",
    text: "Cross-browser layouts and email-client compatibility, including Outlook and mobile rendering.",
  },
  {
    title: "Reusable components",
    text: "Reusable components, consistent design tokens and maintainable frontend architecture.",
  },
  {
    title: "Typed and tested",
    text: "TypeScript-driven development, component testing and CI checks to reduce regressions.",
  },
  {
    title: "Owned end to end",
    text: "Requirements analysis, implementation, QA validation and release handoff.",
  },
  {
    title: "Clear communication",
    text: "Documented implementation decisions and clear collaboration with design, QA and stakeholders.",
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
    blurb: "Frontend engineering with React and TypeScript, plus Python API development.",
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
    blurb: "Desktop development, CI workflows, automated testing and deployment tooling.",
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
    blurb: "UI design, motion graphics and AI-assisted development workflows.",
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
  GSAP: icon("gsap"),
  Vite: icon("vite"),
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
