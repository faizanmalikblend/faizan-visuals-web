"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioProject } from "@/data/portfolio";

interface VideoPreviewModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onBookSimilar: (project: PortfolioProject) => void;
}
function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? 'https://www.youtube.com/embed/${match[1]}' : null;
}
function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function VideoPlayer({ project }: { project: PortfolioProject }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const nextTime = Number(event.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
const embedUrl = getYouTubeEmbedUrl(project.videoUrl);

  if (embedUrl) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-dark-background border border-dark-outline-variant group">
        <iframe
          src={embedUrl}
          title={project.title || "YouTube Video Preview"}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-md bg-dark-background border border-dark-outline-variant group">
      <video
        ref={videoRef}
        src={project.videoUrl}
        poster={project.imageUrl}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
        className="w-full h-full object-cover cursor-pointer"
      />

      {/* Center Play / Pause Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-state-change ${
          isPlaying
            ? "bg-dark-background/10 opacity-0 group-hover:opacity-100"
            : "bg-dark-background/40 opacity-100"
        }`}
      >
        <button
          id="preview-play-toggle"
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video preview" : "Play video preview"}
          className="pointer-events-auto inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-primary text-dark-on-primary transition-transform duration-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {isPlaying ? "pause" : "play_arrow"}
          </span>
        </button>
      </div>

      {/* Studio Scrubber Bar */}
      <div className="absolute bottom-0 inset-x-0 px-gutter-md py-3 bg-dark-background/90 border-t border-dark-outline-variant flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="inline-flex items-center justify-center text-dark-on-background hover:text-dark-primary transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {isPlaying ? "pause" : "play_arrow"}
          </span>
        </button>

        <span className="font-label text-label-sm text-dark-on-background tabular-nums shrink-0">
          {formatTimecode(currentTime)}
        </span>

        <div className="relative flex-1 flex items-center">
          <div className="w-full h-1.5 rounded-full bg-dark-surface-container-high overflow-hidden">
            <div
              className="h-full bg-dark-primary rounded-full transition-[width] duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <input
            type="range"
            aria-label="Seek video timeline"
            min={0}
            max={duration || 1}
            step={0.05}
            value={currentTime}
            onChange={handleSeek}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums shrink-0">
          {duration > 0 ? formatTimecode(duration) : project.duration}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="inline-flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-background transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {isMuted ? "volume_off" : "volume_up"}
          </span>
        </button>
      </div>
    </div>
  );
}

export function VideoPreviewModal({
  project,
  onClose,
  onBookSimilar,
}: VideoPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.querySelector("video")?.pause();
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.querySelector("video")?.pause();
      onClose();
    };

    // Fallback light-dismiss for browsers without native closedby="any"
    const handleBackdropClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="video-preview-modal"
      aria-labelledby="preview-modal-title"
      aria-describedby="preview-modal-category preview-modal-desc"
      {...({ closedby: "any" } as Record<string, string>)}
      className="preview-dialog m-auto w-[calc(100%-24px)] max-w-3xl rounded-lg bg-dark-surface border border-dark-outline-variant text-dark-on-surface p-0"
    >
      <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <span
            id="preview-modal-category"
            className="font-label text-label-sm uppercase tracking-wider text-dark-primary"
          >
            {project?.category ?? ""}
          </span>
          <h1
            id="preview-modal-title"
            className="font-headline text-headline-md text-dark-on-surface"
          >
            {project?.title ?? ""}
          </h1>
        </div>
        <button
          id="preview-modal-close"
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close video preview"
          autoFocus
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="p-gutter-lg flex flex-col gap-gutter-md">
        {project ? <VideoPlayer key={project.id} project={project} /> : null}

        <p id="preview-modal-desc" className="font-body text-body-md text-dark-on-surface-variant">
          {project?.description ?? ""}
        </p>
        <p id="preview-modal-notes" className="font-label text-label-sm text-dark-on-surface">
          {project?.notes ?? ""}
        </p>
      </div>

      <footer className="flex flex-wrap items-center justify-end gap-gutter-sm p-gutter-lg border-t border-dark-outline-variant">
        <button
          id="preview-modal-cancel"
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="px-gutter-md py-2.5 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-high transition-colors duration-state-change"
        >
          Close
        </button>
        <button
          id="preview-book-cta"
          type="button"
          onClick={() => {
            if (!project) return;
            dialogRef.current?.querySelector("video")?.pause();
            dialogRef.current?.close();
            onBookSimilar(project);
          }}
          className="px-gutter-lg py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors duration-state-change"
        >
          Book Similar Edit
        </button>
      </footer>
    </dialog>
  );
}
