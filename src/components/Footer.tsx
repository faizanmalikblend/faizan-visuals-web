import { SOCIAL_LINKS } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface py-12">
      <div className="max-w-7xl mx-auto px-page-margin md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <div className="inline-flex items-center gap-gutter-sm">
            <span className="w-2 h-2 rounded-full bg-dark-primary" aria-hidden="true" />
            <span className="font-headline text-title-lg text-dark-on-surface uppercase">
              FAIZAN VISUALS
            </span>
          </div>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Video Editor &amp; Creative Visual Artist — Storytelling, Pacing &amp; Visual Craft.
          </p>
        </div>

        <nav aria-label="Social media links" className="flex flex-wrap items-center gap-gutter-lg">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="font-body text-body-sm text-dark-on-surface-variant">
          © 2026 FAIZAN VISUALS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
