import { education, featuredProject, photography, projects, skillGroups } from "@/lib/content";
import { site } from "@/lib/site";

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

/** Person, ProfilePage and WebSite structured data. */
export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: site.firstName,
        familyName: site.lastName,
        url: `${site.url}/`,
        image: `${site.url}${site.photo}`,
        email: `mailto:${site.email}`,
        jobTitle: site.roles,
        description: site.description,
        mainEntityOfPage: { "@id": `${site.url}/#profile` },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.locality,
          addressCountry: site.country,
        },
        knowsAbout: [
          ...new Set(skillGroups.slice(0, 3).flatMap((g) => g.skills.map((s) => s.name))),
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.school,
          address: { "@type": "PostalAddress", addressLocality: "Tadepalligudem", addressCountry: "IN" },
        },
        sameAs: [site.github, site.linkedin, photography.instagram.url],
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${site.photo}` },
        mentions: [
          {
            "@type": "CreativeWork",
            name: featuredProject.name,
            description: featuredProject.tagline,
            url: featuredProject.links.site,
            author: { "@id": personId },
          },
          ...projects.map((project) => ({
            "@type": "SoftwareSourceCode",
            name: project.name,
            description: project.description,
            codeRepository: project.links?.code,
            url: project.links?.demo,
            keywords: project.stack,
            author: { "@id": personId },
          })),
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${site.url}/`,
        name: site.name,
        alternateName: "Manikanta Sriram Portfolio",
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
