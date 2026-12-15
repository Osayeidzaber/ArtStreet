"use client";

import ScrollFloat from "@/components/reactbits/ScrollFloat";

export function Heading({ label, children }: { label?: string; children: string }) {
  return (
    <header className="mb-14 md:mb-20">
      {label && <p className="label mb-4">{label}</p>}
        <ScrollFloat
          containerClassName="!my-0"
          textClassName="display !text-left !font-normal !leading-[1.15] !text-3xl md:!text-6xl"
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=40%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.02}
        >
          {children}
        </ScrollFloat>
    </header>
  );
}
