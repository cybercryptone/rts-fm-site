// The reasons people write to us. Shared by the homepage block, the
// /collaborate page, its form and the API route that validates the form.
export const COLLAB_TOPICS = [
  {
    id: "set",
    title: "Play a set",
    who: "DJs and live acts",
    send: "Links to mixes or tracks, your city and when you are around.",
  },
  {
    id: "studio",
    title: "Open your studio",
    who: "Studios, shops, spaces",
    send: "The city, a few photos and what the room has.",
  },
  {
    id: "demo",
    title: "Send a demo",
    who: "For the label",
    send: "Private streaming links to unreleased tracks. No attachments.",
  },
  {
    id: "night",
    title: "Team up on a night",
    who: "Promoters, venues, festivals",
    send: "The date, place, lineup so far and what you need from us.",
  },
  {
    id: "brand",
    title: "Work with us as a brand",
    who: "Audio gear and makers",
    send: "What you make, where, and the idea you have in mind.",
  },
  {
    id: "story",
    title: "Pitch a story",
    who: "Writers, photographers, tips",
    send: "The story in a few lines and links to your previous work or sources.",
  },
] as const;

export const COLLAB_OTHER = { id: "other", title: "Something else" } as const;

export const COLLAB_LIMITS = { name: 80, contact: 120, message: 2000 } as const;
