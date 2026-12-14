import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { getAllArtists } from "@/lib/artists";
import { formatDateCompact } from "@/lib/format";

// Evergreen pages that earn most of the site's traffic. They are pinned here
// so the homepage links straight to them instead of only to the newest posts.
// Labels are short on purpose: the full titles made the block unreadable.
const GUIDES_2027 = [
  { href: "/festivals/calendar/2027", label: "Festival calendar 2027" },
  { href: "/blog/best-techno-house-festivals-2027", label: "Best techno and house festivals 2027" },
  { href: "/blog/best-berlin-clubs-2026-guide", label: "Best Berlin clubs 2027" },
];

const EXPLAINERS = [
  { href: "/blog/who-runs-berghain-ownership-operators", label: "Who owns Berghain?" },
  { href: "/blog/why-people-go-out-less-nightlife-data-2026", label: "Are young adults going out less?" },
  { href: "/blog/teenage-engineering-history-products-op-1", label: "Teenage Engineering and the OP-1" },
];

// Artist profiles that draw the most search interest; pinned on the homepage
// so the strongest page on the site links straight to them.
const POPULAR_ARTISTS = [
  "jeff-mills",
  "carl-cox",
  "charlotte-de-witte",
  "peggy-gou",
  "underground-resistance",
  "len-faki",
];

const ROW =
  "group flex items-center justify-between gap-4 py-3.5 text-[15px] font-semibold text-fg transition-colors hover:text-accent";

function IndexColumn({
  title,
  more,
  children,
}: {
  title: string;
  more?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
        <p className="text-accent">{title}</p>
        {more && (
          <Link href={more.href} className="text-fg-dim transition-colors hover:text-accent">
            {more.label} →
          </Link>
        )}
      </div>
      {children}
    </div>
  );
}

function LinkRows({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.href} className="border-t border-line">
          <Link href={link.href} className={ROW}>
            {link.label}
            <span aria-hidden="true" className="text-fg-dim transition-colors group-hover:text-accent">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function BlogSection() {
  const all = getAllPosts();
  const posts = all.slice(0, 3);
  const artistsBySlug = new Map(getAllArtists().map((a) => [a.slug, a]));
  const popularArtists = POPULAR_ARTISTS.map((slug) => artistsBySlug.get(slug)).filter(
    (a): a is NonNullable<ReturnType<typeof artistsBySlug.get>> => !!a,
  );
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="border-b border-line px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-5xl">
            Blog
          </h2>
          <Link
            href="/blog"
            className="font-mono text-xs uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
          >
            read the blog →
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                {"[editorial] // "}
                {formatDateCompact(post.date)}
              </div>
              <p className="mt-3 font-display text-lg font-bold uppercase leading-tight tracking-[-0.03em] text-fg transition-transform duration-200 group-hover:translate-x-0.5 sm:text-xl">
                {post.title}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg-dim">
                {post.excerpt}
              </p>
              <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim transition-colors group-hover:text-accent">
                read
                <span className="ml-1 inline-block -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>

        <nav aria-label="Popular guides" className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-3">
          <IndexColumn title="2027 guides">
            <LinkRows links={GUIDES_2027} />
          </IndexColumn>
          <IndexColumn title="explainers" more={{ href: "/topics", label: "all topics" }}>
            <LinkRows links={EXPLAINERS} />
          </IndexColumn>
          <IndexColumn title="artists" more={{ href: "/artists", label: "all artists" }}>
            {/* Columns follow their longest name, so none of them wraps. */}
            <ul className="grid grid-cols-[auto_auto] gap-x-4">
              {popularArtists.map((a) => (
                <li key={a.slug} className="border-t border-line">
                  <Link href={`/artists/${a.slug}`} className={ROW}>
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </IndexColumn>
        </nav>
      </div>
    </section>
  );
}
