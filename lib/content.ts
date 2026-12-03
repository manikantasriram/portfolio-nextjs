/** All the page content in one place. Components and JSON-LD read from here. */

export const hero = {
  /** The middle phrase is underlined. */
  tagline: ["Production React frontends.", "Python and FastAPI behind them.", "One developer, UI to API."],
} as const;

export const about = {
  tenure: "3+ years of production experience · React · TypeScript · Python",
  background:
    "I'm a React developer and full stack Python developer. For three years at Cendyn I shipped production UI for global hospitality brands: responsive, cross-browser React and TypeScript interfaces built from Figma, on top of a reusable component library. On the backend I build REST APIs with Python, FastAPI, Pydantic and SQLAlchemy on PostgreSQL, tested with pytest and shipped with Docker.",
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
        hash: "7b21d4a",
        type: "feat",
        text: "Turned Figma and Adobe XD designs into responsive, pixel-accurate, cross-browser UI in close loops with designers, product managers and QA.",
      },
      {
        hash: "e19a7b3",
        type: "feat",
        text: "Wired 300+ CRM rate and room-type codes into templates with conditional rendering, JSON payloads and third-party API data.",
      },
      {
        hash: "a3f9c1e",
        type: "feat",
        text: "Shipped 20+ UI and email template projects every month for global hospitality brands, owning each from requirements to production release.",
      },
      {
        hash: "2d64c8b",
        type: "fix",
        text: "Fixed recurring Outlook and MSO rendering bugs and responsive layout regressions on a subscription preference center.",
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
    title: "Freelance Video Editor",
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
}

export const projects: Project[] = [
  {
    name: "Hotel Rate & Booking Manager",
    description:
      "Rooms, rate plans and bookings for hotel teams, with admin and staff roles. A React 19, TypeScript and TanStack Query frontend on a documented FastAPI and PostgreSQL REST API, with JWT auth, optimistic updates and a row-level lock that prevents double-booking.",
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Docker",
      "Pytest",
      "Vitest",
    ],
    status: "live",
    links: {
      demo: "https://hotel-booking-manager.vercel.app",
      code: "https://github.com/manikantasriram/hotel-booking-manager",
    },
  },
  {
    name: "NexusFlow — Multi-Tenant B2B Project & Document Intelligence SaaS",
    description:
      "Multi-tenant SaaS for projects, tasks and documents. React with TanStack Query, Zustand and Zod on a FastAPI, Pydantic and PostgreSQL backend, with tenant-isolated queries, Redis caching, refresh-token rotation and 89 automated tests in CI.",
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Pytest",
      "Vitest",
      "GitHub Actions",
    ],
    status: "live",
    links: {
      demo: "https://nexusflow-manikanta.vercel.app",
      code: "https://github.com/manikantasriram/nexusflow",
    },
  },
  {
    name: "Strider — Scrolling Window Manager for Windows",
    description:
      "Native Windows 10/11 scrolling window manager, built with Claude Code. A pure-Rust layout engine on the Win32 API and a Tauri + React settings app, with 100 unit tests and 73 end-to-end checks.",
    stack: ["Claude Code", "Rust", "Win32 API", "Tauri", "React", "Motion"],
    status: "released",
    builtWith: "Built with Claude Code",
  },
];

export const approach = [
  {
    title: "Accessible by default",
    text: "Semantic HTML, keyboard support, ARIA only where it's needed and visible focus states, built WCAG-aware from the first commit.",
  },
  {
    title: "Reliable across browsers",
    text: "Responsive, cross-browser UI, verified across browsers and email clients, Outlook and MSO quirks included.",
  },
  {
    title: "Reusable components",
    text: "Composable React components and shared template libraries with consistent naming, so new screens ship fast and stay maintainable.",
  },
  {
    title: "Typed and tested",
    text: "TypeScript end to end, Jest and React Testing Library on the frontend, Pytest on the API, all running in GitHub Actions CI.",
  },
  {
    title: "Owned end to end",
    text: "From requirements and code review to production release and live support.",
  },
  {
    title: "Clear communication",
    text: "Technical trade-offs explained plainly to designers, QA and non-technical stakeholders.",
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

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: icon("react") },
      { name: "TypeScript", icon: icon("typescript") },
      { name: "JavaScript", icon: icon("javascript") },
      { name: "HTML5", icon: icon("html5") },
      { name: "CSS3", icon: icon("css3") },
      { name: "Tailwind CSS", icon: icon("tailwindcss") },
      { name: "Material UI", icon: icon("materialui") },
    ],
  },
  {
    title: "Backend and data",
    skills: [
      { name: "Python", icon: icon("python") },
      { name: "FastAPI", icon: icon("fastapi") },
      { name: "PostgreSQL", icon: icon("postgresql") },
      { name: "Redis", icon: icon("redis") },
      { name: "GraphQL", icon: icon("graphql") },
      { name: "Docker", icon: icon("docker") },
    ],
  },
  {
    title: "Testing and workflow",
    skills: [
      { name: "Git", icon: icon("git") },
      { name: "GitHub", icon: icon("github", true) },
      { name: "Vercel", icon: icon("vercel", true) },
      { name: "Jest", icon: icon("jest") },
      { name: "Pytest", icon: icon("pytest") },
      { name: "Postman", icon: icon("postman") },
      { name: "Jira", icon: icon("jira") },
      { name: "Azure DevOps", icon: icon("azuredevops") },
    ],
  },
  {
    title: "Design and creative",
    skills: [
      { name: "Figma", icon: icon("figma") },
      { name: "Adobe XD", icon: badge("Xd", "#FF61F6", "#470137") },
      { name: "Photoshop", icon: badge("Ps", "#31A8FF", "#001E36") },
      { name: "Illustrator", icon: badge("Ai", "#FF9A00", "#330000") },
      { name: "Premiere Pro", icon: badge("Pr", "#EA77FF", "#00005B") },
      { name: "After Effects", icon: badge("Ae", "#9999FF", "#00005B") },
      { name: "Photopea", icon: badge("Pp", "#7FD1FF", "#18253A") },
    ],
  },
  {
    title: "AI tools",
    skills: [
      { name: "Claude", icon: { kind: "inline", mark: "claude" } },
      { name: "ChatGPT", icon: icon("chatgpt", true) },
      { name: "Cursor", icon: { kind: "inline", mark: "cursor" } },
      { name: "Ollama", icon: icon("ollama", true) },
    ],
  },
];

/** Tools that appear in project stacks but not in the Skills section. */
const stackOnlyIcons: Record<string, SkillIcon> = {
  // Official marks: Claude from Simple Icons (CC0), the rest from Devicon (MIT).
  "Claude Code": icon("claude"),
  Rust: icon("rust", true),
  "Win32 API": icon("windows"),
  Tauri: icon("tauri"),
  Motion: icon("motion", true),
  "TanStack Query": icon("tanstack"),
  Zustand: icon("zustand"),
  SQLAlchemy: icon("sqlalchemy"),
  Vitest: icon("vitest"),
  "GitHub Actions": icon("github", true),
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
