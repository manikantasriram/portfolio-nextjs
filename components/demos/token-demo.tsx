"use client";

import { useState } from "react";
import { type Family, newFamily, present } from "@/lib/token-family";
import styles from "./demos.module.css";

/** Keeps the chain to a size that fits. */
const MAX = 5;

const start = (): Family => present(newFamily(), 1);

export function TokenDemo() {
  const [family, setFamily] = useState(start);
  const active = family.tokens.find((t) => t.status === "active");
  const spent = family.tokens.findLast((t) => t.status === "used");

  return (
    <figure className={styles.demo}>
      <p className={styles.head}>One session&apos;s refresh tokens</p>
      <ol className={styles.chain}>
        {family.tokens.map((token) => (
          <li key={token.id} className={styles.token} data-status={token.status}>
            <b>R{token.id}</b>
            <small>{token.status}</small>
          </li>
        ))}
      </ol>
      <p className={styles.verdict} role="status" data-tone={family.last?.status === 200 ? "good" : "bad"}>
        {family.last && `${family.last.status}. ${family.last.message}`}
      </p>
      <div className={styles.controls}>
        {family.revoked ? (
          <button type="button" className="btn btn-solid" onClick={() => setFamily(start())}>
            Sign in again
          </button>
        ) : (
          <>
            <button
              type="button"
              className="btn"
              disabled={!active || family.tokens.length >= MAX}
              onClick={() => active && setFamily(present(family, active.id, 60))}
            >
              Refresh
            </button>
            <button type="button" className="btn" disabled={!spent} onClick={() => spent && setFamily(present(family, spent.id, 2))}>
              Retry in 2 s
            </button>
            <button type="button" className="btn btn-solid" disabled={!spent} onClick={() => spent && setFamily(present(family, spent.id, 60))}>
              Replay a stolen token
            </button>
          </>
        )}
      </div>
      <figcaption className={styles.caption}>
        A model of the rule, on a simulated clock. NexusFlow applies it in FastAPI and PostgreSQL.
      </figcaption>
    </figure>
  );
}
