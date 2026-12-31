import { answers, cendyn, education, video } from "@/content/profile";
import { type Project, projects } from "@/content/projects";
import { site } from "@/content/site";

const id = (hash: string) => ({ "@id": `${site.url}/#${hash}` });

const person = {
  "@type": "Person",
  ...id("person"),
  name: site.name,
  givenName: site.firstName,
  familyName: site.lastName,
  url: `${site.url}/`,
  image: id("portrait"),
  email: `mailto:${site.email}`,
  jobTitle: site.roles,
  description: answers[0].a,
  address: { "@type": "PostalAddress", addressLocality: site.locality, addressCountry: site.country },
  knowsAbout: [
    "React",
    "TypeScript",
    "Next.js",
    "TanStack Query",
    "Tailwind CSS",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "Hospitality technology",
    "Web accessibility",
    "Video editing",
  ],
  hasOccupation: site.roles.map((name) => ({
    "@type": "Occupation",
    name,
    occupationLocation: { "@type": "City", name: site.locality },
  })),
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: education.school, url: education.website },
    {
      "@type": "OrganizationRole",
      roleName: cendyn.title,
      startDate: cendyn.start,
      endDate: cendyn.end,
      alumniOf: { "@type": "Organization", name: cendyn.company, url: cendyn.website },
    },
  ],
  sameAs: [site.linkedin, site.github, site.instagram],
};

const website = {
  "@type": "WebSite",
  ...id("website"),
  url: `${site.url}/`,
  name: site.name,
  inLanguage: "en",
  publisher: id("person"),
};

const work = (project: Project) => ({
  "@type": "SoftwareSourceCode",
  "@id": `${site.url}/work/${project.slug}#software`,
  name: project.name,
  description: project.summary,
  url: `${site.url}/work/${project.slug}`,
  sameAs: project.live,
  codeRepository: project.repo,
  keywords: project.stack.join(", "),
  author: id("person"),
});

const graph = (nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const homeGraph = () =>
  graph([
    person,
    website,
    {
      "@type": "ImageObject",
      ...id("portrait"),
      contentUrl: `${site.url}${site.photo}`,
      width: site.photoSize,
      height: site.photoSize,
      caption: site.photoAlt,
    },
    {
      "@type": "ProfilePage",
      ...id("profile"),
      url: `${site.url}/`,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      dateModified: site.updated,
      isPartOf: id("website"),
      mainEntity: id("person"),
      primaryImageOfPage: id("portrait"),
      hasPart: projects.map((p) => ({ "@id": `${site.url}/work/${p.slug}#software` })),
    },
    ...projects.map(work),
    {
      "@type": "FAQPage",
      ...id("answers"),
      isPartOf: id("website"),
      mainEntity: answers.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    { "@type": "Service", ...id("video"), name: "Freelance video and motion editing", description: video.intro, provider: id("person") },
  ]);

export const projectGraph = (project: Project) => {
  const url = `${site.url}/work/${project.slug}`;
  return graph([
    { "@type": "Person", ...id("person"), name: site.name, url: `${site.url}/`, sameAs: person.sameAs },
    website,
    work(project),
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: project.seo.title,
      description: project.seo.description,
      url,
      inLanguage: "en",
      image: `${site.url}/og/${project.slug}.png`,
      datePublished: site.updated,
      dateModified: site.updated,
      author: id("person"),
      about: { "@id": `${url}#software` },
      isPartOf: id("website"),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: project.name, item: url },
      ],
    },
  ]);
};
