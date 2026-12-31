"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { shortCommit } from "@/lib/build";
import { complete, execute, type Line } from "@/lib/shell";
import { setTool } from "@/lib/workbench";

type Entry = { id: number; input?: string; lines: Line[] };

const START: Entry[] = [
  {
    id: 0,
    lines: [{ text: `manikanta.sh${shortCommit ? ` (${shortCommit})` : ""}: this shell reads the real page. Type help.`, cls: "c" }],
  },
];

/** Commands a visitor can tap instead of type. */
const CHIPS = ["help", "whoami", "ls", "git log --oneline", "cat skills.json", "sudo hire manikanta"];

/** A panel with a small shell over the site's own content. It never blocks the page behind it. */
export default function Terminal() {
  const [entries, setEntries] = useState(START);
  const [value, setValue] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const cursor = useRef(0);
  const nextId = useRef(1);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const panel = input.current?.closest(".term");
    // no on-screen keyboard until a phone visitor taps the prompt
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
    return () => {
      const lost = document.activeElement === document.body || panel?.contains(document.activeElement);
      if (lost && opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [entries]);

  const run = async (command: string) => {
    setValue("");
    if (command.trim()) {
      const history = [...past, command];
      setPast(history);
      cursor.current = history.length;
    }
    const lines = await execute(command);
    if (!lines) setEntries([]);
    else {
      const id = nextId.current++;
      setEntries((all) => [...all.slice(-40), { id, input: command, lines }]);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      cursor.current = Math.min(past.length, Math.max(0, cursor.current + (e.key === "ArrowUp" ? -1 : 1)));
      setValue(past[cursor.current] ?? "");
    } else if (e.key === "Tab" && !e.shiftKey) {
      // Tab only stays here while there is something to complete, so the keyboard is never trapped.
      const done = complete(value);
      if (done === value) return;
      e.preventDefault();
      setValue(done);
    }
  };

  return (
    <section
      className="term"
      aria-label="Terminal"
      onKeyDown={(e) => {
        if (e.key === "Escape") setTool(null);
      }}
    >
      <div className="term-bar">
        <h2>Terminal</h2>
        <span aria-hidden="true">~/portfolio</span>
        <button type="button" aria-label="Close terminal" onClick={() => setTool(null)}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div ref={log} className="term-log" role="log" aria-label="Terminal output" tabIndex={0}>
        {entries.map((entry) => (
          <div key={entry.id}>
            {entry.input !== undefined && (
              <p>
                <b aria-hidden="true">$</b> {entry.input}
              </p>
            )}
            {entry.lines.map((l, i) => (
              <p key={i} data-c={l.cls}>
                {l.href ? (
                  <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {l.text}
                    {l.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                ) : (
                  l.text
                )}
              </p>
            ))}
          </div>
        ))}
      </div>
      <form
        className="term-in"
        onSubmit={(e) => {
          e.preventDefault();
          void run(value);
        }}
      >
        <label htmlFor="term-input" aria-hidden="true">$</label>
        <input
          ref={input}
          id="term-input"
          aria-label="Command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
        />
      </form>
      <div className="term-chips" role="group" aria-label="Example commands">
        {CHIPS.map((chip) => (
          <button key={chip} type="button" onClick={() => void run(chip)}>
            {chip}
          </button>
        ))}
      </div>
    </section>
  );
}
