export const site = {
  /** Set in next.config.ts. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manikantasriram.vercel.app",
  name: "Manikanta Sriram",
  firstName: "Manikanta",
  lastName: "Sriram",
  title: "Manikanta Sriram: React & Python Full-Stack Developer",
  description:
    "Frontend and full-stack developer in Hyderabad. React, TypeScript, Next.js, Python and FastAPI, with 3+ years building UI for hotel brands. Open to work.",
  roles: ["Frontend Developer", "React Developer", "Python Full-Stack Developer"],
  locality: "Hyderabad",
  country: "IN",
  email: "manikantasriram98@gmail.com",
  /** Web3Forms key. Public by design: it can only deliver to the address above. */
  contactFormKey: "6f6fd1af-777d-4b06-98f9-d14a47733487",
  github: "https://github.com/manikantasriram",
  linkedin: "https://www.linkedin.com/in/manekanttasriram/",
  instagram: "https://www.instagram.com/manikantasriram.mov",
  resume: "/Manikanta_Sriram_Resume.pdf",
  photo: "/images/manikanta-sriram.webp",
  photoSize: 1254,
  photoAlt: "Portrait of Manikanta Sriram in a black blazer against a warm, sunlit wall",
  /** Bump when the content changes. Drives the sitemap and JSON-LD dates. */
  updated: "2026-12-31",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "video", label: "Video" },
  { id: "answers", label: "Answers" },
  { id: "contact", label: "Contact" },
] as const;
