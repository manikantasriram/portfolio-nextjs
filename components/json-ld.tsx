import { education, photography, skillGroups } from "@/lib/content";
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
        alternateName: ["Manikanta Sriram", "Manikanta S."],
        givenName: site.firstName,
        familyName: site.lastName,
        url: `${site.url}/`,
        image: `${site.url}${site.photo}`,
        email: `mailto:${site.email}`,
        jobTitle: site.jobTitle,
        hasOccupation: {
          "@type": "Occupation",
          name: "Frontend Developer",
          occupationLocation: { "@type": "City", name: site.locality },
          skills: "React, TypeScript, HTML, CSS, JavaScript, Python, FastAPI, PostgreSQL",
        },
        description:
          "React developer and full stack Python developer in Hyderabad, India: React and TypeScript frontends, Python, FastAPI and PostgreSQL backends, 3+ years in production UI. Available to join immediately for frontend and Python full-stack roles.",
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
        primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${site.ogImage}` },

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
