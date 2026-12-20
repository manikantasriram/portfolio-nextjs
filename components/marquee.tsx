const items = [
  "React developer",
  "Python / FastAPI developer",
  "React · TypeScript · Python · FastAPI · PostgreSQL",
  "3+ years · CRM & UI engineering",
];

/** Two equal sets loop in CSS, including on phones that never load GSAP. */
export function Marquee() {
  return (
    <div className="mq" data-scene="marquee">
      <p className="sr-only">
        Frontend developer experienced in React, TypeScript, CRM and responsive UI, with Python, FastAPI and PostgreSQL projects. Based in Hyderabad and open to remote roles.
      </p>
      <label className="mq-control">
        <input type="checkbox" aria-label="Pause scrolling announcements" />
        <span aria-hidden="true" />
      </label>
      <div className="mq-row" aria-hidden="true">
        <div className="mq-track">
          {/* two identical sets, each repeated so one set is wider than any screen: a -50% loop is seamless */}
          {[0, 1].map((copy) => (
            <span key={copy} className="mq-set">
              {[...items, ...items, ...items].map((text, i) => (
                <span key={i} className="mq-item">
                  {text}
                  <i className="mq-star">✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
