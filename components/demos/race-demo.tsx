"use client";

import { useEffect, useState } from "react";
import { runRace } from "@/lib/booking-race";
import styles from "./demos.module.css";

const CLERKS = ["Clerk A", "Clerk B"];

export function RaceDemo() {
  const [lock, setLock] = useState(true);
  const race = runRace({ lock });
  const total = race.steps.length;
  /** Steps revealed so far. The first run is already finished, so there is a result without JavaScript. */
  const [shown, setShown] = useState(total);
  const running = shown > 0 && shown < total;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setShown((n) => n + 1), 480);
    return () => clearTimeout(timer);
  }, [running, shown]);

  function start() {
    setShown(matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 1);
  }

  const done = shown === total;
  const oversold = race.booked > race.rooms;

  return (
    <figure className={styles.demo}>
      <p className={styles.head}>One room left tonight</p>
      <div className={styles.lanes}>
        {CLERKS.map((clerk, client) => (
          <div key={clerk} className={styles.lane}>
            <p className={styles.clerk}>{clerk}</p>
            <ol className={styles.log}>
              {race.steps.map((step, i) =>
                step.client === client && i < shown ? (
                  <li key={i} className={styles.entry} data-kind={step.kind}>
                    {step.sql}
                    {step.note && <small>{step.note}</small>}
                  </li>
                ) : null,
              )}
            </ol>
          </div>
        ))}
      </div>
      <p className={styles.verdict} role="status" data-tone={done ? (oversold ? "bad" : "good") : undefined}>
        {shown === 0 && "Lock changed. Book again to see what happens."}
        {running && "Booking…"}
        {done && (oversold ? "1 room, 2 bookings. Someone is sleeping in the lobby." : "1 room, 1 booking. The second clerk is told it's sold out.")}
      </p>
      <div className={styles.controls}>
        <button type="button" className="btn btn-solid" onClick={start} disabled={running}>
          Book from both desks
        </button>
        <label className={styles.switch}>
          <input
            type="checkbox"
            role="switch"
            checked={lock}
            onChange={(e) => {
              setLock(e.target.checked);
              setShown(0);
            }}
          />
          Row lock
        </label>
      </div>
      <figcaption className={styles.caption}>
        Turn the lock off and run it again. This is a model of the transaction running in your browser. The app does it in PostgreSQL.
      </figcaption>
    </figure>
  );
}
