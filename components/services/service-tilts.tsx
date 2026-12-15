"use client";

import TiltedCard from "@/components/reactbits/TiltedCard";

export function ServiceTilts({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => (
        <TiltedCard key={s.title} containerHeight="260px" containerWidth="100%" rotateAmplitude={10} scaleOnHover={1.03} glare={0.2} radius={16}>
          <div className="flex h-[260px] flex-col justify-between rounded-2xl border border-line bg-[#0b0f0d] p-7">
            <span className="display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="display text-lg">{s.title}</h3>
              <p className="mt-3 text-sm text-muted">{s.body}</p>
            </div>
          </div>
        </TiltedCard>
      ))}
    </div>
  );
}
