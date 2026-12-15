"use client";

import Link from "next/link";
import PixelTransition from "@/components/reactbits/PixelTransition";
import { site, whatsappLink } from "@/lib/site";

export function Cta() {
  return (
    <div className="grid items-center gap-16 md:grid-cols-2">
      <div>
        <p className="label mb-8">Have a project?</p>
        <h2 className="display text-3xl md:text-5xl">
          Let&apos;s build <span className="text-accent">beyond</span> pixels
        </h2>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/contact" className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink hover:bg-accent">Start a project</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm hover:border-accent hover:text-accent">WhatsApp us</a>
        </div>
      </div>
      <PixelTransition
        className="mx-auto w-full max-w-sm rounded-2xl border border-line"
        aspectRatio="100%"
        pixelColor="#1FAF6B"
        gridSize={10}
        firstContent={
          <div className="grid h-full w-full place-items-center bg-[#0d1110]">
            <div className="text-center">
              <p className="display text-2xl">Say hello</p>
              <p className="label mt-3">Hover me</p>
            </div>
          </div>
        }
        secondContent={
          <div className="grid h-full w-full place-items-center bg-accent text-ink">
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em]">Email</p>
              <p className="mt-2 font-medium">{site.email}</p>
              <p className="mt-6 text-sm uppercase tracking-[0.3em]">WhatsApp</p>
              <p className="mt-2 font-medium">{site.phoneDisplay}</p>
            </div>
          </div>
        }
      />
    </div>
  );
}
