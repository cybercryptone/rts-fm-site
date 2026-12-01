import CursorWaveform from "./CursorWaveform";
import HudClock from "./HudClock";
import { SITE, STATS } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col overflow-hidden pt-28"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(216,218,222,0.85) 0%, rgba(216,218,222,0.45) 16%, rgba(216,218,222,0) 40%), radial-gradient(65% 60% at 80% 6%, rgba(255,255,255,0.4) 0%, transparent 60%), radial-gradient(55% 60% at 6% 2%, rgba(110,114,121,0.5) 0%, transparent 65%), linear-gradient(180deg, var(--ink) 0%, var(--bg) 100%)",
      }}
    >
      <div aria-hidden="true" className="hero-brushed-metal" />

      {/* The big orange spot behind the headline, split out of the section
          background so it can breathe: it fades almost out, then swells back. */}
      <div
        aria-hidden="true"
        className="hero-orange-pulse"
        style={{
          background:
            "radial-gradient(46% 52% at 40% 50%, rgba(224,74,63,0.4) 0%, rgba(224,74,63,0.15) 42%, rgba(224,74,63,0) 76%)",
        }}
      />

      <div
        aria-hidden="true"
        className="hero-glow"
        style={{
          width: "60%",
          height: "70%",
          left: "8%",
          top: "-10%",
          background:
            "radial-gradient(closest-side, rgba(110,114,121,0.65) 0%, transparent 70%)",
          animation: "drift-c 13s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-glow"
        style={{
          width: "55%",
          height: "65%",
          left: "22%",
          top: "18%",
          background:
            "radial-gradient(closest-side, rgba(224,74,63,0.6) 0%, transparent 72%)",
          animation: "drift-a 11s ease-in-out infinite, orange-fade 6.5s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-glow"
        style={{
          width: "45%",
          height: "50%",
          right: "4%",
          top: "-6%",
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.55) 0%, transparent 68%)",
          animation: "drift-b 15s ease-in-out infinite",
        }}
      />

      <CursorWaveform />

      {/* Studio HUD — channel/format readout top-left, geo + live UTC
          clock top-right, vertical dB scale beside the equalizer */}
      <div className="absolute left-6 top-[112px] hidden items-start gap-5 sm:flex sm:left-10">
        <span className="hud-reticle">+</span>
        <div className="hud-meta">
          <span>CH-01 // BROADCAST</span>
          <span>48.0 kHz / 24-BIT LINEAR PCM</span>
        </div>
      </div>

      <div className="absolute right-6 top-[112px] hidden items-start gap-5 sm:flex sm:right-10">
        <div className="hud-meta text-right">
          <span>LAT. 55.7558° N</span>
          <HudClock />
        </div>
        <span className="hud-reticle hud-reticle-pulse">+</span>
      </div>

      <div className="hud-axis hidden sm:flex">
        <span>+6 dB —</span>
        <span>0 dB —</span>
        <span>−12 dB —</span>
        <span>−24 dB —</span>
        <span>−∞ dB —</span>
      </div>

      <span className="crosshair bottom-16 left-6 hidden sm:block sm:left-10" />
      <span className="crosshair bottom-16 right-6 hidden sm:block sm:right-10" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 sm:px-10">
        <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-fg-dim">
          <span className="h-1.5 w-1.5 translate-x-[11px] rounded-full bg-accent" />
          {new Date().getFullYear() - SITE.founded} years · est. {SITE.founded}
        </div>

        <h1 className="mt-6 select-none font-headline text-[clamp(3.5rem,16vw,5rem)] leading-[0.85] text-fg sm:text-[13vw] md:text-[130px] lg:text-[165px]">
          RTS.FM
        </h1>

        <div className="mt-8 flex max-w-xl flex-col gap-4 sm:mt-10">
          <p className="max-w-[240px] font-headline text-[16px] font-bold uppercase leading-tight tracking-[-0.02em] text-fg sm:max-w-none sm:text-2xl">
            {SITE.tagline}
          </p>
          <p className="text-sm leading-relaxed text-fg sm:text-base">
            Independent internet radio and record label publishing audio-visual
            DJ sets recorded live in underground studios around the world
            since {SITE.founded} — invite-only, non-commercial, artist-run.
          </p>
        </div>

        <div
          className="stats-row no-scrollbar mt-8 flex snap-x gap-2 overflow-x-auto overscroll-x-contain sm:mt-10 sm:flex-wrap sm:overflow-visible sm:[mask-image:none]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, black 80%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, black 80%, transparent 100%)",
          }}
        >
          {STATS.map((s, i) => (
            <span
              key={s}
              className={`stat-pill shrink-0 snap-start whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim ${
                i === 0 || i === STATS.length - 1 ? "pill-warm" : "border-line"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div
        className="relative z-10 mx-auto mb-5 flex w-full max-w-[1400px] items-end justify-between px-6 sm:px-10"
        style={{ paddingBottom: "calc(64px + env(safe-area-inset-bottom))" }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
          recorded live in studios worldwide
        </span>
        <a
          href="#radio"
          aria-label="Scroll to radio section"
          className="animate-bob text-accent"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M4 8L10 14L16 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      <div className="h-[3px] w-full bg-accent" />
    </section>
  );
}
