/**
 * A tiny model of concurrent bookings against one row. Each client is a generator that yields after
 * every statement, and the scheduler interleaves them, so the race and the lock are real.
 */

export type StepKind = "ok" | "wait" | "win" | "fail";

export interface Step {
  client: number;
  sql: string;
  note?: string;
  kind: StepKind;
}

export interface RaceResult {
  steps: Step[];
  statuses: number[];
  rooms: number;
  booked: number;
}

interface Row {
  rooms: number;
  booked: number;
  lockedBy: number | null;
}

type Client = Generator<Step, number>;

function* book(client: number, row: Row, lock: boolean): Client {
  const step = (sql: string, kind: StepKind = "ok", note?: string): Step => ({ client, sql, kind, note });

  yield step("BEGIN");

  const select = lock ? "SELECT … FOR UPDATE" : "SELECT …";
  if (lock && row.lockedBy !== null) {
    yield step(select, "wait", "row is locked, waiting");
    while (row.lockedBy !== null) yield step("", "wait");
  }
  if (lock) row.lockedBy = client;
  const free = row.rooms - row.booked;
  yield step(select, "ok", `${free} ${free === 1 ? "room" : "rooms"} left`);

  if (free < 1) {
    if (lock) row.lockedBy = null;
    yield step("ROLLBACK", "fail", "409 sold out");
    return 409;
  }

  yield step("INSERT booking");
  row.booked += 1;
  if (lock) row.lockedBy = null;
  yield step("COMMIT", "win", "201 booked");
  return 201;
}

export function runRace({ lock, clients = 2, rooms = 1 }: { lock: boolean; clients?: number; rooms?: number }): RaceResult {
  const row: Row = { rooms, booked: 0, lockedBy: null };
  const running = Array.from({ length: clients }, (_, i) => book(i, row, lock));
  const statuses = new Array<number>(clients).fill(0);
  const steps: Step[] = [];

  while (statuses.includes(0)) {
    running.forEach((client, i) => {
      if (statuses[i]) return;
      const { value, done } = client.next();
      if (done) statuses[i] = value;
      else if (value.sql) steps.push(value);
    });
  }
  return { steps, statuses, rooms, booked: row.booked };
}
