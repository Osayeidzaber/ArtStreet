"use client";

import CountUp from "@/components/reactbits/CountUp";

export function Stats({ items }: { items: { value: number; suffix: string; label: string }[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="border-t border-line pt-6">
          <p className="display text-5xl md:text-6xl">
            <CountUp to={s.value} duration={1.6} />
            <span className="text-accent">{s.suffix}</span>
          </p>
          <p className="label mt-3">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
