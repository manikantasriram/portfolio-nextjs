const items = [
  "React developer",
  "Python / FastAPI developer",
  "React · TypeScript · Python · FastAPI · PostgreSQL",
  "3+ years · CRM & UI engineering",
  "Freelance video editor · open for projects",
];

/** Two equal sets loop in CSS, even before ScrollTrigger loads. */
export function Marquee() {
  return (
    <div className="mq" data-scene="marquee">
      <p className="sr-only">
        Frontend developer with 3+ years in React, TypeScript, CRM and responsive UI, plus Python, FastAPI and PostgreSQL projects. Also a freelance video editor, open for projects. Based in Hyderabad and open to remote roles.
      </p>
      <input className="mq-control" type="checkbox" aria-label="Pause scrolling announcements" />
      <span className="mq-icon" aria-hidden="true" />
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
