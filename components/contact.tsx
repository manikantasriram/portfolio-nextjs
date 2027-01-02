import { Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { site } from "@/lib/site";

export function Contact() {
  const [user, domain] = site.email.split("@");
  return (
    <div className="contact">
      <div className="contact-bar">
        <div className="cmail" data-reveal="">
          <span className="kick" aria-hidden="true">
            <b>$</b>mail
          </span>
          {/* the address and its copy button are one group, so they never wrap apart */}
          <span className="cmail-addr">
            <a href={`mailto:${site.email}`}>{user}@<wbr />{domain}</a>
            <CopyEmail email={site.email} compact />
          </span>
        </div>

        <div className="cta" data-stagger="">
          <a className="btn main" href={site.resume} download={site.resumeFile} data-item="" data-magnetic="">
            {/* very small phones show "Resume"; the full label stays for screen readers */}
            <span className="lbl-long">Download resume</span>
            <span className="lbl-short" aria-hidden="true">
              Resume
            </span>
            <Download className="i-down" strokeWidth={2} aria-hidden="true" />
          </a>
          {/* icon-only: the visible name lives in the tooltip, the accessible name in sr-only text */}
          <a className="btn icon" href={site.linkedin} target="_blank" rel="noopener noreferrer me"
            data-item="" data-magnetic="" data-tip="LinkedIn">
            <LinkedInIcon />
            <span className="sr-only">Manikanta Sriram on LinkedIn (opens in a new tab)</span>
          </a>
          <a className="btn icon" href={site.github} target="_blank" rel="noopener noreferrer me"
            data-item="" data-magnetic="" data-tip="GitHub">
            <GitHubIcon />
            <span className="sr-only">Manikanta Sriram on GitHub (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div data-reveal="">
        <ContactForm />
      </div>
    </div>
  );
}
