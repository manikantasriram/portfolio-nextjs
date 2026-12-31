import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { featuredProject as fp, projectCategories, projects, stackIcon, type Project } from "@/lib/content";
import { anchor } from "@/lib/site";
import { BuiltWithClaudeBadge } from "./claude-badge";
import { ProjectVisual } from "./project-visual";
import { ProjectFilter } from "./project-filter";
import { SkillMark } from "./skill-mark";

/** A project's tech stack: the same overlapping logos as Skills; the name shows on hover, focus or tap. */
function StackOrbs({ label, stack }: { label: string; stack: string[] }) {
  return (
    <div className="pstack">
      <ul className="orbs" aria-label={label}>
        {stack.map((t, j) => (
          <li key={t} className="orb" tabIndex={0} style={{ zIndex: stack.length - j }}>
            <span className="orb-ic" aria-hidden="true">
              <SkillMark icon={stackIcon(t)} />
            </span>
            <span className="orb-name">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} <span className="sr-only">(opens in a new tab)</span>
      <ArrowUpRight className="i-out" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

/** "Architecture & engineering trade-offs": a native disclosure, closed by default, keyboard and screen-reader ready. */
function Tradeoffs({ data }: { data: Project["tradeoffs"] }) {
  return (
    <details className="arch">
      <summary>
        Architecture &amp; engineering trade-offs
        <ChevronDown className="arch-chev" strokeWidth={2} aria-hidden="true" />
      </summary>
      <dl>
        <div>
          <dt>Hardest technical challenge solved</dt>
          <dd>{data.challenge}</dd>
        </div>
        <div>
          <dt>Key performance / reliability metric</dt>
          <dd>{data.metric}</dd>
        </div>
      </dl>
    </details>
  );
}

/** Five windows on Strider's strip, sliding so each one takes its turn in the middle, as in the app. */
const STRIP = ["code", "web", "term", "docs", "chat"] as const;

/**
 * Featured project: Strider, the shipped Windows app and its website. A wide card with the
 * "Built with Claude" sticker, a small animated model of the strip, key numbers and both stacks.
 */
function FeaturedProject() {
  return (
    <article className="spot" id={anchor(fp.name)} aria-labelledby="spot-title" data-stagger="" data-cat={fp.category}>
      <div className="spot-stickers" aria-label="Project badges">
        <BuiltWithClaudeBadge className="spot-badge" />
      </div>

      <header className="spot-head" data-item="">
        <p className="spot-eyebrow">
          <b className="spot-num">01</b>
          <span className="spot-star">Featured</span>
          <span>Shipped product · v{fp.version}</span>
        </p>
        <h3 id="spot-title">{fp.name}</h3>
        <p className="spot-tag">{fp.tagline}</p>
        <p className="ptags">
          <span className="pstatus">
            <i aria-hidden="true" />
            released
          </span>
          <span className="pbuilt">Built end to end with Claude Code</span>
        </p>
      </header>

      <div className="spot-screen" data-tilt="" aria-hidden="true" data-item="" data-loop="">
        <div className="spot-preview">
          <div className="sx-strip">
            {STRIP.map((kind) => (
              <span key={kind} className="sx-win" data-kind={kind}>
                <span className="sx-bar">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="sx-body">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </span>
            ))}
          </div>
          <span className="sx-island">
            {STRIP.map((kind) => (
              <i key={kind} />
            ))}
            <b />
          </span>
        </div>
      </div>

      <div className="spot-body" data-item="">
        <p className="spot-desc">{fp.description}</p>
        <dl className="spot-stats">
          {fp.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="spot-cta">
          <a className="btn main" href={fp.links.site} target="_blank" rel="noopener noreferrer">
            Visit the website <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight className="i-out" strokeWidth={2} aria-hidden="true" />
          </a>
          <a className="btn" href={fp.links.notes} target="_blank" rel="noopener noreferrer">
            Release notes <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight className="i-out" strokeWidth={2} aria-hidden="true" />
          </a>
        </p>
        <p className="spot-note">
          <OutLink href={fp.links.code}>Source code</OutLink>
          <OutLink href={fp.links.engineering}>Engineering case study</OutLink>
        </p>
      </div>

      <div className="spot-parts" data-item="">
        {fp.parts.map((part) => (
          <section key={part.title} className="fpart" aria-label={`${fp.name} ${part.title.toLowerCase()}`}>
            <h4>{part.title}</h4>
            <p>{part.text}</p>
            <StackOrbs label={`${part.title} tech stack`} stack={part.stack} />
          </section>
        ))}
      </div>

      <div className="spot-arch" data-item="">
        <Tradeoffs data={fp.tradeoffs} />
      </div>
    </article>
  );
}

export function ProjectList() {
  return (
    <ProjectFilter
      total={projects.length + 1}
      categories={projectCategories.map((c) => ({
        ...c,
        count: projects.filter((p) => p.category === c.id).length + (fp.category === c.id ? 1 : 0),
      }))}
    >
      <FeaturedProject />
      <ol className="plist">
        {projects.map((p, i) => (
          <li key={p.name} id={anchor(p.name)} className="prow" data-scene="project" data-cat={p.category}>
            <p className="pidx" aria-hidden="true">
              {/* Strider is 01 */}
              <b>{String(i + 2).padStart(2, "0")}</b>
            </p>
            <h3 style={{ viewTransitionName: `case-${p.slug}` }}>{p.name}</h3>
            <ProjectVisual kind={p.visual} />
            <div className="pbody">
              <p className="ptagline">{p.tagline}</p>
              <p className="ptags">
                <span className="pstatus">
                  <i aria-hidden="true" />
                  live
                </span>
                {p.demoLogin && <span className="pbuilt">Demo login included</span>}
              </p>
              <p>{p.description}</p>
              <StackOrbs label={`${p.name} tech stack`} stack={p.stack} />
              <p className="plinks">
                <a href={`/work/${p.slug}`}>
                  Case study <span className="sr-only">of {p.name}</span>
                  <ArrowRight strokeWidth={2} aria-hidden="true" />
                </a>
                <OutLink href={p.links.demo}>Live demo</OutLink>
                <OutLink href={p.links.code}>Source code</OutLink>
              </p>
            </div>
            <Tradeoffs data={p.tradeoffs} />
          </li>
        ))}
      </ol>
    </ProjectFilter>
  );
}
