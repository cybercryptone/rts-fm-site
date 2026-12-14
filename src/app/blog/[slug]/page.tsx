import type { Metadata } from "next";
import { Children, cache, isValidElement } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Nav from "@/components/Nav";
import CollaborateLine from "@/components/CollaborateLine";
import AboutFooter from "@/components/AboutFooter";
import QuickWins from "@/components/QuickWins";
import Cta from "@/components/Cta";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import InstagramEmbed from "@/components/InstagramEmbed";
import SoundCloudEmbed from "@/components/SoundCloudEmbed";
import BandcampEmbed from "@/components/BandcampEmbed";
import { getAllPosts, getArticleImage, getPostBySlug } from "@/lib/blog";
import { formatDate, metaDescription } from "@/lib/format";
import { getImageDims, getWebpVariant } from "@/lib/image-dims";
import { relatedForPost } from "@/lib/related";
import RelatedLinks from "@/components/RelatedLinks";
import { getTopicForPost } from "@/lib/topics";
import { getArtistBySlug } from "@/lib/artists";
import { getFestivalBySlug } from "@/lib/festivals";
import ListenBlock from "@/components/ListenBlock";
import { SITE } from "@/lib/data";
import {
  breadcrumbJsonLd,
  extractFaqItems,
  extractYouTubeEmbeds,
  faqJsonLd,
  isoDateTime,
  videoObjectJsonLd,
} from "@/lib/schema";
import { BLOG_VIDEO_META } from "@/lib/video-metadata";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const articleImage = getArticleImage(post) ?? `${SITE.url}/og-image.jpg`;
  return {
    title: { absolute: post.title },
    description: metaDescription(post.excerpt),
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${slug}`,
      title: post.title,
      description: metaDescription(post.excerpt),
      publishedTime: isoDateTime(post.date),
      modifiedTime: isoDateTime(post.updated ?? post.date),
      images: [articleImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: metaDescription(post.excerpt),
      images: [articleImage],
    },
  };
}

// Markdown always wraps a standalone `![alt](src)` in its own paragraph, but
// figure/figcaption are block content and invalid inside a <p> (silent
// hydration mismatch, not just a lint nit). `p` below unwraps to just the
// figure when that's effectively its only content, so no <figure> ever ends
// up nested inside a <p> in the rendered HTML.
// Per-request holder for the post's first image, which is the above-the-fold
// hero (house rule) and so must load eagerly for LCP; later images stay lazy.
const heroImage = cache(() => ({ src: "" }));

function MdxFigureImg({ alt, ...props }: React.ComponentProps<"img">) {
  const isHero = !!props.src && props.src === heroImage().src;
  const src = typeof props.src === "string" ? props.src : undefined;
  const dims = getImageDims(src);
  const webp = getWebpVariant(src);
  const img = (
    /* eslint-disable-next-line @next/next/no-img-element -- external, CC-licensed editorial images; not worth Next/Image's remote-domain allowlisting for one-off blog credits */
    <img
      alt={alt}
      loading={isHero ? "eager" : "lazy"}
      fetchPriority={isHero ? "high" : undefined}
      decoding="async"
      width={dims?.width}
      height={dims?.height}
      className="h-auto w-full rounded-xl border border-line object-cover"
      {...props}
    />
  );
  // Self-hosted images with a .webp sibling are offered as WebP first, with
  // the original JPEG/PNG as the fallback for browsers and crawlers that
  // ignore <source>.
  return webp ? (
    <picture>
      <source type="image/webp" srcSet={webp} />
      {img}
    </picture>
  ) : (
    img
  );
}

function MdxImage(props: React.ComponentProps<"img">) {
  return (
    <figure className="mt-7">
      <MdxFigureImg {...props} />
      {props.alt && (
        <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
          {props.alt}
        </figcaption>
      )}
    </figure>
  );
}

const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="mt-10 font-display text-xl font-bold uppercase tracking-[-0.01em] text-fg first:mt-0"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3
      className="mt-8 font-display text-lg font-bold uppercase tracking-[-0.01em] text-fg"
      {...props}
    />
  ),
  p: (props: React.ComponentProps<"p">) => {
    // Remark wraps a standalone image in a paragraph alongside stray
    // whitespace-only text nodes (newlines from the source), so a plain
    // Children.count check for "just the image" undercounts by treating
    // those as real siblings. Filter them out before deciding.
    const realChildren = Children.toArray(props.children).filter(
      (child) => !(typeof child === "string" && child.trim() === ""),
    );

    // Plain `![alt](src)` on its own line.
    if (realChildren.length === 1 && isValidElement(realChildren[0]) && realChildren[0].type === MdxImage) {
      return realChildren[0];
    }

    // `![alt](src)` immediately followed by an `*italic credit line*`, a
    // common manual-caption convention our writers use. The italic line is
    // the richer, human-written caption, so it replaces (not duplicates)
    // the alt-derived figcaption from the plain-image case above.
    if (
      realChildren.length === 2 &&
      isValidElement(realChildren[0]) &&
      realChildren[0].type === MdxImage &&
      isValidElement(realChildren[1]) &&
      realChildren[1].type === "em"
    ) {
      const imgEl = realChildren[0] as React.ReactElement<React.ComponentProps<"img">>;
      const emEl = realChildren[1] as React.ReactElement<{ children?: React.ReactNode }>;
      return (
        <figure className="mt-7">
          <MdxFigureImg {...imgEl.props} />
          <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
            {emEl.props.children}
          </figcaption>
        </figure>
      );
    }

    return <p className="mt-5 text-sm leading-relaxed text-fg-dim sm:text-base" {...props} />;
  },
  a: (props: React.ComponentProps<"a">) => (
    <a
      className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-soft"
      {...props}
    />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-fg-dim sm:text-base" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="mt-5 flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-fg-dim sm:text-base" {...props} />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="mt-5 border-l-2 border-accent/60 pl-4 text-sm italic leading-relaxed text-fg-dim sm:text-base"
      {...props}
    />
  ),
  img: MdxImage,
  table: (props: React.ComponentProps<"table">) => (
    <div className="mt-5 overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[480px] border-collapse text-sm" {...props} />
    </div>
  ),
  thead: (props: React.ComponentProps<"thead">) => (
    <thead className="bg-bg-elevated font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim" {...props} />
  ),
  th: (props: React.ComponentProps<"th">) => (
    <th className="border-b border-line px-4 py-3 text-left font-normal" {...props} />
  ),
  td: (props: React.ComponentProps<"td">) => (
    <td className="border-b border-line px-4 py-3 text-fg-dim" {...props} />
  ),
  tr: (props: React.ComponentProps<"tr">) => <tr className="last:[&>td]:border-b-0" {...props} />,
  QuickWins,
  Cta,
  YouTubeEmbed,
  InstagramEmbed,
  SoundCloudEmbed,
  BandcampEmbed,
};

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const topic = getTopicForPost(post.slug);

  // Google's NewsArticle guidance recommends an image; use the first real
  // image embedded in the post body (most posts now carry CC-licensed
  // photos) and fall back to the site's default OG image for posts that
  // don't have one, so the field is never empty.
  const articleImage = getArticleImage(post) ?? `${SITE.url}/og-image.jpg`;

  // Entity links: the artists and festivals this article links to, exposed as
  // `mentions` so search and AI systems can tie the article to the same
  // entities our profile pages describe. Names come from the profile data, not
  // from link text.
  const mentioned: { "@type": "Thing"; name: string; url: string }[] = [];
  const seenEntities = new Set<string>();
  for (const [, kind, entitySlug] of post.content.matchAll(/\]\(\/(artists|festivals)\/([a-z0-9-]+)\)/g)) {
    const key = `${kind}/${entitySlug}`;
    if (seenEntities.has(key) || mentioned.length >= 12) continue;
    seenEntities.add(key);
    const name = kind === "artists" ? getArtistBySlug(entitySlug)?.name : getFestivalBySlug(entitySlug)?.name;
    if (name) mentioned.push({ "@type": "Thing", name, url: `${SITE.url}/${kind}/${entitySlug}` });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    image: [articleImage],
    datePublished: isoDateTime(post.date),
    dateModified: isoDateTime(post.updated ?? post.date),
    url: `${SITE.url}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    ...(topic ? { articleSection: topic.name } : {}),
    isAccessibleForFree: true,
    inLanguage: "en",
    ...(mentioned.length ? { mentions: mentioned } : {}),
    author: { "@type": "Organization", name: "RTS.FM Editorial Desk", url: `${SITE.url}/about` },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.png` },
    },
  };

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const faqItems = extractFaqItems(post.content);
  heroImage().src = post.content.match(/!\[[^\]]*\]\(([^)\s]+)\)/)?.[1] ?? "";

  const videoJsonLds = extractYouTubeEmbeds(post.content)
    .filter((embed) => BLOG_VIDEO_META[embed.videoId])
    .map((embed) => videoObjectJsonLd(embed, BLOG_VIDEO_META[embed.videoId]));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }}
        />
      )}
      {videoJsonLds.map((video) => (
        <script
          key={video.embedUrl}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(video) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Nav />
      <main className="flex-1 px-6 pb-24 pt-32 sm:px-10 sm:pb-32 sm:pt-40">
        <article className="mx-auto max-w-[760px]">
          <Link
            href="/blog"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim transition-colors hover:text-accent"
          >
            ← blog
          </Link>
          {topic && (
            <Link
              href={`/topics/${topic.slug}`}
              className="ml-4 font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition-colors hover:text-fg"
            >
              {topic.name} →
            </Link>
          )}

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
            {formatDate(post.date)} · By{" "}
            <Link href="/about" rel="author" className="transition-colors hover:text-accent">
              RTS.FM Editorial Desk
            </Link>
            {post.updated && post.updated !== post.date && (
              <> · updated {formatDate(post.updated)}</>
            )}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.02em] text-fg sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">
            {post.excerpt}
          </p>

          <div className="mt-6 border-t border-line pt-6">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>

          <RelatedLinks groups={relatedForPost(post.slug)} />
          <ListenBlock />
          <CollaborateLine />
        </article>
      </main>
      <AboutFooter />
    </>
  );
}
