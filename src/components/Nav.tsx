"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import EqualizerLogo from "./EqualizerLogo";

const LINKS = [
  { href: "/#radio", label: "radio" },
  { href: "/#label", label: "label" },
  { href: "/blog", label: "blog" },
  { href: "/artists", label: "artists" },
  { href: "/festivals", label: "festivals" },
  { href: "/#about", label: "about" },
  { href: "/collaborate", label: "collaborate" },
];

// Only /blog, /artists, /festivals and /collaborate are real routes (the rest
// are homepage anchors), so this is the one place "active" means anything beyond a
// same-page jump.
function isLinkActive(href: string, pathname: string | null): boolean {
  return (
    ["/blog", "/artists", "/festivals", "/collaborate"].includes(href) &&
    !!pathname?.startsWith(href)
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" className="h-2.5 w-2.5 fill-accent">
      <path d="M1 0.5 9.5 5 1 9.5Z" />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg tracking-tight text-fg"
        >
          {/* 30.7px puts the bars exactly 1.5px apart (3 device pixels on retina).
              At other sizes the thin bars beat against the pixel grid and fade in patches. */}
          <EqualizerLogo
            className="h-[30.7px] w-auto aspect-[1685/1865]"
            fill="currentColor"
            animated={false}
          />
          RTS.FM
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-8 font-mono text-xs uppercase tracking-[0.18em] text-fg-dim lg:flex">
          {LINKS.map((l) => {
            const isActive = isLinkActive(l.href, pathname);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative transition-colors hover:text-fg ${
                  isActive ? "font-semibold text-fg" : ""
                }`}
              >
                {isActive && (
                  <span className="absolute -top-3 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />
                )}
                {l.label}
              </Link>
            );
          })}
          <a
            href="https://www.youtube.com/@rts_fm"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-[#2b2e34] px-4 py-2 text-bg transition-colors hover:bg-fg"
          >
            <PlayMark />
            watch on youtube
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-px w-5 bg-fg transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-fg transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-6 py-6 font-mono text-sm uppercase tracking-[0.18em] text-fg-dim lg:hidden">
          <div className="flex flex-col gap-5">
            {LINKS.map((l) => {
              const isActive = isLinkActive(l.href, pathname);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`hover:text-fg ${isActive ? "font-semibold text-fg" : ""}`}
                >
                  {l.label}
                </Link>
              );
            })}
            <a
              href="https://www.youtube.com/@rts_fm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 self-start rounded-full bg-[#2b2e34] px-5 py-3 text-bg"
            >
              <PlayMark />
              watch on youtube
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
