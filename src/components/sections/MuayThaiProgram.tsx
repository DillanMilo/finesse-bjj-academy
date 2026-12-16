"use client";

import ArrowIcon from "@/components/ui/ArrowIcon";
import Link from "next/link";
import Image from "next/image";
import { useOpenLeadForm } from "@/lib/lead-form-context";
import { muayThaiDays, muayThaiHours } from "@/lib/schedule";

const foundations = [
  { title: "BALANCE & MOVEMENT", text: "A strong stance and purposeful footwork are the foundation of effective stand-up technique." },
  { title: "DISTANCE & TIMING", text: "Learn to read a partner’s rhythm and recognize when to move." },
  { title: "CONTROL & TECHNIQUE", text: "Work at a pace that lets you stay relaxed and in control through each round." },
];

export default function MuayThaiProgram() {
  const openLeadForm = useOpenLeadForm();
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#0A0A0A] pt-[calc(4rem+var(--special-bar-space,0px))]">
        <div className="relative mx-auto max-w-6xl md:grid md:grid-cols-[1.25fr_1fr] md:items-center">
          <Link href="/#programs" className="absolute left-6 top-3 z-10 inline-flex items-center gap-2 py-3 text-sm text-white md:left-10 md:top-12"><ArrowIcon direction="left" className="h-4 w-4" /> All programs</Link>
          <div className="relative h-[clamp(18rem,82vw,25rem)] md:order-last md:h-[42rem]">
            <Image src="/photos/striking-training.webp" alt="An athlete practicing a kick on a heavy bag" fill preload sizes="(min-width: 768px) 32rem, 100vw" className="object-cover object-[center_36%] md:object-[center_41%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/40 md:bg-gradient-to-r md:to-[#0A0A0A]/10" />
            <div className="absolute inset-y-0 right-0 hidden w-1/4 bg-gradient-to-l from-[#0A0A0A] md:block" />
          </div>
          <div className="relative -mt-16 px-6 pb-12 md:my-0 md:pt-28 md:pb-12 md:pl-10">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-white"><span className="h-0.5 w-9 bg-[#CC1122]" />All levels</p>
            <h1 className="mt-3 -ml-[.03em] font-headline text-[clamp(4rem,22vw,8rem)] leading-none italic tracking-tight text-white md:text-[clamp(5rem,11vw,9rem)]">MUAY <span className="text-[#E8222E]">THAI</span></h1>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-[#E6BDB9] md:text-lg">Find your rhythm on the heavy bag. Build confidence on your feet.</p>
            <div className="my-7 border-l-4 border-[#CC1122] pl-4">
              <p className="font-headline text-3xl tracking-wide text-white">{muayThaiDays}</p>
              <p className="mt-1 font-medium text-white">{muayThaiHours} <span className="text-[#E6BDB9]">CT</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-headline text-lg tracking-wider">
              <button onClick={openLeadForm} className="inline-flex items-center gap-3 bg-[#CC1122] px-5 py-3 text-white hover:brightness-110">BOOK A FREE TRIAL <ArrowIcon /></button>
              <Link href="/schedule" className="py-3 text-[#E6BDB9] hover:text-white">FULL SCHEDULE <ArrowIcon direction="right" /></Link>
            </div>
          </div>
        </div>
      </section>
      <div className="gradient-divider" />
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <p className="font-headline text-sm tracking-widest text-[#CC1122] mb-4">PROGRAM OVERVIEW</p>
        <h2 className="font-headline text-4xl sm:text-6xl italic mb-6">WHAT YOU’LL PRACTICE</h2>
        <p className="text-[#E6BDB9] text-lg leading-relaxed max-w-3xl mb-12">Muay Thai combines punches, kicks, knees and elbows. Each starts with how you move your feet and carry your weight.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {foundations.map((item, index) => <article key={item.title} className="bg-[#1A1014] border border-[#CC1122]/20 p-6 sm:p-8 clip-corner">
            <span className="font-headline text-4xl text-[#CC1122] block mb-6">0{index + 1}</span>
            <h3 className="font-headline text-3xl mb-4">{item.title}</h3>
            <p className="text-[#E6BDB9] leading-relaxed">{item.text}</p>
          </article>)}
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid md:grid-cols-2 gap-10">
        <div><h2 className="font-headline text-4xl sm:text-5xl italic mb-6">BEFORE YOUR FIRST CLASS</h2><p className="text-[#E6BDB9] leading-relaxed">Ask the team what to wear and which gloves or protective gear to bring. Let your coach know if this is your first time on the mats.</p></div>
        <div className="bg-[#1A1014] p-6 sm:p-8 border border-[#CC1122]/20 clip-corner"><h3 className="font-headline text-3xl mb-4">START WITH A FREE TRIAL</h3><p className="text-[#E6BDB9] leading-relaxed mb-6">Book a free trial to discuss your experience, goals, and next steps.</p><button onClick={openLeadForm} className="bg-[#CC1122] hover:bg-red-700 px-6 py-4 font-headline text-xl tracking-wider">BOOK YOUR TRIAL</button></div>
      </section>
    </main>
  );
}
