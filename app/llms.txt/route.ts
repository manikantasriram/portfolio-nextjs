import { about, experience, featuredProject, photography, projects } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// A concise, public text alternative. Generate it from the same content as the HTML.
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    about.background,
    "",
    "## Official website and profiles",
    "",
    `- [Portfolio](${site.url}/): ${site.name}’s official website`,
    `- [LinkedIn](${site.linkedin}): Professional profile`,
    `- [GitHub](${site.github}): Software and source code`,
    `- [Instagram](${photography.instagram.url}): Photography by @${photography.instagram.handle}`,
    `- [Portrait](${site.url}${site.photo}): ${site.photoAlt}`,
    "",
    "## Work experience",
    "",
    ...experience.map(({ company, title, dates }) => `- ${company} — ${title} (${dates})`),
    "",
    "## Selected work",
    "",
    `- [${featuredProject.name}](${featuredProject.links.site}): ${featuredProject.tagline}`,
    ...projects.flatMap((project) => {
      const url = project.links?.code ?? project.links?.demo;
      return url ? [`- [${project.name}](${url}): ${project.description}`] : [];
    }),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
