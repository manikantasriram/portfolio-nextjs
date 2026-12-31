"use client";

import { caseStudies } from "@/lib/case-studies";
import { build, shortCommit } from "@/lib/build";
import { copyEmail, downloadResume, goTo, openTab, visit } from "@/lib/commands";
import { about, contact, education, experience, featuredProject, projects, skillGroups, videoEditing } from "@/lib/content";
import { sections, site } from "@/lib/site";
import { applyTheme, getTheme, toggleTheme } from "@/lib/theme";
import { setTool } from "@/lib/workbench";

/** One printed line: text, an optional colour class and an optional link. */
export type Line = { text: string; cls?: "k" | "s" | "p" | "c" | "n"; href?: string };

const line = (text = "", cls?: Line["cls"]): Line => ({ text, cls });
const link = (text: string, href: string): Line => ({ text, href });

const files: Record<string, () => Line[]> = {
  "about.md": () => [line(about.background)],
  "experience.log": () => gitLog(false),
  "projects.tsx": () => [
    line(`${featuredProject.name}: ${featuredProject.tagline}`),
    ...projects.map((p) => line(`${p.name}: ${p.tagline}`)),
    line("Try: open strider, open nexusflow, open hotel", "c"),
  ],
  "skills.json": () =>
    JSON.stringify(Object.fromEntries(skillGroups.map((g) => [g.key, g.skills.map((s) => s.name)])), null, 2)
      .split("\n")
      .map((l) => line(l, l.includes(":") ? "p" : "s")),
  "education.md": () => [line(education.degree), line(`${education.school}, ${education.dates}`, "c")],
  "reels.mov": () => videoEditing.reels.map((r) => link(r.title, r.url)),
  "contact.sh": () => [
    link(site.email, `mailto:${site.email}`),
    link("LinkedIn", site.linkedin),
    link("GitHub", site.github),
    line(contact.availability, "c"),
  ],
};

function gitLog(short: boolean): Line[] {
  return experience.flatMap((role) => [
    line(`* ${role.title}, ${role.company} (${role.dates})`, "k"),
    ...role.commits.map((c) => line(`| ${c.hash} ${c.type}: ${short ? c.text.split(/[,.]/)[0] : c.text}`)),
  ]);
}

const targets: Record<string, () => void> = {
  ...Object.fromEntries(sections.map((s) => [s.label.toLowerCase(), () => goTo(s.id)])),
  ...Object.fromEntries(caseStudies.map((c) => [c.short, () => visit(`/work/${c.slug}`)])),
  strider: () => void openTab(featuredProject.links.site),
  github: () => void openTab(site.github),
  linkedin: () => void openTab(site.linkedin),
  source: () => void openTab(`${build.repo}/tree/${build.commit || build.branch}`),
};

const help: [string, string][] = [
  ["whoami", "who built this"],
  ["ls", "list the files of this page"],
  ["cat <file>", "read one, for example cat about.md"],
  ["git log", "work history, --oneline for short"],
  ["git status", "the build you are looking at"],
  ["open <name>", `go to ${Object.keys(targets).slice(-6).join(", ")} or a section`],
  ["theme", "switch theme, or theme light / dark"],
  ["inspect", "point at the page to see its source"],
  ["resume", "download the PDF"],
  ["email", "copy my address"],
  ["clear, exit", "tidy up, or leave"],
];

const names = ["whoami", "ls", "cat", "git", "open", "theme", "inspect", "resume", "email", "clear", "exit", "help", "sudo"];

/** Completes the last word of the input, or returns it unchanged. */
export function complete(input: string) {
  const words = input.split(" ");
  const last = words[words.length - 1].toLowerCase();
  if (!last) return input;
  const pool =
    words.length === 1 ? names
    : words[0] === "cat" ? Object.keys(files)
    : words[0] === "open" ? Object.keys(targets)
    : words[0] === "git" ? ["log", "status"]
    : words[0] === "theme" ? ["light", "dark"]
    : [];
  const hits = pool.filter((name) => name.startsWith(last));
  return hits.length === 1 ? [...words.slice(0, -1), hits[0]].join(" ") : input;
}

/** Runs one command and returns what to print; null clears the screen. */
export async function execute(input: string): Promise<Line[] | null> {
  const [name = "", ...args] = input.trim().split(/\s+/);
  const arg = args.join(" ").toLowerCase();
  switch (name.toLowerCase()) {
    case "":
      return [];
    case "help":
      return help.map(([cmd, text]) => line(`${cmd.padEnd(13)}${text}`));
    case "whoami":
      return [line(site.name, "p"), line(site.roles.slice(0, 3).join(" · ")), line(contact.availability, "c")];
    case "ls":
      return [line(Object.keys(files).join("  "), "p"), line(caseStudies.map((c) => `work/${c.slug}`).join("  "), "p")];
    case "cat": {
      const file = files[arg] ?? files[Object.keys(files).find((f) => f.split(".")[0] === arg) ?? ""];
      if (file) return file();
      return [line(arg ? `cat: ${arg}: No such file. Try ls` : "cat: which file? Try ls", "k")];
    }
    case "git":
      if (args[0] === "log") return gitLog(args.includes("--oneline"));
      if (args[0] === "status")
        return [
          line(`On branch ${build.branch}`),
          ...(shortCommit ? [link(`Built from commit ${shortCommit}`, `${build.repo}/commit/${build.commit}`)] : []),
          line("Nothing to commit, ready to join a team", "s"),
        ];
      return [line("git: try git log or git status", "k")];
    case "open":
    case "cd": {
      const target = targets[arg];
      if (!target) return [line(`open: ${arg || "what"}? Try ${Object.keys(targets).join(", ")}`, "k")];
      target();
      return [line(`Opening ${arg}`, "s")];
    }
    case "theme":
      if (arg === "light" || arg === "dark") applyTheme(arg);
      else toggleTheme();
      return [line(arg ? `Theme set to ${getTheme()}` : "Theme switched", "s")];
    case "inspect":
      setTool("inspect");
      return [];
    case "resume":
      downloadResume();
      return [line(`Downloading ${site.resumeFile}`, "s")];
    case "email":
    case "contact":
      return (await copyEmail()) ? [line(`Copied ${site.email}`, "s")] : [link(site.email, `mailto:${site.email}`)];
    case "sudo":
    case "hire":
      if (/hire|^$/.test(arg)) {
        goTo("contact");
        return [line("Permission granted. The contact form is waiting below.", "s")];
      }
      return [line("Nice try. The only thing sudo can do here is: sudo hire manikanta", "k")];
    case "clear":
      return null;
    case "exit":
      setTool(null);
      return [];
    default:
      return [line(`${name}: command not found. Try help`, "k")];
  }
}
