import type { ReactNode } from "react";
import { Icon } from "./icons";

interface Props {
  href: string;
  children: ReactNode;
  className?: string;
  /** Marks a link to one of my own profiles. */
  me?: boolean;
  icon?: boolean;
}

export function ExternalLink({ href, children, className = "link", me = false, icon = true }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel={me ? "noopener noreferrer me" : "noopener noreferrer"}
      className={`${className} ${icon ? "inline-flex items-center gap-1" : ""}`}
    >
      {children}
      {icon && <Icon name="out" size={16} />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
