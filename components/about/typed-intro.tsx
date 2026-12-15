"use client";

import TextType from "@/components/reactbits/TextType";

export function TypedIntro() {
  return (
    <div className="rounded-2xl border border-line bg-[#0b0e0d] p-6 font-mono text-sm leading-relaxed md:text-base">
      <p className="label mb-4">studio.tsx</p>
      <TextType
        as="pre"
        className="whitespace-pre-wrap text-fg/90"
        text={[
          'const studio = {\n  name: "ArtStreet",\n  est: 2026,\n  from: "Bangladesh",\n  motto: "We build beyond pixels.",\n};',
        ]}
        typingSpeed={28}
        loop={false}
        cursorColor="#1FAF6B"
        startOnVisible
      />
    </div>
  );
}
