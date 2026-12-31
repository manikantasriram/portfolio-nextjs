import { skillGroups } from "@/lib/content";
import { OrbTap } from "./orb-tap";
import { SkillMark } from "./skill-mark";

/**
 * Skills as a bento grid, one tile per tier. Each tile has its JSON-style key, a one-line summary and
 * its tools, with every name in plain sight so nobody has to hover to read the stack.
 */
export function SkillsGrid() {
  return (
    <div className="bento">
      <OrbTap />
      {skillGroups.map((group) => (
        <section
          key={group.title}
          className="bt"
          data-tile={group.key}
          data-stagger=""
          aria-labelledby={`sk-${group.key}`}
        >
          <header className="bt-head" data-item="">
            <h3 id={`sk-${group.key}`}>
              <span className="skey" aria-hidden="true">
                &quot;{group.key}&quot;:
              </span>
              <span className="sr-only">{group.title}</span>
            </h3>
            <span className="bt-count" aria-hidden="true">
              {String(group.skills.length).padStart(2, "0")}
            </span>
          </header>
          <p className="bt-blurb" data-item="">
            {group.blurb}
          </p>
          <ul className="kit" aria-label={`${group.title} tools`}>
            {group.skills.map((s) => (
              <li key={s.name} data-item="">
                <span className="orb-ic" aria-hidden="true">
                  <SkillMark icon={s.icon} />
                </span>
                {s.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
