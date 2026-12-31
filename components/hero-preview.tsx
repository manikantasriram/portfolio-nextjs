import { site } from "@/lib/site";

const suites = [
  ["Strider", 108],
  ["NexusFlow", 89],
  ["Hotel Manager", 37],
] as const;

/**
 * What the open file renders, under the code on large screens. `data-l` ties a part to its line,
 * so pointing at either one lights up both. Repeats the code, so it is hidden from assistive tech.
 */
export function HeroPreview({ file }: { file: number }) {
  return (
    <div className="pv" aria-hidden="true">
      <p className="pv-bar">
        <span>Preview</span>
        <span>localhost:3000</span>
        <i key={file}>compiled</i>
      </p>
      <div className="pv-out" key={file} data-file={file}>
        {file === 0 && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser */}
            <img src="/images/manikanta-sriram-portrait-240.webp" width={240} height={240} alt="" loading="lazy" decoding="async" />
            <div className="pv-card">
              <b data-l="3">{site.name}</b>
              <span data-l="4">React + Full Stack Python</span>
              <span data-l="7">Hyderabad, India</span>
            </div>
            <div className="pv-chips">
              <p data-l="5"><i>React</i><i>TypeScript</i></p>
              <p data-l="6"><i>Python</i><i>FastAPI</i></p>
              <p data-l="2"><i className="ok">open to work</i></p>
            </div>
          </>
        )}
        {file === 1 && (
          <ul className="pv-tests">
            {suites.map(([name, tests], i) => (
              <li key={name} style={{ "--n": tests / 108, "--i": i } as React.CSSProperties}>
                <span>{name}</span>
                <i />
                <b>{tests}</b>
              </li>
            ))}
          </ul>
        )}
        {file === 2 && (
          <div className="pv-role">
            <b>Cendyn</b>
            <span>Software Engineer</span>
            <p>
              <span>Apr 2023</span>
              <i />
              <span>Jul 2026</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
