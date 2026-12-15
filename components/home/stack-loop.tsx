"use client";

import LogoLoop from "@/components/reactbits/LogoLoop";

export function StackLoop({ items }: { items: string[] }) {
  return (
    <LogoLoop
      logos={items.map((t) => ({ node: <span className="display text-2xl text-fg/70 md:text-4xl">{t}</span>, title: t }))}
      speed={60}
      gap={64}
      logoHeight={48}
      pauseOnHover
      scaleOnHover
      fadeOut
      fadeOutColor="#07090A"
      ariaLabel="Our tech stack"
    />
  );
}
