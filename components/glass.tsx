"use client";

import { useEffect, useState, type AnchorHTMLAttributes, type ComponentType, type ReactNode } from "react";
import type { GlassButtonProps } from "./liquid-glass/glass-button";
import type { GlassTabsProps } from "./liquid-glass/glass-tabs";

/*
 * Liquid glass, added after the page has painted.
 *
 * The Liquid Glass UI components (components/liquid-glass, MIT) draw each control as a WebGL2 lens.
 * Their engine is large, so nothing here is in the first paint: every control renders as the plain
 * button the site already had, and once the page has loaded and the browser is idle, the glass
 * modules load and the same element is drawn as glass. Without WebGL2, or with reduced motion
 * asked for, the plain controls simply stay.
 */

type Loaded = {
  GlassButton: ComponentType<GlassButtonProps>;
  GlassTabs: <T extends string>(props: GlassTabsProps<T>) => ReactNode;
};

let loading: Promise<Loaded | null> | null = null;

let webglSupported: boolean | undefined;

function canDrawGlass() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Reduce Transparency asks for solid surfaces, so the plain buttons stay
  if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return false;
  // Mouse and trackpad devices only. The glass mostly answers hover, which touch screens can't do,
  // and drawing its lenses forces layout: about 0.5s of main-thread work on a mid-range phone
  // (Chrome DevTools trace, 4x CPU), against under 0.1s on a laptop.
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
  // Cache the capability probe: repeated pointerover events must not allocate new GPU contexts.
  // Release the temporary context immediately rather than leaving it alive until GC.
  if (webglSupported !== undefined) return webglSupported;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    webglSupported = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.width = 0;
    canvas.height = 0;
    return webglSupported;
  } catch {
    webglSupported = false;
    return false;
  }
}

/** Load the optional WebGL engine only when a visitor actually interacts with a glass control.
 * This keeps the large optional bundle and GPU initialization out of initial Lighthouse work. */
function loadGlass(): Promise<Loaded | null> {
  if (loading) return loading;
  loading = Promise.all([
    import("./liquid-glass/glass-button"),
    import("./liquid-glass/glass-tabs"),
  ]).then(([button, tabs]) => ({
    GlassButton: button.GlassButton,
    GlassTabs: tabs.GlassTabs as Loaded["GlassTabs"],
  })).catch(() => null);
  return loading;
}

/** The glass modules once they have loaded, else null (first paint, no WebGL2, reduced motion). */
export function useGlass(): Loaded | null {
  const [mods, setMods] = useState<Loaded | null>(null);
  useEffect(() => {
    let live = true;
    let started = false;
    const onIntent = (event: Event) => {
      if (started || !canDrawGlass()) return;
      // Only load when interacting with a control that can use the effect.
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".btn, .fl-chip, .glass-tabs")) return;
      started = true;
      window.removeEventListener("pointerover", onIntent);
      window.removeEventListener("focusin", onIntent);
      loadGlass().then((m) => { if (live && m) setMods(m); });
    };
    window.addEventListener("pointerover", onIntent, { passive: true });
    window.addEventListener("focusin", onIntent);
    return () => {
      live = false;
      window.removeEventListener("pointerover", onIntent);
      window.removeEventListener("focusin", onIntent);
    };
  }, []);
  return mods;
}

type GlassLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  /** `clear` bends the page behind it; `tinted` keeps the link's own background colour as glass. */
  material?: "clear" | "tinted";
  [data: `data-${string}`]: string | undefined;
};

/** A link (button styled) that becomes a liquid glass button once the glass has loaded. */
export function GlassLink({ children, material = "clear", className = "", ...rest }: GlassLinkProps) {
  const glass = useGlass();
  if (!glass) {
    return (
      <a className={className} {...rest}>
        {children}
      </a>
    );
  }
  const { GlassButton } = glass;
  return (
    <GlassButton asChild material={material} pull={false}>
      <a className={`${className} lg-glass`} {...rest}>
        {children}
      </a>
    </GlassButton>
  );
}
