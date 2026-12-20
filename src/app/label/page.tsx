import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import AboutFooter from "@/components/AboutFooter";
import { RELEASES, SITE } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/schema";

const BANDCAMP = "https://rtsfm.bandcamp.com/";
const title = "RTS.FM Label: Releases and Catalogue";
const description = `RTS.FM Label is the record arm of the RTS.FM radio project: ${RELEASES.length} numbered releases, RTSFM001 to ${RELEASES[0].cat}, with artists and Bandcamp links.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/label" },
  openGraph: {
    type: "website",
    url: "/label",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

// Artists who have a profile on this site, keyed by catalogue number. Only
// profiles that already exist are linked; the rest show as plain names.
const PROFILES: Record<string, { name: string; slug: string }[]> = {
  RTSFM019: [{ name: "Techu", slug: "techu" }],
  RTSFM015: [{ name: "Ilya Schulz", slug: "ilya-schulz" }],
  RTSFM014: [{ name: "Hugobeat", slug: "hugobeat" }],
  RTSFM013: [{ name: "Type B.", slug: "type-b" }],
  RTSFM012: [{ name: "Soultape", slug: "soultape" }],
  RTSFM011: [
    { name: "Victor Polo", slug: "victor-polo" },
    { name: "Genning", slug: "genning" },
    { name: "Nemec", slug: "nemec" },
    { name: "Nicolas Barnes", slug: "nicolas-barnes" },
  ],
  RTSFM009: [{ name: "Nicolas Barnes", slug: "nicolas-barnes" }],
  RTSFM008: [{ name: "Nemec", slug: "nemec" }],
  RTSFM003: [{ name: "Victor Polo", slug: "victor-polo" }],
  RTSFM002: [{ name: "Genning", slug: "genning" }],
};

const FAQ = [
  {
    question: "What is the RTS.FM label?",
    answer: `The RTS.FM label is the record arm of the ${SITE.name} internet radio project. It releases music from artists in the radio community as numbered digital releases on Bandcamp, from RTSFM001 to ${RELEASES[0].cat}.`,
  },
  {
    question: "Where can I buy RTS.FM label releases?",
    answer: `On the label's Bandcamp page at rtsfm.bandcamp.com. Every release on this page links to its own Bandcamp page, where it can be streamed and bought as a digital download.`,
  },
  {
    question: "How do I send a demo to the RTS.FM label?",
    answer: `The label lists its demo contact on the main Bandcamp page. If you also want to play a set for the radio, use the collaborate page on this site.`,
  },
  {
    question: "What music does the label release?",
    answer: `Bandcamp tags recent releases as deep house, minimal house, house and electronic, with Moscow listed as the label's location. The radio side of the project plays tech house, minimal house, minimal techno and electronica.`,
  },
];

const labelJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RTS.FM Label",
  alternateName: ["RTSFM", "RTS.FM Records"],
  url: `${SITE.url}/label`,
  description,
  parentOrganization: { "@type": "Organization", name: SITE.name, url: SITE.url },
  sameAs: [BANDCAMP, "https://www.lyramusic.io/artist/rtsfm-label", "https://www.instagram.com/rts.fm.label/"],
};

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Label", path: "/label" },
]);

export default function LabelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(labelJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Nav />
      <main className="flex-1" style={{ paddingTop: "calc(var(--nav-height) + 3rem)" }}>
        <div className="px-6 sm:px-10">
          <div className="mx-auto max-w-[760px]">
            <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-fg-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              label
            </div>
            <h1 className="mt-[18px] font-display text-4xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-5xl">
              RTS.FM Label
            </h1>
            <p className="mt-8 text-sm leading-relaxed text-fg-dim sm:text-base">
              The RTS.FM label is the record arm of the {SITE.name}{" "}
              <Link
                href="/radio"
                className="text-fg underline decoration-line underline-offset-4 hover:text-accent"
              >
                internet radio
              </Link>
              . It puts out music from artists in the radio community as numbered digital
              releases, {RELEASES[RELEASES.length - 1].cat} through {RELEASES[0].cat}, all
              on{" "}
              <a
                href={BANDCAMP}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-line underline-offset-4 hover:text-accent"
              >
                Bandcamp
              </a>
              . Recent releases are tagged deep house, minimal house, house and electronic.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-fg-dim sm:text-base">
              Several of the artists below also have a profile on this site, with what the
              release pages and other public sources say about them.
            </p>
          </div>
        </div>

        <section className="px-6 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-[1400px]">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.01em] text-fg sm:text-3xl">
              All {RELEASES.length} releases
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4">
              {RELEASES.map((r) => (
                <li key={r.cat}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-xl border border-line bg-bg-elevated transition-colors hover:border-accent/60"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- self-hosted label cover art (public/images/covers); small fixed-size tiles, not worth Next/Image */}
                    <img
                      src={r.cover}
                      alt={`${r.cat} cover art: ${r.artist}${r.title ? `, ${r.title}` : ""}`}
                      width={600}
                      height={600}
                      loading="lazy"
                      className="aspect-square w-full object-cover text-[0px] transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
                    {r.cat}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold uppercase leading-tight tracking-[-0.01em] text-fg sm:text-base">
                    {r.artist}
                  </p>
                  {r.title && <p className="mt-1 text-xs text-fg-dim">{r.title}</p>}
                  {PROFILES[r.cat] && (
                    <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                      {PROFILES[r.cat].map((p) => (
                        <Link
                          key={p.slug}
                          href={`/artists/${p.slug}`}
                          className="text-fg-dim transition-colors hover:text-accent"
                        >
                          {p.name} profile →
                        </Link>
                      ))}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="px-6 pb-24 sm:px-10 sm:pb-32">
          <div className="mx-auto max-w-[760px]">
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.01em] text-fg">
              Frequently asked questions
            </h2>
            <dl className="mt-6 flex flex-col gap-6">
              {FAQ.map((item) => (
                <div key={item.question}>
                  <dt className="font-display text-base font-bold tracking-[-0.01em] text-fg">
                    {item.question}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-fg-dim sm:text-base">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={BANDCAMP}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                full catalogue on bandcamp →
              </a>
              <Link
                href="/radio"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                the radio →
              </Link>
              <Link
                href="/collaborate"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                play a set →
              </Link>
              <Link
                href="/artists"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
              >
                artist profiles →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <AboutFooter />
    </>
  );
}
