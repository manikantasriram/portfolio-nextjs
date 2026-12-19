"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

/**
 * Lightweight, accessible native links. The previous liquid-glass WebGL renderer
 * created GPU contexts per control and could exhaust Chrome's context limit.
 * Keep the existing .btn classes and native interaction without loading WebGL.
 */
type GlassLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  /** Retained for compatibility with existing callers; styling comes from CSS. */
  material?: "clear" | "tinted";
  [data: `data-${string}`]: string | undefined;
};

export function GlassLink({ children, material: _material, className = "", ...rest }: GlassLinkProps) {
  void _material;
  return (
    <a className={className} {...rest}>
      {children}
    </a>
  );
}
