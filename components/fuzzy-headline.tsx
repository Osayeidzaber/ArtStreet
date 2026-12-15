"use client";

import DecryptedText from "@/components/reactbits/DecryptedText";

export function FuzzyHeadline() {
  return (
    <h1 className="display mt-6 text-[22vw] leading-none md:text-[14rem]">
      <DecryptedText text="404" animateOn="view" sequential speed={80} maxIterations={20} encryptedClassName="text-accent" />
    </h1>
  );
}
