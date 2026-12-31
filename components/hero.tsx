import { ArrowDown, ArrowDownRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroEditor } from "@/components/hero-editor";
import { HeroDecor } from "@/components/hero-decor";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";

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
          <div className="hero-intro">
            <p className="lead">
              <span>
                {first} <span className="mark">{marked}</span> {last}
              </span>
            </p>
            <div className="hero-availability" role="group" aria-label="Open to Work · Frontend and Python Full-Stack · Immediate Joiner">
              <span className="hero-availability-dot" aria-hidden="true" />
              <span className="hero-availability-full" aria-hidden="true">Open to Work · Frontend & Python Full-Stack · Immediate Joiner</span>
              <span className="hero-availability-compact" aria-hidden="true">Frontend / Python Full-Stack · Immediate Joiner</span>
            </div>
            <div className="cta">
              <a className="btn main" href={site.resume} download={site.resumeFile} data-magnetic="">
                Download resume <Download className="i-down" strokeWidth={2} aria-hidden="true" />
              </a>
              <a className="btn" href="#projects" data-magnetic="">
                View projects <ArrowDown className="i-down" strokeWidth={2} aria-hidden="true" />
              </a>
              <a className="btn" href="#contact" data-magnetic="">
                Get in touch <ArrowDownRight className="i-out" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                className="btn icon"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer me"
                data-magnetic=""
                data-tip="GitHub"
              >
                <GitHubIcon />
                <span className="sr-only">Manikanta Sriram on GitHub (opens in a new tab)</span>
              </a>
              <a
                className="btn icon"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                data-magnetic=""
                data-tip="LinkedIn"
              >
                <LinkedInIcon />
                <span className="sr-only">Manikanta Sriram on LinkedIn (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <HeroEditor />
        </div>

        <dl className="proof">
          {hero.proof.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd>{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
