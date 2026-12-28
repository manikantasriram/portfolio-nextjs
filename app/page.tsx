import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ChevronDown, Download } from "lucide-react";
import { About } from "@/components/about";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Education } from "@/components/education";
import { ExperienceGraph } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Motion } from "@/components/motion";
import { Nav } from "@/components/nav";
import { PhotoSheet } from "@/components/photos";
import { ProjectList } from "@/components/projects";
import { Section } from "@/components/section";
import { SkillsGrid } from "@/components/skills";
import { StatusBar } from "@/components/status-bar";
import { contact, faqs } from "@/lib/content";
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

      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <About />

        <Section id="experience" comment="// git log --graph · newest first">
          <ExperienceGraph />
        </Section>

        <Section id="projects" comment="// a shipped Windows app and its website · plus React + Python full stack builds with demo logins">
          <ProjectList />
        </Section>

        <Section id="skills" comment="// React · TypeScript · responsive UI · Python · FastAPI · PostgreSQL">
          <SkillsGrid />
        </Section>

        <Section id="education" comment="// git checkout init, where it started">
          <Education />
        </Section>

        <Section id="photos" comment="// photography · what I see away from the keyboard">
          <PhotoSheet />
        </Section>

        <Marquee />

        <Section id="contact" comment={`// ${contact.availability}`}>
          <div className="contact">
            <p className="kick" data-reveal="" aria-hidden="true">
              <b>$</b>mail
            </p>
            {/* headline instead of the giant address: the form is the main action now */}
            <div className="big-mask" data-scene="email">
              <h3 className="ctitle">Open to hire. Joining immediately.</h3>
            </div>
            <div data-reveal="">
              <ContactForm />
              {/* the address and its copy button are one group, so they never wrap apart */}
              <p className="cmail">
                <span>Prefer email?</span>
                <span className="cmail-addr">
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                  <CopyEmail email={site.email} compact />
                </span>
              </p>
            </div>
            <div className="cta" data-stagger="">
              <a
                className="btn main"
                href={site.resume}
                download={site.resumeFile}
                data-item=""
                data-magnetic=""
              >
                {/* very small phones show "Resume"; the full label stays for screen readers */}
                <span className="lbl-long">Download resume</span>
                <span className="lbl-short" aria-hidden="true">
                  Resume
                </span>
                <Download className="i-down" strokeWidth={2} aria-hidden="true" />
              </a>
              {/* icon-only: the visible name lives in the tooltip, the accessible name in sr-only text */}
              <a
                className="btn icon"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                data-item=""
                data-magnetic=""
                data-tip="LinkedIn"
              >
                <LinkedInIcon />
                <span className="sr-only">Manikanta Sriram on LinkedIn (opens in a new tab)</span>
              </a>
              <a
                className="btn icon"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer me"
                data-item=""
                data-magnetic=""
                data-tip="GitHub"
              >
                <GitHubIcon />
                <span className="sr-only">Manikanta Sriram on GitHub (opens in a new tab)</span>
              </a>
            </div>
            <div id="faq" className="faq" data-reveal="">
              <h4 className="faq-title">Quick answers</h4>
              {faqs.map((item) => (
                <details key={item.question} className="faq-item">
                  <summary>
                    {item.question}
                    <ChevronDown className="faq-chev" strokeWidth={2} aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <Footer />
      <StatusBar />
      <Motion />
    </>
  );
}
