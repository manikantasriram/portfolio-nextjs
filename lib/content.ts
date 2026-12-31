/** All the page content in one place. Components and JSON-LD read from here. */

export const hero = {
  /** The middle phrase is underlined. */
  tagline: ["React & TypeScript frontends.", "Python & FastAPI backends.", "From UI to API."],
  /** Numbers from the resume. */
  proof: [
    { value: "3+ years", label: "production UI in hospitality SaaS" },
    { value: "~120", label: "hotel clients and properties served" },
    { value: "126", label: "automated tests across two live apps" },
    { value: "3", label: "products shipped, web and desktop" },
  ],
} as const;

export const about = {
  background:
    "I'm a full-stack software engineer in Hyderabad who takes features from interface to database. At Cendyn I spent 3+ years shipping responsive, accessible UI for about 120 hotel clients and properties. My own products pair React and TypeScript with Python, FastAPI and PostgreSQL: two live web apps with 126 automated tests, plus an open-source Windows app in Rust.",
} as const;

export const contact = {
  availability: "open to Frontend, React and Python Full Stack roles · Hyderabad or remote · immediate joiner",
  facts: [
    { label: "roles", value: "Frontend, React, Python Full Stack" },
    { label: "where", value: "Hyderabad or remote" },
    { label: "notice", value: "None, can join immediately" },
  ],
} as const;

export type CommitType = "feat" | "perf" | "fix" | "docs";

interface Commit {
  hash: string;
  type: CommitType;
  text: string;
}

export interface Role {
  company: string;
  /** Second line under the company name, e.g. the legal entity. */
  entity?: string;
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
    title: "Software Engineer / HTML Specialist",
    dates: "Apr 2023 – Jul 2026",
    location: "Hyderabad, India",
    ref: "main",
    commits: [
      {
        hash: "a3f9c1e",
        type: "feat",
        text: "Shipped 20+ production UI modules and responsive email templates a month for about 120 hospitality clients and properties across 7 SaaS platforms, from requirement intake through QA and release.",
      },
      {
        hash: "5c8e0f2",
        type: "perf",
        text: "Built reusable React and TypeScript components, and semantic HTML5, SASS and JavaScript templates that cut template build time by about 25%.",
      },
      {
        hash: "e19a7b3",
        type: "feat",
        text: "Integrated 300+ CRM rate, inventory and room-type codes using conditional rendering and personalization.",
      },
      {
        hash: "7b21d4a",
        type: "perf",
        text: "Cut QA turnaround by 1 to 2 hours with AI-assisted scripts that validate requirements and catch defects early.",
      },
      {
        hash: "2d64c8b",
        type: "fix",
        text: "Resolved 50 to 60 Jira and Salesforce tickets a month within SLA, including cross-browser and Outlook (MSO) rendering defects.",
      },
      {
        hash: "c07f5e9",
        type: "docs",
        text: "Trained 6 colleagues, wrote SOPs and reviewed code in a 6-member Agile team using Azure DevOps and Git.",
      },
    ],
  },
  {
    company: "Ascent Business Technology",
    entity: "Kinolve Software India Pvt Ltd",
    website: "https://www.ascentbusiness.com/",
    title: "Jr. UI/UX Designer",
    dates: "Oct 2022 – Nov 2022",
    location: "Hyderabad, India",
    ref: "ui-ux",
    commits: [
      {
        hash: "6f2b8d3",
        type: "feat",
        text: "Designed wireframes and interactive prototypes in Figma and Adobe XD for a risk-management fintech app.",
      },
      {
        hash: "d93a1f5",
        type: "feat",
        text: "Worked with UI engineers to keep design standards consistent from first layout to handoff.",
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
  tagline: string;
  /** Which animated model the card shows. */
  visual: "board" | "race";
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
    name: "NexusFlow",
    tagline: "Multi-tenant SaaS for projects, tasks and documents",
    visual: "board",
    description:
      "Teams plan work on a keyboard-accessible Kanban board that updates instantly and rolls back if the server refuses. React, TanStack Query and Zustand run on FastAPI, PostgreSQL and Redis, with owner, admin and member roles, rotating refresh tokens and 89 automated tests in CI.",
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
    tagline: "Booking operations that never sell the same room twice",
    visual: "race",
    description:
      "Admins manage hotels, rooms and nightly rates while staff take bookings. A React 19 and TypeScript frontend sits on a documented FastAPI and PostgreSQL REST API, with JWT roles, Argon2id passwords, optimistic updates and a row lock that prevents double-booking.",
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
        "10 simultaneous requests for one room created exactly one booking. 37 automated tests (27 Pytest, 10 Vitest) cover availability, sold-out and back-to-back stays, roles and validation.",
    },
  },
];

