"use client";

import { caseStudies } from "@/lib/case-studies";
import { featuredProject, projects } from "@/lib/content";
import { build, sourceUrl } from "@/lib/build";
import { sections, site } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { setTool } from "@/lib/workbench";

/** A full page load on purpose: the first-paint script and the page transition both need one. */
export const visit = (path: string) => window.location.assign(path);

/** Jumps through the page's own link, so lazy sections and smooth scrolling behave as in the nav. */
export function goTo(id: string) {
  const link = document.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`);
  if (link && document.getElementById(id)) link.click();
  else visit(`/#${id}`);
}

export const openTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export function downloadResume() {
  const link = document.createElement("a");
  link.href = site.resume;
  link.download = site.resumeFile;
  link.click();
}

/** Resolves to false when the browser blocks the clipboard. */
export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(site.email);
    return true;
  } catch {
    return false;
  }
}

export interface Command {
  id: string;
  group: "Go to" | "Read" | "Open" | "Do";
  label: string;
  hint: string;
  /** Extra words that should find this command. */
  words?: string;
  /** Opens a new tab. */
  external?: boolean;
  run: () => void;
}

const tab = (id: string, label: string, url: string, words = ""): Command => ({
  id,
  group: "Open",
  label,
  hint: new URL(url).hostname.replace("www.", ""),
  words,
  external: true,
  run: () => openTab(url),
});

export const commands: Command[] = [
  ...sections.map(
    (s): Command => ({ id: s.id, group: "Go to", label: s.label, hint: s.file, run: () => goTo(s.id) }),
  ),
  ...caseStudies.map(
    (c): Command => ({
      id: `case-${c.slug}`,
      group: "Read",
      label: `${c.name} case study`,
      hint: `work/${c.slug}`,
      words: "architecture code decisions",
      run: () => visit(`/work/${c.slug}`),
    }),
  ),
  {
    id: "resume",
    group: "Do",
    label: "Download resume",
    hint: "PDF",
    words: "cv",
    run: downloadResume,
  },
  { id: "email", group: "Do", label: "Copy email address", hint: "clipboard", words: "contact hire", run: () => {} },
  {
    id: "theme",
    group: "Do",
    label: "Switch light or dark theme",
    hint: "theme",
    words: "mode colour color",
    run: () => toggleTheme(),
  },
  { id: "terminal", group: "Do", label: "Open the terminal", hint: "Ctrl+`", words: "shell console", run: () => setTool("terminal") },
  {
    id: "inspect",
    group: "Do",
    label: "Inspect this page",
    hint: "devtools",
    words: "source code component",
    run: () => setTool("inspect"),
  },
  ...projects.flatMap((p) => [
    tab(`${p.name}-demo`, `${p.name} live demo`, p.links.demo),
    tab(`${p.name}-code`, `${p.name} source code`, p.links.code, "repo github"),
  ]),
  tab("strider", `${featuredProject.name} website`, featuredProject.links.site),
  tab("strider-code", `${featuredProject.name} source code`, featuredProject.links.code, "repo github rust"),
  tab("github", "GitHub profile", site.github),
  tab("linkedin", "LinkedIn profile", site.linkedin),
  tab("source", "Source code of this website", build.commit ? `${build.repo}/tree/${build.commit}` : build.repo, "repo github portfolio"),
];

/** Every typed word must appear in the command's name, hint, group or extra words. */
export function findCommands(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return commands.filter((c) => {
    const text = `${c.group} ${c.label} ${c.hint} ${c.words ?? ""}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** Parts of the page the inspector can name, most specific first. */
export const inspectable = [
  [".editor", "HeroEditor", "components/hero-editor.tsx"],
  [".hero", "Hero", "components/hero.tsx"],
  [".nav", "Nav", "components/nav.tsx"],
  ["#about", "About", "components/about.tsx"],
  [".graph", "ExperienceGraph", "components/experience.tsx"],
  [".pviz", "ProjectVisual", "components/project-visual.tsx"],
  [".pfilter", "ProjectFilter", "components/project-filter.tsx"],
  [".spot", "FeaturedProject", "components/projects.tsx"],
  [".prow", "Project", "components/projects.tsx"],
  ["#skills .bento", "SkillsGrid", "components/skills.tsx"],
  [".studio", "ReelStudio", "components/reel-studio.tsx"],
  ["#education", "Education", "components/education.tsx"],
  ["#video", "VideoEditing", "components/video-editing.tsx"],
  [".mq", "Marquee", "components/marquee.tsx"],
  [".cform", "ContactForm", "components/contact-form.tsx"],
  [".contact", "Contact", "components/contact.tsx"],
  [".walk", "CodeWalk", "components/code-walk.tsx"],
  [".flow", "Flow", "components/case-study.tsx"],
  [".cs", "CaseStudy", "components/case-study.tsx"],
  [".sec", "Section", "components/section.tsx"],
  [".footer", "Footer", "components/footer.tsx"],
] as const;

export function inspect(target: Element) {
  for (const [selector, name, file] of inspectable) {
    const element = target.closest<HTMLElement>(selector);
    if (element) return { element, name, file, url: sourceUrl(file) };
  }
  return null;
}
