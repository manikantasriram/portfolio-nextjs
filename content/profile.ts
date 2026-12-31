import { site } from "./site";

export const lead =
  "I build React and TypeScript interfaces and the FastAPI services behind them, after three years shipping production UI for hotel brands at Cendyn.";

export const cendyn = {
  company: "Cendyn",
  website: "https://www.cendyn.com/",
  title: "Software Engineer, HTML Specialist",
  dates: "Apr 2023 – Jul 2026",
  start: "2023-04",
  end: "2026-07",
  place: "Hyderabad, India",
  intro:
    "Cendyn makes CRM and marketing software for hotels. I turned Figma designs into responsive, accessible UI and email templates for global hospitality brands, and owned each one from intake through QA to release.",
  figures: [
    { value: "~120", label: "hotel clients and properties supported, across 7 SaaS platforms" },
    { value: "20+", label: "production UI modules and email templates released every month" },
    { value: "300+", label: "live CRM codes for rates, inventory and room types bound into dynamic UI" },
    { value: "~25%", label: "less build time per template, from reusable code" },
  ],
  points: [
    "Built reusable React and TypeScript components and semantic HTML5, SASS and JavaScript templates, cutting template build time by approximately 25%.",
    "Rendered rates, inventory and room types from JSON payloads and third-party API data, with conditional logic for personalization.",
    "Fixed recurring Outlook (MSO) and responsive layout regressions on a subscription preference center used at enterprise scale.",
    "Wrote AI-assisted QA scripts that check requirements, catch defects and cross-check Jira comments, cutting QA turnaround by 1 to 2 hours.",
    "Resolved 50 to 60 Jira and Salesforce tickets a month within SLA, trained 6 colleagues, wrote SOPs and reviewed code.",
  ],
} as const;

export const otherRoles = [
  {
    company: "Ascent Business Technology (Kinolve Software India Pvt Ltd)",
    website: "https://www.ascentbusiness.com/",
    title: "Jr. UI/UX Designer",
    dates: "Oct 2022 – Nov 2022",
    text: "Wireframes and clickable Figma and Adobe XD prototypes for a risk-management fintech app, taken to developer-ready handoff.",
  },
  {
    company: "Gadgetbytes",
    website: "https://www.instagram.com/gadgetbytes/",
    title: "Freelance Video & Motion Editor",
    dates: "Feb 2022 – Apr 2024",
    text: "Two years of short-form tech videos, from raw footage to published cut, with motion graphics and cover art.",
  },
] as const;

export const education = {
  school: "Sri Vasavi Engineering College",
  website: "https://srivasaviengg.ac.in/",
  degree: "B.Tech, Electronics and Communication Engineering",
  dates: "2016 – 2020",
  place: "Tadepalligudem, India",
} as const;

/** Columns of the stack table. Every mark points at work described on this site. */
export const stackColumns = [
  { id: "cendyn", label: "Cendyn" },
  { id: "nexusflow", label: "NexusFlow" },
  { id: "hotel", label: "Hotel Manager" },
  { id: "strider", label: "Strider" },
  { id: "site", label: "This site" },
] as const;

type ColumnId = (typeof stackColumns)[number]["id"];

export const stack: { group: string; rows: { name: string; used: ColumnId[] }[] }[] = [
  {
    group: "Frontend",
    rows: [
      { name: "TypeScript", used: ["cendyn", "nexusflow", "hotel", "strider", "site"] },
      { name: "React", used: ["cendyn", "nexusflow", "hotel", "strider", "site"] },
      { name: "Next.js", used: ["strider", "site"] },
      { name: "TanStack Query", used: ["nexusflow", "hotel"] },
      { name: "Zustand, Zod", used: ["nexusflow"] },
      { name: "Tailwind CSS", used: ["nexusflow", "hotel", "strider", "site"] },
      { name: "HTML5, SASS, JavaScript", used: ["cendyn"] },
    ],
  },
  {
    group: "Backend and data",
    rows: [
      { name: "Python, FastAPI", used: ["nexusflow", "hotel"] },
      { name: "SQLAlchemy 2.0", used: ["nexusflow", "hotel"] },
      { name: "PostgreSQL", used: ["nexusflow", "hotel"] },
      { name: "Redis", used: ["nexusflow"] },
      { name: "JWT auth, role checks", used: ["nexusflow", "hotel"] },
    ],
  },
  {
    group: "Systems, testing and delivery",
    rows: [
      { name: "Rust, Win32, Tauri 2", used: ["strider"] },
      { name: "Vitest", used: ["hotel", "site"] },
      { name: "Pytest", used: ["hotel"] },
      { name: "Docker", used: ["nexusflow", "hotel"] },
      { name: "GitHub Actions", used: ["nexusflow", "site"] },
      { name: "Azure DevOps, Jira", used: ["cendyn"] },
      { name: "Claude Code", used: ["strider", "site"] },
    ],
  },
];

export const alsoUsed =
  "Also in the toolbox: Vite, React Hook Form, Material UI, Pydantic v2, Alembic, Jest, React Testing Library, MSW, Playwright, GSAP, Three.js, Figma and Photoshop.";

export const video = {
  intro:
    "I edit short-form video for creators and tech channels in Premiere Pro, After Effects and Photoshop. It is also why I care about timing in an interface.",
  reels: [
    {
      id: "C1z4ljMrS32",
      title: "Before and after creator edit",
      tool: "Premiere Pro",
      text: "A talking-head cut from raw to final, with punch-in framing and clean captions.",
    },
    {
      id: "DMkmEzsJOuU",
      title: "Fintech explainer",
      tool: "After Effects",
      text: "Whiteboard-to-screen motion graphics with animated callouts.",
    },
    {
      id: "CxTmg9ChKcE",
      title: "Color grade and podcast cut",
      tool: "Premiere Pro",
      text: "A warm grade, audio cleanup and a multi-track timeline.",
    },
  ],
} as const;

/** Shown on the page, in FAQPage JSON-LD and in llms.txt, so all three always agree. */
export const answers = [
  {
    q: "Who is Manikanta Sriram?",
    a: "Manikanta Sriram is a frontend and Python full-stack developer based in Hyderabad, India. He spent more than three years building production UI for hospitality brands at Cendyn, and builds full-stack products with React, TypeScript, FastAPI and PostgreSQL.",
  },
  {
    q: "What roles is he looking for?",
    a: "Frontend Developer, React Developer and Python Full-Stack Developer roles, in Hyderabad or remote. He is available to join immediately.",
  },
  {
    q: "What is his main tech stack?",
    a: "React 19, TypeScript, Next.js, TanStack Query and Tailwind CSS on the frontend. Python, FastAPI, SQLAlchemy, PostgreSQL, Redis and Docker on the backend.",
  },
  {
    q: "Does he have hospitality technology experience?",
    a: "Yes. At Cendyn he supported approximately 120 hotel clients and properties across 7 SaaS platforms. He also built Hotel Rate & Booking Manager, a full-stack app that uses PostgreSQL row locks to prevent double-booking.",
  },
  {
    q: "What has he built?",
    a: "Strider, an open-source scrolling window manager for Windows written in Rust and React. NexusFlow, a multi-tenant SaaS for projects and documents with 89 automated tests. Hotel Rate & Booking Manager, a booking system for hotel teams.",
  },
  {
    q: "How does he use AI tools?",
    a: "He built Strider end to end with Claude Code, and wrote AI-assisted QA scripts at Cendyn that cut QA turnaround by 1 to 2 hours.",
  },
] as const;

export const availability = `Open to work in ${site.locality} or remote. Can join immediately.`;
