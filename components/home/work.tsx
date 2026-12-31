import Link from "next/link";
import { Demo } from "@/components/demos";
import { ExternalLink } from "@/components/external-link";
import { Section } from "@/components/section";
import { projects } from "@/content/projects";

export function Work() {
  return (
    <Section id="work" title="Three projects, three hard parts" intro="Each one had a problem worth showing. Press the buttons and see how it behaves.">
      <div className="grid gap-24 md:gap-32">
        {projects.map((project, i) => (
          <article
            key={project.slug}
            id={project.slug}
            aria-labelledby={`${project.slug}-name`}
            className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className={`grid gap-5 lg:sticky lg:top-24 lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
              <header className="grid gap-1.5">
                <h3 id={`${project.slug}-name`} className="title text-title">
                  {project.name}
                </h3>
                <p className="text-mute">{project.kind}</p>
              </header>
              <p className="text-lede font-[560]">{project.hook}</p>
              <p>{project.summary}</p>
              <p className="text-mute">
                <span className="sr-only">Built with </span>
                {project.stack.join(", ")}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link className="btn" href={`/work/${project.slug}`} prefetch={false}>
                  Read the case study<span className="sr-only">: {project.name}</span>
                </Link>
                {project.links.slice(0, 2).map((link) => (
                  <ExternalLink key={link.href} href={link.href}>
                    {link.label}
                    <span className="sr-only">: {project.name}</span>
                  </ExternalLink>
                ))}
              </div>
              {project.note && <p className="text-mute">{project.note}</p>}
            </div>
            <div className="min-w-0 lg:col-span-7">
              <Demo id={project.demo} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
