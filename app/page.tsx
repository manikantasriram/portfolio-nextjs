import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { ExperienceGraph } from "@/components/experience";
import { Explorer } from "@/components/explorer";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Motion } from "@/components/motion";
import { Nav } from "@/components/nav";
import { VideoEditing } from "@/components/video-editing";
import { ProjectList } from "@/components/projects";
import { Section } from "@/components/section";
import { SkillsGrid } from "@/components/skills";
import { StatusBar } from "@/components/status-bar";
import { Tilt } from "@/components/tilt";
import { Workbench } from "@/components/workbench";
import { contact } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: {
    canonical: "/",
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.shortDescription,
    locale: "en_IN",
    firstName: site.firstName,
    lastName: site.lastName,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: site.photoAlt,
        type: "image/png",
      },
      {
        url: site.photo,
        width: site.photoSize,
        height: site.photoSize,
        alt: site.photoAlt,
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.shortDescription,
    images: [{ url: site.ogImage, alt: site.photoAlt }],
  },
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <JsonLd />
      <Nav />
      <Explorer />

      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <About />

        <Section id="experience" comment="// git log --graph · newest first">
          <ExperienceGraph />
        </Section>

        <Section id="projects" comment="// three shipped products · live demos, source code and the hard part of each">
          <ProjectList />
        </Section>

        <Section id="skills" comment="// React · TypeScript · responsive UI · Python · FastAPI · PostgreSQL">
          <SkillsGrid />
        </Section>

        <Section id="education" comment="// git checkout init, where it started">
          <Education />
        </Section>

        <Section id="video" comment="// freelance video and motion editing · Premiere Pro · After Effects · Photoshop">
          <VideoEditing />
        </Section>

        <Marquee />

        <Section id="contact" comment={`// ${contact.availability}`}>
          <Contact />
        </Section>
      </main>

      <Footer />
      <StatusBar />
      <Motion />
      <Tilt />
      <Workbench />
    </>
  );
}
