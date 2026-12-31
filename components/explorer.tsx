"use client";

import { ChevronDown, FileDown } from "lucide-react";
import { useEffect, useState } from "react";
import { caseStudies } from "@/lib/case-studies";
import { experience, featuredProject, projects, skillGroups } from "@/lib/content";
import { useActiveSection } from "@/lib/scroll-store";
import { anchor, sections, site } from "@/lib/site";

/** What unfolds under a file while its section is on screen. */
const outline: Record<string, { label: string; id: string }[]> = {
  experience: experience.map((r) => ({ label: r.company.split(" ")[0], id: anchor(r.company) })),
  projects: [featuredProject, ...projects].map((p) => ({ label: p.name, id: anchor(p.name) })),
  skills: skillGroups.map((g) => ({ label: g.key, id: `sk-${g.key}` })),
};

const extension = (file: string) => file.split(".").pop();

const IST = 330;

/** Hyderabad's clock and how far it is from the visitor's own. */
function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 10_000);
    return () => window.clearInterval(timer);
  }, []);
  const time = now?.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const gap = now ? IST + now.getTimezoneOffset() : 0;
  const hours = `${Math.floor(Math.abs(gap) / 60)}h${gap % 60 ? ` ${Math.abs(gap) % 60}m` : ""}`;
  return (
    <p className="ex-clock">
      <span>{site.locality}</span>
      <b>{time ?? "--:--"}</b>
      <span>{!now ? "IST" : gap === 0 ? "same time as you" : `${hours} ${gap > 0 ? "ahead of" : "behind"} you`}</span>
    </p>
  );
}

/** The editor's file tree. On large screens it takes over from the links in the top bar. */
export function Explorer({ work }: { work?: string }) {
  const section = useActiveSection();
  const base = work ? "/" : "";
  const files = [{ id: "home", label: "Home", file: "Developer.tsx" }, ...sections];

  return (
    <nav className="ex" aria-label="Explorer">
      <p className="ex-title" aria-hidden="true">Explorer</p>
      <p className="ex-dir" aria-hidden="true">
        <ChevronDown /> portfolio
      </p>
      <ul>
        {files.map(({ id, label, file }) => {
          const on = !work && section === id;
          return (
            <li key={id}>
              <a href={work && id === "home" ? "/" : `${base}#${id === "home" ? "top" : id}`} aria-current={on ? "location" : undefined}>
                <i data-ext={extension(file)} aria-hidden="true" />
                <span aria-hidden="true">{file}</span>
                <span className="sr-only">{label}</span>
              </a>
              {on && outline[id] && (
                <ul>
                  {outline[id].map((o, i) => (
                    <li key={o.id} style={{ "--i": i } as React.CSSProperties}>
                      <a href={`#${o.id}`}>{o.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <p className="ex-dir" aria-hidden="true">
        <ChevronDown /> work
      </p>
      <ul aria-label="Case studies">
        {caseStudies.map((c) => (
          <li key={c.slug}>
            <a href={`/work/${c.slug}`} aria-current={work === c.slug ? "page" : undefined}>
              <i data-ext="md" aria-hidden="true" />
              <span aria-hidden="true">{c.file}</span>
              <span className="sr-only">{c.name} case study</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="ex-foot">
        <Clock />
        <a className="ex-cv" href={site.resume} download={site.resumeFile}>
          <FileDown aria-hidden="true" /> resume.pdf <span className="sr-only">, download</span>
        </a>
      </div>
    </nav>
  );
}
