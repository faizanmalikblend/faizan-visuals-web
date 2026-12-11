"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/data/portfolio";
import { MobileDrawer } from "./MobileDrawer";

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-dark-background/95 backdrop-blur-sm border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-12 h-20 flex items-center justify-between gap-gutter-md">
          <a
            href="#top"
            className="inline-flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary rounded"
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-dark-primary shrink-0"
              aria-hidden="true"
            />
            <span className="font-headline text-title-lg tracking-wide text-dark-on-background uppercase">
              FAIZAN VISUALS
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-gutter-xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-background transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-secondary hover:text-dark-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Let&apos;s Work Together</span>
            </a>

            <button
              id="mobile-menu-open"
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
