import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Fragment } from "react";
import { CodeWalk } from "@/components/code-walk";
import { SkillMark } from "@/components/skill-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { WindowTitle } from "@/components/window-title";
import type { CaseStudy as Study } from "@/lib/case-studies";
import { stackIcon } from "@/lib/content";
import { site } from "@/lib/site";

// Full page loads on purpose: the home page's first-paint script has to run again.
const home = (hash = "") => `/${hash}`;

export function CaseNav({ file }: { file: string }) {
  return (
    <nav className="nav" aria-label="Primary" data-stuck="true">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <a href={home()} className="logo" aria-label={`${site.name}, home`}>
          <i aria-hidden="true">&lt;</i>{site.name}<i aria-hidden="true"> /&gt;</i>
        </a>
        <div className="flex items-center gap-2">
          <a className="cs-back" href={home("#projects")}>
            <ArrowLeft size={16} aria-hidden="true" /> <span>All projects</span>
          </a>
          <WindowTitle file={file} />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

function Heading({ id, file, children }: { id: string; file: string; children: string }) {
  return (
    <header className="sh">
      <p className="hunk" aria-hidden="true">
        <span className="file">{file}</span>
        <i />
      </p>
      <h2 id={id}>{children}</h2>
    </header>
  );
}

/** How a request travels. Packets run along the edges; with reduced motion they rest. */
function Flow({ flow }: { flow: Study["flow"] }) {
  return (
    <figure className="flow">
      <div className="flow-row">
        {flow.nodes.map((node, i) => (
          <Fragment key={node.title}>
            {i > 0 && (
              <p className="flow-edge" style={{ "--i": i - 1 } as React.CSSProperties}>
                <span>{flow.edges[i - 1]}</span>
                <i aria-hidden="true" />
              </p>
            )}
            <div className="flow-node">
              <b>{node.title}</b>
              <span>{node.detail}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption>{flow.note}</figcaption>
    </figure>
  );
}

function Shot({ shot, eager = false }: { shot: Study["shots"][number]; eager?: boolean }) {
  const src = `/images/work/${shot.src}`;
  return (
    <figure className="shot">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, sizes are prepared by hand */}
      <img
        src={`${src}.webp`}
        srcSet={`${src}-720.webp 720w, ${src}.webp 1440w`}
        sizes={eager ? "(min-width: 1100px) 60vw, 92vw" : "(min-width: 861px) 44vw, 92vw"}
        width={1440}
        height={900}
        alt={shot.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}

export function CaseStudy({ study, next }: { study: Study; next: Study }) {
  const [cover, ...shots] = study.shots;
  return (
    <main id="top" tabIndex={-1} className="cs outline-none">
      <header className="cs-hero">
        <div className="wrap">
          <p className="hunk" aria-hidden="true">
            <b>~/work</b>
            <span className="file">{study.file}</span>
            <i />
          </p>
          <div className="cs-top">
            <div>
              <h1>
                <span style={{ viewTransitionName: `case-${study.slug}` }}>{study.name}</span>
                <strong>{study.headline}</strong>
              </h1>
              <p className="cs-lead">{study.lead}</p>
              <div className="cta">
                <a className="btn main" href={study.links.demo} target="_blank" rel="noopener noreferrer">
                  Open the live demo <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="i-out" strokeWidth={2} aria-hidden="true" />
                </a>
                <a className="btn" href={study.links.code} target="_blank" rel="noopener noreferrer">
                  Read the code <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="i-out" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <p className="cs-login">
                Demo login: <code>{study.login.email}</code> <code>{study.login.password}</code>
              </p>
            </div>
            <Shot shot={cover} eager />
          </div>
          <dl className="cs-facts">
            {study.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="cs-sec" aria-labelledby="problem">
        <div className="wrap">
          <Heading id="problem" file="problem.md">The problem</Heading>
          <div className="cs-problem">
            {study.problem.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-sec" aria-labelledby="architecture">
        <div className="wrap">
          <Heading id="architecture" file="architecture.svg">How a request travels</Heading>
          <Flow flow={study.flow} />
          <ul className="cs-stack" aria-label="Tech stack">
            {study.stack.map((name) => (
              <li key={name}>
                <SkillMark icon={stackIcon(name)} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cs-sec" aria-labelledby="hard-parts">
        <div className="wrap">
          <Heading id="hard-parts" file="git show">The hard parts, in code</Heading>
          {study.walks.map((walk) => (
            <CodeWalk key={walk.title} walk={walk} />
          ))}
        </div>
      </section>

      <section className="cs-sec" aria-labelledby="proof">
        <div className="wrap">
          <Heading id="proof" file="tests.log">What proves it</Heading>
          <dl className="cs-proof">
            {study.proof.map((p) => (
              <div key={p.value + p.text}>
                <dt>{p.text}</dt>
                <dd>{p.value}</dd>
              </div>
            ))}
          </dl>
          <div className="cs-shots">
            {shots.map((shot) => (
              <Shot key={shot.src} shot={shot} />
            ))}
          </div>
        </div>
      </section>

      <section className="cs-sec" aria-labelledby="decisions">
        <div className="wrap">
          <Heading id="decisions" file="decisions.md">Decisions and what they cost</Heading>
          <div className="cs-decisions">
            {study.decisions.map((d) => (
              <article key={d.choice}>
                <h3>{d.choice}</h3>
                <p><b className="add" aria-hidden="true">+</b><span className="sr-only">Gain: </span>{d.why}</p>
                <p><b className="del" aria-hidden="true">−</b><span className="sr-only">Cost: </span>{d.cost}</p>
              </article>
            ))}
          </div>
          <h3 className="cs-limits-h">Known limits</h3>
          <ul className="cs-limits">
            {study.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <a className="cs-next" href={`/work/${next.slug}`}>
        <span className="wrap">
          <small>Next case study</small>
          <b>
            {next.name}
            <ArrowRight aria-hidden="true" />
          </b>
        </span>
      </a>
    </main>
  );
}
