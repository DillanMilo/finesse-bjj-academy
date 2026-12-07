import { pageMetadata, SITE_URL } from "@/lib/seo";
import ArrowIcon from "@/components/ui/ArrowIcon";
import ParallaxPhoto from "@/components/motion/ParallaxPhoto";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { competitionPhase, competitions, signupEvent, type Competition } from "@/lib/competitions";
import CompetitionSignupForm from "@/components/competitions/CompetitionSignupForm";
import EventGallery from "@/components/competitions/EventGallery";
export const dynamicParams = false;
// Re-render hourly so the page switches to competition day, then to its recap.
export const revalidate = 3600;
export function generateStaticParams() { return competitions.map(event => ({ slug: event.slug })); }
// Search snippets: at most 155 characters, cut at the last full sentence (or word) that fits.
function clip(text: string, max = 155) {
  if (text.length <= max) return text;
  const head = text.slice(0, max + 1);
  const sentence = Math.max(...[". ", "! ", "? "].map(end => head.lastIndexOf(end)));
  if (sentence >= 110) return head.slice(0, sentence + 1);
  const words = text.slice(0, max); // leaves room for the "…"
  return `${words.slice(0, words.lastIndexOf(" ")).replace(/[,.;:·\s]+$/, "")}…`;
}
// Search-only text; the visible page keeps event.description.
function eventMetaDescription(event: Competition) {
  if (competitionPhase(event) !== "past") return clip(`${event.date} · ${event.location}. ${event.description}`);
  const date = event.date.split(", ").slice(1).join(", ");
  const place = event.location.split(", ").slice(-2).join(", ");
  const fighter = event.organizer.startsWith("Super fight · ") ? event.organizer.slice("Super fight · ".length) : null;
  return clip(fighter ? `Finesse BJJ’s ${fighter} had a super fight at ${event.name} on ${date} in ${place}.` : `Finesse BJJ competed at ${event.name} on ${date} in ${place}.`);
}
// "NAGA Houston Grappling Championship, Oct 2026" keeps repeat events apart in search results.
function eventTitle(event: Competition) {
  const [year, month] = event.isoDate.split("-").map(Number);
  return `${event.name}, ${new Date(Date.UTC(year, month - 1, 15)).toLocaleString("en-US", { month: "short", timeZone: "UTC" })} ${year}`;
}
function eventJsonLd(event: Competition) {
  const organizer = event.organizer.startsWith("Super fight") ? undefined : event.organizer.split(" · ")[0];
  return { "@context": "https://schema.org", "@type": "SportsEvent", name: event.name, startDate: event.isoDate, eventStatus: "https://schema.org/EventScheduled", url: `${SITE_URL}/competitions/${event.slug}`, image: new URL(event.image, SITE_URL).href,
    location: { "@type": "Place", name: event.location.split(", ")[0], address: event.address ?? event.location },
    ...(organizer ? { organizer: { "@type": "Organization", name: organizer } } : {}) };
}
export async function generateMetadata({ params }: { params: Promise<{slug: string}> }) { const {slug} = await params; const event = competitions.find(event => event.slug === slug); return event ? pageMetadata(`/competitions/${event.slug}`, eventTitle(event), eventMetaDescription(event)) : {}; }
export default async function EventPage({ params }: { params: Promise<{slug: string}> }) {
  const {slug} = await params;
  const event = competitions.find(event => event.slug === slug);
  if (!event) notFound();
  const phase = competitionPhase(event);
  const upcoming = phase !== "past";
  const mapsUrl = event.address ? `https://maps.google.com/?q=${encodeURIComponent(event.address)}` : undefined;
  return <main className="competition-hub pt-16"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(event)).replace(/</g, "\\u003c") }} /><section className="relative"><div className="absolute inset-0"><ParallaxPhoto src={event.image} alt={event.imageAlt} position={event.imagePosition} priority sizes="100vw" className="absolute inset-0"/><div className="absolute inset-0 bg-black/75"/></div><div className="relative hub-section py-20"><Link href="/competitions" className="text-[#CC1122] text-sm"><ArrowIcon direction="left" className="h-4 w-4" /> BACK TO THE HUB</Link><p className="hub-eyebrow mt-10">{phase === "today" ? "COMPETITION DAY" : upcoming ? "UPCOMING COMPETITION" : "RESULTS & RECAP"} / {event.organizer}</p><h1 className="font-headline text-6xl md:text-8xl max-w-4xl">{event.name}</h1><p className="text-xl text-zinc-300 mt-5 max-w-2xl">{event.description}</p>{phase === "today" && event.registerUrl && <a href={event.registerUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 bg-[#CC1122] px-6 py-4 font-headline text-xl tracking-wider"><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />FOLLOW LIVE BRACKETS <ArrowIcon /></a>}</div></section>
  <section className="hub-section"><div className="grid md:grid-cols-3 gap-8 mb-12">
    <div className="border-t border-[#CC1122] pt-5"><p className="hub-eyebrow">WHEN</p><p className="text-xl">{event.date}</p>{event.time && <p className="text-zinc-400 mt-1">{event.time}</p>}</div>
    <div className="border-t border-[#CC1122] pt-5"><p className="hub-eyebrow">WHERE</p><p className="text-xl">{event.location}</p>{event.address && <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 mt-1 inline-block underline underline-offset-4 hover:text-white">{event.address}</a>}</div>
    <div className="border-t border-[#CC1122] pt-5"><p className="hub-eyebrow">WHO</p><p className="text-xl">{event.audience}</p></div>
  </div>
  {upcoming ? <><div className={`mb-12 ${event.flyer ? "grid lg:grid-cols-[1fr_340px] gap-10 items-start" : ""}`}><div><h2 className="font-headline text-4xl mb-5">THE DAY AT A GLANCE.</h2>{event.schedule?.length ? <ul className="mb-6 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">{event.schedule.map(([when, what]) => <li key={when} className="bg-[#0f0f0f] p-5"><p className="font-headline text-xl text-[#FFB3AD]">{when}</p><p className="text-zinc-300 mt-1">{what}</p></li>)}</ul> : null}{event.supportOnly ? <p className="text-zinc-400 max-w-2xl leading-relaxed">This one is all about the stands. Come cheer on the team, bring family and friends, and let us know below that you’re coming so we can meet up together.</p> : <p className="text-zinc-400 max-w-2xl leading-relaxed">Talk to your coach before registering. Brackets and estimated match times go up online before the event (see the times above), and the schedule moves throughout the day, so check it often. Competing or coming to cheer? Let us know below so the coaches know who’s in.</p>}{event.registrationNote && <div className="mt-6 max-w-2xl border-l-4 border-[#CC1122] bg-[#151515] p-5"><p className="hub-eyebrow">TO COMPETE</p><p className="text-lg mt-1">{event.registrationNote}</p></div>}{event.ticketNote && <div className="mt-6 max-w-2xl border-l-4 border-[#CC1122] bg-[#151515] p-5"><p className="hub-eyebrow">{event.supportOnly ? "TICKETS" : "TO WATCH"}</p><p className="text-xl mt-1">{event.ticketNote}</p></div>}<div className="mt-6 flex flex-wrap gap-3">{event.registerUrl && <a href={event.registerUrl} target="_blank" rel="noopener noreferrer" className="border border-white/30 px-5 py-3 font-headline text-lg tracking-wider hover:border-[#CC1122]">BRACKETS & REGISTRATION <ArrowIcon /></a>}{event.url && <a href={event.url} target="_blank" rel="noopener noreferrer" className="border border-white/30 px-5 py-3 font-headline text-lg tracking-wider hover:border-[#CC1122]">OFFICIAL EVENT PAGE <ArrowIcon /></a>}</div></div>{event.flyer && <figure className="mx-auto w-full max-w-[340px]"><a href={event.flyer} target="_blank" rel="noopener noreferrer" style={{ aspectRatio: event.flyerAspect ?? "1000 / 1534" }} className="group relative block overflow-hidden border border-white/15 hover:border-[#CC1122] transition-colors"><Image src={event.flyer} alt={`${event.name} official flyer: ${event.date}, ${event.location}`} fill sizes="340px" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></a><figcaption className="hub-eyebrow mt-3 text-center">OFFICIAL EVENT FLYER · TAP TO ENLARGE</figcaption></figure>}</div><CompetitionSignupForm events={[signupEvent(event)]} /></>
  : <div><p className="hub-eyebrow">TEAM RESULTS</p><h2 className="font-headline text-5xl mb-6">THE TEAM RECAP.</h2>{event.results?.length ? <div className="overflow-x-auto mb-8"><table className="w-full text-left"><thead className="bg-[#222]"><tr>{["ATHLETE","DIVISION","RESULT"].map(label => <th key={label} className="p-4 text-xs tracking-widest">{label}</th>)}</tr></thead><tbody>{event.results.map(row => <tr key={`${row.athlete}-${row.division}`} className="border-b border-white/10"><td className="p-4">{row.athlete}</td><td className="p-4">{row.division}</td><td className="p-4">{row.result}</td></tr>)}</tbody></table></div> : null}{event.recap?.length ? event.recap.map(paragraph => <p key={paragraph} className="text-zinc-300 mt-4 leading-relaxed max-w-3xl">{paragraph}</p>) : !event.results?.length && <p className="text-zinc-400 leading-relaxed">The coach’s recap is on the way. Check back soon.</p>}{event.registerUrl && <a href={event.registerUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block border border-white/30 px-5 py-3 font-headline text-lg tracking-wider hover:border-[#CC1122]">FULL RESULTS & BRACKETS <ArrowIcon /></a>}</div>}</section>
  {event.gallery?.length ? <section className="hub-section border-t border-white/15"><p className="hub-eyebrow">MOMENTS THAT GO BEYOND THE MATCH</p><h2 className="font-headline text-5xl mb-8">{upcoming ? "THE TEAM GALLERY." : "THE PHOTO RECAP."}</h2><EventGallery photos={event.gallery} eventName={event.name}/></section> : null}</main>;
}
