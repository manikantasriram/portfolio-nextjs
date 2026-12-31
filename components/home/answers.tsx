import { ExternalLink } from "@/components/external-link";
import { Section } from "@/components/section";
import { answers, education } from "@/content/profile";

export function Answers() {
  return (
    <Section id="answers" title="Quick answers for recruiters">
      <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {answers.map(({ q, a }) => (
          <div key={q}>
            <dt className="title text-[1.375rem] leading-tight">{q}</dt>
            <dd className="mt-3 max-w-[36rem]">{a}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-16 border-t-2 border-ink pt-6">
        <h3 className="title text-[1.375rem]">Education</h3>
        <p className="mt-2">{education.degree}</p>
        <p className="text-mute">
          <ExternalLink href={education.website}>{education.school}</ExternalLink>, {education.place}, {education.dates}
        </p>
      </div>
    </Section>
  );
}
