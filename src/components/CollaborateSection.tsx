import Link from "next/link";
import { COLLAB_TOPICS } from "@/lib/collaborate";

export default function CollaborateSection() {
  // A graphite card on the light page, so it is not scrolled past and the sections
  // around it keep their rhythm. --line is overridden inside the card because
  // globals.css sets border colours from it.
  return (
    <section id="collaborate" className="px-4 pt-16 sm:px-10">
      <div className="mx-auto max-w-[1400px] rounded-3xl bg-[#2b2e34] px-6 py-10 text-bg [--line:rgba(216,218,222,0.24)] sm:px-12 sm:py-14">
        <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-bg/70">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          open to collaborations
        </div>
        <h2 className="mt-[18px] font-display text-4xl font-bold uppercase tracking-[-0.02em] sm:text-6xl">
          <span className="block">Got an idea?</span>
          <span className="block text-accent">Write to us.</span>
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-bg/80 sm:text-base">
          We like working with people. Tell us what you have in mind, even if it fits none of these.
        </p>

        <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {COLLAB_TOPICS.map((t) => (
            <li key={t.id} className="border-t border-line">
              <Link href={`/collaborate?topic=${t.id}#write`} className="group flex items-center justify-between gap-4 py-5">
                <span>
                  <span className="block font-display text-lg font-bold uppercase tracking-[-0.01em] transition-colors group-hover:text-accent">
                    {t.title}
                  </span>
                  <span className="mt-1 block text-xs text-bg/75">{t.who}</span>
                </span>
                <span aria-hidden="true" className="text-accent">→</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/collaborate#write"
          className="mt-8 inline-block rounded-full border border-accent bg-accent px-10 py-4 font-mono text-xs uppercase tracking-[0.18em] text-fg transition-colors hover:bg-transparent hover:text-accent"
        >
          send
        </Link>
      </div>
    </section>
  );
}
