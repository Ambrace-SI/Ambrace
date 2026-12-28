"use client";

import { Play, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { quietAction } from "@/components/site/actions";
import { DEMO_FILM } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Opens the demo film over the page. Nothing is asked of YouTube until it is
 * opened, and closing it takes the player away, which also stops the sound.
 */
export function DemoFilm({
  poster = false,
  className,
}: {
  /** Show a large still of the film to press, in place of a button. */
  poster?: boolean;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
    // Otherwise the YouTube link, which comes first, would take the focus.
    closeButton.current?.focus();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={show}
        className={cn(
          "cursor-pointer",
          poster
            ? "group relative block w-full overflow-hidden rounded-3xl border border-[#3a3946] bg-[#0b0b10] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            : cn(quietAction, "gap-2.5"),
          className,
        )}
      >
        {poster ? (
          <>
            <Image
              src="/film-poster.webp"
              alt=""
              width={1600}
              height={900}
              className="h-auto w-full"
            />
            <span className="flex items-center gap-3.5 p-4 text-left sm:absolute sm:bottom-6 sm:left-6 sm:p-0">
              <span className="grid size-13 flex-none place-items-center rounded-full bg-[#ecebf2] text-[#0b0b10] transition-transform group-hover:scale-105 motion-reduce:transition-none sm:size-16">
                <Play aria-hidden className="ml-0.5 size-5 fill-current" />
              </span>
              <span className="text-lg font-medium">
                See Ambrace in action
                <span className="block text-sm font-normal text-[#c4c2cd]">
                  {DEMO_FILM.length}
                </span>
              </span>
            </span>
          </>
        ) : (
          <>
            <Play aria-hidden className="size-4 fill-current" />
            See Ambrace in action
          </>
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label="Ambrace demo film"
        onClose={() => setOpen(false)}
        // The dialog has no padding of its own, so a click that lands on it,
        // and not on what is inside, was on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto w-[min(94vw,72rem,calc((100dvh-9rem)*16/9))] max-w-none rounded-2xl bg-[#0b0b10] text-white backdrop:bg-black/80"
      >
        <div className="p-2 sm:p-3">
          <div className="flex items-center justify-between gap-4 pb-2 pl-2">
            <a
              href={DEMO_FILM.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
            >
              Watch on YouTube
            </a>
            <button
              type="button"
              ref={closeButton}
              onClick={close}
              aria-label="Close the film"
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            {open && (
              <iframe
                src={DEMO_FILM.player}
                title={DEMO_FILM.title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                // YouTube refuses to play without knowing which site asks.
                referrerPolicy="strict-origin-when-cross-origin"
                className="size-full border-0"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
