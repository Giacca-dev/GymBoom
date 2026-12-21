"use client";

import { useState } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { PlayIcon, XIcon } from "lucide-react";
import { ui } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type VideoModalProps = {
  /** ID del video YouTube */
  videoId: string;
  /** Titolo del video: titolo del dialog e `title` dell'iframe */
  title: string;
  /** Testo del pulsante ("inline": visibile; "overlay": aria-label) */
  label: string;
  /** "inline" = play circolare + label; "overlay" = grande play pulsante da posizionare sopra un'immagine */
  variant?: "inline" | "overlay";
  className?: string;
};

export function VideoModal({ videoId, title, label, variant = "inline", className }: VideoModalProps) {
  const [open, setOpen] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;

  function handleOpenChange(next: boolean) {
    // L'iframe parte in autoplay=1: l'apertura del modale equivale al play del video.
    if (next) {
      trackEvent("video_start", {
        video_title: title,
        video_provider: "youtube",
        video_position: variant === "overlay" ? "media_section" : "intro_section",
      });
    }
    setOpen(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {variant === "inline" ? (
        <DialogTrigger
          className={cn(
            "group inline-flex items-center gap-3 rounded-full text-sm font-semibold tracking-wide uppercase",
            className,
          )}
        >
          <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-boom text-ink transition-[background-color,box-shadow,scale] duration-300 ease-boom group-hover:bg-boom-600 group-hover:shadow-glow motion-safe:group-active:scale-[0.97]">
            <PlayIcon
              aria-hidden="true"
              className="ml-0.5 size-5 fill-current transition-[translate] duration-300 ease-boom motion-safe:group-hover:translate-x-0.5"
            />
          </span>
          <span className="underline-offset-4 group-hover:underline">{label}</span>
        </DialogTrigger>
      ) : (
        <DialogTrigger
          aria-label={label}
          className={cn(
            "group relative grid size-20 place-items-center rounded-full bg-boom text-ink shadow-glow transition-[background-color,scale] duration-300 ease-boom hover:bg-boom-600 motion-safe:hover:scale-105 motion-safe:active:scale-[0.97] sm:size-24",
            className,
          )}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-boom/50 motion-safe:animate-ping motion-safe:[animation-duration:2.2s]"
          />
          <span
            aria-hidden="true"
            className="absolute -inset-3 rounded-full border border-boom/40"
          />
          <PlayIcon
            aria-hidden="true"
            className="relative ml-1 size-8 fill-current transition-[translate] duration-300 ease-boom motion-safe:group-hover:translate-x-0.5 sm:size-9"
          />
        </DialogTrigger>
      )}

      <DialogPortal>
        <DialogOverlay className="bg-ink/85 supports-backdrop-filter:backdrop-blur-sm" />
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className="dark fixed top-1/2 left-1/2 z-50 w-[calc(100%_-_2rem)] max-w-[min(64rem,calc((100svh_-_7rem)*16/9))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-ink-2 text-white ring-1 ring-white/10 outline-none duration-200 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-5">
            <DialogTitle className="truncate font-sans text-sm font-semibold text-white/90">
              {title}
            </DialogTitle>
            <DialogClose
              aria-label={ui.closeVideo}
              className="grid size-11 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
            >
              <XIcon aria-hidden="true" className="size-5" />
            </DialogClose>
          </div>
          <div className="aspect-video w-full bg-black">
            {open ? (
              <iframe
                src={src}
                title={title}
                className="size-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : null}
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
