import { expect, it } from "vitest";
import { GRACE_SECONDS, newFamily, present } from "@/lib/token-family";

it("rotates on every use", () => {
  const family = present(newFamily(), 1);
  expect(family.tokens.map((t) => t.status)).toEqual(["used", "active"]);
});

it("treats a repeat inside the grace window as a retry", () => {
  const family = present(present(newFamily(), 1), 1, GRACE_SECONDS);
  expect(family.last?.status).toBe(200);
  expect(family.revoked).toBe(false);
});

it("revokes the whole family on a late replay", () => {
  const family = present(present(newFamily(), 1), 1, GRACE_SECONDS + 1);
  expect(family.last?.status).toBe(401);
  expect(family.tokens.every((t) => t.status === "revoked")).toBe(true);
  expect(present(family, 2).last?.status).toBe(401);
});
