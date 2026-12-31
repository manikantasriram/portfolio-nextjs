export type DemoId = "tiling" | "race" | "tokens";

export interface Project {
  slug: string;
  name: string;
  kind: string;
  /** One line under the name on the home page. */
  hook: string;
  summary: string;
  demo: DemoId;
  stack: string[];
  links: { label: string; href: string }[];
  repo: string;
  live: string;
  note?: string;
  seo: { title: string; description: string };
  study: { heading: string; body: string[] }[];
  facts: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    slug: "strider",
    name: "Strider",
    kind: "Window manager for Windows 10 and 11",
    hook: "Your windows sit on one endless strip. The screen scrolls to them.",
    summary:
      "An open-source window manager with a Rust layout engine, native Win32 positioning and a Tauri 2 and React 19 interface. The top of this page borrows its idea.",
    demo: "tiling",
    stack: ["Rust", "Win32 API", "Tauri 2", "React 19", "Vite", "Next.js", "Three.js"],
    links: [
      { label: "Website", href: "https://striderwm.vercel.app" },
      { label: "Source code", href: "https://github.com/manikantasriram/strider" },
      { label: "Engineering notes", href: "https://striderwm.vercel.app/engineering/" },
    ],
    repo: "https://github.com/manikantasriram/strider",
    live: "https://striderwm.vercel.app",
    seo: {
      title: "Strider: a Rust scrolling window manager for Windows",
      description:
        "How Strider tiles windows on an endless strip: a Rust layout engine kept apart from Win32, a Tauri 2 and React 19 interface, and signed update manifests.",
    },
    facts: [
      { label: "Status", value: "1.0.0, with a free RC1 installer" },
      { label: "License", value: "MIT" },
      { label: "Runs on", value: "Windows 10 and 11" },
      { label: "Built with", value: "Claude Code, end to end" },
    ],
    study: [
      {
        heading: "The problem",
        body: [
          "Most tiling window managers squeeze every window onto one screen, so each new window makes the others smaller. Strider puts windows in columns on a strip that is wider than the display, and scrolls the strip to whichever column has focus.",
          "It has to do that without modifying other people's apps, and without making them feel slow.",
        ],
      },
      {
        heading: "The decision",
        body: [
          "Geometry and side effects live apart. A Rust engine works out focus and window rectangles for each display. A separate layer makes the Win32 calls that move the real windows.",
          "The tray host is its own process, so shortcuts and tiling keep working after the Settings window closes. Settings and saved workspaces are a Tauri 2 and React 19 app.",
        ],
      },
      {
        heading: "How it was checked",
        body: [
          "Because the layout engine makes no Win32 calls, it can be tested on its own. 108 tests cover it.",
          "Version 1.0.0 passed local tiling tests on a single monitor and on two monitors with different DPI, including CapsLock + M to send the focused window to the other display.",
          "The updater checks at startup and every six hours. It verifies a signed manifest and the installer checksum before it applies anything.",
        ],
      },
      {
        heading: "Known limits",
        body: [
          "The standalone installer is not publisher-signed, so Windows can still show a warning. Its SHA-256 checksum is published so you can verify the download.",
        ],
      },
    ],
  },
  {
    slug: "hotel-booking-manager",
    name: "Hotel Rate & Booking Manager",
    kind: "Full-stack app for hotel teams",
    hook: "Two clerks, one last room. Only one of them gets it.",
    summary:
      "Admins manage hotels, rooms and nightly rates, and staff take bookings. React 19 and TanStack Query on a FastAPI and PostgreSQL REST API, with a row lock that stops double-booking.",
    demo: "race",
    stack: ["React 19", "TypeScript", "TanStack Query", "FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "Docker"],
    links: [
      { label: "Live demo", href: "https://hotel-booking-manager.vercel.app" },
      { label: "Source code", href: "https://github.com/manikantasriram/hotel-booking-manager" },
    ],
    repo: "https://github.com/manikantasriram/hotel-booking-manager",
    live: "https://hotel-booking-manager.vercel.app",
    note: "Demo login included.",
    seo: {
      title: "Hotel Booking Manager: stopping double-booking in PostgreSQL",
      description:
        "A React 19 and FastAPI hotel booking app. How SELECT FOR UPDATE row locks and a sweep-line availability check stop two clerks selling the same last room.",
    },
    facts: [
      { label: "Status", value: "Live on Vercel, Render and Neon" },
      { label: "Tests", value: "37 automated: 27 Pytest, 10 Vitest" },
      { label: "Roles", value: "Admin and staff" },
      { label: "Auth", value: "JWT, role checks, Argon2id" },
    ],
    study: [
      {
        heading: "The problem",
        body: [
          "Two staff members open the same hotel, see one room left and press Book at the same moment. If both requests read availability before either one writes, both succeed and the hotel has sold a room it doesn't have.",
        ],
      },
      {
        heading: "The decision",
        body: [
          "POST /api/bookings opens its transaction with SELECT … FOR UPDATE on the room type. The second request waits for the first to commit, reads the new state, and gets a 409 sold out.",
          "Availability is the busiest night of the stay, not a count of overlapping bookings. A sweep over check-in and check-out events finds it in O(k log k), so back-to-back stays don't block each other.",
          "In the interface, cancelling a booking updates the table at once and rolls back if the server refuses.",
        ],
      },
      {
        heading: "How it was checked",
        body: [
          "A race test fires 10 requests at the last room. The rest of the suite covers availability, sold-out and back-to-back stays, roles and validation.",
        ],
      },
    ],
  },
  {
    slug: "nexusflow",
    name: "NexusFlow",
    kind: "Multi-tenant SaaS for projects, tasks and documents",
    hook: "Steal a session token, use it once, and lock everyone out.",
    summary:
      "Organizations share one database without seeing each other. React, TanStack Query and Zustand on FastAPI, PostgreSQL and Redis, with refresh tokens that rotate and notice when they are replayed.",
    demo: "tokens",
    stack: ["React 19", "TypeScript", "TanStack Query", "Zustand", "FastAPI", "PostgreSQL", "Redis"],
    links: [
      { label: "Live demo", href: "https://nexusflow-manikanta.vercel.app" },
      { label: "Source code", href: "https://github.com/manikantasriram/nexusflow" },
    ],
    repo: "https://github.com/manikantasriram/nexusflow",
    live: "https://nexusflow-manikanta.vercel.app",
    note: "Demo login included.",
    seo: {
      title: "NexusFlow: tenant isolation and token rotation in FastAPI",
      description:
        "A multi-tenant SaaS in React and FastAPI. How NexusFlow scopes every query to one organization, rotates refresh tokens and detects a stolen one. 89 tests in CI.",
    },
    facts: [
      { label: "Status", value: "Live, in active development" },
      { label: "Tests", value: "89 in CI: 49 API, 40 web" },
      { label: "Roles", value: "Owner, admin and member" },
      { label: "CI", value: "GitHub Actions, real PostgreSQL and Redis" },
    ],
    study: [
      {
        heading: "The problem",
        body: [
          "In a multi-tenant product, one forgotten filter shows a customer someone else's data. And a refresh token that never changes is a key that works for whoever copies it.",
        ],
      },
      {
        heading: "The decision",
        body: [
          "Every query is scoped to the organization in the URL. Someone outside that organization gets a 404 on every read and write, so the API doesn't even confirm that a record exists.",
          "Refresh tokens rotate on each use. A token seen again after a 10-second grace window revokes its whole family, which signs out the thief and the owner together. The grace window keeps a flaky connection from looking like an attack.",
          "Board cards use fractional positions, so moving one writes a single row and the optimistic order matches the server.",
        ],
      },
      {
        heading: "How it was built",
        body: [
          "The backend is layered: routers, services, repositories. PostgreSQL uses composite indexes and keyset pagination, and Redis handles caching and rate limiting. On the web side, Kanban state is a typed reducer and TanStack Query rolls back failed optimistic updates.",
        ],
      },
      {
        heading: "How it was checked",
        body: [
          "89 automated tests run in CI against real PostgreSQL and Redis, including tenant-isolation tests.",
        ],
      },
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
