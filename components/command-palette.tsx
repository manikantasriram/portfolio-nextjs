"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { copyEmail, findCommands, type Command } from "@/lib/commands";
import { site } from "@/lib/site";
import { getTool, setTool } from "@/lib/workbench";

/** A native modal dialog holding a combobox: type to filter, arrows to move, Enter to run. */
export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");
  const found = findCommands(query);

  useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);

  const select = (index: number) => {
    setActive(index);
    document.getElementById(`cmd-${index}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  const run = async (command: Command | undefined) => {
    if (!command) return;
    if (command.id === "email") {
      setNotice((await copyEmail()) ? "Email address copied" : site.email);
      return;
    }
    // close first, so focus goes back to the page before the command moves it
    dialog.current?.close();
    setTool(null);
    command.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = found.length - 1;
    if (e.key === "ArrowDown") select(active >= last ? 0 : active + 1);
    else if (e.key === "ArrowUp") select(active <= 0 ? Math.max(last, 0) : active - 1);
    else if (e.key === "Enter" && !e.nativeEvent.isComposing) void run(found[active]);
    else return;
    e.preventDefault();
  };

  const groups = [...new Set(found.map((c) => c.group))];

  return (
    <dialog
      ref={dialog}
      className="pal"
      aria-label="Command palette"
      onClose={() => {
        if (getTool() === "palette") setTool(null);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="pal-in">
        <div className="pal-bar">
          <Search size={18} strokeWidth={1.8} aria-hidden="true" />
          <input
            type="text"
            role="combobox"
            aria-label="Search commands"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-autocomplete="list"
            aria-activedescendant={found[active] ? `cmd-${active}` : undefined}
            placeholder="Go to a section, open a project, do something"
            autoFocus
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setNotice("");
            }}
            onKeyDown={onKeyDown}
          />
          <button type="button" className="pal-esc" onClick={() => dialog.current?.close()}>
            esc<span className="sr-only">, close the command palette</span>
          </button>
        </div>
        <div id="cmd-list" className="pal-list" role="listbox" aria-label="Commands">
          {groups.map((group) => (
            <div key={group} role="group" aria-label={group}>
              <p aria-hidden="true">{group}</p>
              {found.map((c, i) =>
                c.group !== group ? null : (
                  <div
                    key={c.id}
                    id={`cmd-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className="pal-item"
                    onPointerMove={() => setActive(i)}
                    onClick={() => void run(c)}
                  >
                    <span>{c.label}</span>
                    {c.external && <ArrowUpRight size={14} aria-hidden="true" />}
                    {c.external && <span className="sr-only">(opens in a new tab)</span>}
                    <small>{c.hint}</small>
                  </div>
                ),
              )}
            </div>
          ))}
        </div>
        <p className="pal-foot" role="status">
          {notice || (found.length ? `${found.length} commands` : `Nothing matches "${query}"`)}
        </p>
      </div>
    </dialog>
  );
}
