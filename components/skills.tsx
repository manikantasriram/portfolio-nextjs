import { skillGroups } from "@/lib/content";
import { OrbTap } from "./orb-tap";
import { SkillMark } from "./skill-mark";

/**
 * Skills as a bento grid of three tiers: the core production stack across the top, then
 * systems/testing/DevOps beside design and AI workflow. Each tile has its JSON-style key, a
 * one-line summary and the tools as overlapping logos; a logo's name shows on hover, focus or tap.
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
          <ul className="orbs" aria-label={`${group.title} tools`}>
            {group.skills.map((s, j) => (
              <li
                key={s.name}
                className="orb"
                tabIndex={0}
                data-item=""
                style={{ zIndex: group.skills.length - j }}
              >
                <span className="orb-ic" aria-hidden="true">
                  <SkillMark icon={s.icon} size={24} />
                </span>
                <span className="orb-name">{s.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
