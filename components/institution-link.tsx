import { ArrowUpRight } from "lucide-react";

export function InstitutionLink({ name, href }: { name: string; href: string }) {
  return (
    <a
      className="company-link group inline-flex max-w-full items-center gap-2 rounded-md underline-offset-4 transition-colors hover:text-[var(--acc)] hover:underline focus-visible:underline"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name} (opens in a new tab)`}
    >
      <span>{name}</span>
      <ArrowUpRight
        className="h-[0.8em] w-[0.8em] shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={2}
        aria-hidden="true"
      />
    </a>
  );
}
