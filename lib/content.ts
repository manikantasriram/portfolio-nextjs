/** All the page content in one place. Components and JSON-LD read from here. */

export const hero = {
  /** The middle phrase is underlined. */
  tagline: ["React & TypeScript frontends.", "Python & FastAPI backends.", "From UI to API."],
} as const;

export const about = {
  background:
    "I'm Manikanta Sriram, a Frontend Developer and Python Full Stack Developer based in Hyderabad, India, building web applications with React, TypeScript, Next.js, Python, FastAPI, and PostgreSQL. With 3+ years of production UI experience, I focus on web accessibility, Core Web Vitals performance, and maintainable full-stack architecture.",
} as const;

export const contact = {
  availability: "open to Frontend, React & Python Full Stack Developer roles · Hyderabad or remote · immediate joiner",
} as const;

export type CommitType = "feat" | "perf" | "fix";

interface Commit {
  hash: string;
  type: CommitType;
  text: string;
}

export interface Role {
  company: string;
  website: string;
  title: string;
  dates: string;
  location: string;
  ref: string;
  commits: Commit[];
}

export const experience: Role[] = [
  {
    company: "Cendyn",
    website: "https://www.cendyn.com/",
    title: "Software Engineer, HTML Specialist",
    dates: "Apr 2023 – Jul 2026",
    location: "Hyderabad, India",
    ref: "main",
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
    website: "https://www.ascentbusiness.com/",
    title: "Jr. UI/UX Designer",
    dates: "Oct 2022 – Nov 2022",
    location: "Hyderabad, India",
    ref: "ui-ux",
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
    ref: "freelance",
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
  links: { demo: string; code: string };
  category: ProjectCategory;
  demoLogin?: boolean;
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
    links: {
      demo: "https://nexusflow-manikanta.vercel.app",
      code: "https://github.com/manikantasriram/nexusflow",
    },
    category: "saas",
    demoLogin: true,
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
    links: {
      demo: "https://hotel-booking-manager.vercel.app",
      code: "https://github.com/manikantasriram/hotel-booking-manager",
    },
    category: "saas",
    demoLogin: true,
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
  tagline: "A Rust-powered scrolling window manager for Windows",
  version: "1.0.0 · free open-source RC1 available",
  description:
    "Strider is my Rust-powered scrolling window manager for Windows 10 and 11. It combines native Win32 window positioning with a Tauri 2 and React interface, Quick Pair, Bento Grid, saved workspaces and keyboard-first navigation. Version 1.0.0 has passed local single-monitor and mixed-DPI dual-monitor tiling tests, including CapsLock + M to move a focused window between displays. The MIT-licensed source and free RC1 Windows installer are now publicly available; the unsigned installer has a verified SHA-256 checksum.",
  stats: [
    { value: "MIT", label: "open-source license" },
    { value: "Rust", label: "native window engine" },
    { value: "Win32", label: "native Windows integration" },
    { value: "Tauri 2", label: "React-powered desktop UI" },
  ],
  parts: [
    {
      title: "Windows app",
      text: "The Rust layout engine calculates window positions per display. Win32 moves the windows, the native tray keeps shortcuts active, and a Tauri 2 + React 19 interface handles settings and workspaces.",
      stack: ["Rust", "Win32 API", "Tauri", "React", "Vite", "Motion"],
    },
    {
      title: "Product website",
      text: "A statically exported Next.js product site with a Three.js workspace demo, GSAP interactions, release documentation and verified free RC1 downloads and release documentation.",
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
    code: "https://github.com/manikantasriram/strider",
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
 */
export type SkillIcon =
  | { kind: "icon"; file: string; invert?: boolean }
  | { kind: "badge"; text: string; color: string; bg: string; small?: boolean };

interface Skill {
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
    blurb: "Docker containers, CI pipelines, and the tests that gate every release.",
    skills: [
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
  Rust: icon("rust", true),
  "Win32 API": icon("windows"),
  Tauri: icon("tauri"),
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
  website: "https://srivasaviengg.ac.in/",
  degree: "Bachelor of Technology, Electronics and Communications Engineering",
  dates: "2016 – 2020",
  location: "Tadepalligudem, India",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Who is Manikanta Sriram?",
    answer:
      "Manikanta Sriram is a Frontend Developer, React Developer, and Python Full Stack Developer based in Hyderabad, India, with 3+ years of production UI engineering experience at Cendyn and a B.Tech from Sri Vasavi Engineering College.",
  },
  {
    question: "What tech stack does Manikanta Sriram use?",
    answer:
      "On the frontend, Manikanta Sriram specializes in React, TypeScript, Next.js, TanStack Query, and Tailwind CSS. On the backend, he builds REST APIs with Python, FastAPI, Pydantic, PostgreSQL, Redis, and Docker, and also builds desktop software with Rust, Tauri, and Win32.",
  },
  {
    question: "What projects has Manikanta Sriram built?",
    answer:
      "He built Strider (an MIT-licensed Rust and Tauri 2 scrolling window manager for Windows), NexusFlow (a multi-tenant B2B project and document intelligence SaaS with 89 CI tests), and Hotel Rate & Booking Manager (a React 19 and FastAPI booking system with PostgreSQL row-level locking).",
  },
  {
    question: "Is Manikanta Sriram available for hire?",
    answer:
      "Yes. Manikanta Sriram is an immediate joiner open to Frontend Developer, React Developer, and Python Full Stack Developer roles in Hyderabad or remote.",
  },
  {
    question: "Where can I find Manikanta Sriram's GitHub, LinkedIn, and resume?",
    answer:
      "His source code is on GitHub at github.com/manikantasriram, his professional profile is on LinkedIn at linkedin.com/in/manekanttasriram, and his PDF resume is downloadable directly from this portfolio.",
  },
];

/**
 * Adding a photo: put the original in public/images/photos/full/<slug>.jpg, run `npm run photos`,
 * then add an entry here (`full` is the original's pixel size).
 */
interface Photo {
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
  instagram: { handle: "travelwithmanik", url: "https://www.instagram.com/travelwithmanik/" },
  photos: [
    {
      slug: "ambedkar-statue",
      title: "Dr. B. R. Ambedkar statue",
      tag: "architecture",
      caption: "Lit gold against a black sky, one hand pointing ahead. Some subjects make you look up.",
      alt: "A giant statue of Dr. B. R. Ambedkar lit gold at night, holding a book and pointing upward",
      full: { width: 1125, height: 2000 },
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
      slug: "reclining-vishnu",
      title: "Reclining Vishnu",
      tag: "devotion",
      caption: "Still stone, moving water. Good contrast makes everything readable.",
      alt: "Black stone statue of a reclining Vishnu with marigold garlands, in a green temple pond",
      full: { width: 1500, height: 2000 },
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
      slug: "charminar",
      title: "Charminar, after dark",
      tag: "architecture",
      caption: "Hyderabad's Charminar at night: four minarets, one clock and four centuries of history, holding still for a second.",
      alt: "Charminar in Hyderabad lit up at night against a deep blue sky, seen from below",
      full: { width: 1170, height: 1560 },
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
