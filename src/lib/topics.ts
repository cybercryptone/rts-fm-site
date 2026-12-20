import { getAllPosts, type PostMeta } from "@/lib/blog";

// Topic hubs: the editorial clusters of the blog. Each post belongs to exactly
// one topic (its "home"), listed here by slug; a hub may also surface posts
// that live in another topic via `also`. The hub page, the "more in this topic"
// block on every post, the sitemap and llms.txt all read from this one list,
// so adding a post to a cluster is a one-line change.

export type Topic = {
  slug: string;
  name: string;
  // <title> and meta description for the hub page (<= 60 / <= 155 chars).
  title: string;
  description: string;
  // Original framing text shown above the post list (plain paragraphs).
  intro: string[];
  // Best starting point for a newcomer; shown first on the hub.
  pillar: string;
  // Home posts, in editorial order after the pillar.
  posts: string[];
  // Posts homed in another topic but relevant here.
  also?: string[];
  // Non-blog entry points (festival calendar, artist index...) worth linking.
  links?: { href: string; label: string }[];
};

export const TOPICS: Topic[] = [
  {
    slug: "club-closures-and-nightlife-policy",
    name: "Club closures and nightlife policy",
    title: "Club Closures and Nightlife Policy: Data and Reporting",
    description:
      "Why clubs close and what the data says: Berlin, UK and European closure figures, licensing, planning and the economics of going out, tracked by RTS.FM.",
    intro: [
      "Clubs close for reasons that rarely make the headline: rent, business rates, licensing rules, redevelopment and a generation that goes out less often. This hub collects RTS.FM's reporting on all of them, with the published numbers where they exist and a plain statement where they do not.",
      "Start with the European tracker for the cross-city picture, then read the UK pieces on licensing and planning, the Berlin survey data, and the individual closures (Munich's BLITZ, Digbeth's rail-hub threat, Printworks' return) that sit behind the statistics.",
    ],
    pillar: "europe-club-closures-tracker",
    posts: [
      "drumsheds-london-ends-music-programme-carl-cox-kaytranada",
      "the-garage-glasgow-closing-trnsmt-cancelled",
      "south-korea-live-club-dancing-ban",
      "pepper-spray-attacks-european-clubs-2026",
      "club-policy-northern-ireland-saarbrucken-new-york",
      "uk-nightclub-closures-licensing-reform",
      "england-night-time-licensing-home-office-data-2026",
      "where-nightclubs-go-uk-planning-applications-2026",
      "why-people-go-out-less-nightlife-data-2026",
      "remel-black-music-events-london-licensing-study",
      "digbeth-clubs-midlands-rail-hub-demolition-plans",
      "blitz-munich-closure",
      "printworks-london-reopening-2026",
      "horst-brussels-cancels-club-season-police-vilvoorde",
    ],
    also: ["wilde-renate-berlin-club-history", "best-berlin-clubs-2026-guide"],
  },
  {
    slug: "berlin-and-berghain",
    name: "Berlin and Berghain",
    title: "Berlin Clubs and Berghain: Guides, Owners and News",
    description:
      "Berlin's club scene and Berghain explained: who owns it, the Ostgut Ton label, the DJ Mag poll, a dated club guide and fact-checks of the film coverage.",
    intro: [
      "Berlin is where most of the world's techno conversation still starts, and Berghain is the club at its centre. This hub gathers RTS.FM's Berlin reporting: the ownership question people search for most, the dated guide to clubs that are open now, the history of the independent clubs that survived and the fact-checks of how Berlin gets portrayed on screen.",
    ],
    pillar: "best-berlin-clubs-2026-guide",
    posts: [
      "berlin-new-years-eve-2026-techno-club-guide",
      "who-runs-berghain-ownership-operators",
      "kraftwerk-berlin-helsing-launch-tresor-atonal",
      "ostgut-ton-berghain-label-history",
      "berghain-unvrs-dj-mag-top-100",
      "wilde-renate-berlin-club-history",
      "berghain-hollywood-comedy-film",
      "channel-5-berlin-club-scene-film-fact-check",
    ],
    also: ["europe-club-closures-tracker"],
  },
  {
    slug: "festivals-and-ade",
    name: "Festivals and ADE",
    title: "Techno and House Festivals: Guides, News and ADE",
    description:
      "Festival coverage from RTS.FM: the 2027 guide and calendar, cancellations and closures, reunions, ADE 2026 and the safety debate around drug checking.",
    intro: [
      "The festival season is the part of the electronic music calendar where money, politics and nostalgia collide. This hub pairs the practical material (the 2027 guide and calendar, with official ticket links) with the reporting on why some events return and others disappear.",
    ],
    pillar: "best-techno-house-festivals-2027",
    posts: [
      "uk-ticket-touting-ban-resale-face-value",
      "festival-ticket-sale-dates-2027",
      "sonar-lisboa-2027-dates-tickets-lineup",
      "best-earplugs-clubs-festivals-2027",
      "time-warp-mannheim-2027-lineup",
      "coachella-2027-electronic-acts-charlotte-de-witte-solomun",
      "glastonbury-2027-electronic-acts-kraftwerk-underworld-chase-status",
      "tomorrowland-2027-dates-tickets-weekends",
      "europe-festival-cancellations-2026",
      "sonar-is-dead-campaign-barcelona-festival-future",
      "bloc-reunion-2027-the-story",
      "exit-festival-returns-serbia-2027-petrovaradin",
      "ade-2026-30th-anniversary",
      "ade-2026-wrap-up-30th-edition",
      "hifi-sound-systems-festival-lineups-despacio-sunflower",
      "nsw-festival-drug-checking-trial",
    ],
    also: ["off-week-barcelona-2027-off-sonar", "detroit-movement-festival-20-years"],
    links: [
      { href: "/festivals/calendar/2027", label: "Festival calendar 2027" },
      { href: "/festivals", label: "All festivals" },
    ],
  },
  {
    slug: "labels-vinyl-and-independent-music",
    name: "Labels, vinyl and the independent economy",
    title: "Techno Labels, Vinyl and the Indie Economy: Reports",
    description:
      "Label histories (Cocoon, Kompakt, Rawax, Drumcode), vinyl capacity and sales, and the data on how long independent electronic labels survive.",
    intro: [
      "Independent labels and physical formats are still how underground electronic music builds a catalogue. This hub combines the label biographies with the market data: how big independents have become, how long small labels last and why vinyl pressing capacity has become a bottleneck.",
    ],
    pillar: "independent-labels-market-share-2026",
    posts: [
      "discotica-latin-american-electronic-music-library",
      "independent-label-survival-study",
      "sven-vath-roman-flugel-time-warp-records-rings-of-light",
      "drumcode-records-history-adam-beyer",
      "kompakt-records-cologne-history",
      "cocoon-recordings-history-timeline",
      "cocoon-recordings-25-years",
      "rawax-records-robert-drewek",
      "vinyl-sales-record-2025",
      "vinyl-pressing-plant-capacity-crisis",
      "jd-twitch-optimo-record-collection-sale-world-of-echo",
    ],
    also: ["ostgut-ton-berghain-label-history", "nina-kraviz-treats-label-brazilian-funk"],
  },
  {
    slug: "record-shops-and-vinyl-culture",
    name: "Record shops and vinyl culture",
    title: "Best Record Shops: World, Europe, UK and Techno Guides",
    description:
      "Guides to the best record shops in the world, Europe, the UK, London, Berlin and Amsterdam, techno vinyl shops, and how Record Store Day works.",
    intro: [
      "Record shops are where electronic music still gets found, dug and bought on vinyl. This hub collects our verified shop guides, from a global overview to city-by-city lists for Berlin, London and Amsterdam, plus a dance-music specialist list and an explainer on Record Store Day.",
      "Every guide checks each shop against its own site or a recent report, and says plainly which details we could not confirm. Older best-of lists carry stale addresses, so we note where shops have moved or closed.",
    ],
    pillar: "best-record-shops-in-the-world-2026",
    posts: [
      "best-record-shops-in-europe-2026",
      "best-record-shops-in-the-uk-2026",
      "best-record-shops-in-london-2026",
      "best-record-shops-in-berlin-2026",
      "best-record-shops-in-amsterdam-2026",
      "best-techno-and-electronic-record-shops-2026",
      "record-store-day-explained",
      "yoyaku-paris-barcelona-record-shop-label-guide",
      "top-10-yoyaku-instore-sessions-youtube",
    ],
    also: [
      "best-dj-turntables-cartridges-2027",
      "vinyl-sales-record-2025",
      "vinyl-pressing-plant-capacity-crisis",
      "jd-twitch-optimo-record-collection-sale-world-of-echo",
    ],
  },
  {
    slug: "ai-and-electronic-music",
    name: "AI and electronic music",
    title: "AI and Electronic Music: Streaming, Fraud, DJ Tools",
    description:
      "How AI is reshaping electronic music: streaming floods, fraud convictions, platform bans and labels, AI vocalists, sampling and stem separation for DJs.",
    intro: [
      "AI entered electronic music through three doors at once: the tools DJs use, the tracks that flood streaming services and the artists who now record with synthetic voices. These reports follow each door with sources, from Deezer's upload figures to the first streaming-fraud sentencing.",
    ],
    pillar: "deezer-ai-uploads-streaming-flood",
    posts: [
      "youtube-ai-music-subscription-payouts-voice-detection",
      "carl-craig-suno-lawsuit-ai-music-names",
      "spotify-ai-persona-badge-ifpi-fraud",
      "deezer-ipsos-survey-ai-music-labelling-2026",
      "tidal-ai-music-ban-december-2026-deezer-survey",
      "michael-smith-ai-streaming-fraud-sentencing",
      "bandcamp-ai-ban-six-months-on",
      "charlotte-de-witte-azadi-ep-ai-vocalist-nava",
      "todd-edwards-ai-sampling-producers-split",
      "ai-stem-separation-dj-tools",
    ],
  },
  {
    slug: "dj-business-and-industry",
    name: "DJ business and the music industry",
    title: "DJ Fees, Touring and the Music Industry: Data Reports",
    description:
      "The business of underground DJing: fee data, touring after Brexit, Boiler Room's buyout, ticketing monopolies and who is actually listening to music.",
    intro: [
      "Behind the line-ups is an economy with thin margins and a lot of unexamined assumptions. These reports put numbers on it: what underground DJs earn, how Brexit and visas change touring, what the Boiler Room buyout means for the scene, how Resident Advisor reached 25 and where listening is growing.",
    ],
    pillar: "underground-dj-economics-data",
    posts: [
      "dj-fees-underground-promoters-squeeze-2026",
      "brexit-touring-uk-dj-eu-festivals-2026",
      "boiler-room-kkr-boycott",
      "top-10-electronic-music-live-broadcast-platforms",
      "ticketmaster-live-nation-doj-verdict",
      "resident-advisor-25th-anniversary",
      "electronic-music-fastest-growing-genre-us",
      "yougov-britons-listening-more-music-2026",
      "gta-vi-soundtrack-house-artists",
      "gta-vi-the-album-electronic-artists-tracklist",
      "rtsfm-archive-data-2009-golden-era",
    ],
  },
  {
    slug: "spain-underground",
    name: "Spain's underground",
    title: "Spain's Underground Scene: Clubs, Labels, Radio, Sets",
    description:
      "Spain's electronic underground from RTS.FM: city-by-city club guide, Madrid and Barcelona labels, online radio, Ibiza reporting and sets we recorded.",
    intro: [
      "Spain's underground is easy to miss behind the Ibiza headlines. This hub brings together what RTS.FM has on it: the city-by-city club guide, the independent labels of Madrid and Barcelona, the online radio stations that keep local artists on air, festivals from Sónar to small events such as Mostra and ElektrAV, and the sets we recorded in Ibiza and Alicante.",
      "Start with the guide if you are planning a trip. Start with the labels or the radio stations if you want to hear the scene from home.",
    ],
    pillar: "clubbing-in-spain-city-guide-2026",
    posts: [
      "ilith-vinyl-set-db-studios-barcelona",
      "best-barcelona-clubs-2027-guide",
      "best-madrid-techno-clubs-2027-guide",
      "best-ibiza-clubs-2027-guide",
      "ibiza-2027-season-openings-residencies",
      "off-week-barcelona-2027-off-sonar",
      "rts-fm-in-spain-ibiza-alicante-sets",
      "spanish-underground-techno-labels",
      "spain-underground-online-radio-barcelona-madrid",
      "ibiza-most-played-tracks-2026",
      "ibiza-closing-parties-2026",
      "ibiza-anti-tourism-protest-cala-saladeta",
    ],
    also: [
      "sonar-is-dead-campaign-barcelona-festival-future",
      "yoyaku-paris-barcelona-record-shop-label-guide",
      "nina-kraviz-amnesia-ibiza-pyramid-residency",
    ],
    links: [
      { href: "/festivals/country/spain", label: "Festivals in Spain" },
      { href: "/artists/oscar-mulero", label: "Oscar Mulero" },
      { href: "/artists/psyk", label: "Psyk" },
      { href: "/artists/john-talabot", label: "John Talabot" },
      { href: "/artists/angel-molina", label: "Ángel Molina" },
      { href: "/artists/paco-osuna", label: "Paco Osuna" },
      { href: "/artists/hector-oaks", label: "Héctor Oaks" },
      { href: "/artists/cora-novoa", label: "Cora Novoa" },
      { href: "/artists/svreca", label: "Svreca" },
      { href: "/artists/indira-paganotto", label: "Indira Paganotto" },
      { href: "/artists/maceo-plex", label: "Maceo Plex" },
    ],
  },
  {
    slug: "detroit-techno",
    name: "Detroit techno",
    title: "Detroit Techno: City Guide, Artists and Movement",
    description:
      "Detroit techno on RTS.FM: where to go in the city now, Movement festival, Juan Atkins and artist profiles from Derrick May to Underground Resistance.",
    intro: [
      "Techno began in Detroit, and the city is still part of the story, not just its first chapter. This hub brings together the dated guide to clubs, record shops and the techno museum, our report on Movement festival's anniversary and the coverage of Juan Atkins's death.",
      "Start with the city guide. The artist profiles below follow the people, from the Belleville Three to Underground Resistance and the house producers working alongside them.",
    ],
    pillar: "detroit-techno-guide-2026-clubs-labels-history",
    posts: [
      "carl-craig-suno-lawsuit-ai-music-names",
      "juan-atkins-dies-detroit-techno-pioneer",
      "detroit-movement-festival-20-years",
      "movement-2027-lineup-detroit-first-names",
    ],
    also: ["best-techno-and-electronic-record-shops-2026"],
    links: [
      { href: "/festivals/movement-detroit", label: "Movement festival" },
      { href: "/artists/juan-atkins", label: "Juan Atkins" },
      { href: "/artists/derrick-may", label: "Derrick May" },
      { href: "/artists/kevin-saunderson", label: "Kevin Saunderson" },
      { href: "/artists/jeff-mills", label: "Jeff Mills" },
      { href: "/artists/robert-hood", label: "Robert Hood" },
      { href: "/artists/mike-banks", label: "Mike Banks" },
      { href: "/artists/underground-resistance", label: "Underground Resistance" },
      { href: "/artists/carl-craig", label: "Carl Craig" },
      { href: "/artists/moodymann", label: "Moodymann" },
      { href: "/artists/theo-parrish", label: "Theo Parrish" },
      { href: "/artists/rick-wade", label: "Rick Wade" },
      { href: "/artists/delano-smith", label: "Delano Smith" },
      { href: "/artists/seth-troxler", label: "Seth Troxler" },
    ],
  },
  {
    slug: "romania-rominimal",
    name: "Romania and rominimal",
    title: "Rominimal and Romania: History, Labels, Clubs",
    description:
      "Romanian minimal from RTS.FM: the history of rominimal, the labels behind it, Bucharest clubs, Sunwaves festival and profiles of Romanian artists.",
    intro: [
      "Rominimal is the name given to the minimal sound that grew out of Romania. This hub starts with its history, then goes to the labels that release it, the rooms in Bucharest where it can be heard and Sunwaves, the festival that began on the Romanian coast and now travels.",
    ],
    pillar: "rominimal-history-romanian-minimal-techno",
    posts: [
      "romanian-minimal-record-labels",
      "best-bucharest-clubs-minimal-guide",
    ],
    links: [
      { href: "/festivals/sunwaves", label: "Sunwaves festival" },
      { href: "/artists/rhadoo", label: "Rhadoo" },
      { href: "/artists/raresh", label: "Raresh" },
      { href: "/artists/petre-inspirescu", label: "Petre Inspirescu" },
      { href: "/artists/praslea", label: "Praslea" },
      { href: "/artists/priku", label: "Priku" },
      { href: "/artists/cristi-cons", label: "Cristi Cons" },
      { href: "/artists/vlad-caia", label: "Vlad Caia" },
      { href: "/artists/sit", label: "SIT" },
      { href: "/artists/arapu", label: "Arapu" },
      { href: "/artists/cezar-lazar", label: "Cezar Lazar" },
      { href: "/artists/mihai-popoviciu", label: "Mihai Popoviciu" },
    ],
  },
  {
    slug: "club-guides-by-city",
    name: "Club guides by city",
    title: "Club Guides by City: London, Amsterdam, Singapore",
    description:
      "Dated guides to underground clubbing in London, Amsterdam, Berlin, Spain, Ibiza, Singapore and Moscow, with venue status checked.",
    intro: [
      "Each guide here is dated and checks whether venues are actually open, because club listings go stale faster than almost any other kind of travel content. Where a city has a bigger story (Berlin, Moscow), the guide links to the reporting behind it. Spain, Detroit and Romania also have their own hubs.",
    ],
    pillar: "best-london-clubs-2026-guide",
    posts: [
      "best-amsterdam-clubs-2026-guide",
      "singapore-underground-electronic-music-scene-guide-2026",
      "russian-club-scene-since-2022-outline-signal-mutabor",
      "shkedul-moscow-rndm-24-october-2026",
      "belgian-techno-djs-scene-history-women",
    ],
    links: [
      { href: "/topics/spain-underground", label: "Spain's underground hub" },
      { href: "/topics/detroit-techno", label: "Detroit techno hub" },
      { href: "/topics/romania-rominimal", label: "Romania and rominimal hub" },
    ],
    also: [
      "best-barcelona-clubs-2027-guide",
      "best-madrid-techno-clubs-2027-guide",
      "best-ibiza-clubs-2027-guide",
      "detroit-techno-guide-2026-clubs-labels-history",
      "best-bucharest-clubs-minimal-guide",
      "best-berlin-clubs-2026-guide",
      "clubbing-in-spain-city-guide-2026",
      "ibiza-most-played-tracks-2026",
      "ibiza-closing-parties-2026",
    ],
  },
  {
    slug: "burning-man",
    name: "Burning Man",
    title: "Burning Man 2026: Guides, Deaths, Dust Storms and Camps",
    description:
      "Burning Man 2026 coverage: what it is, the gate closures and weather, the deaths and what officials said, sound camps and the commercialisation row.",
    intro: [
      "Burning Man 2026 produced more news than most festivals manage in a decade: two weather shutdowns, deaths, a celebrity backlash and the usual argument about decommodification. This hub starts with the explainer and then follows each story.",
    ],
    pillar: "what-is-burning-man-2026-guide",
    posts: [
      "wet-playa-protocol-burning-man-2026-gate-closures",
      "burning-man-2026-death-medical-emergency",
      "burning-man-2026-bethenny-frankel-decommodification",
      "burning-man-2026-diplo-deja-vu",
      "burning-man-2026-sound-camps-art-cars",
      "burning-man-2026-livestream-webcam-dashboard",
      "burning-man-2026-decorated-porta-potties",
    ],
  },
  {
    slug: "nina-kraviz",
    name: "Nina Kraviz",
    title: "Nina Kraviz 2026: Tour, Label, Ibiza and Poll History",
    description:
      "Everything RTS.FM has published on Nina Kraviz in 2026: the world tour dates, the Treats label, her Amnesia Ibiza residency and her DJ Mag poll history.",
    intro: [
      "Nina Kraviz's 2026 has been a year of expansion: a new label, an Ibiza residency, a world tour and a long-running presence in DJ Mag's poll. The recap below is the best entry point, with the detail pieces underneath.",
    ],
    pillar: "nina-kraviz-2026-recap",
    posts: [
      "nina-kraviz-2026-world-tour-dates",
      "nina-kraviz-amnesia-ibiza-pyramid-residency",
      "nina-kraviz-treats-label-brazilian-funk",
      "nina-kraviz-jeff-mills-fabric-junction-2",
      "nina-kraviz-dj-mag-top-100-2026-poll",
    ],
    links: [{ href: "/artists/nina-kraviz", label: "Nina Kraviz artist profile" }],
  },
  {
    slug: "gear-and-production-tech",
    name: "Gear and production tech",
    title: "DJ Gear and Production Tech: News and Buyer's Guides",
    description:
      "Gear news and guides for DJs: Teenage Engineering's synth exit, Native Instruments' sale to inMusic, Ableton at 25 and 2026 standalone DJ systems.",
    intro: [
      "Gear coverage on RTS.FM concentrates on decisions with consequences: which companies are leaving which markets, who now owns the software DJs rely on and which standalone systems are worth buying.",
    ],
    pillar: "teenage-engineering-stop-making-synthesizers",
    posts: [
      "teenage-engineering-history-products-op-1",
      "alphatheta-djm-a7-four-channel-mixer",
      "native-instruments-inmusic-traktor-what-happens-next",
      "best-standalone-dj-systems-2026",
      "best-rotary-dj-mixers-2027",
      "best-club-dj-mixers-2027",
      "ecler-history-barcelona-dj-mixers",
      "best-dj-turntables-cartridges-2027",
      "how-to-record-dj-set-2027",
      "gifts-for-djs-vinyl-lovers-2027",
      "ableton-25-years-independence-gerhard-behles",
    ],
    also: ["ai-stem-separation-dj-tools"],
  },
  {
    slug: "genres-and-sound",
    name: "Genres, tempo and sound",
    title: "Techno and House Genres: BPM, Explainers, Lists",
    description:
      "Minimal techno, dub techno and deep house explained, plus BPM ranges, whether techno is getting faster and the best albums of 2026.",
    intro: [
      "Questions about genre are usually questions about tempo, texture and history. These pieces explain minimal techno, dub techno and deep house, set out the tempo data, and the album lists show where the music is heading this year.",
    ],
    pillar: "what-bpm-is-techno-tempo-by-genre",
    posts: [
      "what-is-minimal-techno",
      "what-is-dub-techno",
      "what-is-deep-house",
      "is-techno-getting-faster-bpm-data",
      "hard-techno-american-boom",
      "best-techno-albums-summer-2026",
      "best-ambient-albums-2026",
    ],
  },
  {
    slug: "artist-news-and-legacy",
    name: "Artist news and legacy",
    title: "Techno Artist News, Obituaries and Legacy Stories",
    description:
      "Artist news and legacy: Jarre at 50 years of Oxygene, Boris Brejcha's retirement, Harvey McKay's memory, Juan Atkins' death, reunions and rows.",
    intro: [
      "Artist stories are where the scene's history turns into news: deaths, retirements, reunions and public disagreements. Each piece below is sourced to the original reporting and links to the artist's RTS.FM profile.",
    ],
    pillar: "jean-michel-jarre-oxygene-50-years-ade",
    posts: [
      "daft-punk-lost-1997-mix-restored",
      "remembering-harvey-mckay",
      "boris-brejcha-retirement-2028-joker-career-story",
      "roni-size-deepest-rave-welsh-mine",
      "noisia-reunion-2026",
      "amelie-lens-charlotte-de-witte-one-mind",
      "sven-vath-anyma-clowns-comment-dj-culture",
    ],
    also: ["juan-atkins-dies-detroit-techno-pioneer"],
    links: [{ href: "/artists", label: "All artist profiles" }],
  },
];

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function getTopicSlugs(): string[] {
  return TOPICS.map((t) => t.slug);
}

// The topic a post is homed in, if any.
export function getTopicForPost(postSlug: string): Topic | undefined {
  return TOPICS.find((t) => t.pillar === postSlug || t.posts.includes(postSlug));
}

export type TopicPosts = {
  pillar?: PostMeta;
  posts: PostMeta[];
  also: PostMeta[];
};

// Resolves slugs to post metadata. Unknown slugs are skipped here; a separate
// check (scripts or tests) is the place to fail on typos.
export function getTopicPosts(topic: Topic): TopicPosts {
  const all = new Map(getAllPosts().map((p) => [p.slug, p]));
  const pick = (slugs: string[]) =>
    slugs.map((s) => all.get(s)).filter((p): p is PostMeta => !!p);
  return {
    pillar: all.get(topic.pillar),
    posts: pick(topic.posts),
    also: pick(topic.also ?? []),
  };
}

// Posts that belong to no topic yet. Used to keep the hub list complete.
export function getUnassignedPosts(): PostMeta[] {
  return getAllPosts().filter((p) => !getTopicForPost(p.slug));
}
