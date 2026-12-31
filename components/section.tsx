import type { ReactNode } from "react";

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-region={id} className="shell py-20 md:py-28">
      <h2 id={`${id}-title`} className="display arrive max-w-[18ch] text-section">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-[42rem] text-lede text-mute">{intro}</p>}
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  );
}
