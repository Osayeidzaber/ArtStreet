"use client";

import { ArrowDown } from "lucide-react";
import { Logo } from "@/components/logo";
import BlurText from "@/components/reactbits/BlurText";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center px-5 md:px-8">
      <span className="label absolute right-5 top-24 md:right-8 md:top-28">Est. {site.established}</span>
      <h1 className="sr-only">ArtStreet Studio, website development agency</h1>
      <Logo size="lg" />
      <BlurText
        text="We build beyond pixels."
        animateBy="letters"
        delay={30}
        trigger="load"
        className="mt-10 justify-center text-xs uppercase tracking-[0.5em] text-muted md:text-sm"
      />
      <div className="absolute bottom-10 left-5 flex items-center gap-3 md:left-8">
        <span className="h-px w-10 bg-fg/60" />
        <span className="label text-fg/80">Website development agency</span>
      </div>
      <a href="#manifesto" aria-label="Scroll to content" className="absolute bottom-10 right-5 text-muted hover:text-accent md:right-8">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
