"use client";

import Link from "next/link";
import { useRef } from "react";
import { nav, site } from "@/content/site";
import { Icon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header data-region="navigation" className="sticky top-0 z-20 border-b border-line bg-ground">
      <div className="flex h-14 items-center justify-between gap-4 px-4">
        <Link href="/" className="title rounded py-2 text-[1.0625rem]">
          {site.name}
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link href={`/#${item.id}`} className="block rounded-lg px-3 py-2 font-[520] transition-colors hover:bg-sunk">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded-lg hover:bg-sunk lg:hidden"
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ground text-ink"
      >
        <div className="flex h-14 items-center justify-between px-4">
          <span className="title text-[1.0625rem]">{site.name}</span>
          <button type="button" onClick={close} aria-label="Close menu" className="grid size-11 place-items-center rounded-lg hover:bg-sunk">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Menu" className="px-4 pt-4 pb-8">
          <ul>
            {nav.map((item) => (
              <li key={item.id} className="border-t border-line">
                <Link href={`/#${item.id}`} onClick={close} className="display block py-3 text-[clamp(1.75rem,7svh,2.75rem)] leading-tight">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn btn-solid mt-6 w-full" href={site.resume} download>
            Download resume <Icon name="down" size={18} />
          </a>
        </nav>
      </dialog>
    </header>
  );
}
