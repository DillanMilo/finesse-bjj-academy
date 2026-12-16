"use client";

import { useSyncExternalStore } from "react";
import { activeSpecial, januarySpecial } from "@/lib/specials";

// Specials are checked in the browser (not at build time), so a cached page never shows one that has ended.
// The local preview build can show January before launch without changing form eligibility.

function tick(intervalMs: number) {
  return (onChange: () => void) => {
    const timer = setInterval(onChange, intervalMs);
    return () => clearInterval(timer);
  };
}
const everySecond = tick(1000);
const everyMinute = tick(60_000);

/** Current time in whole seconds, updated every second. Null on the server. */
export function useNowSeconds() {
  return useSyncExternalStore(everySecond, () => Math.floor(Date.now() / 1000), () => null);
}

const preview = process.env.NEXT_PUBLIC_PREVIEW_SPECIAL === januarySpecial.slug ? januarySpecial : null;

/** Offer objects are stable references. Recheck the date on the client, even for cached pages. */
export function useActiveSpecial() {
  return useSyncExternalStore(everyMinute, () => preview ?? activeSpecial() ?? null, () => preview);
}
