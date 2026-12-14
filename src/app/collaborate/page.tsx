import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AboutFooter from "@/components/AboutFooter";
import CollaborateForm from "@/components/CollaborateForm";
import { COLLAB_TOPICS } from "@/lib/collaborate";
import { breadcrumbJsonLd } from "@/lib/schema";

const description =
  "Play a set, open your studio, send a demo, plan a night or pitch a story. Tell RTS.FM what you have in mind.";

export const metadata: Metadata = {
  title: "Collaborate With Us",
  description,
  alternates: { canonical: "/collaborate" },
  openGraph: {
    type: "website",
    url: "/collaborate",
    title: "Collaborate With RTS.FM",
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Collaborate With RTS.FM",
    description,
    images: ["/og-image.jpg"],
  },
};

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Collaborate", path: "/collaborate" },
]);

export default function CollaboratePage() {
  return (
    <>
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
            open to collaborations
          </div>
          <h1 className="mt-[18px] font-display text-4xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-5xl">
            Collaborate with RTS.FM
          </h1>
          <p className="mt-8 text-sm leading-relaxed text-fg-dim sm:text-base">
            We like working with people. Tell us what you have in mind, even if it fits none of the
            points below. We read every message.
          </p>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {COLLAB_TOPICS.map((t) => (
              <div key={t.id} className="grid gap-1 py-4 sm:grid-cols-[240px_1fr] sm:gap-6">
                <dt>
                  <span className="block font-display text-base font-bold uppercase text-fg">{t.title}</span>
                  <span className="block text-xs text-fg-dim">{t.who}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-fg-dim">
                  <span className="font-semibold text-fg">Send us: </span>
                  {t.send}
                </dd>
              </div>
            ))}
          </dl>

          <h2
            id="write"
            className="mt-14 scroll-mt-28 font-display text-2xl font-bold uppercase tracking-[-0.01em] text-fg"
          >
            Write to us
          </h2>
          <div className="mt-6">
            <CollaborateForm />
          </div>
        </div>
      </main>
      <AboutFooter />
    </>
  );
}
