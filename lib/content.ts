/** All the page content in one place. Components and JSON-LD read from here. */

export const hero = {
  /** The middle phrase is underlined. */
  tagline: ["React & TypeScript frontends.", "Python & FastAPI backends.", "From UI to API."],
} as const;

export const about = {
  background:
    "I'm a Frontend Developer and Python Full Stack Developer based in Hyderabad, India, building web applications with React, TypeScript, Next.js, Python, FastAPI, and PostgreSQL. With 3+ years of production UI experience, I focus on web accessibility, Core Web Vitals performance, and maintainable full-stack architecture.",
} as const;

export const contact = {
  availability: "open to Frontend, React and Python Full Stack roles · Hyderabad or remote · immediate joiner",
  facts: [
    { label: "roles", value: "Frontend, React, Python Full Stack" },
    { label: "freelance", value: "Video edits and motion graphics" },
    { label: "where", value: "Hyderabad or remote" },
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
    company: "Gadgetbytes",
    website: "https://www.instagram.com/gadgetbytes/",
    location: "Hyderabad, India",
    title: "Freelance Video & Motion Editor",
    dates: "Nov 2022 – Jun 2025",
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
        text: "Created wireframes for a fintech risk-management web app in Figma and Adobe XD, setting out the layout and content of each screen.",
      },
      {
        hash: "b40e7c9",
        type: "feat",
        text: "Linked the wireframes into clickable prototypes, so the flow between screens could be reviewed before development.",
      },
      {
        hash: "8c15a7e",
        type: "feat",
        text: "Designed the company's website and web app screens, from first layout to finished UI.",
      },
      {
        hash: "d93a1f5",
        type: "feat",
        text: "Refined existing layouts with the UI team, applying the same design standards across web and app screens.",
      },
      {
        hash: "3e90b6c",
        type: "feat",
        text: "Handed over developer-ready designs and worked with UI engineers to keep the build consistent with them.",
      },
    ],
  },
];

