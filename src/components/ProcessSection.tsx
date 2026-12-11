import { PROCESS_STEPS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-dark-outline-variant bg-dark-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-12 flex flex-col gap-gutter-xl">
        <Reveal>
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
              Workflow
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-background text-balance">
              My Creative Process
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              A clear, reliable four-step workflow designed to take your raw footage
              from concept to final master without guesswork.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {PROCESS_STEPS.map((item, index) => (
            <Reveal key={item.step} delayMs={index * 60} className="flex">
              <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container-low border border-dark-outline-variant transition-colors duration-state-change hover:bg-dark-surface-container hover:border-dark-outline w-full">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-dark-background border border-dark-outline-variant font-label text-label-sm text-dark-primary tabular-nums">
                    {item.step}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-lg text-dark-on-surface-variant"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
