"use client";

import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio";

interface ProjectCardProps {
  project: PortfolioProject;
  onPreview: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, onPreview }: ProjectCardProps) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onPreview(project);
    }
  };

  return (
    <article
      tabIndex={0}
      role="button"
      aria-label={`Preview ${project.title} (${project.category}, ${project.duration})`}
      onClick={() => onPreview(project)}
      onKeyDown={handleKeyDown}
      className="portfolio-card group flex flex-col overflow-hidden rounded-lg bg-dark-surface-container-low border border-dark-outline-variant cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary w-full"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-dark-background">
        <Image
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-background/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-dark-background/90 border border-dark-outline-variant text-dark-on-background font-label text-label-sm group-hover:border-dark-primary transition-colors duration-state-change">
            <span
              className="material-symbols-outlined text-title-md text-dark-primary"
              aria-hidden="true"
            >
              play_circle
            </span>
            <span>Preview Edit</span>
          </span>
          <span className="px-2.5 py-1 rounded bg-dark-background/90 text-dark-on-background font-label text-label-sm tabular-nums">
            {project.duration}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm p-gutter-lg flex-1">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h3 className="font-title text-title-lg text-dark-on-surface group-hover:text-dark-primary transition-colors duration-state-change">
            {project.title}
          </h3>
          <span className="shrink-0 px-2.5 py-0.5 rounded bg-dark-background border border-dark-outline-variant font-label text-label-sm text-dark-primary">
            {project.category}
          </span>
        </header>
        <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
          {project.description}
        </p>
      </div>
    </article>
  );
}
