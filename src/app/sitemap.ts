import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
import { getAllPosts, getPostImages } from "@/lib/blog";
import { getAllArtists } from "@/lib/artists";
import { TOPICS } from "@/lib/topics";
import { FESTIVALS, getCalendarYears, getCountryHubs } from "@/lib/festivals";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/radio`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/label`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/collaborate`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE.url}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE.url}/artists`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/festivals`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/topics`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...TOPICS.map((t) => ({
      url: `${SITE.url}/topics/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...getAllPosts().map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: getPostImages(post.slug),
    })),
    ...getAllArtists().map((artist) => ({
      url: `${SITE.url}/artists/${artist.slug}`,
      lastModified: artist.dateModified ? new Date(artist.dateModified) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: artist.image?.startsWith("https://rts.fm/") ? [artist.image] : [],
    })),
    ...FESTIVALS.map((festival) => ({
      url: `${SITE.url}/festivals/${festival.slug}`,
      // Bare ISO dates sort as strings, so the later of the two wins.
      lastModified: new Date(
        [festival.lastVerified, festival.updated ?? ""].sort()[1] || Date.now(),
      ),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: festival.image?.startsWith("https://rts.fm/") ? [festival.image] : [],
    })),
    ...getCalendarYears().map((year) => ({
      url: `${SITE.url}/festivals/calendar/${year}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...getCountryHubs().map((hub) => ({
      url: `${SITE.url}/festivals/country/${hub.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
