import Image from "next/image";
import { ABOUT_METRICS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-dark-outline-variant bg-dark-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <figure className="overflow-hidden rounded-lg bg-dark-surface-container border border-dark-outline-variant max-w-md mx-auto lg:mx-0">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/Faizan Malik Portfolio Poster.png"
                    alt="Faizan — Creative Video Editor and Visual Storyteller studio portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 448px"
                    className="object-cover"
                  />
                </div>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <Reveal delayMs={80}>
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
                    About Me
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
                    Editing With Intention, Rhythm &amp; Clarity.
                  </h2>
                </div>

                <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                  I&apos;m Faizan, an independent video editor and visual artist obsessed
                  with how pacing, sound design, and visual structure shape the way an
                  audience feels.
                </p>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
                  Whether shaping a 20-minute YouTube documentary or a 45-second brand
                  reel, every cut is intentional—removing friction, amplifying emotion,
                  and delivering finished films that represent your brand at its highest
                  standard.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                  {ABOUT_METRICS.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-gutter-xs">
                      <span className="font-headline text-headline-md text-dark-on-surface tabular-nums">
                        {metric.value}
                      </span>
                      <span className="font-body text-body-sm text-dark-on-surface-variant">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
