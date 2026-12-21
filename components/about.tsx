import { InstitutionLink } from "@/components/institution-link";
import { Section } from "@/components/section";
import { about, approach, education } from "@/lib/content";
import { site } from "@/lib/site";

export function About() {
  return (
    <Section id="about" comment="// React developer · full stack Python developer">
      <div className="about">
        <div className="about-text">
          <p className="tenure" data-reveal="">
            <b aria-hidden="true">#</b> {about.tenure}
          </p>
          {/* one span per word for the scroll highlight */}
          <p className="statement" data-scene="statement">
            {about.background.split(" ").map((word, i) => (
              <span key={i} className="w">
                {word}{" "}
              </span>
            ))}
          </p>
          <p className="about-school">
            <InstitutionLink name={education.school} href={education.website} />
          </p>
        </div>

        <figure className="portrait" data-scene="portrait">
          <figcaption aria-hidden="true">
            <span>portrait.webp</span>
            <span>480 × 480</span>
          </figcaption>
          <div className="portrait-img">
            {/* no image optimiser in a static export, so the srcset is written by hand */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.photo}
              srcSet="/images/manikanta-sriram-portrait-240.webp 240w, /images/manikanta-sriram-portrait-480.webp 480w"
              width={480}
              height={480}
              sizes="(max-width: 720px) 60vw, 300px"
              loading="lazy"
              decoding="async"
              alt="Manikanta Sriram, React and full stack Python developer in Hyderabad, in a black blazer"
            />
          </div>
        </figure>
      </div>

      <h3 className="subhead" data-reveal="">
        <b aria-hidden="true">##</b> How I build
      </h3>
      {/* cards styled like the project cards; the "approach" scene wipes them in, one after another */}
      <ol className="appr" data-scene="approach">
        {approach.map((a, i) => (
          <li key={a.title}>
            <span className="num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h4>{a.title}</h4>
            <p>{a.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
