import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="foot-name" aria-hidden="true">{site.name}</p>
        <p className="foot-term" aria-hidden="true">
          <b>$</b> exit
          <span className="caret" />
        </p>
        <div className="foot-row">
          <span>
            © {Math.max(2027, new Date().getFullYear())} {site.name}
          </span>
          <div className="foot-links">
            <a href={site.github} target="_blank" rel="noopener noreferrer me">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer me">
              LinkedIn
            </a>
            <a href="#top" className="foot-top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
