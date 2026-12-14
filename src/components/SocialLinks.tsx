import { SOCIALS } from "@/lib/data";

// Simple one-colour glyphs, drawn here so the footer loads no icon library.
const ICONS: Record<string, React.ReactNode> = {
  Telegram: <path d="M21 4 3 11.5l5.5 2L17 7.5l-6.5 7.5v4.5l3-3.2 4.2 3.2L21 4Z" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </>
  ),
  Bandcamp: <path d="M2.5 18 8.5 6h13l-6 12h-13Z" />,
  Lyra: (
    <>
      <path d="M9 18V5l11-2v12" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="15" r="3" />
    </>
  ),
  SoundCloud: <path d="M3 13v4M6.5 11v6M10 8v9M13 7c3.5 0 5 2.2 5.3 4.6 2 0 3.200 1.200 3.200 2.700S20.200 17 18.500 17H13V7Z" />,
  "Apple Podcasts": (
    <>
      <circle cx="12" cy="10" r="2.2" />
      <path d="M11 15h2l-.5 6h-1L11 15ZM7.500 15a6.500 6.500 0 1 1 9 0M5 18a10 10 0 1 1 14 0" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" />
    </>
  ),
  Facebook: <path d="M14 21v-8h3l.5-3.500H14V7.500c0-1 .5-2 2-2h1.800V2.700S16.500 2.500 15.300 2.500C12.800 2.500 11 4 11 6.800v2.700H8V13h3v8" />,
};

const GROUPS = [
  { name: "listen", items: ["SoundCloud", "Apple Podcasts", "YouTube", "Bandcamp", "Lyra"] },
  { name: "follow", items: ["Telegram", "Instagram", "Label IG", "Facebook"] },
];

export default function SocialLinks() {
  return (
    <div className="flex flex-col gap-8">
      {GROUPS.map((group) => (
        <div key={group.name}>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">{group.name}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((label) => {
              const social = SOCIALS.find((s) => s.label === label);
              if (!social) return null;
              return (
                <li key={label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg transition-colors hover:bg-fg hover:text-bg"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {ICONS[label === "Label IG" ? "Instagram" : label]}
                    </svg>
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
