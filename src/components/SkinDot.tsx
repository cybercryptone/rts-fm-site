"use client";

import { usePlayerSkin } from "@/lib/playerSkin";

/** One dot showing the current skin colour. Click moves to the next skin. */
export default function SkinDot() {
  const { skin, cycleSkin } = usePlayerSkin();

  return (
    <button
      type="button"
      onClick={cycleSkin}
      aria-label={`Change player skin, now ${skin.name}`}
      title={`Skin: ${skin.name}`}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
    >
      <span
        className="h-3.5 w-3.5 rounded-full border border-white/50"
        style={{ backgroundColor: skin.swatch }}
      />
    </button>
  );
}