/** The featured project, shown above the others: a shipped product with a website and a Windows app. */
export const featuredProject = {
  name: "Strider",
  tagline: "A Rust-powered scrolling window manager for Windows",
  version: "1.0.0 · free open-source RC1 available",
  description:
    "A keyboard-first window manager for Windows 10 and 11. A Rust engine works out where every window goes, Win32 moves them, and a Tauri 2 and React app handles settings and saved workspaces. It tiles across mixed-DPI displays, and the source and installer are free to download.",
  stats: [
    { value: "108", label: "unit tests on the layout engine" },
    { value: "Rust", label: "native window engine" },
    { value: "Tauri 2", label: "React settings app" },
    { value: "MIT", label: "open-source license" },
  ],
  parts: [
    {
      title: "Windows app",
      text: "The Rust layout engine calculates window positions per display. Win32 moves the windows, the native tray keeps shortcuts active, and a Tauri 2 + React 19 interface handles settings and workspaces.",
      stack: ["Rust", "Win32 API", "Tauri", "React", "Vite", "Motion"],
    },
    {
      title: "Product website",
      text: "A static Next.js site with a Three.js workspace demo, GSAP interactions, release notes and checksum-verified downloads.",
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
    text: "Semantic HTML, visible focus and full keyboard support. My Kanban board works without a mouse.",
  },
  {
    title: "Solid in every client",
    text: "Cross-browser and email-client rendering, down to recurring Outlook (MSO) defects.",
  },
  {
    title: "Built to be reused",
    text: "Typed components, design tokens and shared templates, so the next screen is cheaper than the last.",
  },
  {
    title: "Typed and tested",
    text: "Strict TypeScript, validated API contracts and 126 automated tests across two live apps.",
  },
  {
    title: "Correct under load",
    text: "PostgreSQL row locks and rotating tokens. Ten requests for one hotel room create exactly one booking.",
  },
  {
    title: "Easy to work with",
    text: "Trained 6 colleagues, wrote the SOPs and reviewed code in a 6-member Agile team.",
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
    title: "Frontend",
    key: "frontend",
    blurb: "Typed, accessible React interfaces, and hand-written HTML and SASS when that is the right tool.",
    skills: [
      { name: "React", icon: icon("react") },
      { name: "TypeScript", icon: icon("typescript") },
      { name: "Next.js", icon: icon("nextjs", true) },
      { name: "JavaScript", icon: icon("javascript") },
      { name: "TanStack Query", icon: icon("tanstack") },
      { name: "Tailwind CSS", icon: icon("tailwindcss") },
      { name: "HTML5", icon: icon("html5") },
      { name: "SASS", icon: icon("sass") },
    ],
  },
  {
    title: "Backend and data",
    key: "backend_data",
    blurb: "REST APIs with typed contracts, safe sessions and real transactions.",
    skills: [
      { name: "Python", icon: icon("python") },
      { name: "FastAPI", icon: icon("fastapi") },
      { name: "Pydantic", icon: icon("pydantic") },
      { name: "PostgreSQL", icon: icon("postgresql") },
      { name: "Redis", icon: icon("redis") },
    ],
  },
  {
    title: "Testing and DevOps",
    key: "testing_devops",
    blurb: "Containers, CI pipelines and the tests that gate a release.",
    skills: [
      { name: "Docker", icon: icon("docker") },
      { name: "GitHub Actions", icon: icon("github", true) },
      { name: "Pytest", icon: icon("pytest") },
      { name: "Vitest", icon: icon("vitest") },
      { name: "Jest", icon: icon("jest") },
    ],
  },
  {
    title: "Design, motion and AI",
    key: "design_motion_ai",
    blurb: "Figma for layout, Adobe for motion, and AI pair-programming. Strider was built with Claude Code.",
    skills: [
      { name: "Figma", icon: icon("figma") },
      { name: "GSAP", icon: icon("gsap") },
      { name: "Premiere Pro", icon: badge("Pr", "#EA9BFF", "#2A0034") },
      { name: "After Effects", icon: badge("Ae", "#CF96FD", "#1F0040") },
      { name: "Photoshop", icon: badge("Ps", "#31A8FF", "#001E36") },
      { name: "Claude Code", icon: icon("claude") },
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
  degree: "Bachelor of Technology, Electronics and Communication Engineering",
  dates: "2016 – 2020",
  location: "Tadepalligudem, India",
};

export interface FaqItem {
  question: string;
  answer: string;
}

/** Shown on the page, in llms.txt and as FAQPage data, word for word. */
export const faqs: FaqItem[] = [
  {
    question: "What does Manikanta Sriram do?",
    answer:
      "Manikanta Sriram is a full-stack software engineer in Hyderabad, India, working as a Frontend, React and Python Full Stack Developer. The work covers 3+ years of production UI for hospitality SaaS at Cendyn, plus full-stack products built with React, TypeScript, Python, FastAPI and PostgreSQL.",
  },
  {
    question: "Is Manikanta Sriram available to hire?",
    answer:
      "Yes, and able to join immediately. Manikanta Sriram is open to Frontend, React and Python Full Stack Developer roles in Hyderabad or remote.",
  },
  {
    question: "What has Manikanta Sriram built?",
    answer:
      "Three products. NexusFlow is a multi-tenant project and document SaaS with 89 automated tests. Hotel Rate & Booking Manager uses PostgreSQL row locks to prevent double-booking. Strider is an open-source scrolling window manager for Windows, written in Rust and Tauri 2.",
  },
  {
    question: "Which technologies does Manikanta Sriram use?",
    answer:
      "Frontend: React, TypeScript, Next.js, JavaScript, TanStack Query, Tailwind CSS, HTML5 and SASS. Backend: Python, FastAPI, Pydantic, PostgreSQL and Redis. Testing and delivery: Pytest, Vitest, Jest, Docker and GitHub Actions.",
  },
  {
    question: "Does Manikanta Sriram have hotel industry experience?",
    answer:
      "Yes. At Cendyn, from April 2023 to July 2026, Manikanta Sriram shipped UI modules and email templates for about 120 hotel clients and properties and integrated 300+ CRM rate, inventory and room-type codes.",
  },
  {
    question: "Does Manikanta Sriram edit videos too?",
    answer:
      "Yes, as a freelance video and motion editor working in Premiere Pro, After Effects and Photoshop. That includes more than two years of short-form tech videos for Gadgetbytes. Recent edits are on Instagram at @manikantasriram.mov.",
  },
];

export type ReelScene = "wipe" | "motion" | "grade";
/** [start, end, label], as fractions of the clip. */
type Segment = readonly [number, number, string];

export interface VideoService {
  /** Its track in the timeline. */
  track: "V3" | "V2" | "V1" | "A1";
  short: string;
  title: string;
  tool: string;
  description: string;
}

interface Reel {
  title: string;
  format: string;
  highlight: string;
  url: string;
  embedUrl: string;
  /** The drawing that shows this edit's technique, and the moment its thumbnail is frozen at. */
  scene: ReelScene;
  still: number;
  edit: Record<"V3" | "V2" | "V1", Segment[]>;
}

export const videoEditing = {
  intro:
    "I also edit short-form video for creators, tech channels and brands, from raw footage to the published cut. Each of these three edits leans on a different technique. Scrub the timeline to see it, then watch the real reel.",
  availability: "Open for reels, creator edits and monthly retainers",
  instagram: { handle: "manikantasriram.mov", url: "https://www.instagram.com/manikantasriram.mov" },
  clientHighlight: {
    name: "Gadgetbytes",
    role: "Freelance Video & Motion Editor",
    dates: "Feb 2022 – Apr 2024",
    handle: "gadgetbytes",
    url: "https://www.instagram.com/gadgetbytes/",
    summary: "Two years of short-form tech videos: the cut, the motion graphics and the cover.",
  },
  services: [
    {
      track: "V3",
      short: "Covers",
      title: "Covers and thumbnails",
      tool: "Photoshop",
      description: "High-contrast cover frames that stay readable at feed size on a phone.",
    },
    {
      track: "V2",
      short: "Motion",
      title: "Motion graphics and titles",
      tool: "After Effects",
      description: "Kinetic type, animated callouts, lower thirds and custom transitions.",
    },
    {
      track: "V1",
      short: "Cuts",
      title: "Short-form cuts",
      tool: "Premiere Pro",
      description: "Tight hooks, beat-synced cuts and pacing made for Reels and Shorts.",
    },
    {
      track: "A1",
      short: "Audio",
      title: "Sound, colour and delivery",
      tool: "Raw to publish",
      description: "Audio cleanup, colour balance and captions, exported in 9:16 or 16:9.",
    },
  ] satisfies VideoService[],
  reels: [
    {
      title: "Before & After Creator Edit",
      format: "9:16 · Premiere Pro",
      highlight: "A raw talking-head clip, reframed with punch-ins, clean captions and background motion.",
      url: "https://www.instagram.com/p/C1z4ljMrS32/",
      embedUrl: "https://www.instagram.com/p/C1z4ljMrS32/embed/",
      scene: "wipe",
      still: 0.24,
      edit: {
        V3: [[0, 0.08, ""]],
        V2: [[0.42, 0.58, "caption"], [0.58, 0.76, "caption"], [0.76, 1, "caption"]],
        V1: [[0, 0.38, "raw"], [0.38, 0.58, "reframe"], [0.58, 1, "punch-in"]],
      },
    },
    {
      title: "Fintech Explainer Motion Reel",
      format: "Motion · After Effects",
      highlight: "A script turned from whiteboard into motion graphics, with animated callouts that hold attention.",
      url: "https://www.instagram.com/p/DMkmEzsJOuU/",
      embedUrl: "https://www.instagram.com/p/DMkmEzsJOuU/embed/",
      scene: "motion",
      still: 0.62,
      edit: {
        V3: [[0, 0.08, ""]],
        V2: [[0.02, 0.3, "title"], [0.3, 0.66, "chart"], [0.66, 1, "callout"]],
        V1: [[0, 0.3, "hook"], [0.3, 0.68, "show"], [0.68, 1, "payoff"]],
      },
    },
    {
      title: "Color Grading & Podcast Cut",
      format: "Colour · Premiere Pro",
      highlight: "A warm cinematic grade, audio cleanup and a multi-track podcast assembly.",
      url: "https://www.instagram.com/p/CxTmg9ChKcE/",
      embedUrl: "https://www.instagram.com/p/CxTmg9ChKcE/embed/",
      scene: "grade",
      still: 0.7,
      edit: {
        V3: [[0, 0.08, ""]],
        V2: [[0.08, 0.62, "grade"]],
        V1: [[0, 0.44, "cam A"], [0.44, 0.7, "cam B"], [0.7, 1, "cam A"]],
      },
    },
  ] satisfies Reel[],
};
