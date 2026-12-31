import { expect, it } from "vitest";
import { runRace } from "@/lib/booking-race";

it("sells the last room twice without a lock", () => {
  const race = runRace({ lock: false });
  expect(race.statuses).toEqual([201, 201]);
  expect(race.booked).toBeGreaterThan(race.rooms);
});

it("sells it once with a row lock", () => {
  const race = runRace({ lock: true });
  expect(race.statuses).toEqual([201, 409]);
  expect(race.booked).toBe(1);
  expect(race.steps.some((s) => s.client === 1 && s.kind === "wait")).toBe(true);
});

it.each([
  [10, 1],
  [10, 3],
])("holds with %i clients and %i rooms", (clients, rooms) => {
  const race = runRace({ lock: true, clients, rooms });
  expect(race.statuses.filter((s) => s === 201)).toHaveLength(rooms);
  expect(race.booked).toBe(rooms);
});
