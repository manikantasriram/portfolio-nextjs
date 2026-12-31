export const site = {
  /** See next.config.ts */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manikantasriram.vercel.app",
  name: "Manikanta Sriram",
  firstName: "Manikanta",
  lastName: "Sriram",
  title: "Manikanta Sriram | React Developer & Python Full Stack Developer",
  description:
    "Full-stack engineer in Hyderabad: React, TypeScript, Python, FastAPI. 3+ years in hospitality SaaS at Cendyn. See live projects, code and video edits.",
  shortDescription:
    "React, TypeScript, Python and FastAPI. 3+ years in hospitality SaaS, two live web apps and an open-source Rust app.",
  roles: ["Frontend Developer", "React Developer", "Python Full Stack Developer", "Freelance Video Editor"],
  keywords: [
    "Manikanta Sriram",
    "Frontend Developer",
    "React Developer",
    "Python Full Stack Developer",
    "Freelance Video Editor",
    "Video Editor",
    "Motion Graphics",
    "Adobe Premiere Pro",
    "Adobe After Effects",
    "Full Stack Developer",
    "TypeScript Developer",
    "Next.js Developer",
    "FastAPI Developer",
    "PostgreSQL",
    "Hyderabad",
  ],
  locality: "Hyderabad",
  country: "IN",
  email: "manikantasriram98@gmail.com",
  /** Web3Forms access key for the contact form. Public by design: it can only deliver to the email above. */
  contactFormKey: "6f6fd1af-777d-4b06-98f9-d14a47733487",
  github: "https://github.com/manikantasriram",
  linkedin: "https://www.linkedin.com/in/manekanttasriram/",
  resume: "/Manikanta_Sriram_Resume.pdf",
  resumeFile: "Manikanta_Sriram_Resume.pdf",
  ogImage: "/og.png",
  photo: "/images/manikanta-sriram.webp",
  thumbnail: "/images/manikanta-sriram-portrait-480.webp",
  photoSize: 1254,
  photoAlt: "Manikanta Sriram, Frontend Developer and Python Full Stack Developer based in Hyderabad, India",
};

export const personId = `${site.url}/#person`;

/** Sections in page order. The nav, section headers and status bar all read from this. */
export const sections = [
  { id: "about", label: "About", file: "about.md", inNav: true },
  { id: "experience", label: "Experience", file: "experience.log", inNav: true },
  { id: "projects", label: "Projects", file: "projects.tsx", inNav: true },
  { id: "skills", label: "Skills", file: "skills.json", inNav: true },
  { id: "education", label: "Education", file: "education.md", inNav: true },
  { id: "video", label: "Reels", file: "reels.mov", inNav: true },
  { id: "contact", label: "Contact", file: "contact.sh", inNav: true },
] as const;

/** The id a company or project gets on the page, so the explorer can jump to it. */
export const anchor = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export type SectionId = (typeof sections)[number]["id"];

export const navLinks = sections.filter((s) => s.inNav);

export function sectionMeta(id: SectionId) {
  const index = sections.findIndex((s) => s.id === id);
  return { ...sections[index], number: String(index + 1).padStart(2, "0") };
}
