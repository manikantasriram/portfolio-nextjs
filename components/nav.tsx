"use client";

import { ArrowRight, ArrowUp, Download, Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { startLazySections } from "@/lib/lazy-sections";
import { subscribeScroll, useActiveSection } from "@/lib/scroll-store";
import { navLinks, sectionMeta, site } from "@/lib/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const section = useActiveSection();
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLLIElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);

  // progress bar and border are updated in the DOM directly to avoid re-renders while scrolling
  useEffect(
    () =>
      subscribeScroll(({ progress }) => {
        if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
        const stuck = String(progress > 0);
        if (navRef.current && navRef.current.dataset.stuck !== stuck) navRef.current.dataset.stuck = stuck;
      }),
    [],
  );

  useEffect(() => startLazySections(), []);

  // position the active-link highlight; CSS handles the transition
  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;
    const place = () => {
      const link = list.querySelector<HTMLElement>('a[aria-current="true"]');
      if (!link) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.height = `${link.offsetHeight}px`;
      pill.style.opacity = "1";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [section]);

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!open || !sheet) return;
    sheet.showModal();
    sheet.scrollTop = 0;
    sheet.querySelector<HTMLAnchorElement>("ul a")?.focus({ preventScroll: true });
    const desktop = window.matchMedia("(min-width: 861px)");
    const onDesktop = () => {
      if (desktop.matches) sheet.close();
    };
    desktop.addEventListener("change", onDesktop);
    return () => desktop.removeEventListener("change", onDesktop);
  }, [open]);

  return (
    <nav ref={navRef} className="nav" aria-label="Primary">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="logo" aria-label="Manikanta Sriram, back to top">
          <i aria-hidden="true">&lt;</i>Manikanta Sriram<i aria-hidden="true"> /&gt;</i>
        </a>
        <div className="flex items-center gap-2">
          <ul ref={listRef} className="links">
            <li ref={pillRef} className="pill" role="presentation" aria-hidden="true" />
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={section === l.id ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="ib burger"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={21} aria-hidden="true" />
          </button>
          <dialog
            ref={sheetRef}
            id="menu"
            className="nav-sheet"
            aria-label="Navigation"
            onClose={() => setOpen(false)}
            onClick={(event) => {
              const sheet = event.currentTarget;
              if (event.target === sheet && event.clientX < sheet.getBoundingClientRect().left) sheet.close();
            }}
          >
            {open && (
              <>
                <div className="nav-sheet-head">
                  <h2><span aria-hidden="true">{"// "}</span>Navigation</h2>
                  <button type="button" className="ib" aria-label="Close navigation menu" onClick={() => sheetRef.current?.close()}>
                    <X size={21} aria-hidden="true" />
                  </button>
                </div>
                <ul>
                  {navLinks.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={section === id ? "location" : undefined}
                        onClick={() => sheetRef.current?.close()}
                      >
                        <span aria-hidden="true">{sectionMeta(id).number}</span>
                        {label}
                        <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="nav-sheet-foot">
                  <a className="btn main" href={site.resume} download={site.resumeFile}>
                    Download resume <Download size={18} aria-hidden="true" />
                  </a>
                  <a className="ib" href="#top" aria-label="Back to top" onClick={() => sheetRef.current?.close()}>
                    <ArrowUp size={20} aria-hidden="true" />
                  </a>
                </div>
              </>
            )}
          </dialog>
        </div>
      </div>
      <span ref={barRef} className="progress" aria-hidden="true" />
    </nav>
  );
}
