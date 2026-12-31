/** Refresh-token rotation with reuse detection, as a pure state machine over a simulated clock. */

export const GRACE_SECONDS = 10;

export interface Token {
  id: number;
  status: "active" | "used" | "revoked";
  usedAt?: number;
}

export interface Family {
  now: number;
  tokens: Token[];
  revoked: boolean;
  last: { status: 200 | 401; message: string } | null;
}

export const newFamily = (): Family => ({
  now: 0,
  tokens: [{ id: 1, status: "active" }],
  revoked: false,
  last: null,
});

/** Presents a token to POST /refresh after `wait` seconds. */
export function present(family: Family, id: number, wait = 0): Family {
  const now = family.now + wait;
  const token = family.tokens.find((t) => t.id === id);

  if (!token || family.revoked) {
    return { ...family, now, last: { status: 401, message: "Family is revoked. Sign in again." } };
  }
  if (token.status === "active") {
    const next: Token = { id: family.tokens.length + 1, status: "active" };
    return {
      ...family,
      now,
      tokens: [...family.tokens.map((t) => (t.id === id ? { ...t, status: "used" as const, usedAt: now } : t)), next],
      last: { status: 200, message: `R${id} is spent. R${next.id} takes over.` },
    };
  }
  const age = now - (token.usedAt ?? 0);
  if (age <= GRACE_SECONDS) {
    return { ...family, now, last: { status: 200, message: `R${id} again after ${age} s. Inside the grace window, so it's a retry.` } };
  }
  return {
    now,
    revoked: true,
    tokens: family.tokens.map((t) => ({ ...t, status: "revoked" as const })),
    last: { status: 401, message: `R${id} again after ${age} s. That's a replay, so every token is revoked.` },
  };
}
