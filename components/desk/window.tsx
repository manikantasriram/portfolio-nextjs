import type { ReactNode } from "react";
import styles from "./desk.module.css";

interface Props {
  name: string;
  tone?: "pane" | "night" | "sky";
  size?: "small" | "normal" | "large";
  /** Turns the whole window into a link. */
  href?: string;
  /** Large line at the foot of the window. */
  headline?: string;
  children?: ReactNode;
}

export function Window({ name, tone = "pane", size = "normal", href, headline, children }: Props) {
  return (
    <div className={styles.window} data-tone={tone} data-size={size}>
      <p className={styles.name}>{name}</p>
      <div className={styles.body}>
        {children}
        {headline &&
          (href ? (
            <a href={href} className={`title ${styles.big} ${styles.cover}`}>
              {headline}
            </a>
          ) : (
            <p className={`title ${styles.big}`}>{headline}</p>
          ))}
      </div>
    </div>
  );
}
