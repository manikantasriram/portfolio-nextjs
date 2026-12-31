/** The two project case studies. Every fact comes from the project's own code, tests or README. */

export interface FlowNode {
  title: string;
  detail: string;
}

interface Step {
  title: string;
  text: string;
  /** Lines of the listing this step is about, from 1. */
  lines: [from: number, to: number];
}

export interface Walk {
  title: string;
  intro: string;
  file: string;
  url: string;
  lang: "py" | "ts";
  code: string;
  steps: Step[];
}

interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  slug: string;
  /** Name used by the terminal: open <short>. */
  short: string;
  name: string;
  file: string;
  title: string;
  description: string;
  headline: string;
  lead: string;
  facts: { label: string; value: string }[];
  links: { demo: string; code: string };
  /** Public demo sign-in, printed in the project's README. */
  login: { email: string; password: string };
  stack: string[];
  problem: string[];
  flow: { nodes: FlowNode[]; edges: string[]; note: string };
  walks: Walk[];
  decisions: { choice: string; why: string; cost: string }[];
  proof: { value: string; text: string }[];
  limits: string[];
  shots: Shot[];
}

const nexus = "https://github.com/manikantasriram/nexusflow";
const hotel = "https://github.com/manikantasriram/hotel-booking-manager";

export const caseStudies: CaseStudy[] = [
  {
    slug: "nexusflow",
    short: "nexusflow",
    name: "NexusFlow",
    file: "nexusflow.md",
    title: "NexusFlow case study: multi-tenant SaaS with React and FastAPI | Manikanta Sriram",
    description:
      "How NexusFlow keeps tenants apart, detects stolen refresh tokens and moves Kanban cards instantly. React, TypeScript, FastAPI, PostgreSQL and Redis.",
    headline: "One app, many companies, and no way to see each other",
    lead: "NexusFlow is a project and document workspace for teams. Each organization has its own people, boards and files, and the hard part is making sure it stays that way.",
    facts: [
      { label: "type", value: "Multi-tenant SaaS" },
      { label: "frontend", value: "React 19, strict TypeScript" },
      { label: "backend", value: "FastAPI, PostgreSQL, Redis" },
      { label: "tests", value: "89, on every push" },
    ],
    links: { demo: "https://nexusflow-manikanta.vercel.app", code: nexus },
    login: { email: "owner@demo.nexusflow.dev", password: "demo-pass-123" },
    stack: ["React", "TypeScript", "TanStack Query", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    problem: [
      "Shared software has a quiet failure: one missing filter, and a customer reads another customer's data. Nothing crashes and nobody notices.",
      "So the tenant check could not be something each endpoint remembers to do. It had to be the only way in. The same thinking runs through the session handling and the board, where the easy version works until two things happen at once.",
    ],
    flow: {
      nodes: [
        { title: "React app", detail: "TanStack Query cache, Zustand UI state" },
        { title: "Same-origin proxy", detail: "Vercel rewrite of /api" },
        { title: "FastAPI", detail: "routers, then services" },
        { title: "PostgreSQL + Redis", detail: "data, stats cache, rate limits" },
      ],
      edges: ["/api", "HTTPS", "org_id"],
      note: "The browser only ever talks to its own origin, so the refresh cookie works with SameSite=Lax and no cross-site cookie rules.",
    },
    walks: [
      {
        title: "The tenant check is the front door",
        intro: "An endpoint asks for a tenant, not for an organization id. FastAPI resolves it before the endpoint runs.",
        file: "api/app/deps.py",
        url: `${nexus}/blob/main/api/app/deps.py`,
        lang: "py",
        code: `def get_tenant(org_id: ..., user: CurrentUser, db: DB) -> Tenant:
    role = db.scalar(
        select(Membership.role).where(
            Membership.organization_id == org_id,
            Membership.user_id == user.id,
        )
    )
    if role is None:
        raise not_found("Organization")
    return Tenant(org_id=org_id, user=user, role=role)

OrgMember = Annotated[Tenant, Depends(get_tenant)]
OrgAdmin = Annotated[Tenant, Depends(require_role(Role.ADMIN))]`,
        steps: [
          { title: "Ask the membership table", text: "The organization in the URL is only a claim. The query proves this user belongs to it, and picks up their role on the way.", lines: [2, 7] },
          { title: "Say 404, not 403", text: "A 403 would confirm that the organization exists. An outsider gets the same answer for a real id and an invented one.", lines: [8, 9] },
          { title: "Make it a type", text: "An endpoint declares tenant: OrgMember or OrgAdmin. The role check is part of the signature, where a reviewer can see it.", lines: [12, 13] },
        ],
      },
      {
        title: "A refresh token that notices theft",
        intro: "Every refresh swaps the token for a new one. If an old one comes back, somebody has a copy.",
        file: "api/app/services/auth.py",
        url: `${nexus}/blob/main/api/app/services/auth.py`,
        lang: "py",
        code: `REUSE_GRACE_SECONDS = 10

if token.revoked_at is not None:
    age = now - token.revoked_at
    if age.total_seconds() > REUSE_GRACE_SECONDS:
        # an old token came back: assume it was stolen
        _revoke_family(db, token.family_id)
    raise expired

token.revoked_at = now
return user, issue_refresh_token(db, user.id, token.family_id)`,
        steps: [
          { title: "Rotate on every use", text: "The used token is revoked and the next one joins the same family, so a whole login can be traced and ended together.", lines: [10, 11] },
          { title: "Treat reuse as theft", text: "A revoked token that returns ends every session in its family, for the thief and for the owner, who simply signs in again.", lines: [5, 7] },
          { title: "Forgive a race", text: "Two tabs can refresh at the same moment. Inside ten seconds that is refused without ending the family, and the tab retries with the new cookie.", lines: [1, 1] },
        ],
      },
      {
        title: "Move one card, write one row",
        intro: "Cards carry a fractional position, so a drop never renumbers the column behind it.",
        file: "web/src/features/board/boardReducer.ts",
        url: `${nexus}/blob/main/web/src/features/board/boardReducer.ts`,
        lang: "ts",
        code: `export function positionAt(column: readonly Task[], index: number) {
  const before = index > 0 ? column[index - 1]?.position : undefined
  const after = column[index]?.position
  if (before === undefined && after === undefined) return GAP
  if (before === undefined) return after! - GAP
  if (after === undefined) return before + GAP
  if (after - before < MIN_GAP) return null
  return (before + after) / 2
}`,
        steps: [
          { title: "Land between the neighbours", text: "The new position is halfway between the cards above and below. One row changes, however long the column is.", lines: [8, 8] },
          { title: "Know when to give up", text: "Halving cannot go on forever. When two cards get too close, null tells the caller to renumber that column once.", lines: [7, 7] },
          { title: "Same sum on both sides", text: "The server uses the same arithmetic, so the card the browser moves instantly is already where the API will say it is.", lines: [1, 3] },
        ],
      },
    ],
    decisions: [
      {
        choice: "Clear the cache on every write",
        why: "Dashboard numbers are cached for 60 seconds, but any change in the organization deletes them at once.",
        cost: "A busy organization recomputes more often. If Redis is down, the API computes directly instead of failing.",
      },
      {
        choice: "Read documents without a language model",
        why: "Keyword counts and sentence scores are fast, free and give the same answer every time, so they can be tested.",
        cost: "Summaries pick sentences rather than write them. One service file is where a model could plug in later.",
      },
      {
        choice: "One reducer for mouse and keyboard",
        why: "The same pure function updates the cache and draws the preview while a card is carried by keyboard.",
        cost: "Every new action has to be handled in one place, and the compiler refuses to build until it is.",
      },
    ],
    proof: [
      { value: "49", text: "API tests, run in CI against real PostgreSQL and Redis" },
      { value: "40", text: "web tests, including a card move that rolls back when the server refuses" },
      { value: "404", text: "for every read and write an outsider tries in another organization" },
    ],
    limits: [
      "People need an account before they can be added. There are no email invitations yet.",
      "A teammate's change shows on the next refetch, not live.",
      "Scanned PDFs need OCR, which it does not have.",
    ],
    shots: [
      { src: "nexusflow-board", alt: "NexusFlow Kanban board with a card picked up by keyboard in the In review column", caption: "The board, with a card being carried by keyboard" },
      { src: "nexusflow-dashboard", alt: "NexusFlow dashboard with open, overdue and due-soon counts and tasks by status", caption: "Counts per organization, cached in Redis" },
      { src: "nexusflow-documents", alt: "A meeting-notes document in NexusFlow with its summary, keywords and action items", caption: "Notes in, summary and tasks out" },
    ],
  },
  {
    slug: "hotel-booking-manager",
    short: "hotel",
    name: "Hotel Rate & Booking Manager",
    file: "hotel-booking-manager.md",
    title: "Hotel booking case study: no double-booking with PostgreSQL | Manikanta Sriram",
    description:
      "How a row lock stops two people from booking the last hotel room, with race tests with and without it. React, TypeScript, FastAPI and PostgreSQL.",
    headline: "Ten people want the last room. One of them gets it.",
    lead: "A booking system for a small hotel group: admins set rooms and nightly rates, staff take bookings. It has one job it must never get wrong.",
    facts: [
      { label: "type", value: "Booking operations" },
      { label: "frontend", value: "React 19, TanStack Table" },
      { label: "backend", value: "FastAPI, SQLAlchemy 2" },
      { label: "tests", value: "27 Pytest, 10 Vitest" },
    ],
    links: { demo: "https://hotel-booking-manager.vercel.app", code: hotel },
    login: { email: "staff@demo.dev", password: "staff-demo-2026" },
    stack: ["React", "TypeScript", "TanStack Query", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Docker"],
    problem: [
      "Checking for a free room and then saving the booking looks correct, and passes every test you run by hand. Two requests can still both see one room free, and both save.",
      "The guest finds out at the front desk. The rule therefore has to hold in the database, at the moment of booking, whatever the interface showed a second earlier.",
    ],
    flow: {
      nodes: [
        { title: "React app", detail: "static build on Vercel" },
        { title: "FastAPI", detail: "roles, prices, availability" },
        { title: "Room type row", detail: "SELECT … FOR UPDATE" },
        { title: "Booking", detail: "201 created, or 409 sold out" },
      ],
      edges: ["JWT", "lock", "commit"],
      note: "Everyone who wants the same room type queues at one row. Other room types are never held up.",
    },
    walks: [
      {
        title: "Queue at the row",
        intro: "The lock comes first, before anything is checked.",
        file: "backend/app/routers/bookings.py",
        url: `${hotel}/blob/main/backend/app/routers/bookings.py`,
        lang: "py",
        code: `room_type = db.scalar(
    select(RoomType)
    .where(RoomType.id == body.room_type_id)
    .with_for_update()
)
taken = booked_rooms(db, room_type.id, body.check_in, body.check_out)
if taken >= room_type.total_rooms:
    raise HTTPException(409, f"{room_type.name} is sold out for those dates")

booking = Booking(**body.model_dump(), total_price=price * nights, ...)
db.add(booking)
db.commit()`,
        steps: [
          { title: "Take the lock", text: "with_for_update() becomes SELECT … FOR UPDATE. A second request for the same room type waits on this line.", lines: [1, 5] },
          { title: "Count after waiting", text: "The count runs while holding the lock, so the second request sees the booking the first one just made.", lines: [6, 8] },
          { title: "Commit lets the next one in", text: "The price is fixed here too, so a later rate change never alters a booking that was already made.", lines: [10, 12] },
        ],
      },
      {
        title: "Count the busiest night",
        intro: "Two one-night stays overlap a long request but may only ever need one room between them.",
        file: "backend/app/services.py",
        url: `${hotel}/blob/main/backend/app/services.py`,
        lang: "py",
        code: `events: list[tuple[date, int]] = []
for start, end in stays:
    events.append((max(start, check_in), +1))
    events.append((min(end, check_out), -1))

# same date: check-outs (-1) come before check-ins (+1)
events.sort(key=lambda e: (e[0], e[1]))

busiest = in_use = 0
for _, change in events:
    in_use += change
    busiest = max(busiest, in_use)
return busiest`,
        steps: [
          { title: "Turn stays into events", text: "Each stay adds a room on its first night and gives it back on check-out day.", lines: [2, 4] },
          { title: "Leave before you arrive", text: "On a shared date the check-out sorts first, so back-to-back guests can use the same room.", lines: [6, 7] },
          { title: "Keep the peak", text: "The running total's highest point is the busiest night. The work grows with bookings, not with the length of the stay.", lines: [9, 13] },
        ],
      },
    ],
    decisions: [
      {
        choice: "Lock the room type, not the table",
        why: "Only requests for the same kind of room wait for each other. The rest of the hotel keeps booking.",
        cost: "Bookings for one very popular room type run one at a time.",
      },
      {
        choice: "Repeat the rules in the database",
        why: "Check constraints cover dates, price, capacity and room count, so a bug in the API cannot store nonsense.",
        cost: "A changed rule means a migration as well as a code change.",
      },
      {
        choice: "Answer failed sign-ins evenly",
        why: "A wrong email and a wrong password get the same message in about the same time, so accounts cannot be guessed at.",
        cost: "The failed-attempt counter lives in memory, which fits one API instance. More would need a shared store.",
      },
    ],
    proof: [
      { value: "50 / 50", text: "races of 10 requests for one room ended with exactly one booking, on PostgreSQL 16" },
      { value: "22 / 50", text: "of the same races oversold the room once the lock was taken out, by up to three bookings" },
      { value: "37", text: "automated tests for availability, prices, roles and sign-in limits" },
    ],
    limits: [
      "The automated suite runs on SQLite, which ignores FOR UPDATE, so the races above were run separately on PostgreSQL.",
      "The demo API sleeps when idle, so its first answer can take up to a minute.",
      "The sign-in limit is per server, not shared.",
    ],
    shots: [
      { src: "hotel-new-booking", alt: "New booking form with a room, rate and dates chosen and the price and rooms left in a summary", caption: "Price and rooms left, before you confirm" },
      { src: "hotel-dashboard", alt: "Hotel Manager dashboard with occupancy tonight, arrivals, upcoming bookings and revenue", caption: "Tonight, at a glance" },
      { src: "hotel-bookings", alt: "Hotel Manager bookings table with search, filters and sortable columns", caption: "Every booking, sortable and searchable" },
    ],
  },
];
