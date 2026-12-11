"use client";

import { useRef, useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("All");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % PORTFOLIO_CATEGORIES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + PORTFOLIO_CATEGORIES.length) % PORTFOLIO_CATEGORIES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PORTFOLIO_CATEGORIES.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextCategory = PORTFOLIO_CATEGORIES[nextIndex];
    setSelectedCategory(nextCategory);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="portfolio"
      className="border-t border-dark-outline-variant bg-dark-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-12 flex flex-col gap-gutter-xl">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
                Selected Work
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
                My Portfolio
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
                A curated showcase of creator documentaries, high-retention YouTube
                edits, multi-cam podcasts, and short-form brand stories. Click any
                project to launch a preview.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="shrink-0">
              <div
                id="portfolio-filters"
                role="tablist"
                aria-label="Portfolio categories"
                className="flex flex-wrap items-center gap-gutter-sm"
              >
                {PORTFOLIO_CATEGORIES.map((category, idx) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setSelectedCategory(category)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                        isSelected
                          ? "bg-dark-primary text-dark-on-primary"
                          : "bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface hover:border-dark-outline"
                      }`}
                    >
                      <span>{category}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Large Video Thumbnail Gallery */}
        <div
          id="portfolio-grid"
          role="region"
          aria-live="polite"
          aria-label="Portfolio projects"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch"
        >
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 50} className="flex">
              <ProjectCard project={project} onPreview={onSelectProject} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
