"use client";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { cn } from "@/lib/utils";

export function ServiceCards({ items }: { items: { title: string; body: string; span: string }[] }) {
  return (
    <AnimatedContent distance={60} stagger={0.08} duration={0.9} className="grid gap-4 md:grid-cols-3">
      {items.map((s, i) => (
        <SpotlightCard
          key={s.title}
          spotlightColor="rgba(31, 175, 107, 0.22)"
          className={cn("flex min-h-56 flex-col justify-between rounded-2xl border border-line bg-white/[0.015] p-8", s.span)}
        >
          <span className="label">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="display text-lg md:text-xl">{s.title}</h3>
            <p className="mt-3 max-w-md text-sm text-muted">{s.body}</p>
          </div>
        </SpotlightCard>
      ))}
    </AnimatedContent>
  );
}