export interface Project {
  name: string;
  /** Its case study is at /work/<slug>. */
  slug: string;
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
    slug: "nexusflow",
    tagline: "Multi-tenant SaaS for projects, tasks and documents",
    visual: "board",
    description:
      "Teams plan projects, tasks and documents in one workspace. Move a card and the Kanban board updates at once, then rolls back if the server refuses the change. React, TanStack Query and Zustand run on FastAPI, PostgreSQL and Redis, with owner, admin and member roles, rotating refresh tokens and 89 automated tests in CI.",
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
    slug: "hotel-booking-manager",
    tagline: "Booking operations that never sell the same room twice",
    visual: "race",
    description:
      "Two people can go for the last room at the same moment, and only one gets it: a PostgreSQL row lock lets the first booking through and tells the second it is sold out. Staff take bookings and admins set rooms and nightly rates in a React 19 and TypeScript app, on a FastAPI REST API with JWT roles and Argon2id passwords.",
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
  tagline: "A keyboard-first, scrolling window manager for Windows",
  version: "1.1.1",
  description:
    "Strider lines up your open windows on one long strip, so opening another app never shrinks the rest. You move between them from the keyboard, keep nine workspaces on each display, and press one key to fill the screen with one to four windows. A scratchpad window, focus that follows the mouse and settings backup are built in. It is free and open source, for Windows 10 and 11 on x64.",
  stats: [
    { value: "115", label: "layout engine tests" },
    { value: "Rust", label: "window engine" },
    { value: "Tauri 2", label: "settings app" },
    { value: "MIT", label: "open source" },
  ],
  parts: [
    {
      title: "Windows app",
      text: "A Rust engine works out the layout and Win32 moves the windows, from a small program in the tray. The window you see is Tauri 2, React 19 and TypeScript, with a welcome tour that uses your own windows and labels for screen readers on every screen.",
      stack: ["Rust", "Win32 API", "Tauri", "React", "TypeScript", "Vite"],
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
      "Keep other apps responsive without modifying them. Strider asks Windows to move windows without waiting for an answer, so one frozen app can't hold up the rest. The layout arithmetic is its own Rust crate with no Windows code, so it can be tested with plain numbers. If Strider stops responding, a watchdog restarts it and restores the layout.",
    metric:
      "On one test PC, version 1.1.0 opened its window in about 1.0 s, down from 1.8 s in 1.0.0, and used 234 MB while open, down from 313 MB. Updates need a valid signature and checksum. The installer has no publisher certificate, so Windows can show a warning, and touchpad swipes are still untested.",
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
    text: "You can use what I build without a mouse. In NexusFlow, that includes moving cards on the Kanban board.",
  },
  {
    title: "Reliable across browsers",
    text: "At Cendyn I closed 50 to 60 tickets a month, including layouts that broke in one browser or only in Outlook.",
  },
  {
    title: "Reusable components",
    text: "I build a part once and share it. My HTML, SASS and JavaScript templates at Cendyn cut template build time by about 25%.",
  },
  {
    title: "Typed and tested",
    text: "I write in TypeScript and back it with tests. NexusFlow runs 89 automated tests in CI, and the booking manager has 37.",
  },
  {
    title: "Owned end to end",
    text: "I take a requirement, build it, test it and release it. At Cendyn that meant 20+ modules and templates a month.",
  },
  {
    title: "Clear communication",
    text: "I write down how things work so the next person can pick them up. I trained 6 colleagues and wrote SOPs for the team.",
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
      "Three products. NexusFlow is a multi-tenant project and document SaaS with 89 automated tests. Hotel Rate & Booking Manager uses PostgreSQL row locks to prevent double-booking. Strider is a free, open-source scrolling window manager for Windows 10 and 11, built with Rust, Tauri 2 and React.",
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

export interface VideoService {
  title: string;
  tool: string;
  description: string;
}

/** One edit on the timeline. Frames and sound levels are taken from the published reel itself. */
export interface Reel {
  title: string;
  /** What kind of piece it is. */
  format: string;
  highlight: string;
  /** Who it was made for, when it was client work. */
  client?: string;
  tools?: string;
  year: string;
  seconds: number;
  url: string;
  /** The published reel, compressed for the web. */
  video: string;
  /** The reel's own cover, 540 x 960. */
  cover: string;
  /** 12 frames spread over the reel, side by side, each 252 x 448. */
  frames: string;
  /** Seconds at which the picture cuts, detected in the reel itself. */
  cuts?: number[];
  /** Loudness every half second, 0 to 9. */
  wave: string;
}

const reel = (code: string, name: string, rest: Omit<Reel, "url" | "video" | "cover" | "frames">): Reel => ({
  ...rest,
  url: `https://www.instagram.com/p/${code}/`,
  video: `/videos/reels/${name}.mp4`,
  cover: `/images/reels/${name}-cover.webp`,
  frames: `/images/reels/${name}.webp`,
});

export const videoEditing = {
  headline: "Send me the raw clip. Get back a finished reel.",
  intro:
    "I edit short-form video for creators, tech channels and brands. These six are from my Instagram, and five of them show the raw clip next to the finished one.",
  availability: "Open for freelance edits",
  offer: "One-off reels, creator edits and monthly retainers. Tick what you need and I'll put it in the message for you.",
  instagram: { handle: "manikantasriram.mov", url: "https://www.instagram.com/manikantasriram.mov" },
  clientHighlight: {
    name: "Gadgetbytes",
    role: "Freelance Video & Motion Editor",
    dates: "Nov 2022 – Jun 2025",
    handle: "gadgetbytes",
    url: "https://www.instagram.com/gadgetbytes/",
    summary: "More than two years of short-form tech videos. I did the cut, the motion graphics and the covers.",
  },
  services: [
    {
      title: "Short-form cuts",
      tool: "Premiere Pro",
      description: "Hooks, pacing and captions for Reels and Shorts",
    },
    {
      title: "Motion graphics and titles",
      tool: "After Effects",
      description: "Animated text, callouts, diagrams and logos",
    },
    {
      title: "Covers and thumbnails",
      tool: "Photoshop",
      description: "Cover frames people can read at phone size",
    },
    {
      title: "Sound and colour",
      tool: "Premiere Pro",
      description: "Audio cleanup, sound effects and colour balance",
    },
  ] satisfies VideoService[],
  reels: [
    reel("C1z4ljMrS32", "qr-codes", {
      title: "How QR codes work",
      format: "Before and after",
      highlight:
        "I recut one talking-head clip with full-screen QR diagrams, labelled callouts, captions and sound effects.",
      tools: "After Effects, Premiere Pro",
      year: "2024",
      seconds: 37.8,
      cuts: [0.8, 6.8, 16.1, 20.6, 24.6, 32.6, 35.3],
      wave: "4888786688776588766679768388858769987578669797677587867767887677759777577575",
    }),
    reel("DMkmEzsJOuU", "upi-apps", {
      title: "How many UPI apps you need",
      format: "Before and after",
      highlight: "I rebuilt a pen-and-paper recording as an animated diagram that builds up one step at a time.",
      client: "Geniee Finance",
      tools: "Premiere Pro",
      year: "2025",
      seconds: 37.9,
      wave: "9745667377637486574758573756775555654368554677457475866666485665436667386730",
    }),
    reel("CxTmg9ChKcE", "podcast", {
      title: "Podcast clip",
      format: "Before and after",
      highlight:
        "I added pop-up graphics to a two-person podcast clip. My Premiere Pro timeline runs underneath, so you can see every layer.",
      tools: "Premiere Pro",
      year: "2023",
      seconds: 30.1,
      cuts: [6.4, 9.1, 15.5, 17.3, 22.3, 24.3],
      wave: "786664447587368896647675667773399632666753324852553453453332",
    }),
    reel("C9BHkxMyoVA", "dominos", {
      title: "Domino's offer video",
      format: "Before and after",
      highlight: "I cut a piece to camera together with food shots, a phone walkthrough and an animated logo.",
      client: "Gadgetbytes",
      tools: "Premiere Pro, After Effects",
      year: "2024",
      seconds: 27.1,
      cuts: [2.2, 4.8, 6, 12.4, 15, 20.9, 24.5],
      wave: "666766774754874566664876755684667656466655889666700000",
    }),
    reel("C4EEFsMSMAn", "wonderla", {
      title: "Wonderla Women's Day offer",
      format: "Before and after",
      highlight: "I turned one static shot into a split layout with animated logos and the booking page on a phone.",
      tools: "Premiere Pro, After Effects",
      year: "2024",
      seconds: 18.8,
      cuts: [6.1, 7.3, 9.6, 16.3, 17.3],
      wave: "27887757878868879887888787789878587687",
    }),
    reel("DEQP3MOSR4c", "new-year", {
      title: "New Year 2025",
      format: "Motion titles",
      highlight: "I animated the year rolling from 2024 to 2025 as a ten-second title.",
      year: "2024",
      seconds: 10.1,
      wave: "75667767798997786697",
    }),
  ],
};
