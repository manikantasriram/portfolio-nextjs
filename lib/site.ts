export const site = {
  /** See next.config.ts */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manikantasriram.vercel.app",
  name: "Manikanta Sriram",
  firstName: "Manikanta",
  lastName: "Sriram",
  title: "Manikanta Sriram | React Developer & Full Stack Python Developer",
  description:
    "Manikanta Sriram is a frontend React and TypeScript developer in Hyderabad, India, with 3+ years of production UI experience and Python full-stack projects using FastAPI and PostgreSQL. Available to join immediately; explore projects, experience and contact details.",
  shortDescription:
    "React and TypeScript frontends, Python and FastAPI backends. 3+ years in production UI. Hyderabad or remote. Available to join immediately.",
  jobTitle: "React Developer & Full Stack Python Developer",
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
