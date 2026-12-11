import { SERVICES } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-dark-outline-variant bg-dark-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-12 flex flex-col gap-gutter-xl">
        <Reveal>
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
              What I Do
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-background text-balance">
              My Services
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Tailored post-production built for creators, founders, and brands who
              value clarity, retention, and visual polish.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-gutter-lg items-stretch">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delayMs={index * 60}
              className={`${service.colSpanClass} flex`}
            >
              <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container-low border border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container hover:border-dark-outline w-full">
                <div className="w-11 h-11 rounded bg-dark-background border border-dark-outline-variant flex items-center justify-center text-dark-primary">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-dark-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {service.subtitle}
                  </p>
                </header>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
