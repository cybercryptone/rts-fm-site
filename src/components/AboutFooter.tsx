import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { SITE } from "@/lib/data";

// `tight` is for pages whose last block is a card with its own edge, where the
// usual top padding reads as a hole.
export default function AboutFooter({ tight = false }: { tight?: boolean }) {
  return (
    <footer id="about" className={`px-6 pb-32 sm:px-10 sm:pb-36 ${tight ? "pt-16" : "pt-24 sm:pt-32"}`}>
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-5xl">
              About
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">
              Launched in {SITE.founded}, {SITE.name} was one of
              the first internet radio projects built around live
              audio-visual sessions: DJ sets played and recorded live in
              underground studios, then published online. Invite-only
              and non-commercial from day one, it grew into a community of
              artists, listeners and studios spanning multiple cities, plus
              a record label pressing music from the people playing in our studios.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">
              Tech house, minimal house, minimal techno, electronica — no
              genre gatekeeping beyond that. If it moves a room after
              midnight, it belongs here.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/about"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                editorial standards &amp; contact →
              </Link>
              <Link
                href="/collaborate"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition-colors hover:text-fg"
              >
                collaborate with us →
              </Link>
              <Link
                href="/radio"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                radio, explained →
              </Link>
              <Link
                href="/artists"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                artist profiles →
              </Link>
              <Link
                href="/topics"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                topics →
              </Link>
            </div>
          </div>

          <SocialLinks />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {SITE.founded}—{new Date().getFullYear()} {SITE.name} — online underground radio
          </span>
          <span>est. {SITE.founded} · worldwide</span>
        </div>
      </div>
    </footer>
  );
}
