import Link from "next/link";

// One-line invitation at the end of article and artist pages, for readers who
// arrive from search and never see the homepage.
export default function CollaborateLine() {
  return (
    <p className="mt-14 border-t border-line pt-6 text-sm text-fg-dim">
      Got an idea, a tip or a correction?{" "}
      <Link
        href="/collaborate"
        className="font-semibold text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
      >
        Write to us
      </Link>
      .
    </p>
  );
}
