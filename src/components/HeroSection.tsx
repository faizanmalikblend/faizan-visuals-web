import Image from "next/image";

export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-page-margin md:px-12 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-px bg-dark-primary" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
              FAIZAN VISUALS — VIDEO EDITOR &amp; VISUAL ARTIST
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-dark-on-background uppercase text-balance">
            I TURN IDEAS INTO VISUAL STORIES.
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Crafting engaging videos with creative storytelling, precise editing and
            impactful visuals.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-secondary hover:text-dark-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                play_arrow
              </span>
              <span>VIEW MY WORK</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-high hover:border-dark-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>LET&apos;S WORK TOGETHER</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="relative overflow-hidden rounded-lg bg-dark-surface border border-dark-outline-variant">
            <div className="relative aspect-video w-full">
              <Image
                src="/images/studio.jpeg"
                alt="Professional dark video editing suite with color-graded timeline monitor and studio reference speakers"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-gutter-md px-gutter-lg py-3 bg-dark-surface border-t border-dark-outline-variant">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                POST-PRODUCTION &amp; COLOR SUITE
              </span>
              <span className="font-label text-label-sm text-dark-on-surface tabular-nums">
                4K / 24FPS / REC.709
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
