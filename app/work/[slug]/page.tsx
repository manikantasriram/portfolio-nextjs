import type { Metadata } from "next";
import { CaseNav, CaseStudy } from "@/components/case-study";
import { Explorer } from "@/components/explorer";
import { Footer } from "@/components/footer";
import { StatusBar } from "@/components/status-bar";
import { Workbench } from "@/components/workbench";
import { caseStudies } from "@/lib/case-studies";
import { personId, site } from "@/lib/site";
import "../case-study.css";

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => caseStudies.findIndex((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = caseStudies[find((await params).slug)];
  const url = `/work/${study.slug}`;
  return {
    title: study.title,
    description: study.description,
    keywords: [study.name, ...study.stack, site.name],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: study.title,
      description: study.description,
      locale: "en_IN",
      authors: [site.url],
      images: [{ url: `/images/work/${study.slug}-og.png`, width: 1200, height: 630, alt: study.shots[0].alt, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.description,
      images: [{ url: `/images/work/${study.slug}-og.png`, alt: study.shots[0].alt }],
    },
  };
}

export default async function Page({ params }: Props) {
  const index = find((await params).slug);
  const study = caseStudies[index];
  const url = `${site.url}/work/${study.slug}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: `${study.name}: ${study.headline}`,
        description: study.description,
        url,
        mainEntityOfPage: url,
        image: study.shots.map((s) => `${site.url}/images/work/${s.src}.webp`),
        inLanguage: "en",
        keywords: study.stack,
        author: { "@type": "Person", "@id": personId, name: site.name, url: `${site.url}/` },
        about: {
          "@type": "SoftwareSourceCode",
          name: study.name,
          codeRepository: study.links.code,
          url: study.links.demo,
          author: { "@id": personId },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: study.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
      />
      <CaseNav file={`work/${study.file}`} />
      <Explorer work={study.slug} />
      <CaseStudy study={study} next={caseStudies[(index + 1) % caseStudies.length]} />
      <Footer />
      <StatusBar file={`work/${study.file}`} />
      <Workbench />
    </>
  );
}
