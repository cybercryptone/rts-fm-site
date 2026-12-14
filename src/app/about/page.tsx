import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import AboutFooter from "@/components/AboutFooter";
import { SITE } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/schema";

const description =
  "Who runs RTS.FM, how the editorial team sources and corrects the blog, and how to reach us.";

export const metadata: Metadata = {
  title: "About & Editorial Standards",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About & Editorial Standards — RTS.FM",
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About & Editorial Standards — RTS.FM",
    description,
    images: ["/og-image.jpg"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact RTS.FM",
  url: `${SITE.url}/about`,
  mainEntity: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${SITE.url}/collaborate`,
    },
  },
};

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Nav />
      <main
        className="flex-1 px-6 pb-24 sm:px-10 sm:pb-32"
        style={{ paddingTop: "calc(var(--nav-height) + 4rem)" }}
      >
        <div className="mx-auto max-w-[760px]">
          <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-fg-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            masthead
          </div>
          <h1 className="mt-[18px] font-display text-4xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-5xl">
            About RTS.FM
          </h1>

          <p className="mt-8 text-sm leading-relaxed text-fg-dim sm:text-base">
            {SITE.name} launched in {SITE.founded} as one of the first internet radio
            projects built around live audio-visual sessions: DJ sets played and
            recorded live in underground studios, then published online.
            Invite-only and non-commercial from day one, it grew into a community of
            artists, listeners and studios spanning multiple cities, plus a record
            label pressing music from the people playing in our studios. No outside
            investment, no ad sales, no sponsor logos on the site.{" "}
            <Link href="/radio" className="text-fg underline decoration-line underline-offset-4 hover:text-accent">
              How the radio works
            </Link>
            .
          </p>
          <p className="mt-4 text-sm leading-relaxed text-fg-dim sm:text-base">
            {SITE.name}, also written RTS FM or RTSFM, is an independent internet radio
            project and record label. It is not affiliated with the Swiss public
            broadcaster RTS or with the FM radio stations that use the name RTS FM in
            southern France.
          </p>

          <h2 className="mt-10 font-display text-xl font-bold uppercase tracking-[-0.01em] text-fg">
            What We Cover
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-fg-dim sm:text-base">
            Alongside the archive channel and label catalog, RTS.FM publishes an editorial
            blog covering underground electronic music culture: club and festival
            news, label stories, artist profiles, and the industry stories that
            actually affect people who make and play this music. Every article is
            written by the RTS.FM Editorial Desk, the site&apos;s own editorial team, sourced from public,
            verifiable reporting cited inline with links to the original outlets, and
            never copied or paraphrased wholesale from a single source.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-fg-dim sm:text-base">
            We are not a wire service and don&apos;t claim to break news first. What we
            aim for is context an underground audience won&apos;t get from a generic
            aggregator: why a story matters to people who actually go out, buy vinyl,
            or run a label themselves.
          </p>

          <h2 className="mt-10 font-display text-xl font-bold uppercase tracking-[-0.01em] text-fg">
            Corrections &amp; Accuracy
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-fg-dim sm:text-base">
            We check facts against primary sources before publishing and avoid
            reporting a number, quote, or claim we can&apos;t verify. Mistakes still
            happen. If you spot one, tell us and we&apos;ll fix it: factual corrections
            are made directly in the article as soon as they&apos;re confirmed, with no
            attempt to quietly bury the original error.
          </p>

          <h2 className="mt-10 font-display text-xl font-bold uppercase tracking-[-0.01em] text-fg">
            Contact
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-fg-dim sm:text-base">
            To propose a collaboration, send a tip or report a mistake, use the{" "}
            <Link
              href="/collaborate"
              className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              form on our collaborate page
            </Link>
            . It comes straight to the team, and we read everything. News and new sets go out on{" "}
            <a
              href="https://t.me/rtsfm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-soft"
            >
              our Telegram channel
            </a>
            .
          </p>
        </div>
      </main>
      <AboutFooter />
    </>
  );
}
