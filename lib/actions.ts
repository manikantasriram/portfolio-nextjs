"use client";

import { sourceUrl } from "@/lib/build";
import { site } from "@/lib/site";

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

/** Parts of the page the inspector can name, most specific first. */
export const inspectable = [
  [".pv", "HeroPreview", "components/hero-preview.tsx"],
  [".editor", "HeroEditor", "components/hero-editor.tsx"],
  [".ex", "Explorer", "components/explorer.tsx"],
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
