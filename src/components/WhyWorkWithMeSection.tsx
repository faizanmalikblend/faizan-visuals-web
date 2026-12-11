import { WHY_WORK_ITEMS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function WhyWorkWithMeSection() {
  return (
    <section className="border-t border-dark-outline-variant bg-dark-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-page-margin md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <Reveal>
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
                  The Standard
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
                  Why Work With Me
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
                  Clients partner with FAIZAN VISUALS for agency-grade craft with the
                  agility and personal attention of a dedicated creative collaborator.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 flex flex-col divide-y divide-dark-outline-variant border-y border-dark-outline-variant">
            {WHY_WORK_ITEMS.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 45}>
                <div className="py-5 flex items-start gap-gutter-md">
                  <span
                    className="material-symbols-outlined text-title-lg text-dark-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
