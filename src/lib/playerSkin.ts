"use client";

import { useCallback, useSyncExternalStore } from "react";

export type PlayerSkin = {
  id: string;
  name: string;
  /** Swatch colour shown in the picker; the real colours live in globals.css. */
  swatch: string;
};

export const PLAYER_SKINS: PlayerSkin[] = [
  { id: "classic", name: "Classic orange", swatch: "#ff5000" },
  { id: "phosphor", name: "Phosphor green", swatch: "#39ff6a" },
  { id: "ice", name: "Ice blue", swatch: "#4cc9ff" },
  { id: "magenta", name: "Magenta", swatch: "#ff3da8" },
];

const STORAGE_KEY = "rts-player-skin";
const CHANGE_EVENT = "rts-player-skin-change";
const DEFAULT_SKIN = PLAYER_SKINS[0].id;

function readSkin(): string {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return PLAYER_SKINS.some((s) => s.id === stored) ? (stored as string) : DEFAULT_SKIN;
  } catch {
    return DEFAULT_SKIN;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Shared player skin. Every component that calls this sees the same value,
 * including across tabs, and the choice survives reloads.
 */
export function usePlayerSkin() {
  const skinId = useSyncExternalStore(subscribe, readSkin, () => DEFAULT_SKIN);

  const setSkin = useCallback((id: string) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* private mode: the skin still changes for this page view */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const cycleSkin = useCallback(() => {
    const i = PLAYER_SKINS.findIndex((s) => s.id === readSkin());
    setSkin(PLAYER_SKINS[(i + 1) % PLAYER_SKINS.length].id);
  }, [setSkin]);

  const skin = PLAYER_SKINS.find((s) => s.id === skinId) ?? PLAYER_SKINS[0];
  return { skin, setSkin, cycleSkin };
}
