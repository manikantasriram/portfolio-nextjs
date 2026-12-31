import type { Project } from "@/lib/content";

/**
 * A small working picture of each project's hardest problem, in the same always-dark frame as
 * Strider's strip. The resting state is the finished one; motion.tsx sets data-run on screen and the
 * CSS plays the story up to that state.
 */
export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  return (
    <figure className="pviz" data-tilt="" data-kind={kind} data-loop="">
      {kind === "board" ? <Board /> : <Race />}
      <figcaption>
        {kind === "board"
          ? "// one move writes one row, and rolls back if refused"
          : "// two requests, one room, one booking"}
      </figcaption>
    </figure>
  );
}

const columns = [
  { name: "To do", cards: ["Invite members", "Upload contract", "Audit log"] },
  { name: "Doing", cards: ["Tenant isolation", "Redis limits"] },
  { name: "Done", cards: ["Token rotation", "Member roles"] },
];

function Board() {
  return (
    <div className="vz-board" aria-hidden="true">
      {columns.map((column, c) => (
        <div key={column.name} className="vz-col">
          <p>{column.name}</p>
          {column.cards.map((card) => <span key={card} className="vz-card">{card}</span>)}
          {c === 2 && <span className="vz-card vz-move">Board reducer</span>}
        </div>
      ))}
      <p className="vz-toast"><b>PATCH</b> /tasks/42 <i>200 OK</i></p>
    </div>
  );
}

/** Rooms sold per night, out of four. The busiest night decides what is left. */
const nights = [
  { day: "M", sold: 1 }, { day: "T", sold: 2 }, { day: "W", sold: 1 }, { day: "T", sold: 2 },
  { day: "F", sold: 3, full: true }, { day: "S", sold: 2 }, { day: "S", sold: 1 },
].map((night, i) => ({ ...night, day: `${night.day}${i + 1}`, full: Boolean(night.full) }));

function Race() {
  return (
    <div className="vz-race" aria-hidden="true">
      <p className="vz-room"><b>Deluxe King</b><span>1 room left</span></p>
      <div className="vz-nights">
        {nights.map((n) => (
          <p key={n.day} data-full={n.full}><i style={{ height: `${n.sold * 25}%` }} /><span>{n.day}</span></p>
        ))}
      </div>
      {(["A", "B"] as const).map((desk) => (
        <div key={desk} className="vz-req" data-desk={desk}>
          <p><b>Desk {desk}</b> POST /api/bookings</p>
          <span className="vz-bar"><i /></span>
          <p className="vz-out">{desk === "A" ? "201 Created" : "409 Sold out"}</p>
        </div>
      ))}
      <p className="vz-lock"><b>SELECT … FOR UPDATE</b> B waits for A to commit</p>
    </div>
  );
}
