"use client";

import ScrollReveal from "@/components/reactbits/ScrollReveal";

export function Manifesto({ text }: { text: string }) {
  return (
    <ScrollReveal
      baseOpacity={0.1}
      enableBlur={false}
      baseRotation={3}
      textClassName="!text-3xl !font-normal !leading-tight md:!text-6xl"
    >
      {text}
    </ScrollReveal>
  );
}
