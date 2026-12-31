import { ExternalLink } from "@/components/external-link";
import { Section } from "@/components/section";
import { cendyn, otherRoles } from "@/content/profile";

export function Experience() {
  return (
    <Section id="experience" title="Three years inside hotel software" intro={cendyn.intro}>
      <article className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-4">
          <h3 className="title text-title">
            <ExternalLink href={cendyn.website} className="">
              {cendyn.company}
            </ExternalLink>
          </h3>
          <p className="mt-2 font-[560]">{cendyn.title}</p>
          <p className="text-mute">{cendyn.dates}</p>
          <p className="text-mute">{cendyn.place}</p>
        </header>
        <div className="lg:col-span-8">
          <dl>
            {cendyn.figures.map((figure) => (
              <div key={figure.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-4 border-t-2 border-ink py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="order-2 text-mute">{figure.label}</dt>
                <dd className="display text-[clamp(2.25rem,1.6rem+2.6vw,4rem)] leading-none">{figure.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 grid gap-x-10 gap-y-6 border-t-2 border-ink pt-8 md:grid-cols-2">
            {cendyn.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </article>

      <h3 className="sr-only">Earlier roles</h3>
      <div className="mt-20 grid gap-10 md:grid-cols-2 lg:gap-12">
        {otherRoles.map((role) => (
          <article key={role.company} className="border-t border-line pt-6">
            <h4 className="title text-[1.375rem] leading-tight">
              <ExternalLink href={role.website} className="">
                {role.company}
              </ExternalLink>
            </h4>
            <p className="mt-1.5 font-[560]">{role.title}</p>
            <p className="text-mute">{role.dates}</p>
            <p className="mt-3 max-w-[34rem]">{role.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
