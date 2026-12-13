export default function InstagramEmbed({ code, title }: { code: string; title: string }) {
  return (
    <figure className="mx-auto mt-7 max-w-[420px]">
      <div className="h-[640px] overflow-hidden rounded-xl border border-line bg-white">
        <iframe
          src={`https://www.instagram.com/reel/${code}/embed/`}
          title={title}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim">
        {title}{" "}
        <a href={`https://www.instagram.com/reel/${code}/`} className="underline" rel="noopener noreferrer" target="_blank">
          Watch on Instagram
        </a>
      </figcaption>
    </figure>
  );
}
