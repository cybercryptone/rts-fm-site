import { SITE, RELEASES, CITIES, SOCIALS } from "@/lib/data";
import { getAllPosts } from "@/lib/blog";
import { getAllArtists } from "@/lib/artists";
import { TOPICS } from "@/lib/topics";
import {
  getUpcomingFestivals,
  getPastFestivals,
  festivalDateLabel,
  getCalendarYears,
  getCountryHubs,
} from "@/lib/festivals";

export const revalidate = 3600; // 1 hour

export async function GET() {
  const posts = getAllPosts();
  const artists = getAllArtists();
  const festivals = [...getUpcomingFestivals(), ...getPastFestivals()];

  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.name} is an invite-only, non-commercial, artist-run internet radio and record label, publishing audio-visual DJ sets recorded live in studios worldwide since ${SITE.founded}. Genres: tech house, minimal house, minimal techno, electronica.`,
    "",
    "## Radio",
    "",
    `- [Radio & archived sets](${SITE.url}/radio): DJ sets recorded live in studios in ${CITIES.join(", ")}, published as video and audio.`,
    `- [Radio, explained](${SITE.url}/radio): what RTS.FM is, how to listen online and how it differs from other broadcasters with the RTS abbreviation.`,
    "- [YouTube archive](https://www.youtube.com/user/rtsfmmoscow/videos): thousands of recorded live sets.",
    "- [SoundCloud](https://soundcloud.com/rtsfm): the show's audio feed.",
    "",
    "## Label",
    "",
    `- [RTS.FM Label](${SITE.url}/label): all ${RELEASES.length} releases, RTSFM001 to ${RELEASES[0].cat}, with artists and covers.`,
    `- [Bandcamp catalog](https://rtsfm.bandcamp.com/): the full release catalog, ${RELEASES[RELEASES.length - 1].cat} through ${RELEASES[0].cat}.`,
    ...RELEASES.slice(0, 8).map(
      (r) => `- [${r.artist} — ${r.cat}${r.title ? `, "${r.title}"` : ""}](${r.href})`,
    ),
    "",
    "## Topics",
    "",
    `- [All topics](${SITE.url}/topics): editorial hubs grouping the blog by subject.`,
    ...TOPICS.map((t) => `- [${t.name}](${SITE.url}/topics/${t.slug}): ${t.description}`),
    "",
    "## Blog",
    "",
    `- [Blog index](${SITE.url}/blog): editorial writing on underground electronic music, club culture, and the industry.`,
    ...posts.map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.excerpt}`),
    "",
    "## Artists",
    "",
    `- [Artist index](${SITE.url}/artists): biography pages for DJs and producers shaping tech house, minimal house, and minimal techno.`,
    ...artists.map((a) => `- [${a.name}](${SITE.url}/artists/${a.slug}): ${a.excerpt}`),
    "",
    "## Festivals",
    "",
    `- [Festival index](${SITE.url}/festivals): a curated list of the world's major underground house and techno festivals, with dates, cities, and official ticket links.`,
    ...getCalendarYears().map(
      (y) => `- [Festival calendar ${y}](${SITE.url}/festivals/calendar/${y}): month-by-month list of ${y} festivals with dates, cities and ticket links.`,
    ),
    ...getCountryHubs().map(
      (h) => `- [Festivals in ${h.country}](${SITE.url}/festivals/country/${h.slug}): ${h.festivals.length} festivals in ${h.country}.`,
    ),
    ...festivals.map(
      (f) =>
        `- [${f.name}](${SITE.url}/festivals/${f.slug}): ${f.city}, ${f.country}. ${festivalDateLabel(f)}. ${f.description}`,
    ),
    "",
    "## Optional",
    "",
    `- [About](${SITE.url}/about)`,
    ...SOCIALS.map((s) => `- [${s.label}](${s.href})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
