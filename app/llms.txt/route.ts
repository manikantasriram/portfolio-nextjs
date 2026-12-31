import {
  about,
  contact,
  education,
  experience,
  faqs,
  featuredProject,
  projects,
  skillGroups,
  videoEditing,
} from "@/lib/content";
import { caseStudies } from "@/lib/case-studies";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// A structured, public plain-text profile for LLMs, answer engines, and AI search.
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    about.background,
    "",
    "## Roles & availability",
    "",
    `- Roles: ${site.roles.join(", ")}`,
    `- Location: ${site.locality}, ${site.country} (open to Hyderabad or remote)`,
    `- Status: ${contact.availability}`,
    `- Email: ${site.email}`,
    `- Resume PDF: ${site.url}${site.resume}`,
    "",
    "## Official website and profiles",
    "",
    `- [Portfolio](${site.url}/): ${site.name}’s official website`,
    `- [LinkedIn](${site.linkedin}): Professional profile`,
    `- [GitHub](${site.github}): Software and source code`,
    `- [Instagram](${videoEditing.instagram.url}): Freelance video & motion editing reels by @${videoEditing.instagram.handle}`,
    `- [Portrait](${site.url}${site.photo}): ${site.photoAlt}`,
    "",
    "## Technical skills",
    "",
    ...skillGroups.map((g) => `- ${g.title}: ${g.skills.map((s) => s.name).join(", ")}`),
    "",
    "## Work experience",
    "",
    ...experience.flatMap(({ company, entity, title, dates, location, commits }) => [
      `### ${company}${entity ? ` (${entity})` : ""}: ${title} (${dates}, ${location})`,
      ...commits.map((c) => `- ${c.text}`),
      "",
    ]),
    "## Selected work",
    "",
    `- [${featuredProject.name}](${featuredProject.links.site}) ([Source code](${featuredProject.links.code})): ${featuredProject.tagline}. ${featuredProject.description} (${featuredProject.tradeoffs.metric})`,
    ...projects.map(
      (project) =>
        `- [${project.name}](${project.links.code}) ([Live demo](${project.links.demo})): ${project.description} Stack: ${project.stack.join(", ")}. Hard part: ${project.tradeoffs.challenge} Result: ${project.tradeoffs.metric}`,
    ),
    "",
    "## Case studies",
    "",
    ...caseStudies.map((c) => `- [${c.name}](${site.url}/work/${c.slug}): ${c.description}`),
    "",
    "## Freelance video & motion editing",
    "",
    videoEditing.intro,
    ...videoEditing.reels.map((r) => `- [${r.title}](${r.url}): ${r.highlight}`),
    ...videoEditing.services.map((s) => `- ${s.title} (${s.tool}): ${s.description}`),
    "",
    "## Education",
    "",
    `- ${education.school}: ${education.degree} (${education.dates}, ${education.location})`,
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
