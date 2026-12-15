"use client";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export function Values({ items }: { items: { t: string; b: string }[] }) {
  return (
    <AnimatedContent distance={60} stagger={0.1} className="grid gap-4 md:grid-cols-3">
      {items.map((v) => (
        <SpotlightCard key={v.t} spotlightColor="rgba(31,175,107,0.2)" className="rounded-2xl border border-line bg-white/[0.015] p-8">
          <h2 className="display text-lg">{v.t}</h2>
          <p className="mt-4 text-muted">{v.b}</p>
        </SpotlightCard>
      ))}
    </AnimatedContent>
  );
}
