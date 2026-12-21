import Link from "next/link";
import { RELEASES } from "@/lib/data";
import LabelCarousel from "@/components/LabelCarousel";

export default function LabelSection() {
  return (
    <section id="label" className="border-b border-line px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-5xl">
            Label
          </h2>
          <a
            href="https://rtsfm.bandcamp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
          >
            full catalog on bandcamp →
          </a>
        </div>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">
          Releases from the RTS.FM roster.{" "}
          <Link
            href="/label"
            className="text-fg underline decoration-line underline-offset-4 hover:text-accent"
          >
            About the label and all {RELEASES.length} releases
          </Link>
          .
        </p>

        <LabelCarousel>
          {RELEASES.map((r) => (
            <a
              key={r.cat}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex aspect-square w-[62vw] max-w-[320px] shrink-0 snap-start flex-col sm:w-[300px] lg:w-[calc((100%-3rem)/4)] lg:max-w-none justify-between overflow-hidden rounded-xl border border-line bg-bg-elevated transition-colors hover:border-accent/60"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- self-hosted label cover art (public/images/covers); small fixed-size tiles, not worth Next/Image */}
              <img
                src={r.cover}
                alt={`${r.artist} — ${r.cat} cover art`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover text-[0px] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent" />

              <div className="relative flex items-start justify-between p-4 sm:p-5">
                <span className="rounded bg-bg-elevated/80 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg backdrop-blur-sm">
                  {r.cat}
                </span>
                <svg
                  className="h-3.5 w-3.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M3 11L11 3M11 3H4M11 3V10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="relative p-4 sm:p-5">
                <p className="font-display text-sm font-bold uppercase leading-tight tracking-[-0.01em] text-white sm:text-base">
                  {r.artist}
                </p>
                {r.title && (
                  <p className="mt-1 text-[11px] text-white/70 sm:text-xs">
                    {r.title}
                  </p>
                )}
              </div>
            </a>
          ))}
        </LabelCarousel>
      </div>
    </section>
  );
}
