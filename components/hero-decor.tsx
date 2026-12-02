import { ReactAtom } from "@/components/hero-backdrop";

/** Laptop-sticker chips; the number is the slot CSS positions per breakpoint. */
const stickers = [
  { s: 1, label: "</>" },
  { s: 2, label: "useState()" },
  { s: 3, atom: true },
  { s: 4, label: "JSX" },
  { s: 5, label: "hooks" },
  { s: 6, label: "props" },
  { s: 7, label: "<Suspense />" },
];

/** React sticker chips scattered in the hero's empty space. Hidden from assistive tech; static markup, CSS-only motion. */
export function HeroDecor() {
  return (
    <div className="hero-decor" aria-hidden="true">
      {stickers.map((st) => (
        <span key={st.s} className={`stk stk-${st.s}${st.atom ? " stk-atom" : ""}`}>
          {st.atom ? <ReactAtom /> : st.label}
        </span>
      ))}
    </div>
  );
}
