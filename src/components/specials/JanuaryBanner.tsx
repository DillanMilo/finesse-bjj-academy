"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { useOpenLeadForm } from "@/lib/lead-form-context";
import type { januarySpecial } from "@/lib/specials";
import styles from "./JanuaryBanner.module.css";

export default function JanuaryBanner({ special }: { special: typeof januarySpecial }) {
  const openTrial = useOpenLeadForm();
  const banner = useRef<HTMLElement>(null);

  // On a cached homepage the browser may resolve the fragment before the date check mounts the offer.
  useEffect(() => {
    if (window.location.hash === "#" + special.slug && window.scrollY === 0) {
      banner.current?.scrollIntoView({ behavior: "instant" });
    }
  }, [special.slug]);

  return (
    <section ref={banner} id={special.slug} aria-label={special.name} className={styles.banner}>
      <div className={styles.photo}>
        <Image src="/photos/kids-class.webp" alt="Finesse students and coaches cheering together on the mats" fill
          sizes="(min-width: 768px) 62vw, 100vw" className="object-cover object-[55%_32%] grayscale contrast-125" />
        <div aria-hidden="true" className={styles.ink} />
      </div>
      <div className={styles.content}>
        <p className={styles.label}>January Special</p>
        <h2 className={styles.offer}>
          <span className={styles.price}><span>$</span>0</span>{" "}
          Registration Fee
        </h2>
        <p className="mt-4 text-base font-medium text-white/90 md:text-lg">
          Join Finesse {special.when}.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 font-headline text-base tracking-wider min-[360px]:gap-x-6 min-[360px]:text-lg sm:gap-x-9 sm:text-xl">
          <button type="button" onClick={openTrial} className="group -skew-x-12 bg-[#CC1122] px-4 py-3 min-[360px]:px-5 transition hover:brightness-110 sm:px-7">
            <span className="inline-flex skew-x-12 items-center gap-3">Book a free trial <ArrowIcon direction="right" className="h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" /></span>
          </button>
          <Link href="/contact" data-special-link="card" className="py-3 underline decoration-white/50 underline-offset-[6px] hover:decoration-white">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
