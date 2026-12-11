"use client";

import { useEffect, useRef } from "react";
import { NAV_LINKS } from "@/data/portfolio";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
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

  const handleNavClick = () => {
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="mobile-drawer"
      aria-labelledby="mobile-drawer-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="drawer-dialog ml-auto mr-0 my-0 h-full max-h-none w-72 bg-dark-surface border-l border-dark-outline-variant text-dark-on-surface p-gutter-lg"
    >
      <header className="flex items-center justify-between pb-gutter-lg border-b border-dark-outline-variant mb-gutter-lg">
        <h2
          id="mobile-drawer-title"
          className="font-headline text-title-lg text-dark-on-surface uppercase"
        >
          FAIZAN VISUALS
        </h2>
        <button
          id="mobile-menu-close"
          type="button"
          onClick={handleNavClick}
          aria-label="Close navigation menu"
          autoFocus
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={handleNavClick}
            className="mobile-nav-link font-label text-label-lg text-dark-on-surface hover:text-dark-primary py-2 transition-colors duration-state-change"
          >
            {link.label}
          </a>
        ))}

        <div className="pt-gutter-md mt-gutter-sm border-t border-dark-outline-variant">
          <a
            href="#contact"
            onClick={handleNavClick}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-secondary hover:text-dark-on-secondary"
          >
            Let&apos;s Work Together
          </a>
        </div>
      </nav>
    </dialog>
  );
}
