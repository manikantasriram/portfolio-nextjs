import { ArrowDown, ArrowDownRight, Download } from "lucide-react";
import { HeroBackdrop, ReactAtom } from "@/components/hero-backdrop";
import { GlassLink } from "@/components/glass";
import { HeroDecor } from "@/components/hero-decor";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";

/** One token of the Developer.tsx listing: [text, syntax class]. */
type Token = [text: string, cls?: string];

const developerTsx: Token[][] = [
  [["// shipped: Strider · NexusFlow · Hotel Manager", "cc"]],
  [["export const ", "k"], ["Developer", "p"], [" = () => ("]],
  [["  "], ["<", "tg"], ["Engineer", "re"], [" "], ["openToWork", "p"]],
  [["    "], ["name", "p"], ["="], ['"Manikanta Sriram"', "s"]],
  [["    "], ["role", "p"], ["="], ['"React + Full Stack Python"', "s"]],
  [["    "], ["frontend", "p"], ["={["], ['"React"', "s"], [", "], ['"TypeScript"', "s"], ["]}"]],
  [["    "], ["backend", "p"], ["={["], ['"Python"', "s"], [", "], ['"FastAPI"', "s"], ["]}"]],
  [["    "], ["location", "p"], ["="], ['"Hyderabad, India"', "s"]],
  [["  "], ["/>", "tg"], [");"]],
];

/** Letters carry their index so CSS can stagger them (`--i`). */
const Letters = ({ text, from }: { text: string; from: number }) =>
  text.split("").map((ch, i) => (
    <b key={i} style={{ "--i": from + i } as React.CSSProperties}>
      {ch}
    </b>
  ));

/** Server-rendered with a CSS-only entrance so the name paints without waiting for JS. */
export function Hero() {
  const [first, marked, last] = hero.tagline;

  return (
    <header className="hero">
      <HeroBackdrop />
      <div className="wrap">
        <HeroDecor />
        <div className="hero-top">
          <p className="hero-kicker" aria-hidden="true"><span className="hero-kicker-dot" /> PORTFOLIO / 2026 <span className="hero-kicker-rule" /></p>
          <h1 className="name" aria-label={site.name}>
            <span>
              <Letters text={site.firstName} from={0} />
            </span>{" "}
            <span>
              <Letters text={site.lastName} from={site.firstName.length} />
            </span>
          </h1>
        </div>

        <div className="hgrid">
          <div>
            <p className="lead">
              <span>
                {first} <span className="mark">{marked}</span> {last}
              </span>
            </p>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)]" aria-label="Available to join immediately for frontend and full-stack developer roles">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--ok)]" aria-hidden="true" />
              Available to join immediately · Open to opportunities
            </p>
            <div className="cta">
              {/* plain buttons in the first paint; drawn as liquid glass once the page is idle (glass.tsx) */}
              <GlassLink className="btn main" material="tinted" href={site.resume} download={site.resumeFile} data-magnetic="">
                Download resume <Download className="i-down" strokeWidth={2} aria-hidden="true" />
              </GlassLink>
              <GlassLink className="btn" href="#projects" data-magnetic="">
                View projects <ArrowDown className="i-down" strokeWidth={2} aria-hidden="true" />
              </GlassLink>
              <GlassLink className="btn" href="#contact" data-magnetic="">
                Get in touch <ArrowDownRight className="i-out" strokeWidth={2} aria-hidden="true" />
              </GlassLink>
            </div>
          </div>

          <div className="editor">
            <div className="editor-accent" aria-hidden="true" />
            <div className="bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="tab on">
                <ReactAtom className="tab-atom" />
                Developer.tsx
              </span>
            </div>
            <pre className="code" aria-hidden="true">
              {developerTsx.map((tokens, i) => (
                <span key={i} className="l" style={{ "--i": i } as React.CSSProperties}>
                  {tokens.map(([text, cls], j) =>
                    cls ? (
                      <b key={j} className={cls}>
                        {text}
                      </b>
                    ) : (
                      text
                    ),
                  )}
                  {i === developerTsx.length - 1 && <b className="caret" />}
                </span>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </header>
  );
}
