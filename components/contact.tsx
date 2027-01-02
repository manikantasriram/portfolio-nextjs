import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { site } from "@/lib/site";

const profiles = [
  { name: "LinkedIn", url: site.linkedin, Icon: LinkedInIcon },
  { name: "GitHub", url: site.github, Icon: GitHubIcon },
];

/** One card: every way to reach me on the left, the message form on the right. Each row is one large link. */
export function Contact() {
  const [user, domain] = site.email.split("@");
  return (
    <div className="contact" data-reveal="">
      <ul className="clinks" aria-label="Ways to reach me">
        <li className="cmail">
          <span className="clink-ic" aria-hidden="true"><Mail strokeWidth={1.8} /></span>
          <a href={`mailto:${site.email}`}>
            <span>Email</span>
            <b>{user}@<wbr />{domain}</b>
          </a>
          <CopyEmail email={site.email} compact />
        </li>
        <li>
          <span className="clink-ic" aria-hidden="true"><FileText strokeWidth={1.8} /></span>
          <a href={site.resume} download={site.resumeFile}>
            <span>Resume</span>
            <b>Download the PDF</b>
          </a>
          <Download className="clink-go i-down" strokeWidth={2} aria-hidden="true" />
        </li>
        {profiles.map(({ name, url, Icon }) => (
          <li key={name}>
            <span className="clink-ic" aria-hidden="true"><Icon /></span>
            <a href={url} target="_blank" rel="noopener noreferrer me">
              <span>{name}</span>
              <b>{url.split("/").filter(Boolean).pop()}</b>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <ArrowUpRight className="clink-go i-out" strokeWidth={2} aria-hidden="true" />
          </li>
        ))}
      </ul>
      <ContactForm />
    </div>
  );
}
