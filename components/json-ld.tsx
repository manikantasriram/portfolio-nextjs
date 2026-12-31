import { education, faqs, featuredProject, projects, skillGroups, videoEditing } from "@/lib/content";
import { personId, site } from "@/lib/site";

const portraitId = `${site.url}/#portrait`;
const websiteId = `${site.url}/#website`;
const videoServiceId = `${site.url}/#video-service`;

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
        image: { "@id": portraitId },
        email: `mailto:${site.email}`,
        jobTitle: site.roles,
        description: site.description,
        mainEntityOfPage: { "@id": `${site.url}/#profile` },
        homeLocation: {
          "@type": "Place",
          name: `${site.locality}, India`,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.locality,
          addressCountry: site.country,
        },
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Frontend Developer",
            skills: "React, TypeScript, Next.js, Tailwind CSS, TanStack Query, Web Accessibility, Core Web Vitals",
          },
          {
            "@type": "Occupation",
            name: "Python Full Stack Developer",
            skills: "Python, FastAPI, Pydantic, PostgreSQL, Redis, Docker, REST APIs, Pytest",
          },
          {
            "@type": "Occupation",
            name: "Freelance Video Editor",
            skills: "Adobe Premiere Pro, Adobe After Effects, Adobe Photoshop, Short-Form Reels, Motion Graphics",
          },
        ],
        knowsAbout: [
          "Frontend Development",
          "Python Full Stack Development",
          "Freelance Video Editing",
          "Motion Graphics",
          "Short-Form Video Production",
          "Web Accessibility",
          "Core Web Vitals",
          "Multi-Tenant SaaS Architecture",
          "REST APIs",
          ...new Set(skillGroups.flatMap((g) => g.skills.map((s) => s.name))),
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.school,
          url: education.website,
          address: { "@type": "PostalAddress", addressLocality: "Tadepalligudem", addressCountry: "IN" },
        },
        sameAs: [site.linkedin, site.github, videoEditing.instagram.url],
      },
      {
        "@type": "ImageObject",
        "@id": portraitId,
        url: `${site.url}${site.photo}`,
        contentUrl: `${site.url}${site.photo}`,
        thumbnailUrl: `${site.url}${site.thumbnail}`,
        width: site.photoSize,
        height: site.photoSize,
        encodingFormat: "image/webp",
        caption: site.photoAlt,
        representativeOfPage: true,
        about: { "@id": personId },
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
        primaryImageOfPage: { "@id": portraitId },
        author: { "@id": personId },
        significantLink: [
          site.github,
          site.linkedin,
          `${site.url}/llms.txt`,
          `${site.url}${site.resume}`,
        ],
        mentions: [
          {
            "@type": "SoftwareSourceCode",
            name: featuredProject.name,
            description: featuredProject.tagline,
            codeRepository: featuredProject.links.code,
            url: featuredProject.links.site,
            keywords: [...new Set(featuredProject.parts.flatMap((part) => part.stack))],
            author: { "@id": personId },
          },
          ...projects.map((project) => ({
            "@type": "SoftwareSourceCode",
            name: project.name,
            description: project.description,
            codeRepository: project.links.code,
            url: project.links.demo,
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
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        url: `${site.url}/#faq`,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "Service",
        "@id": videoServiceId,
        name: "Freelance Video & Motion Editing",
        serviceType: "Video Editing & Motion Graphics",
        description: videoEditing.intro,
        url: videoEditing.instagram.url,
        areaServed: "Worldwide",
        provider: { "@id": personId },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Video editing services",
          itemListElement: videoEditing.services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title, description: service.description },
          })),
        },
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
