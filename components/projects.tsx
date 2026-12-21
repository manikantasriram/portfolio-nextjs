import { ArrowUpRight } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { featuredProject as fp, projectCategories, projects, stackIcon, type Project } from "@/lib/content";
import { BuiltWithClaudeBadge } from "./claude-badge";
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
              <SkillMark icon={stackIcon(t)} size={24} />
            </span>
            <span className="orb-name">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function OutLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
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
    <article className="spot" aria-labelledby="spot-title" data-stagger="" data-cat={fp.category}>
      <BuiltWithClaudeBadge className="spot-badge" />

      <header className="spot-head" data-item="">
        <p className="spot-eyebrow">
          <b className="spot-num">01</b>
          <span className="spot-star">Featured</span>
          <span>Shipped product · v{fp.version}</span>
        </p>
        <h3 id="spot-title">{fp.name}</h3>
        <p className="spot-tag">{fp.tagline}</p>
        <p className="ptags">
          <span className="pstatus" data-status="released">
            <i aria-hidden="true" />
            released
          </span>
          <span className="pbuilt">Built end to end with Claude Code</span>
        </p>
      </header>

      <div className="spot-screen" aria-hidden="true" data-item="">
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
        <p className="spot-note"><OutLink href={fp.links.engineering}>Engineering case study</OutLink></p>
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
          <li key={p.name} className="prow" data-scene="project" data-cat={p.category}>
            <p className="pidx" aria-hidden="true">
              {/* Strider is 01 */}
              <b>{String(i + 2).padStart(2, "0")}</b>
            </p>
            <h3>{p.name}</h3>
            <div className="pbody">
              {(p.status || p.builtWith) && (
                <p className="ptags">
                  {p.status && (
                    <span className="pstatus" data-status={p.status}>
                      <i aria-hidden="true" />
                      {p.status}
                    </span>
                  )}
                  {p.builtWith && <span className="pbuilt">{p.builtWith}</span>}
                </p>
              )}
              <p>{p.description}</p>
              <StackOrbs label={`${p.name} tech stack`} stack={p.stack} />
              {p.links && (
                <p className="plinks">
                  {p.links.demo && <OutLink href={p.links.demo}>Live demo</OutLink>}
                  {p.links.code && <OutLink href={p.links.code}>Source code</OutLink>}
                </p>
              )}
              <Tradeoffs data={p.tradeoffs} />
            </div>
          </li>
        ))}
      </ol>
    </ProjectFilter>
  );
}
