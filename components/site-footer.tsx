import Link from "next/link";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { ExternalLink } from "./external-link";

export function SiteFooter() {
  return (
    <footer className="bg-night text-on-night">
      <div className="shell grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-[30rem]">
          <p className="title text-[1.375rem]">{site.name}</p>
          <p className="mt-3 text-[#b9bdca]">
            Built with Next.js, TypeScript and Tailwind CSS, and exported as static files. No animation library.{" "}
            <ExternalLink href={`${site.github}/portfolio-nextjs`} className="underline underline-offset-4">
              Read the source
            </ExternalLink>
          </p>
          <p className="mt-3 text-[0.9375rem] text-[#b9bdca]">
            Visits and link clicks are counted with PostHog. Form contents and session recordings are not collected.
          </p>
        </div>
        <nav aria-label="Case studies">
          <p className="font-[620]">Case studies</p>
          <ul className="mt-3 grid gap-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} prefetch={false} className="inline-block py-0.5 underline-offset-4 hover:underline">
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Profiles">
          <p className="font-[620]">Elsewhere</p>
          <ul className="mt-3 grid gap-2">
            {[
              ["LinkedIn", site.linkedin],
              ["GitHub", site.github],
              ["Instagram", site.instagram],
            ].map(([label, href]) => (
              <li key={label}>
                <ExternalLink href={href!} me className="py-0.5 underline-offset-4 hover:underline">
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
