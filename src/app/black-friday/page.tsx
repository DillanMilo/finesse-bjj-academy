import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpecialPage from "@/components/specials/SpecialPage";
import { pageMetadata } from "@/lib/seo";
import { specials } from "@/lib/specials";

// FIN-SPECIAL-1103: the Black Friday membership special (src/lib/specials.ts). The page checks the end date in
// the browser and shows "this special has ended" once it's over.
const special = specials.find(item => item.slug === "black-friday");

// Re-render hourly so the metadata below switches to "ended" without a redeploy.
export const revalidate = 3600;

// Once the special has ended the URL stays live, but drops out of search results.
export function generateMetadata(): Metadata {
  const ended = !special || Date.now() >= Date.parse(special.endsAt);
  if (!ended) return pageMetadata("/black-friday", "Black Friday Special", "Black Friday membership pricing at Finesse BJJ Academy in Spring, TX, all November: Jiu-Jitsu for adults and kids, and adult Striking.");
  return { ...pageMetadata("/black-friday", "Black Friday Special", "Black Friday membership pricing at Finesse BJJ Academy in Spring, TX ran through November 30. Jiu-Jitsu for adults and kids, and adult Striking."), robots: { index: false, follow: true } };
}

export default function BlackFridayPage() {
  if (!special) notFound();
  return <SpecialPage special={special} />;
}
