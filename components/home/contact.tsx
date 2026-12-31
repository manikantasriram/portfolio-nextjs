import { ExternalLink } from "@/components/external-link";
import { Icon } from "@/components/icons";
import { availability } from "@/content/profile";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" data-region="contact" className="bg-desk text-on-desk">
      <div className="shell grid items-start gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="contact-title" className="display arrive text-section">
            Hiring? I can start now.
          </h2>
          <p className="mt-5 max-w-[32rem] text-lede">{availability}</p>
          <p className="mt-10">
            <a className="title text-[clamp(1.125rem,0.8rem+1.5vw,1.75rem)] break-all underline decoration-2 underline-offset-[0.25em]" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a className="btn" href={site.resume} download>
              Download resume <Icon name="down" size={18} />
              <span className="sr-only">(PDF)</span>
            </a>
            <ExternalLink href={site.linkedin} me className="font-[620] underline decoration-2 underline-offset-4">
              LinkedIn
            </ExternalLink>
            <ExternalLink href={site.github} me className="font-[620] underline decoration-2 underline-offset-4">
              GitHub
            </ExternalLink>
          </div>
        </div>
        <div className="rounded-(--radius-window) bg-pane p-6 text-ink md:p-8 lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
