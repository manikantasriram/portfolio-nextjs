import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Demo } from "@/components/demos";
import { ExternalLink } from "@/components/external-link";
import { JsonLd } from "@/components/json-ld";
import { projectBySlug, projects } from "@/content/projects";
import { projectGraph } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  if (!project) return {};
  return pageMetadata({
    path: `/work/${project.slug}`,
    ...project.seo,
    image: { url: `/og/${project.slug}.png`, alt: `${project.name}: ${project.hook}` },
    type: "article",
  });
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;

  return (
    <article>
      <JsonLd data={projectGraph(project)} />
      <header className="bg-desk text-on-desk">
        <div className="shell py-14 md:py-20">
          <nav aria-label="Breadcrumb">
            <Link href="/#work" className="inline-block py-1 font-[620] underline decoration-2 underline-offset-4">
              All work
            </Link>
          </nav>
          <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.5rem,1.4rem+5vw,5.5rem)] leading-[0.98]">{project.name}</h1>
          <p className="mt-5 max-w-[40rem] text-lede font-[560]">{project.hook}</p>
          <p className="mt-3 max-w-[40rem] text-lede">{project.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href} className="font-[620] underline decoration-2 underline-offset-4">
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          {project.note && <p className="mt-4">{project.note}</p>}
        </div>
      </header>

      <div className="shell grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="grid gap-12 lg:col-span-7">
          {project.study.map((part, i) => (
            <section key={part.heading} className="grid gap-4">
              <h2 className="title text-title">{part.heading}</h2>
              {part.body.map((text) => (
                <p key={text} className="max-w-[42rem]">
                  {text}
                </p>
              ))}
              {i === 1 && (
                <div className="mt-6">
                  <Demo id={project.demo} />
                </div>
              )}
            </section>
          ))}
        </div>
        <aside aria-label="Project facts" className="lg:col-span-4 lg:col-start-9">
          <dl className="lg:sticky lg:top-24">
            {[...project.facts, { label: "Stack", value: project.stack.join(", ") }].map((fact) => (
              <div key={fact.label} className="border-t-2 border-ink py-4">
                <dt className="text-mute">{fact.label}</dt>
                <dd className="font-[560]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <nav aria-label="Next case study" className="shell pb-20">
        <Link href={`/work/${next.slug}`} className="group block border-t-2 border-ink pt-6">
          <span className="text-mute">Next case study</span>
          <span className="display mt-1 block text-section underline-offset-[0.12em] group-hover:underline">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
