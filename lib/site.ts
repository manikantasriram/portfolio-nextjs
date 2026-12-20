export const site = {
  /** See next.config.ts */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manikantasriram.vercel.app",
  name: "Manikanta Sriram",
  firstName: "Manikanta",
  lastName: "Sriram",
  title: "Manikanta Sriram | React Developer & Python Full Stack Developer",
  description:
    "Manikanta Sriram is a React Developer and Python Full Stack Developer in Hyderabad. Explore his TypeScript, FastAPI and PostgreSQL projects and source code.",
  shortDescription:
    "Explore Manikanta Sriram’s React and Python projects, from a hotel booking system to a multi-tenant SaaS app built with TypeScript, FastAPI and PostgreSQL.",
  roles: ["React Developer", "Python Full Stack Developer"],
  locality: "Hyderabad",
  country: "IN",
  email: "manikantasriram98@gmail.com",
  /** Web3Forms access key for the contact form. Public by design: it can only deliver to the email above. */
  contactFormKey: "6f6fd1af-777d-4b06-98f9-d14a47733487",
  github: "https://github.com/manikantasriram",
  linkedin: "https://linkedin.com/in/manekanttasriram",
  resume: "/Manikanta_Sriram_Resume.pdf",
  resumeFile: "Manikanta_Sriram_Resume.pdf",
  ogImage: "/og.png",
  photo: "/images/manikanta-sriram-portrait-480.webp",
};

/** Sections in page order. The nav, section headers and status bar all read from this. */
export const sections = [
  { id: "about", label: "About", file: "about.md", inNav: true },
  { id: "experience", label: "Experience", file: "experience.log", inNav: true },
  { id: "projects", label: "Projects", file: "projects.tsx", inNav: true },
  { id: "skills", label: "Skills", file: "skills.json", inNav: true },
  { id: "education", label: "Education", file: "education.md", inNav: true },
  { id: "photos", label: "Frames", file: "photos.raw", inNav: true },
  { id: "contact", label: "Contact", file: "contact.sh", inNav: true },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const navLinks = sections.filter((s) => s.inNav);

export function sectionMeta(id: SectionId) {
  const index = sections.findIndex((s) => s.id === id);
  return { ...sections[index], number: String(index + 1).padStart(2, "0") };
}
