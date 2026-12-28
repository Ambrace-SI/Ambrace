"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { useRef, useState } from "react";

import { AnimatedMark } from "@/components/brand/animated-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export type NavLink = { href: string; label: string };

/**
 * The bar across the top of every page: the logo (which replays its arrival
 * when pressed), the page's own links, and day or night. No account buttons:
 * "Try now" in the hero is the one way into the app.
 */
export function SiteHeader({ links = [] }: { links?: readonly NavLink[] }) {
  const [play, setPlay] = useState(0);
  const menu = useRef<HTMLElement>(null);

  return (
    <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-5">
      <Link
        href="/"
        aria-label="Ambrace, home"
        onClick={() => setPlay((n) => n + 1)}
        className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <AnimatedMark play={play} />
        <span className="font-heading text-[21px] font-semibold tracking-tight">
          ambrace
        </span>
      </Link>

      {links.length > 0 && (
        <nav
          aria-label="Main"
          className="hidden items-center gap-8 text-[15px] text-muted-foreground md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <div className="flex items-center gap-2.5">
        <ThemeToggle />
        {links.length > 0 && (
          <button
            type="button"
            popoverTarget="site-menu"
            aria-label="Menu"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
          >
            <MenuIcon className="size-[18px]" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* A popover: the browser closes it on Escape or a press elsewhere. */}
      {links.length > 0 && (
        <nav
          ref={menu}
          id="site-menu"
          popover="auto"
          aria-label="Menu"
          className="inset-x-4 top-20 bottom-auto m-0 max-h-[calc(100dvh-6rem)] w-auto rounded-3xl border bg-card p-3 text-foreground shadow-[0_24px_60px_-20px_rgb(11_11_16/0.5)] md:hidden"
        >
          {[...links, { href: "/product/#teachers", label: "For schools" }].map(
            (link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  menu.current?.hidePopover();
                  // Closing gives focus back to the button; a section on this
                  // page takes it, so the next Tab carries on from there.
                  const id = link.href.split("#")[1];
                  const target = id && document.getElementById(id);
                  if (!target) return;
                  target.tabIndex = -1;
                  target.focus({ preventScroll: true });
                }}
                className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-medium active:bg-foreground/5"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
