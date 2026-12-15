"use client";

import ScrollVelocity from "@/components/reactbits/ScrollVelocity";

export function VelocityBand({ rows }: { rows: string[] }) {
  return (
    <div className="border-y border-line py-10" aria-label={rows.join(". ")}>
      <ScrollVelocity
        texts={rows}
        velocity={60}
        className="display px-6 text-4xl text-fg md:text-6xl"
        separator={<span className="mx-6 text-accent">✦</span>}
        fadeEdges
        draggable
      />
    </div>
  );
}
