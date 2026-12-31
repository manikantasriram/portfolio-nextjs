"use client";

import { Icon } from "./icons";

/** The current theme lives on <html>, so there is no state to hydrate. */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark" className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-sunk">
      <Icon name="theme" />
    </button>
  );
}
